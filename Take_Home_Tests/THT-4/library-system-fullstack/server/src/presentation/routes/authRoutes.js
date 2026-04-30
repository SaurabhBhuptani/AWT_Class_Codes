const express = require('express');
const { register, login, refresh, logout, me } = require('../controllers/authController');
const { registerValidator, loginValidator } = require('../validators/authValidators');
const { validateRequest } = require('../middleware/validate');
const { authMiddleware } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiters');

const authRoutes = express.Router();

authRoutes.post('/register', authLimiter, registerValidator, validateRequest, register);
authRoutes.post('/login', authLimiter, loginValidator, validateRequest, login);
authRoutes.post('/refresh', refresh);
authRoutes.post('/logout', logout);
authRoutes.get('/me', authMiddleware, me);

module.exports = { authRoutes };
