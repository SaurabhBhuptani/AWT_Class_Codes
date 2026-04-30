const express = require("express");
const cors = require("cors");
const blogRoutes = require("./routes/blogRoutes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Blog API is running",
  });
});

app.use("/api/blogs", blogRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;