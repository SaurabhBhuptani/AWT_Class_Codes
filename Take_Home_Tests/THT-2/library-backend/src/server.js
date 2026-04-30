require('dotenv').config();

const app = require('./app');
const logger = require('./infrastructure/logger/logger');
const { ensureDb } = require('./infrastructure/data/dataStore');

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  try {
    await ensureDb();
    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    logger.error('Failed to start server', { error: error.message, stack: error.stack });
    process.exit(1);
  }
}

process.on('uncaughtException', (error) => {
  logger.error('Uncaught exception', { error: error.message, stack: error.stack });
});

process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled rejection', { reason });
});

bootstrap();
