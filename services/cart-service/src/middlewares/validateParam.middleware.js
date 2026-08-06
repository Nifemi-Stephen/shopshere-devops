import BadRequestError from "../errors/BadRequestError.js";

const validateParam = (...params) => {
    return (req, res, next) => {
        for (const param of params) {
            const value = req.params[param];

            if (!value || value.trim() === "") {
                return next(
                    new BadRequestError(`${param} is required.`)
                );
            }
        }

        next();
    };
};

export default validateParam;