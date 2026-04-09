# Personal Productivity Dashboard
A beautiful, glassmorphic productivity dashboard built with Electron. Designed to help you track your tasks, quickly capture notes, and visualize your daily progress in a single, unified full-screen interface.

## 🚀 Getting Started

### Prerequisites
- Node.js installed (download from https://nodejs.org — choose LTS)

### Setup
1. Download or clone this repository to your machine.
2. Open a terminal in the folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the dashboard:
   ```bash
   npm start
   ```

---

## 🎨 Features & Design

The dashboard has been completely redesigned from a simple sidebar widget into a premium desktop application:

- **Beautiful Glassmorphic UI:** Deep mesh gradients, sleek glass panels, modern typography (Inter), and smooth hover effects.
- **Unified Dashboard:** No more clicking through tabs! Your Todos, Notes, and Stats are all beautifully laid out on one screen.
- **Taskbar & Window Controls:** Acts like a true native application. Includes custom Minimize (-), Maximize (□), and Close (✕) buttons integrated directly into the header.
- **Auto-Start on Boot:** The app automatically configures itself to launch whenever you turn on your computer so it's always ready for your ideas.
- **System Tray Support:** If hidden, you can click the tray icon (bottom right near your clock) to instantly bring the dashboard back to the front.
- **Global Shortcut:** Press `Ctrl + Alt + W` (or `Cmd + Alt + W`) from anywhere on your computer to instantly pull up the dashboard!

---

## 🛠️ Usage

### Action Items (Todos)
- Add tasks including a description by separating them with a pipe character `|`. 
  - *Example: `Buy groceries | Get milk, eggs, and bread from Trader Joe's`*
- Set priority (Low, Medium, High) *before* pressing Enter to add the task.
- Filter tasks by Active, Completed, or view your total list.

### Quick Notes
- The "Quick Notes" section is your scratchpad. 
- You NEVER have to press save. It automatically saves your text to your local machine exactly one second after you stop typing.

### Productivity Statistics
- The top-right widget visualizes your total tasks, progress bar, and priority breakdowns in real time.

---

## 💾 Data Storage
Your data is highly private and never leaves your computer. It is saved locally at:
`C:\Users\YourName\AppData\Roaming\my-desktop-widget\widget-data.json`