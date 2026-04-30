require("dotenv").config();
const createApp = require("./app");
const connectDB = require("./infrastructure/config/db");
const logger = require("./config/logger");

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  try {
    await connectDB();
    const app = createApp();
    app.listen(PORT, () => {
      logger.info(`Server started on port ${PORT}`);
    });
  } catch (error) {
    logger.error(`Bootstrap failed: ${error.message}`, { stack: error.stack });
    process.exit(1);
  }
}

bootstrap();
