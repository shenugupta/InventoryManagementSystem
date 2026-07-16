# Inventory Management System - Microservices Architecture

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│              API Gateway (Port 3000)                    │
│         Central entry point for all requests            │
└─────────────────────────────────────────────────────────┘
         ↓                    ↓
┌──────────────────┐  ┌──────────────────┐
│  Auth Service    │  │ Inventory Service│
│  (Port 3001)     │  │  (Port 3002)     │
└──────────────────┘  └──────────────────┘
   ↓ (users db)       ↓ (inventory db)
  PostgreSQL        PostgreSQL
```

## 📦 Services

### 1. **API Gateway** (Port 3000)
- Central routing for all requests
- Proxy requests to appropriate services
- Health check endpoint

### 2. **Auth Service** (Port 3001)
- User signup
- User login
- Token verification
- User management

### 3. **Inventory Service** (Port 3002)
- Create inventory items
- Get all items
- Update item quantities
- Delete items

## 🚀 Quick Start

### Option 1: Docker (Recommended)

```bash
# Build and start all services
docker-compose up --build

# Services will be available at:
# API Gateway: http://localhost:3000
# Auth Service: http://localhost:3001
# Inventory Service: http://localhost:3002
```

### Option 2: Local Development

**Terminal 1 - Auth Service:**
```bash
cd services/auth-service
npm install
npm run dev
```

**Terminal 2 - Inventory Service:**
```bash
cd services/inventory-service
npm install
npm run dev
```

**Terminal 3 - API Gateway:**
```bash
cd api-gateway
npm install
npm run dev
```

## 📋 API Endpoints

### Auth Service (`/api/auth`)
```
POST   /api/auth/signup    - Register new user
POST   /api/auth/login     - Login user
POST   /api/auth/verify    - Verify token
```

### Inventory Service (`/api/inventory`)
```
GET    /api/inventory      - Get all items
POST   /api/inventory      - Create item
PUT    /api/inventory/:id  - Update item
DELETE /api/inventory/:id  - Delete item
```

### Gateway
```
GET    /health             - Check all services status
GET    /                   - API documentation
```

## 💡 Example Requests

### Signup
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "name": "John Doe",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Create Inventory Item
```bash
curl -X POST http://localhost:3000/api/inventory \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "quantity": 10,
    "price": 999.99
  }'
```

## 🔄 Service Communication

Services communicate via REST APIs. Example:
- Frontend → API Gateway (Port 3000)
- API Gateway → Auth Service (Port 3001)
- API Gateway → Inventory Service (Port 3002)

## 📁 Project Structure

```
inventory-management/
├── api-gateway/              # Main gateway (3000)
│   ├── src/
│   │   ├── server.js
│   │   └── app.js
│   ├── package.json
│   └── .env
├── services/
│   ├── auth-service/        # Auth microservice (3001)
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── routes/
│   │   │   ├── utils/
│   │   │   ├── server.js
│   │   │   └── app.js
│   │   ├── prisma/
│   │   ├── package.json
│   │   └── .env
│   └── inventory-service/   # Inventory microservice (3002)
│       ├── src/
│       ├── prisma/
│       ├── package.json
│       └── .env
├── docker-compose.yml
└── README.md
```

## 🛠️ Development

### Add New Service

1. Create service folder: `services/new-service/`
2. Copy auth-service structure
3. Modify `api-gateway/src/app.js` to proxy new routes
4. Update `docker-compose.yml` with new service

### Database Migrations

Each service manages its own database:

**Auth Service:**
```bash
cd services/auth-service
npx prisma migrate dev
```

**Inventory Service:**
```bash
cd services/inventory-service
npx prisma migrate dev
```

## ✅ Testing

### Check Health
```bash
curl http://localhost:3000/health
```

### View Documentation
```bash
curl http://localhost:3000/
```

## 🔒 Security

- JWT tokens for authentication
- CORS enabled
- Service isolation
- Environment variables for secrets

## 📊 Monitoring

Each service has:
- Health check endpoint: `/health`
- Independent logging
- Error handling

## 🚦 Scaling

- Auth Service: Horizontal scale with load balancer
- Inventory Service: Scale independently based on demand
- Database: Separate databases prevent bottlenecks

## 📝 Notes

- Each service has its own `.env` configuration
- Services communicate via HTTP
- PostgreSQL for all data persistence
- Can be deployed independently using Docker

## 🤝 Contributing

Follow the microservice pattern:
1. Create new service directory
2. Implement service logic
3. Add proxy route in gateway
4. Update docker-compose.yml
5. Test with postman/curl

---

**API Gateway URL:** http://localhost:3000
**All requests go through the gateway**
