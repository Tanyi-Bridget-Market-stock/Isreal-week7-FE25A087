const express = require("express");
const { AppError } = require("./errors");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
      res.json({
            message: "Welcome to MarketStock API",
              });
              });

              // Central error handler
              app.use((err, req, res, _next) => {
                  const statusCode = err instanceof AppError ? err.statusCode : 500;

                    res.status(statusCode).json({
                            error: err.message || "Internal server error",
                              });
                              });

                              module.exports = app;
