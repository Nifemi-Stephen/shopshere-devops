import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";

import routes from "./routes/index.js";
import errorHandler from "./middlewares/error.middleware.js";
import ApiResponse from "./utils/apiResponse.js";

const app = express();
app.get("/ping", (req, res) => {
    res.send("pong");
});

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
    return ApiResponse.error(res, 404, "Route not found.");
});

// Global Error Handler
app.use(errorHandler);

export default app;