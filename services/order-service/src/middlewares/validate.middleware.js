import ValidationError from "../errors/ValidationError.js";

function validate(schema) {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true,
        });

        if (error) {
            return next(
                new ValidationError(
                    error.details.map((detail) => detail.message).join(", ")
                )
            );
        }

        next();
    };
}

export default validate;