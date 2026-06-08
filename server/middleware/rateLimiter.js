import rateLimit from 'express-rate-limit'

export const submitLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3,
  message: { message: 'Too many submissions. Try again later.' }
})