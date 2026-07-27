# Product Service

The Product Service is responsible for managing products and categories within the Shopverse microservices platform.

It provides RESTful APIs for creating, retrieving, updating, and soft deleting products while maintaining category relationships using PostgreSQL and Prisma ORM.

---

## Features

- Product CRUD operations
- Category management
- Soft delete support
- Request validation
- PostgreSQL integration
- Prisma ORM
- Docker support
- Health and readiness endpoints
- Version endpoint

---

## Tech Stack

- Node.js
- Express.js
- PostgreSQL 17
- Prisma ORM
- Docker
- Joi
- Jest

---

## Project Structure

```text
src/
├── config/
├── controllers/
├── middleware/
├── repositories/
├── routes/
├── services/
├── validations/
├── app.js
└── server.js

prisma/
├── migrations/
├── schema.prisma
└── seed.js
```

---

## Environment Variables

Create a `.env` file.

```env
PORT=3002
NODE_ENV=development

POSTGRES_USER=shopverse
POSTGRES_PASSWORD=#string
POSTGRES_DB=productdb

DATABASE_URL=postgresql://shopverse:password@localhost:5433/productdb?schema=public

CORS_ORIGIN=http://localhost:5173
```

---

## Running Locally

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

---

## Docker

Build and start the service

```bash
docker compose up --build
```

Stop containers

```bash
docker compose down
```

---

## Database

Create migrations

```bash
npx prisma migrate dev --name <migration_name>
```

Deploy existing migrations

```bash
npx prisma migrate deploy
```

Generate Prisma Client

```bash
npx prisma generate
```

Open Prisma Studio

```bash
npx prisma studio
```

Seed the database

```bash
npx prisma db seed
```

---

## API Endpoints

### System

| Method | Endpoint |
|---------|----------|
| GET | `/api/version` |
| GET | `/api/health` |
| GET | `/api/ready` |

### Products

| Method | Endpoint |
|---------|----------|
| GET | `/api/products` |
| GET | `/api/products/:id` |
| GET | `/api/products/slug/:slug` |
| POST | `/api/products` |
| PUT | `/api/products/:id` |
| DELETE | `/api/products/:id` |

---

## Testing

Run all tests

```bash
npm test
```

---

## Docker Networking

The Product Service communicates with PostgreSQL over Docker's internal network.

Inside Docker:

```
product-postgres:5432
```

Outside Docker (local development):

```
localhost:5433
```

This separation allows the same application to run locally and inside containers without changing application code.

---

## Health Checks

The service exposes standard operational endpoints.

| Endpoint | Purpose |
|----------|---------|
| `/api/version` | Service version information |
| `/api/health` | Liveness check |
| `/api/ready` | Readiness check |

These endpoints are intended for Docker, Kubernetes, load balancers, and monitoring systems.

---

## Development Workflow

1. Update Prisma schema
2. Create migration
3. Generate Prisma Client
4. Implement repository
5. Implement service
6. Implement controller
7. Implement routes
8. Add validation
9. Write tests
10. Build Docker image
11. Verify container health

---

## Architecture Decisions

- Repository → Service → Controller pattern for separation of concerns.
- PostgreSQL as the service-owned database.
- Prisma ORM for type-safe database access.
- Soft deletes preserve historical data.
- Multi-stage Docker builds reduce image size and improve security.
- Health and readiness endpoints support container orchestration.
- Docker Compose manages local multi-container development.

## License

MIT