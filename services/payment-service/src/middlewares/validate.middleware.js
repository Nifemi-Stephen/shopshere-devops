import ValidationError from "../errors/ValidationError.js";

const validate = (schema, property = "body") => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req[property], {
            abortEarly: false,
            stripUnknown: true,
        });

        if (error) {
            return next(
                new ValidationError(
                    error.details
                        .map((detail) => detail.message)
                        .join(", ")
                )
            );
        }

        req[property] = value;

        next();
    };
};

export default validate;