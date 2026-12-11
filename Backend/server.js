import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import studentsRoutes from "./src/routes/studentRoute.js";
import authRoutes from "./src/routes/authRoutes.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";
import { validateAuthConfiguration } from "./src/utils/token.js";
import pool from "./src/config/db.js";
import {protect} from "./src/middleware/authMiddleware.js";
import cors from "cors";

const app = express();

const PORT = Number(process.env.PORT) || 8000;

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
})
);
app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.get("/", (req, res) => {
  res.send("backend says hello");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

// app.use("/api/students", studentsRoutes);
app.use("/api/students",protect, studentsRoutes);
app.use("/api/auth", authRoutes);

app.get("/api/about", (req, res) => {
  res.json({
    project: "class",
    version: "v1.1.0",
  });
});

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    validateAuthConfiguration();
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server started on ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    await pool.end();
    process.exitCode = 1;
  }
}

start();