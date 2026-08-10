import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import prisma from "./config/prisma.js";

const PORT = process.env.PORT || 3006;

async function startServer() {
    try {
        await prisma.$connect();

        console.log("✅ Database connected.");

        app.listen(PORT, () => {
            console.log(
                `🚀 Payment Service running on port ${PORT}`
            );
        });
    } catch (error) {
        console.error("❌ Failed to start Payment Service.");
        console.error(error.message);

        process.exit(1);
    }
}

startServer();