import Joi from "joi";

export const createPaymentSchema = Joi.object({
    orderId: Joi.string().uuid().required(),

    customerId: Joi.string().uuid().required(),

    amount: Joi.number()
        .positive()
        .precision(2)
        .required(),

    currency: Joi.string()
        .length(3)
        .uppercase()
        .default("NGN"),
});

export const paymentIdSchema = Joi.object({
    id: Joi.string().uuid().required(),
});