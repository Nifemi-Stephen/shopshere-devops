import Joi from "joi";

const createOrderSchema = Joi.object({
    customerId: Joi.string()
        .guid({
            version: ["uuidv4", "uuidv5"],
        })
        .required(),

    items: Joi.array()
        .items(
            Joi.object({
                productId: Joi.string()
                    .guid({
                        version: ["uuidv4", "uuidv5"],
                    })
                    .required(),

                productName: Joi.string()
                    .trim()
                    .min(2)
                    .max(255)
                    .required(),

                unitPrice: Joi.number()
                    .positive()
                    .precision(2)
                    .required(),

                quantity: Joi.number()
                    .integer()
                    .positive()
                    .required(),
            })
        )
        .min(1)
        .required(),
});

export {
    createOrderSchema,
};