import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { getRedisClient } from "./config/redis.js";

const PORT = process.env.PORT || 3005;

async function startServer() {
    try {
        const redis = getRedisClient();

        await redis.ping();

        console.log("✅ Redis connection verified.");

        app.listen(PORT, () => {
            console.log(`🚀 Cart Service running on port ${PORT}`);
        });

    } catch (error) {
        console.error("❌ Failed to start Cart Service.");
        console.error(error.message);
        process.exit(1);
    }
}

startServer();