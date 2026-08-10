import paymentRepository from "../repositories/payment.repository.js";

import NotFoundError from "../errors/NotFoundError.js";
import BadRequestError from "../errors/BadRequestError.js";

class PaymentService {

    generatePaymentReference() {
        const date = new Date();

        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, "0");
        const dd = String(date.getDate()).padStart(2, "0");

        const random = Math.random()
            .toString(36)
            .substring(2, 8)
            .toUpperCase();

        return `PAY-${yyyy}${mm}${dd}-${random}`;
    }

    isValidStatusTransition(currentStatus, newStatus) {

        const transitions = {
            PENDING: ["PROCESSING", "FAILED", "CANCELLED"],

            PROCESSING: ["COMPLETED", "FAILED"],

            COMPLETED: ["REFUNDED"],

            FAILED: [],

            CANCELLED: [],

            REFUNDED: []
        };

        return transitions[currentStatus]?.includes(newStatus);

    }

    async createPayment(payload) {
        const {
            orderId,
            customerId,
            amount,
            currency,
        } = payload;

        const paymentReference =
            this.generatePaymentReference();

        return paymentRepository.create({
            paymentReference,
            orderId,
            customerId,
            amount,
            currency,
        });
    }

    async getPayments() {
        return paymentRepository.findAll();
    }

    async getPayment(id) {

        const payment = await paymentRepository.findById(id);

        if (!payment) {
            throw new NotFoundError("Payment");
        }

        return payment;
    }

    async updatePaymentStatus(id, newStatus) {

        const payment = await paymentRepository.findById(id);

        if (!payment) {
            throw new NotFoundError("Payment");
        }

        if (
            !this.isValidStatusTransition(
                payment.status,
                newStatus
            )
        ) {
            throw new BadRequestError(
                `Cannot change payment status from ${payment.status} to ${newStatus}.`
            );
        }

        return paymentRepository.updateStatus(
            id,
            newStatus
        );
    }
    async deletePayment(id) {

        const payment = await paymentRepository.findById(id);

        if (!payment) {
            throw new NotFoundError("Payment");
        }

        return paymentRepository.softDelete(id);
    }
}


export default new PaymentService();