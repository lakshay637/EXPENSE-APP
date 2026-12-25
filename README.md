# 💰 Smart Expense Tracker & AI Financial Advisor

[![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-v5.0-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-v19.0-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-v8.0-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose--v9.0-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

> A modern, full-stack personal finance application designed to track expenses, analyze spending habits, auto-extract receipt data, and provide AI-driven financial insights & health scores.

---

## 📸 Sneak Peek

![Smart Expense Tracker Sneak Peek](./assets/preview.jpg)

---

## ✨ Key Features

- 📊 **Interactive Dashboard & Financial Analytics**: Real-time summary of Total Balance, Monthly Income, Monthly Expenses, Monthly Budget progress, and category breakdowns with interactive Recharts.
- 🤖 **Smart AI Advisor & Financial Health Score**: Evaluates your spending-to-savings ratio and budget compliance to calculate an instant Financial Health Score with actionable saving recommendations.
- 🧾 **AI Smart Receipt Scanner**: Upload or scan payment paper receipts/bills to automatically extract titles, amounts, categories, and payment methods.
- 🧮 **Built-in Expense Amount Calculator**: Quick popover calculator integrated into the expense entry form for instant on-the-fly math while logging transactions.
- 💳 **Complete Transaction Tracking**: Record income and expense items with custom categories, payment methods, tags, dates, and notes.
- 🔍 **Advanced Search & Filtering**: Paginated transaction views with real-time text search, type filters (Income/Expense), category filters, and custom date range filters.
- 📄 **Export Reports (CSV & PDF)**: Export transaction records instantly to CSV spreadsheets or formatted PDF files for tax or personal recordkeeping.
- 🔑 **Secure Auth & Account Recovery**: Password hashing with `bcrypt`, JWT token security with HTTP-only cookies, plus automated OTP/link password resets powered by `nodemailer`.
- 📱 **Sleek Glassmorphic Dark UI**: Designed with React 19, Vite, Tailwind CSS v4, and Ant Design components for a modern, ultra-responsive experience across desktop and mobile devices.

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework & Build**: [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + [Ant Design](https://ant.design/)
- **Charts & Data Visualization**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/) & [@ant-design/icons](https://ant.design/)
- **Export Utilities**: `jspdf` & `jspdf-autotable`
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Notifications**: `react-toastify`

### **Backend**
- **Runtime**: [Node.js](https://nodejs.org/) (v18+)
- **Framework**: [Express 5](https://expressjs.com/)
- **Database**: [MongoDB Atlas](https://www.mongodb.com/) / Local MongoDB via [Mongoose 9](https://mongoosejs.com/)
- **Security & Auth**: JSON Web Tokens (`jsonwebtoken`), `bcrypt`, `cookie-parser`, `cors`
- **Email Service**: `nodemailer` / `@sendgrid/mail`
- **Logging**: `morgan`

---

## 📁 Project Structure

```text
expense-app/
├── assets/
│   └── preview.jpg                # Application Sneak Peek Image
├── backend/
│   ├── src/
│   │   ├── expense/               # Expense Model, Controller & API Routes
│   │   ├── middleware/            # JWT Auth & Error middlewares
│   │   ├── user/                  # User Model, Controller & Auth Routes
│   │   ├── utils/                 # Email templates, Mailer & OTP helpers
│   │   └── index.js               # Express Server Entrypoint
│   ├── .env.example               # Backend Environment Variables Template
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Home/              # Landing, Login, Signup & Forgot Password Pages
│   │   │   ├── User/              # Dashboard, AI Advisor, Receipt Scanner, Calculator & Reports
│   │   │   └── Pagenotfound/      # 404 Error Component
│   │   ├── context/               # AuthContext State Provider
│   │   ├── layout/                # Root & User Layout Wrappers
│   │   ├── App.jsx                # Router Navigation Configuration
│   │   ├── main.jsx               # React Application Entrypoint
│   │   └── index.css              # Tailwind CSS Setup
│   ├── index.html
│   └── package.json
```

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas Connection String)

---

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/expense-app.git
cd expense-app
```

---

### 2️⃣ Backend Setup

1. Change directory to `backend`:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file inside the `backend/` directory:
   ```env
   PORT=5050
   DB_URL=mongodb://127.0.0.1:27017/expense-tracker
   AUTH_SECRET=your_jwt_auth_secret_key
   FORGOT_TOKEN_SECRET=your_forgot_password_secret_key
   DOMAIN=http://localhost:5173
   Sender_EMAIL=your_email@gmail.com
   Sender_PASSWORD=your_email_app_password
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *Backend running on `http://localhost:5050`*

---

### 3️⃣ Frontend Setup

1. Open a new terminal window and navigate to `frontend`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file inside the `frontend/` directory (optional for local dev):
   ```env
   VITE_BASE_URL=http://localhost:5050
   ```
4. Start the Vite dev server:
   ```bash
   npm run dev
   ```
5. Open your browser and go to:
   ```text
   http://localhost:5173
   ```

---

## 📌 Main API Routes Summary

### 👤 User & Authentication Routes (`/api/user`)

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/user/signup` | ❌ | Register a new user account |
| `POST` | `/api/user/login` | ❌ | Authenticate user & issue JWT token cookie |
| `POST` | `/api/user/send-mail` | ❌ | Send verification email |
| `POST` | `/api/user/forgot-password` | ❌ | Request password reset token / link via email |
| `POST` | `/api/user/reset-password` | ❌ | Reset password with token |
| `GET` | `/api/user/me` | ✅ | Fetch currently logged-in user profile |
| `PUT` | `/api/user/profile` | ✅ | Update profile details (Name, Monthly Budget, etc.) |
| `POST` | `/api/user/logout` | ✅ | Log out user & invalidate session |

### 💳 Expense & Analytics Routes (`/api/expense`)

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/expense` | ✅ | Add a new income or expense transaction |
| `GET` | `/api/expense` | ✅ | Get paginated transactions with search & filter params |
| `GET` | `/api/expense/stats` | ✅ | Fetch total balance, monthly totals, category breakdown & daily trends |
| `POST` | `/api/expense/ai-advisor` | ✅ | Request AI financial advice, health score & spending leaks analysis |
| `POST` | `/api/expense/scan-receipt` | ✅ | AI scan receipt image/file to extract transaction fields |
| `GET` | `/api/expense/export` | ✅ | Export user transactions as CSV dataset |
| `PUT` | `/api/expense/:id` | ✅ | Update an existing transaction by ID |
| `DELETE` | `/api/expense/:id` | ✅ | Delete a transaction by ID |

---

## 🛡️ License

This project is open-source and available under the [ISC License](LICENSE).