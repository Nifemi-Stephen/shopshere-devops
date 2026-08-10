# Payment Service

The Payment Service is responsible for managing payment records and the payment lifecycle within Shopverse. It provides APIs to create payments, retrieve payment information, update payment status, and perform soft deletion.

---

## Features

- Create a payment
- Retrieve all payments
- Retrieve a payment by ID
- Soft delete a payment
- Automatic payment reference generation
- Payment lifecycle management
- Input validation with Joi
- PostgreSQL database using Prisma ORM
- Docker support
- Health, readiness and version endpoints

---

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- Joi
- Docker

---

## Project Structure

```
src/
├── config/
├── controllers/
├── errors/
├── middlewares/
├── repositories/
├── routes/
├── services/
├── utils/
├── validations/
├── app.js
└── server.js
```

---

## Environment Variables

Create a `.env` file.

```env
PORT=3006

NODE_ENV=development

POSTGRES_USER=shopverse
POSTGRES_PASSWORD=shopverse
POSTGRES_DB=paymentdb

DATABASE_URL=postgresql://shopverse:shopverse@localhost:5437/paymentdb?schema=public

CORS_ORIGIN=http://localhost:5173
```

---

## Run Locally

Install dependencies:

```bash
npm install
```

Run Prisma migration:

```bash
npx prisma migrate dev
```

Start the service:

```bash
npm run dev
```

---

## Run with Docker

Build and start the service:

```bash
docker compose up --build
```

Stop the service:

```bash
docker compose down
```

---

## API Endpoints

### Infrastructure

| Method | Endpoint |
|---------|----------|
| GET | `/ping` |
| GET | `/api/health` |
| GET | `/api/ready` |
| GET | `/api/version` |

---

### Payments

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/payments` | Create payment |
| GET | `/api/payments` | Get all payments |
| GET | `/api/payments/:id` | Get payment by ID |
| DELETE | `/api/payments/:id` | Soft delete payment |

---

### Payment Lifecycle

| Method | Endpoint | Description |
|---------|----------|-------------|
| PATCH | `/api/payments/:id/process` | Process payment |
| PATCH | `/api/payments/:id/complete` | Complete payment |
| PATCH | `/api/payments/:id/fail` | Fail payment |
| PATCH | `/api/payments/:id/cancel` | Cancel payment |
| PATCH | `/api/payments/:id/refund` | Refund payment |

---

## Payment Lifecycle

```
PENDING
   │
   ├────────► FAILED
   │
   ├────────► CANCELLED
   │
   ▼
PROCESSING
   │
   ├────────► FAILED
   │
   ▼
COMPLETED
   │
   ▼
REFUNDED
```

The service validates status transitions and prevents invalid state changes.

---

## Health Check

The service exposes:

```
GET /api/health
```

This endpoint is used by Docker to determine whether the container is healthy.

---

## Future Improvements

- Payment gateway integration (Stripe, Paystack, Flutterwave)
- Webhook support
- Event-driven communication
- Retry mechanism for failed payments
- Audit logging

---

## License

This project is part of the Shopverse microservices learning project.