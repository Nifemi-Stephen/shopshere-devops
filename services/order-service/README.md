# Shopverse Order Service

The Order Service is responsible for managing customer orders within the Shopverse microservices platform.

It provides APIs for creating orders, retrieving orders, managing the complete order lifecycle, and soft deleting orders. The service is built using Node.js, Express, Prisma ORM, PostgreSQL, and Docker.

---

# Features

- Create new orders
- Retrieve all orders
- Retrieve a single order
- Soft delete orders
- Order status lifecycle management
- UUID validation
- Global error handling
- Request validation
- Health, Ready, and Version endpoints
- Docker support
- PostgreSQL persistence
- Prisma ORM
- Production-ready containerization

---

# Technology Stack

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- Docker
- Docker Compose
- Joi Validation

---

# Project Structure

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

prisma/
├── migrations/
└── schema.prisma
```

---

# Environment Variables

Create a `.env` file.

```env
PORT=3004

NODE_ENV=development

POSTGRES_USER=shopverse
POSTGRES_PASSWORD=password
POSTGRES_DB=orderdb

DATABASE_URL=postgresql://shopverse:password@localhost:5435/orderdb?schema=public

CORS_ORIGIN=http://localhost:5173
```

---

# Running Locally

Install dependencies

```bash
npm install
```

Run database migrations

```bash
npx prisma migrate dev
```

Generate Prisma Client

```bash
npx prisma generate
```

Start the application

```bash
npm run dev
```

---

# Running with Docker

Build and start the service

```bash
docker compose up --build -d
```

View logs

```bash
docker compose logs -f order-service
```

Stop containers

```bash
docker compose down
```

---

# Health Endpoints

| Endpoint | Description |
|----------|-------------|
| GET /api/health | Health check |
| GET /api/ready | Readiness check |
| GET /api/version | Service version |

---

# API Endpoints

## Orders

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/orders` | Create order |
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/{id}` | Get order |
| DELETE | `/api/orders/{id}` | Soft delete order |

---

## Order Lifecycle

| Method | Endpoint |
|---------|----------|
| PATCH | `/api/orders/{id}/confirm` |
| PATCH | `/api/orders/{id}/pay` |
| PATCH | `/api/orders/{id}/refund` |
| PATCH | `/api/orders/{id}/ship` |
| PATCH | `/api/orders/{id}/deliver` |
| PATCH | `/api/orders/{id}/cancel` |

---

# Order Lifecycle

```
                CREATE
                   │
                   ▼
               PENDING
              /       \
             ▼         ▼
      CONFIRMED   CANCELLED
           │
           ▼
         PAID
        /    \
       ▼      ▼
REFUNDED   SHIPPED
                │
                ▼
           DELIVERED
```

Only valid status transitions are allowed.

---

# Architecture

The service follows a layered architecture.

```
Request
   │
   ▼
Routes
   │
   ▼
Controllers
   │
   ▼
Services
   │
   ▼
Repositories
   │
   ▼
Prisma ORM
   │
   ▼
PostgreSQL
```

Responsibilities are separated as follows:

- **Controllers** handle HTTP requests and responses.
- **Services** implement business logic.
- **Repositories** interact with the database.
- **Prisma** provides database access.
- **PostgreSQL** stores persistent data.

---

# Future Integrations

The Order Service is designed to integrate with:

- Product Service
- Inventory Service
- Payment Service
- Notification Service
- API Gateway

These integrations will be added in future sprints without changing the public API.

---

# License

This project is part of the Shopverse microservices learning project.