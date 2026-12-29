const express = require('express');
const { rateLimit } = require('express-rate-limit');
const { signup, login, getMe, forgotPassword, resetPassword } = require('../controllers/authController');
const verifyToken = require('../middleware/auth');

const router = express.Router();
const resetLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { success: false, message: 'Too many password reset attempts. Please try again later.' },
});

router.post('/signup', signup);
router.post('/login', login);
router.post('/forgot-password', resetLimiter, forgotPassword);
router.post('/reset-password', resetLimiter, resetPassword);
router.get('/me', verifyToken, getMe);

module.exports = router;
