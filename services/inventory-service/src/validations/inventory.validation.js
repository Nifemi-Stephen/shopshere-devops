import Joi from "joi";

export const productIdParamSchema = Joi.object({
    productId: Joi.string().uuid().required(),
});

export const createInventorySchema = Joi.object({
    productId: Joi.string().uuid().required(),

    quantity: Joi.number()
        .integer()
        .min(0)
        .required(),

    reservedQuantity: Joi.number()
        .integer()
        .min(0)
        .default(0),

    reorderLevel: Joi.number()
        .integer()
        .min(0)
        .required(),
});

export const updateInventorySchema = Joi.object({
    quantity: Joi.number()
        .integer()
        .min(0),

    reservedQuantity: Joi.number()
        .integer()
        .min(0),

    reorderLevel: Joi.number()
        .integer()
        .min(0),
}).min(1);

export const stockOperationSchema = Joi.object({
    quantity: Joi.number()
        .integer()
        .positive()
        .required(),

    reference: Joi.string()
        .trim()
        .max(255)
        .optional(),
});