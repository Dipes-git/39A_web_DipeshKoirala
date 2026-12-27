import { Router } from "express";
import {
  forgotPassword,
  resetPassword,
} from "../controllers/passwordController.js";
import { forgotLimiter, resetLimiter } from "../middleware/rateLimit.js";
import {
  login,
  logout,
  me,
  register,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protect, me);
router.post("/forgot-password", forgotLimiter, forgotPassword);
router.post("/reset-password", resetLimiter, resetPassword);

export default router;
