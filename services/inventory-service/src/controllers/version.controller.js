const version = (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            service: "inventory-service",
            version: "1.0.0",
        },
    });
};

const health = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Service is healthy.",
    });
};

const ready = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Service is ready.",
    });
};

export {
    version,
    health,
    ready,
};