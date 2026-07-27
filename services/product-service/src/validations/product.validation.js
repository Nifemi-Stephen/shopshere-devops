const Joi = require("joi");

const createProductSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(3)
        .max(255)
        .required(),

    slug: Joi.string()
        .trim()
        .lowercase()
        .min(3)
        .max(255)
        .required(),

    description: Joi.string()
        .allow("")
        .optional(),

    sku: Joi.string()
        .trim()
        .max(100)
        .required(),

    price: Joi.number()
        .positive()
        .precision(2)
        .required(),

    imageUrl: Joi.string()
        .uri()
        .allow(null, "")
        .optional(),

    status: Joi.string()
        .valid("DRAFT", "ACTIVE", "INACTIVE")
        .optional(),

    categoryId: Joi.string()
        .guid({
            version: [
                "uuidv4",
                "uuidv5",
            ],
        })
        .required(),
});

const updateProductSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(3)
        .max(255),

    slug: Joi.string()
        .trim()
        .lowercase()
        .min(3)
        .max(255),

    description: Joi.string()
        .allow(""),

    sku: Joi.string()
        .trim()
        .max(100),

    price: Joi.number()
        .positive()
        .precision(2),

    imageUrl: Joi.string()
        .uri()
        .allow(null, ""),

    status: Joi.string()
        .valid("DRAFT", "ACTIVE", "INACTIVE"),

    categoryId: Joi.string().guid({
        version: [
            "uuidv4",
            "uuidv5",
        ],
    }),
}).min(1);

module.exports = {
    createProductSchema,
    updateProductSchema,
};