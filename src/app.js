const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const authRoutes = require("./routes/auth");

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan("combined"));
app.use(express.json());

// Routes
app.get("/", (req, res) => {
    res.json({ message: "Inventory Management API" });
});

app.use("/api/auth", authRoutes);

module.exports = app;
