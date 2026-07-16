const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "Auth Service OK", port: process.env.PORT || 3001 });
});

app.use("/api/auth", authRoutes);

module.exports = app;
