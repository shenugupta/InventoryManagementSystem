const express = require("express");
const cors = require("cors");
const inventoryRoutes = require("./routes/inventory");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "Inventory Service OK", port: process.env.PORT || 3002 });
});

app.use("/api/inventory", inventoryRoutes);

module.exports = app;
