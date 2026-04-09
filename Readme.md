# Personal Productivity Dashboard

A premium glassmorphic desktop productivity dashboard built with **Electron**.

Designed to help you manage your **tasks**, capture **quick notes**, and monitor your **daily productivity** from a single elegant full-screen desktop interface.

---

## ✨ Overview

**Personal Productivity Dashboard** transforms a simple desktop widget into a polished desktop application with a modern UI, native desktop integrations, and local-first data storage.

It is built for users who want a distraction-free dashboard that is always close at hand — whether for task management, note capture, or quick progress tracking.

---

## 🚀 Features

### Unified Productivity Dashboard

Everything is available in one screen:

* Task list
* Notes scratchpad
* Live productivity statistics

### Beautiful Glassmorphic Design

* Frosted glass panels
* Smooth hover transitions
* Modern typography
* Clean full-screen layout

### Action Items (Todos)

* Add tasks
* Add descriptions
* Assign priority
* Mark tasks complete
* Filter tasks by status
* Optional reminders and repeat notifications

### Quick Notes

* Auto-saves after inactivity
* Local-only storage
* Fast scratchpad for ideas and planning

### Productivity Statistics

* Total tasks
* Completed vs pending
* Progress tracking
* Priority breakdown

### Desktop Integrations

* Custom window controls
* System tray support
* Auto-start on Windows boot
* Global shortcut support

---

## 🧰 Tech Stack

* **Electron**
* **HTML**
* **CSS**
* **JavaScript**
* **electron-builder**

---

## 📦 Project Folder

Use this exact project folder:

```powershell
C:\Users\shaw8\OneDrive\Desktop\my-widget
```

---

## ▶️ Run in Development Mode

Open **PowerShell** and run:

```powershell
cd "C:\Users\shaw8\OneDrive\Desktop\my-widget"
npm.cmd install
npm.cmd start
```

---

## 🏗️ Clean Build (Recommended)

Use this when you want to remove old build output and cached Electron builder files before building.

### Full clean + build command

```powershell
cd "C:\Users\shaw8\OneDrive\Desktop\my-widget"

if (Test-Path ".\dist") {
    Remove-Item -Recurse -Force ".\dist"
}

if (Test-Path "$env:LOCALAPPDATA\electron-builder\Cache") {
    Remove-Item -Recurse -Force "$env:LOCALAPPDATA\electron-builder\Cache"
}

npm.cmd install
npm.cmd run build
```

---

## ⚡ One-Line Version

If you want a shorter version for quick use:

```powershell
cd "C:\Users\shaw8\OneDrive\Desktop\my-widget"; if (Test-Path ".\dist") { Remove-Item -Recurse -Force ".\dist" }; if (Test-Path "$env:LOCALAPPDATA\electron-builder\Cache") { Remove-Item -Recurse -Force "$env:LOCALAPPDATA\electron-builder\Cache" }; npm.cmd install; npm.cmd run build
```

---

## 📁 Build Output

After a successful build, the installer will usually be created inside:

```text
dist/
```

Typical output:

```text
dist/Personal Productivity Dashboard Setup 1.0.0.exe
```

---

## 🛠 Recommended Workflow

### For development

```powershell
cd "C:\Users\shaw8\OneDrive\Desktop\my-widget"
npm.cmd install
npm.cmd start
```

### For production build

```powershell
cd "C:\Users\shaw8\OneDrive\Desktop\my-widget"
npm.cmd run build
```

### For full clean rebuild

```powershell
cd "C:\Users\shaw8\OneDrive\Desktop\my-widget"

if (Test-Path ".\dist") {
    Remove-Item -Recurse -Force ".\dist"
}

if (Test-Path "$env:LOCALAPPDATA\electron-builder\Cache") {
    Remove-Item -Recurse -Force "$env:LOCALAPPDATA\electron-builder\Cache"
}

npm.cmd install
npm.cmd run build
```

---

## ⚠ Troubleshooting

### PowerShell blocks npm

Use:

```powershell
npm.cmd install
npm.cmd start
npm.cmd run build
```

### Build still fails

Try these:

* Run PowerShell as **Administrator**
* Enable **Windows Developer Mode**
* Re-run the **clean build** command above

### App icon issue

Make sure your project has:

```text
icon.ico
```

And your `package.json` contains proper Windows build config.

---

## 📂 Typical Project Structure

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

---

## 🔒 Privacy

This app is **local-first**.

Your data stays on your machine and does not require:

* cloud sync
* login
* external database
* online account

