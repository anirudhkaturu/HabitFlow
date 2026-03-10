# 🌿 HabitFlow

A **minimalist, high-performance habit tracking application** built with **React, Node.js, and MongoDB**.

HabitFlow focuses on **simplicity, speed, and visual feedback** through an interactive weekly activity heatmap and **optimistic UI updates** that make the app feel instant.

---

# ✨ Features

### 📅 Interactive Weekly Heatmap
A tactile **7-day habit activity heatmap** that visually represents your consistency.

### ⚡ Optimistic UI Updates
Habit toggles update **instantly on the frontend** before the server responds, creating a **smooth, lag-free user experience**.

### 🔐 Secure Authentication
- JWT-based login & registration
- Protected API routes
- Per-user data isolation

### 🧩 Shared Type System
Frontend and backend share **TypeScript interfaces**, ensuring **consistent data structures** across the entire application.

---

# 🏗 Project Structure

HabitFlow uses a **monorepo-style architecture** so both the client and server can share types.

```text
habitflow/
│
├── client/             # Vite + React frontend
├── server/             # Node.js + Express backend
├── shared/             # Shared TypeScript interfaces
│
├── .gitignore          # Global git ignore rules
└── README.md           # Project documentation
```

---

# ⚙️ Environment Configuration

Create a `.env` file in the **root directory** or inside the **server folder**.

### Required Environment Variables

| Variable | Description | Example |
|--------|-------------|--------|
| PORT | Backend server port | 8080 |
| MONGO_DB | MongoDB connection string | mongodb://localhost:27017/habit-tracker |
| JWT_SECRET | Secret key for signing authentication tokens | your_secret_key |

⚠️ **Important**

Never commit your `.env` file to version control.

Ensure it is included in `.gitignore`.

---

# 🚀 Getting Started

## 1️⃣ Prerequisites

Make sure you have installed:

- **Node.js (v18+)**
- **MongoDB** (local instance or MongoDB Atlas)

---

# 📦 Installation

Clone the repository and install dependencies.

```bash
git clone https://github.com/yourusername/habitflow.git
cd habitflow
```

Install root dependencies:

```bash
npm install
```

Install client dependencies:

```bash
cd client
npm install
```

Install server dependencies:

```bash
cd ../server
npm install
```

---

# ▶️ Running the Application

### Start Backend Server

```bash
cd server
npm run dev
```

### Start Frontend

```bash
cd client
npm run dev
```

The frontend will usually run at:

```
http://localhost:5173
```

---

# 🛠 Tech Stack

### Frontend
- React
- Vite
- TypeScript
- CSS / Tailwind (optional depending on setup)

### Backend
- Node.js
- Express.js
- JWT Authentication

### Database
- MongoDB
- Mongoose

### Shared Layer
- TypeScript Interfaces

---

# 📊 Data Models

### `IHabit`

Defines the core habit structure.

```ts
interface IHabit {
  id: string
  name: string
  userId: string
  createdAt: Date
}
```

### `IRecord`

Represents habit completion history.

```ts
interface IRecord {
  habitId: string
  date: string
  completed: boolean
}
```

These interfaces live inside the **`shared/` folder** and are imported by both the client and server.

---

# 🔒 Security

HabitFlow implements several security practices:

- **JWT Authentication**
- **Protected API routes**
- **User-specific data access**
- **Server-side validation**

Each habit and record is strictly associated with a **userId** to prevent cross-account access.

---

# 📡 API Overview

### Authentication

```
POST /api/auth/register
POST /api/auth/login
```

### Habits

```
GET /api/habits
POST /api/habits
PATCH /api/habits/:id
DELETE /api/habits/:id
```

### Records

```
GET /api/records
POST /api/records
PATCH /api/records/:id
```

---

# 🎯 Future Improvements

- Monthly heatmap view
- Habit streak tracking
- Push notifications
- PWA support
- Mobile-optimized UI
- Analytics dashboard

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Open a Pull Request

---

# 📝 License

Distributed under the **MIT License**.

See `LICENSE` for more information.

---

# 🌱 HabitFlow Philosophy

Small habits create big changes.

HabitFlow is designed to help users **build consistency, visualize progress, and stay motivated** with minimal friction.

```

---

If you want, I can also show you **3 GitHub README tricks that make projects look 10× more professional** (the same ones used in big open-source repos).