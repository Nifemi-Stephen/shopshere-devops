import BadRequestError from "../errors/BadRequestError.js";

const validate = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true,
        });

        if (error) {
            return next(
                new BadRequestError(
                    error.details
                        .map((detail) => detail.message)
                        .join(", ")
                )
            );
        }

        next();
    };
};

export default validate;