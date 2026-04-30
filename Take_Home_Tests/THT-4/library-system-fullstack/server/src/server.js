require('dotenv').config();
const { connectDatabase } = require('./infrastructure/database/connect');
const { createApp } = require('./app');
const { logger } = require('./infrastructure/logging/logger');

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectDatabase();
    const app = createApp();
    app.listen(PORT, () => {
      logger.info(`Server started on port ${PORT}`);
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    logger.error(`Failed to start server: ${error.message}`);
    process.exit(1);
  }
})();
