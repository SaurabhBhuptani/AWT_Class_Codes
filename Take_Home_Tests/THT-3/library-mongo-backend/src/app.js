const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const logger = require("./config/logger");
const createContainer = require("./container");
const { requestLogger } = require("./presentation/middleware/requestLogger");
const notFound = require("./presentation/middleware/notFound");
const errorHandler = require("./presentation/middleware/errorHandler");

function createApp() {
  const app = express();
  const container = createContainer();

  app.use(helmet());
  app.use(cors({
    origin: process.env.CORS_ORIGIN === "*" ? true : (process.env.CORS_ORIGIN || "http://localhost:5173"),
    credentials: true,
  }));
  app.use(express.json({ limit: "1mb" }));
  app.use(requestLogger(logger));

  app.get("/api/health", (req, res) => {
    res.json({
      success: true,
      message: "Library backend is running",
      timestamp: new Date().toISOString(),
    });
  });

  app.use("/api/auth", require("./presentation/routes/authRoutes")(container));
  app.use("/api/books", require("./presentation/routes/bookRoutes")(container));
  app.use("/api/users", require("./presentation/routes/userRoutes")(container));
  app.use("/api/transactions", require("./presentation/routes/transactionRoutes")(container));
  app.use("/api/reports", require("./presentation/routes/reportRoutes")(container));

  app.use(notFound);
  app.use(errorHandler(logger));

  return app;
}

module.exports = createApp;
