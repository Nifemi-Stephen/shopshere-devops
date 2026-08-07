import AppError from "../errors/AppError.js";
import ApiResponse from "../utils/ApiResponse.js";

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

export default errorHandler;