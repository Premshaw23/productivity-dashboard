# Personal Productivity Dashboard

A premium glassmorphic desktop productivity dashboard built with **Electron**.

Designed to help you manage your **tasks**, capture **quick notes**, and monitor your **daily productivity** from a single elegant full-screen desktop interface.

---

## ✨ Overview

**Personal Productivity Dashboard** transforms a simple desktop widget into a polished desktop application with a modern UI, native desktop integrations, and local-first data storage.

It is built for users who want a distraction-free dashboard that is always close at hand — whether for task management, note capture, or quick progress tracking.

---

# 📸 Highlights

- Beautiful **glassmorphic UI**
- Unified **Todos + Notes + Stats** layout
- **Desktop-native window controls**
- **Auto-start on Windows boot**
- **System tray support**
- **Global keyboard shortcut**
- **Local-only private data storage**
- Built with **Electron**, **HTML**, **CSS**, and **JavaScript**

---

# 🚀 Features

## 1) Unified Productivity Dashboard
Everything is available in one screen:
- Task list
- Notes scratchpad
- Live productivity statistics

No unnecessary navigation. No tab switching. Just one clean workspace.

---

## 2) Beautiful Glassmorphic Design
The interface is designed with a premium modern visual style:
- Deep mesh gradients
- Frosted glass panels
- Soft glow accents
- Smooth hover transitions
- Modern typography

---

## 3) Action Items (Todos)
Track your tasks with priority and completion status.

### Supported functionality:
- Add tasks
- Add optional descriptions
- Assign priority levels
- Mark tasks as completed
- Filter tasks by status

- **Set reminders with push notifications**
- **Repeat reminders until acknowledged**

### Task input format:
Use a pipe (`|`) to separate title and description.

**Example:**
```text
Buy groceries | Get milk, eggs, and bread
```

### Reminder & Notification Options

When adding a task, you can:

- Set a **deadline** (date/time)
- Set a **reminder** (minutes before deadline, default 10)
- Set a **repeat interval** (minutes, optional)

**How it works:**

- The app will push a native notification at the reminder time before the deadline.
- If you set a repeat interval, it will keep notifying you every X minutes until you mark the task as done.
- Marking the task as done or deleting it will stop notifications.

**Example:**

- Deadline: 3:00pm
- Reminder: 10 min before
- Repeat: every 5 min

You will get a notification at 2:50pm, and every 5 min after, until you check off the task.

### Priority options:

* Low
* Medium
* High

---

## 4) Quick Notes

A built-in scratchpad for fast idea capture.

### Notes behavior:

* No manual save button needed
* Automatically saves after **1 second** of inactivity
* Notes are stored locally on your machine

Ideal for:

* rough planning
* reminders
* snippets
* brainstorming

---

## 5) Productivity Statistics

A live stats section helps you quickly understand your progress.

### Includes:

* Total number of tasks
* Completed vs pending progress
* Visual progress bar
* Priority breakdown

---

## 6) Native Desktop Window Controls

The app behaves like a real desktop application and includes custom controls:

* **Minimize**
* **Maximize / Restore**
* **Close**

These controls are integrated into the custom header UI.

---

## 7) Auto-Start on Boot

The application can automatically launch when Windows starts, so your dashboard is always ready.

### Recommended behavior:

The app can launch:

* automatically on boot
* in the background
* ready to be reopened from tray or shortcut

---

## 8) System Tray Support

The app stays quickly accessible even when hidden.

### Tray features:

* Click tray icon to reopen app
* Keep app running in background
* Prevent accidental full exit

This is useful when the dashboard is hidden but still needed throughout the day.

---

## 9) Global Shortcut

Instantly bring the app to the front from anywhere on your system.

### Default shortcut:

```text
Ctrl + Alt + W
```

On macOS:

```text
Cmd + Alt + W
```

---

# 🧰 Tech Stack

This project is built using:

* **Electron**
* **HTML**
* **CSS**
* **JavaScript**
* **electron-builder** (for packaging)

---

# 📦 Installation

There are **two ways** to use this app:

1. **Run in development mode**
2. **Install the packaged desktop app**

---

# 1) Run in Development Mode

This is recommended if you want to:

* edit the code
* customize the UI
* build features
* test locally

## Prerequisites

Before running the app, make sure you have:

* **Node.js (LTS)** installed
	Download: [https://nodejs.org](https://nodejs.org)

To verify installation:

```bash
node -v
npm -v
```

---

## Setup Steps

### 1. Clone or download the project

```bash
git clone <your-repo-url>
cd my-widget
```

Or simply download and extract the ZIP.

---

### 2. Install dependencies

```bash
npm install
```

> If PowerShell blocks `npm`, use:

```bash
npm.cmd install
```

---

### 3. Start the app

```bash
npm start
```

> If PowerShell blocks `npm`, use:

```bash
npm.cmd start
```

This launches the Electron app in development mode.

---

# 2) Build and Install the Desktop App

This is recommended if you want to use the app like a real installed Windows application.

## Build the installer

Run:

```bash
npm run build
```

> If PowerShell blocks `npm`, use:

```bash
npm.cmd run build
```

---

## Build output

After a successful build, the installer will be generated inside:

```text
dist/
```

Typical output:

```text
dist/Personal Productivity Dashboard Setup 1.0.0.exe
```

---

## Install the app

### Steps:

1. Open the `dist` folder
2. Double-click the installer:

	 ```text
	 Personal Productivity Dashboard Setup 1.0.0.exe
	 ```
3. Follow the installer steps
4. Launch the app from:

	 * Start Menu
	 * Desktop Shortcut
	 * Installed application shortcut

---

# 🪟 Windows Startup Behavior

If enabled, the app can automatically launch when Windows starts.

## Typical startup behavior:

* Windows boots
* App launches automatically
* App can remain hidden in background
* Reopen instantly from:

	* tray icon
	* Start Menu
	* desktop shortcut
	* global shortcut

> Best UX practice: launch in background rather than forcing a full-screen popup on every boot.

---

# 📂 Data Storage

All user data is stored **locally on your machine**.

No cloud sync. No remote database. No external tracking.

## Default storage path (Windows):

```text
C:\Users\YourName\AppData\Roaming\my-desktop-widget\widget-data.json
```

This file may store:

* tasks
* task status
* priorities
* notes
* dashboard state

---

# 🔒 Privacy

Your data stays on your computer.

This app does **not** require:

* user accounts
* online sync
* external login
* third-party database services

It is designed as a **local-first productivity tool**.

---

# 🛠 Project Structure

Typical project structure:

```text
my-widget/
├── dist/
├── node_modules/
├── icon.ico
├── index.html
├── main.js
├── package.json
├── package-lock.json
└── README.md
```

### Important files:

* `main.js` → Electron main process
* `index.html` → UI layout
* `package.json` → app config, scripts, build settings
* `icon.ico` → Windows app icon
* `dist/` → packaged output

---

# 🧪 Recommended Development Workflow

If you're modifying the project, use this order:

### Development:

```bash
npm install
npm start
```

### Production build:

```bash
npm run build
```

### Installed app testing:

Always test startup, tray, and installer behavior using the **installed app**, not only `npm start`.

---

# ⚠ Troubleshooting

## 1) PowerShell blocks npm

### Error:

```text
running scripts is disabled on this system
```

### Fix:

Use:

```bash
npm.cmd install
npm.cmd start
npm.cmd run build
```

Or allow PowerShell scripts:

```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## 2) App icon is not set

### Error:

```text
default Electron icon is used
```

### Fix:

Make sure your project includes:

```text
icon.ico
```

And your `package.json` contains:

```json
"win": {
	"target": "nsis",
	"icon": "icon.ico"
}
```

---

## 3) Icon must be at least 256x256

### Error:

```text
image icon.ico must be at least 256x256
```

### Fix:

Use a proper Windows `.ico` file containing multiple embedded sizes, including:

* 16x16
* 32x32
* 48x48
* 64x64
* 128x128
* **256x256**

---

## 4) Build fails because of symlink / winCodeSign

### Error:

```text
Cannot create symbolic link : A required privilege is not held by the client
```

### Fix:

* Run terminal as **Administrator**
* Enable **Developer Mode** in Windows
* Clear Electron Builder cache

---

# 📌 Future Improvements

Potential future upgrades:

* Dark / light theme switching
* Editable keyboard shortcuts
* Calendar integration
* Notifications / reminders
* Daily focus mode
* Pomodoro timer
* Search across notes and tasks
* Export / backup support

---

# 🤝 Contributing

Contributions, suggestions, and UI improvements are welcome.

If you'd like to improve the dashboard:

* fork the project
* make changes
* submit a pull request

---

# 📄 License

This project is open-source and available under the **MIT License**.

---

# 🙌 Final Note

This project is designed to feel like a clean, elegant, always-available personal command center for your day.

If you like the project, consider improving it further with:

* smarter stats
* better local search
* calendar sync
* productivity automation