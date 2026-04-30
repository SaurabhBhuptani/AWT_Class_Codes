const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const { morganStream } = require('./infrastructure/logging/logger');
const { sanitizeRequest } = require('./presentation/middleware/sanitize');
const { notFound } = require('./presentation/middleware/notFound');
const { errorHandler } = require('./presentation/middleware/errorHandler');
const { authRoutes } = require('./presentation/routes/authRoutes');
const { bookRoutes } = require('./presentation/routes/bookRoutes');
const { userRoutes } = require('./presentation/routes/userRoutes');
const { transactionRoutes } = require('./presentation/routes/transactionRoutes');
const { reportRoutes } = require('./presentation/routes/reportRoutes');
const { logRoutes } = require('./presentation/routes/logRoutes');

function createApp() {
  const app = express();
  const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);

  app.use(helmet());
  app.use(cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }));

  app.use(express.json({ limit: '1mb' }));
  app.use(cookieParser());
  app.use(sanitizeRequest);

  app.use(morgan('combined', { stream: morganStream }));
  app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false,
  }));

  app.get('/api/health', (req, res) => {
    res.json({ success: true, message: 'API running' });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/books', bookRoutes);
  app.use('/api/users', userRoutes);
  app.use('/api/transactions', transactionRoutes);
  app.use('/api/reports', reportRoutes);
  app.use('/api/logs', logRoutes);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}

module.exports = { createApp };
