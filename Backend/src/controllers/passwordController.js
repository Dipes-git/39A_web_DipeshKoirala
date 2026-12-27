import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import { validateForgot, validateReset } from "../utils/validator.js";
import { findByEmail } from "../models/userModel.js";
import {
  createResetToken,
  consumeToken,
} from "../models/passwordResetModel.js";
import { sendMail } from "../utils/mailer.js";
import { resetPasswordEmail } from "../utils/emailTemplates.js";
const TOKEN_MINUTES = Number(process.env.RESET_TOKEN_MINUTES || 30);
const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");
export async function forgotPassword(req, res) {
  const error = validateForgot(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const email = req.body.email.trim().toLowerCase();
  const user = await findByEmail(email);
  if (user) {
    const token = crypto.randomBytes(32).toString("hex");
    await createResetToken(user.id, hashToken(token), TOKEN_MINUTES);
    const link = `${process.env.CLIENT_URL}/reset-password?token=${token}`;
    const { text, html } = resetPasswordEmail(link, TOKEN_MINUTES);
    sendMail({
      to: user.email,
      subject: "Reset your CampusHub password",
      text,
      html,
    }).catch((err) =>
      console.error("Could not send reset email:", err.message),
    );
  }
  res.json({
    message: "If that email is registered, a reset link has been sent.",
  });
}
export async function resetPassword(req, res) {
  const error = validateReset(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const done = await consumeToken(hashToken(req.body.token), passwordHash);
  if (!done) {
    throw new AppError("Reset link is invalid or has expired", 400);
  }
  res.json({ message: "Password updated. You can log in now." });
}
