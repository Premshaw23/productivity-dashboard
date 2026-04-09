const { app, BrowserWindow, ipcMain, screen, Tray, Menu, nativeImage, globalShortcut } = require('electron')
const { Notification } = require('electron')
const path = require('path')
const fs = require('fs')

// --- Notification/Reminder Logic ---
let reminderTimers = {}

function scheduleReminder(todo) {
  if (!todo || !todo.deadline || todo.done) return
  const now = Date.now()
  const timeUntil = todo.deadline - now - (todo.reminderMinutes ? todo.reminderMinutes * 60000 : 600000) // default 10 min before
  if (timeUntil < 0) return // already passed
  // Clear any previous
  if (reminderTimers[todo.id]) clearTimeout(reminderTimers[todo.id])
  reminderTimers[todo.id] = setTimeout(() => {
    sendReminderNotification(todo)
    // If repeatEveryMin is set, repeat every X min until acknowledged
    if (todo.repeatEveryMin && !todo.done) {
      reminderTimers[todo.id] = setInterval(() => {
        sendReminderNotification(todo)
      }, todo.repeatEveryMin * 60000)
    }
  }, timeUntil)
}

function cancelReminder(todoId) {
  if (reminderTimers[todoId]) {
    clearTimeout(reminderTimers[todoId])
    clearInterval(reminderTimers[todoId])
    delete reminderTimers[todoId]
  }
}

function sendReminderNotification(todo) {
  if (!todo) return
  // Electron Notification API robust check
  try {
    if (Notification.isSupported && Notification.isSupported()) {
      const notif = new Notification({
        title: 'Task Reminder',
        body: `${todo.title}${todo.desc ? ': ' + todo.desc : ''}`,
        silent: false
      })
      notif.show()
    } else {
      // fallback: show dialog
      const { dialog } = require('electron')
      dialog.showMessageBox({
        type: 'info',
        title: 'Task Reminder',
        message: `${todo.title}${todo.desc ? ': ' + todo.desc : ''}`
      })
    }
  } catch (e) {
    // fallback: show dialog
    const { dialog } = require('electron')
    dialog.showMessageBox({
      type: 'info',
      title: 'Task Reminder',
      message: `${todo.title}${todo.desc ? ': ' + todo.desc : ''}`
    })
  }
}

// IPC: schedule/cancel reminders from renderer
ipcMain.handle('schedule-reminder', (_, todo) => {
  scheduleReminder(todo)
})
ipcMain.handle('cancel-reminder', (_, todoId) => {
  cancelReminder(todoId)
})

const dataFile = path.join(app.getPath('userData'), 'widget-data.json')

let win
let tray

function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize

  win = new BrowserWindow({
    width: Math.floor(width * 0.6), // roughly half/medium size of screen
    height: Math.floor(height * 0.7),
    center: true,
    frame: false,
    icon: path.join(__dirname, 'icon.ico'),
    transparent: false,
    resizable: true,
    minimizable: true,
    maximizable: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  win.loadFile('index.html')

  // Prevent closing with Alt+F4 or normal close — only allow explicit quit
  win.on('close', (e) => {
    e.preventDefault()
  })
}

function createTray() {
  const iconPath = path.join(__dirname, 'icon.ico')
  tray = new Tray(iconPath)
  tray.setToolTip('My Widget')
  
  const contextMenu = Menu.buildFromTemplate([
    { label: 'Show / Bring to Front', click: () => { win.show(); win.focus() } },
    { type: 'separator' },
    { label: 'Quit', click: () => { app.exit(0) } }
  ])
  tray.setContextMenu(contextMenu)

  // Clicking the tray icon restores/focuses the widget
  tray.on('click', () => {
    win.show()
    win.focus()
  })
}

app.whenReady().then(() => {
  createWindow()
  createTray()
  
  // Set the app to start automatically when the computer boots
  app.setLoginItemSettings({
    openAtLogin: true,
    path: app.getPath('exe')
  })

  // Register a global shortcut (Ctrl+Alt+W) to easily show the widget over apps
  globalShortcut.register('CommandOrControl+Alt+W', () => {
    if (win.isVisible() && win.isFocused()) {
      win.blur() // Send it back
    } else {
      win.show()
      win.focus()
    }
  })
})

app.on('will-quit', () => {
  globalShortcut.unregisterAll()
})

// IPC: load data
ipcMain.handle('load-data', () => {
  try {
    if (fs.existsSync(dataFile)) {
      return JSON.parse(fs.readFileSync(dataFile, 'utf8'))
    }
  } catch (e) {}
  return { todos: [], notes: '' }
})

// IPC: save data
ipcMain.handle('save-data', (_, data) => {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2))
  return true
})

// IPC: minimize app
ipcMain.handle('min-app', () => {
  if (win) win.minimize()
})

// IPC: maximize app
ipcMain.handle('max-app', () => {
  if (win) {
    if (win.isMaximized()) {
      win.unmaximize()
    } else {
      win.maximize()
    }
  }
})

// IPC: explicit quit (from widget button)
ipcMain.handle('quit-app', () => {
  app.exit(0)
})