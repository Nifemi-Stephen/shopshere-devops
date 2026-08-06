# 🛒 Cart Service

The Cart Service is responsible for managing shopping carts in the Shopverse microservices application.

It allows users to add products to a cart, update quantities, remove items, clear the cart, and retrieve a checkout summary.

Unlike the other services in Shopverse, the Cart Service uses **Redis** instead of PostgreSQL because shopping carts contain temporary data that needs to be accessed very quickly.

---

## 🚀 Features

- Add items to a cart
- View a user's cart
- Update item quantity
- Remove items from a cart
- Clear the entire cart
- Retrieve a checkout summary
- Automatic cart expiration using Redis TTL
- Request validation with Joi
- Health, readiness and version endpoints
- Docker support with Docker Compose

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- Redis
- ioredis
- Joi
- Docker
- Docker Compose

---

## 📁 Project Structure

```text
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

## ⚙️ Environment Variables

Create a `.env` file with the following values:

```env
PORT=3005

NODE_ENV=development

REDIS_HOST=localhost
REDIS_PORT=6379

CORS_ORIGIN=http://localhost:5173

CART_TTL=172800
```

---

## ▶️ Running Locally

Install dependencies:

```bash
npm install
```

Start the service:

```bash
npm run dev
```

---

## 🐳 Running with Docker

Build and start the Cart Service:

```bash
docker compose up --build -d cart-service
```

View logs:

```bash
docker compose logs -f cart-service
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/cart/:userId` | Get a user's cart |
| POST | `/api/cart/:userId/items` | Add an item to the cart |
| PATCH | `/api/cart/:userId/items/:productId` | Update item quantity |
| DELETE | `/api/cart/:userId/items/:productId` | Remove an item |
| DELETE | `/api/cart/:userId` | Clear the cart |
| GET | `/api/cart/:userId/checkout` | Get checkout summary |

---

## ❤️ Health Endpoints

| Endpoint | Purpose |
|----------|---------|
| `/api/health` | Health check |
| `/api/ready` | Readiness check |
| `/api/version` | Service version |

---

## 💾 Why Redis?

Shopping carts change frequently and don't need to be stored forever.

Redis keeps cart data in memory, making it extremely fast while automatically removing inactive carts after the configured TTL expires.

---

## 📌 Notes

This service is part of the **Shopverse** microservices project and follows the same layered architecture used across the platform:

- Routes
- Controllers
- Services
- Repositories

The service is containerized with Docker and designed to integrate with the Product, Inventory and Order services during checkout.

---

Happy Coding! 🚀