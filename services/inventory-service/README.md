# Inventory Service

The **Inventory Service** is responsible for managing product inventory within the Shopverse microservices platform. It tracks available stock, reserved stock, restocking operations, stock deductions, and maintains a complete inventory transaction history for auditing and traceability.

---

## Features

- Inventory CRUD operations
- Stock reservation
- Stock release
- Stock deduction
- Inventory restocking
- Inventory transaction history
- Request validation with Joi
- Prisma ORM
- PostgreSQL database
- Docker support
- Health, Ready and Version endpoints
- Production-ready multi-stage Docker build

---

# Architecture

```
Client
   │
   ▼
Routes
   │
   ▼
Validation Middleware
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Repository
   │
   ▼
Prisma ORM
   │
   ▼
PostgreSQL
```

The service follows a layered architecture that separates routing, validation, business logic, data access, and persistence.

---

# Project Structure

```
inventory-service/
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.js
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── errors/
│   ├── middlewares/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── validations/
│   ├── app.js
│   └── server.js
│
├── Dockerfile
├── compose.yaml
├── package.json
└── README.md
```

---

# Technologies

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- Joi
- Docker
- Docker Compose

---

# Environment Variables

Create a `.env` file.

```env
PORT=3003

NODE_ENV=development

POSTGRES_USER=shopverse
POSTGRES_PASSWORD=password
POSTGRES_DB=inventorydb

DATABASE_URL=postgresql://shopverse:password@localhost:5434/inventorydb?schema=public

CORS_ORIGIN=http://localhost:5173
```

---

# Installation

Install dependencies.

```bash
npm install
```

Generate Prisma Client.

```bash
npx prisma generate
```

Run database migrations.

```bash
npx prisma migrate dev
```

Seed the database (optional).

```bash
npm run seed
```

Start the service.

```bash
npm run dev
```

---

# Docker

Build the image.

```bash
docker compose build
```

Start the service.

```bash
docker compose up
```

Stop the service.

```bash
docker compose down
```

---

# API Endpoints

## Service

| Method | Endpoint |
|----------|-------------------------|
| GET | `/api/version` |
| GET | `/api/health` |
| GET | `/api/ready` |

---

## Inventory

| Method | Endpoint | Description |
|---------|-----------------------------|------------------------------|
| GET | `/api/inventory` | Get all inventory |
| GET | `/api/inventory/:productId` | Get inventory by product |
| POST | `/api/inventory` | Create inventory |
| PUT | `/api/inventory/:productId` | Update inventory |
| DELETE | `/api/inventory/:productId` | Soft delete inventory |

---

## Inventory Operations

| Method | Endpoint | Description |
|---------|----------------------------------------|--------------------------|
| POST | `/api/inventory/:productId/restock` | Increase stock |
| POST | `/api/inventory/:productId/reserve` | Reserve stock |
| POST | `/api/inventory/:productId/release` | Release reserved stock |
| POST | `/api/inventory/:productId/deduct` | Deduct stock |
| GET | `/api/inventory/:productId/transactions` | Transaction history |

---

# Validation

The service validates incoming requests using **Joi** before they reach the controller layer.

Validation includes:

- UUID validation
- Request body validation
- Positive stock quantities
- Required fields
- Business rule enforcement

---

# Health Endpoints

### Version

```
GET /api/version
```

Returns the running service version.

### Health

```
GET /api/health
```

Reports whether the service is healthy.

### Ready

```
GET /api/ready
```

Reports whether the service is ready to receive traffic.

---

# Docker Optimizations

The production Docker image includes:

- Multi-stage build
- Node Alpine base image
- Production dependencies only
- Prisma Client generation
- Non-root user
- Minimal runtime image
- Docker health check

---

# Future Improvements

- Event-driven inventory updates
- Redis inventory caching
- Message broker integration
- Distributed transaction support
- Prometheus metrics
- OpenTelemetry tracing

---

# License

MIT