import express from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import morgan from "morgan";

import routes from "./routes/index.js";

import notFoundMiddleware from "./middlewares/notFound.middleware.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

app.use(helmet());

app.use(
    cors({
        origin: process.env.CORS_ORIGIN,
    })
);

app.use(compression());

app.use(morgan("dev"));

app.use(express.json());

app.get("/ping", (req, res) => {
    res.send("pong");
});

app.use("/api", routes);

app.use(notFoundMiddleware);

app.use(errorMiddleware);

export default app;;