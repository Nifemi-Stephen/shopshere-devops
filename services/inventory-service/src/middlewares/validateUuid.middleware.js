import Joi from "joi";
import ValidationError from "../errors/ValidationError.js";

function validateUuid(paramName = "id") {
    return (req, res, next) => {
        const schema = Joi.string()
            .guid({
                version: ["uuidv4", "uuidv5"],
            })
            .required();

        const { error } = schema.validate(req.params[paramName]);

        if (error) {
            return next(
                new ValidationError(
                    `Invalid ${paramName}. A valid UUID is required.`
                )
            );
        }

        next();
    };
}

export default validateUuid;