const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");

const routes = require("./routes");
const errorHandler = require("./middlewares/error.middleware");
const ApiResponse = require("./utils/apiResponse");

const app = express();

// Security
app.use(helmet());

// CORS
app.use(
    cors({
        origin: process.env.CORS_ORIGIN,
        credentials: true,
    })
);

// Logging
app.use(morgan("dev"));

// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", routes);

// 404 Handler
app.use((req, res) => {
    return ApiResponse.error(
        res,
        404,
        "Route not found."
    );
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;