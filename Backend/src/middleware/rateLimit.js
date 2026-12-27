import { rateLimit } from "express-rate-limit";
export function createLimiter(limit) {
  return rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { message: "Too many attempts, try again in a few minutes" },
  });
}
const LIMIT = Number(process.env.RESET_RATE_LIMIT || 5);
export const forgotLimiter = createLimiter(LIMIT);
export const resetLimiter = createLimiter(LIMIT);
