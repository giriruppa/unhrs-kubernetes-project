// Defines the URL paths for authentication

const express = require('express');
const router = express.Router();
const { register, login, getProfile } = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const rateLimit = require('express-rate-limit');

// Rate limiter: max 10 login attempts per 15 minutes per IP
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 10,
  message: {
    success: false,
    message: 'Too many login attempts. Try again in 15 minutes.'
  }
});

// Public routes (no login required)
router.post('/register', register);
router.post('/login', loginLimiter, login);

// Protected routes (must be logged in)
router.get('/profile', authenticate, getProfile);

module.exports = router;