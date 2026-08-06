import NotFoundError from "../errors/NotFoundError.js";

const notFoundMiddleware = (req, res, next) => {
    next(new NotFoundError("Route"));
};

export default notFoundMiddleware;