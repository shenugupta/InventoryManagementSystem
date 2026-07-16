const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ 
    status: "API Gateway OK",
    services: {
      auth: "http://localhost:3001/health",
      inventory: "http://localhost:3002/health"
    }
  });
});

// Route to Auth Service
app.use("/api/auth", createProxyMiddleware({
  target: "http://localhost:3001",
  changeOrigin: true,
  pathRewrite: {
    "^/api/auth": "/api/auth"
  }
}));

// Route to Inventory Service
app.use("/api/inventory", createProxyMiddleware({
  target: "http://localhost:3002",
  changeOrigin: true,
  pathRewrite: {
    "^/api/inventory": "/api/inventory"
  }
}));

app.get("/", (req, res) => {
  res.json({ 
    message: "Inventory Management - Microservices API Gateway",
    endpoints: {
      health: "GET /health",
      auth: {
        signup: "POST /api/auth/signup",
        login: "POST /api/auth/login",
        verify: "POST /api/auth/verify"
      },
      inventory: {
        getAll: "GET /api/inventory",
        create: "POST /api/inventory",
        update: "PUT /api/inventory/:id",
        delete: "DELETE /api/inventory/:id"
      }
    }
  });
});

module.exports = app;
