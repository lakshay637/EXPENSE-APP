import express from 'express';
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import morgan from "morgan";
import userRouter from "./user/user.routes.js";
import expenseRouter from "./expense/expense.routes.js";
import { connectDB } from "./db.js";

dotenv.config();

const app = express();

// Middleware to ensure DB connection attempt before handling API routes
app.use(async (req, res, next) => {
  try {
    await Promise.race([
      connectDB(),
      new Promise((res) => setTimeout(res, 3000)),
    ]);
  } catch (e) {
    console.warn("DB connection middleware warning:", e.message);
  }
  next();
});

const allowedOrigins = [
  ...(process.env.DOMAIN ? [process.env.DOMAIN] : []),
  ...(process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(",") : []),
]
  .map((o) => o.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(cookieParser());
app.use(cors({
  origin: (origin, callback) => {
    const cleanOrigin = origin ? origin.replace(/\/+$/, "") : "";
    const isAllowed =
      !cleanOrigin ||
      cleanOrigin.startsWith("http://localhost:") ||
      cleanOrigin.startsWith("http://127.0.0.1:") ||
      cleanOrigin.endsWith(".vercel.app") ||
      allowedOrigins.includes(cleanOrigin);

    if (isAllowed) {
      callback(null, true);
    } else {
      callback(null, false);
    }
  },
  credentials: true
}));

app.use(morgan('dev'));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: false }));

app.get("/", (req, res) => {
  res.send("Expense Tracker API Server Running!");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

app.use("/api/user", userRouter);
app.use("/api/expense", expenseRouter);

export default app;
