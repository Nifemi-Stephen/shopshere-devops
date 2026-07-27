const AppError = require("../errors/AppError");
const ApiResponse = require("../utils/apiResponse");

function errorHandler(err, req, res, next) {
    if (err instanceof AppError) {
        return ApiResponse.error(
            res,
            err.statusCode,
            err.message
        );
    }

    console.error(err);

    return ApiResponse.error(
        res,
        500,
        "Internal Server Error"
    );
}

module.exports = errorHandler;