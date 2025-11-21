# Study Tracker 📚⏱️

A simple, personal **Study Tracker** application to help you stay consistent on your journey to becoming a **Java Full Stack Developer**.

This app is **frontend-only** and stores all data in the browser using **LocalStorage**. No database, no backend – just a clean UI to manage your topics, sessions, and goals.

> 💡 Use it to track what you study every day, how long you study, and how your progress grows over time.

---

## ✨ Features

### 1. Dashboard

- **Summary Cards**
  - View **total study hours**
  - See the number of **active topics**
- **Progress Tracking**
  - Visual **progress bars** for each topic
  - Progress is based on **estimated hours** vs **actual hours studied**

---

### 2. Topics Management

- **Add Topic**
  - Create new study topics with:
    - Title
    - Description
    - Estimated hours
- **Edit Status**
  - Update topic status directly from the card:
    - `Not Started`
    - `In Progress`
    - `Completed`
- **Delete Topic**
  - Remove topics you no longer want to track

---

### 3. Session Tracking

- **Log Study Session**
  - Record each study session with:
    - Date
    - Topic
    - Time spent (minutes/hours)
    - Notes (what you studied)
    - Difficulty: `Easy`, `Medium`, or `Hard`
- **Session History**
  - View a chronological list of all study sessions
  - Helps you review what you did over time

---

### 4. Goals & Statistics

- **Daily Study Goal**
  - Set a **daily target** (e.g., `120` minutes)
- **Today’s Progress**
  - Dynamic progress bar showing how close you are to today’s goal
- **Overall Statistics**
  - Total study hours
  - Total sessions logged
  - Number of **completed topics**

---

## 🛡️ Data Persistence

- All data (topics, sessions, goals) is stored in your **browser’s LocalStorage**
- **No backend** and **no database** required

> ⚠️ If you clear your browser cache or LocalStorage, your data will be lost.

- Currently, data is **locked to the device & browser** where you use the app

---

## ✅ Verification / Testing Done

- **Add Topic**
  - Adding a topic updates the topics list immediately
- **Log Session**
  - Logging a session updates:
    - Total study hours on the dashboard
    - Progress for the corresponding topic
- **Goals**
  - Changing the daily goal recalculates today's progress correctly
- **Persistence**
  - Refreshing the page retains:
    - Topics
    - Sessions
    - Goals

---

## 🧰 Tech Overview

> _Note: adjust this section based on your actual stack._

- **Framework:** Next.js (React)
- **State & Logic:** React hooks
- **Storage:** `localStorage` (browser)
- **Styling:** (e.g., CSS Modules / Tailwind / plain CSS)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed (recommended: LTS version)
- npm or yarn

### Clone the Repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
