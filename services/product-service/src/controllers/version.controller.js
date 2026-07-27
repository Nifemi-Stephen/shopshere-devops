const prisma = require("../config/prisma");

const version = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Product Service version retrieved successfully.",
        data: {
            service: "product-service",
            version: "1.0.0",
            environment: process.env.NODE_ENV,
        },
    });
};

const health = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Product Service is healthy.",
        data: {
            status: "UP",
        },
    });
};

const ready = async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;

        res.status(200).json({
            success: true,
            message: "Product Service is ready.",
            data: {
                database: "CONNECTED",
            },
        });
    } catch (error) {
        res.status(503).json({
            success: false,
            message: "Product Service is not ready.",
            errors: [
                {
                    database: "DISCONNECTED",
                },
            ],
        });
    }
};

module.exports = {
    version,
    health,
    ready,
};