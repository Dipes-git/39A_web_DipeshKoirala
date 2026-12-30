import "dotenv/config";
import path from "node:path";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoute.js";
import courseRoutes from "./routes/courseRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import { protect } from "./middleware/authMiddleware.js";
import { logger } from "./middleware/logger.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { UPLOADS_ROOT } from "./config/path.js";
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(logger);
app.get("/", (req, res) => {
  res.send("Backend says hello");
});
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Server is healthy" });
});
app.use(
  "/uploads/avatars",
  express.static(path.join(UPLOADS_ROOT, "avatars"), { maxAge: "7d" }),
);
app.use("/api/auth", authRoutes);
app.use("/api/students", protect, studentRoutes);

app.use("/api/courses", protect, courseRoutes);
app.use("/api/profile", protect, profileRoutes);
app.get("/api/private", protect, (req, res) => {
  res.json({ message: "Only logged in users can see this" });
});
app.use(notFound);
app.use(errorHandler);
export default app;
