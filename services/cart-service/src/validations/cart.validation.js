import Joi from "joi";

export const addItemSchema = Joi.object({
    productId: Joi.string().required(),

    name: Joi.string()
        .trim()
        .min(2)
        .max(255)
        .required(),

    price: Joi.number()
        .positive()
        .required(),

    quantity: Joi.number()
        .integer()
        .min(1)
        .required(),
});

export const updateQuantitySchema = Joi.object({
    quantity: Joi.number()
        .integer()
        .min(1)
        .required(),
});