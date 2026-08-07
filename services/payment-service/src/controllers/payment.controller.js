import paymentService from "../services/payment.service.js";

class PaymentController {

    async create(req, res, next) {
        try {
            const payment =
                await paymentService.createPayment(req.body);

            res.status(201).json({
                success: true,
                data: payment,
            });

        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {

        try {

            const payments =
                await paymentService.getPayments();

            res.json({
                success: true,
                data: payments,
            });

        } catch (error) {
            next(error);
        }

    }
    async getOne(req, res, next) {

        try {

            const payment =
                await paymentService.getPayment(
                    req.params.id
                );

            res.json({
                success: true,
                data: payment,
            });

        } catch (error) {
            next(error);
        }

    }
    async delete(req, res, next) {

        try {

            await paymentService.deletePayment(
                req.params.id
            );

            res.json({
                success: true,
                message: "Payment deleted successfully.",
            });

        } catch (error) {
            next(error);
        }

    }
    async process(req, res, next) {
        try {

            const payment =
                await paymentService.updatePaymentStatus(
                    req.params.id,
                    "PROCESSING"
                );

            res.json({
                success: true,
                data: payment,
            });

        } catch (error) {
            next(error);
        }
    }

    async complete(req, res, next) {
        try {

            const payment =
                await paymentService.updatePaymentStatus(
                    req.params.id,
                    "COMPLETED"
                );

            res.json({
                success: true,
                data: payment,
            });

        } catch (error) {
            next(error);
        }
    }

    async fail(req, res, next) {
        try {

            const payment =
                await paymentService.updatePaymentStatus(
                    req.params.id,
                    "FAILED"
                );

            res.json({
                success: true,
                data: payment,
            });

        } catch (error) {
            next(error);
        }
    }

    async cancel(req, res, next) {
        try {

            const payment =
                await paymentService.updatePaymentStatus(
                    req.params.id,
                    "CANCELLED"
                );

            res.json({
                success: true,
                data: payment,
            });

        } catch (error) {
            next(error);
        }
    }

    async refund(req, res, next) {
        try {

            const payment =
                await paymentService.updatePaymentStatus(
                    req.params.id,
                    "REFUNDED"
                );

            res.json({
                success: true,
                data: payment,
            });

        } catch (error) {
            next(error);
        }
    }
}

export default new PaymentController();