import rateLimit from 'express-rate-limit';

export const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // max 5 contact submissions per IP per window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many messages sent from this connection. Please wait 15 minutes or email directly.',
  },
});
