# FinTrack — Personal Finance & Expense Management System

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application designed to track user income and expenses, monitor category spending using interactive analytics, and maintain monthly budget goals with active threshold alerts.

---

## 🌟 Key Features

- **Authentication & Security:** JWT-based user authentication, password hashing (`bcryptjs`), protected API endpoints, and session persistence.
- **Full CRUD Management:** Create, Read, Update, and Delete income and expense transactions.
- **Categorization & Filtering:** Filter transactions by search term, category, or type (`income` / `expense`).
- **Interactive Data Visualization:** Real-time expense breakdown chart built with `Recharts`.
- **Extra Feature #1 — Monthly Budget Alert System:** Dynamic threshold banner warning users when monthly spending hits 80% or exceeds 100% of their set limit.
- **Extra Feature #2 — CSV Export:** One-click statement export generating downloadable `.csv` transaction logs.

---

## 🛠️ Tech Stack

- **Frontend:** React.js (Vite), Tailwind CSS, Recharts, Lucide React, Axios, React Router v6
- **Backend:** Node.js, Express.js, JSON Web Tokens (JWT), Bcrypt.js, CORS
- **Database:** MongoDB / Mongoose ODM

---

## 🚀 Local Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB running locally or a MongoDB Atlas connection string

### 1. Clone & Install Dependencies

```bash
# Clone the repository
git clone https://github.com/AdittyaArrya/CapstoneSem3.git
cd CapstoneSem3

# Install Backend Dependencies
cd server
npm install

# Install Frontend Dependencies
cd ../client
npm install