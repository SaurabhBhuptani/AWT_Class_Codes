const { logger } = require('../../infrastructure/logging/logger');

function errorHandler(err, req, res, next) {
  logger.error(err.stack || err.message || String(err));
  const status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  res.status(status).json({
    success: false,
    message: err.message || 'Server error',
  });
}

module.exports = { errorHandler };
