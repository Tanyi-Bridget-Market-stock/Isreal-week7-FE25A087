const express = require("express");
const { AppError, NotFoundError } = require("./errors");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Welcome to MarketStock API" });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use((req, res, next) => {
  next(new NotFoundError(`Route not found: ${req.method} ${req.originalUrl}`));
});

app.use((err, req, res, _next) => {
  // Fix: Express errors such as malformed JSON use err.status, not statusCode
  const statusCode =
    err instanceof AppError ? err.statusCode : err.status || 500;

  const message =
    statusCode >= 500 ? "Internal server error" : err.message;

  res.status(statusCode).json({ error: message });
});

module.exports = app;
