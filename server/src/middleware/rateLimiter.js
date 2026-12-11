import { rateLimit } from "express-rate-limit";

/**
 * General API rate limiter across all endpoints.
 */
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    error: "Too many requests. Please try again in a few minutes.",
  },
});

/**
 * Stricter rate limiter specifically for contact form submissions.
 */
export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    error:
      "You have sent several messages recently. Please wait 15 minutes before sending another.",
  },
});
