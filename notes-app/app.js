require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

// Routes
const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Middleware
const authMiddleware = require("./middleware/authMiddleware");

// Built-in Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use(authRoutes);
app.use("/notes", noteRoutes);
app.use("/admin", adminRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome To Notes App");
});

// Test Authentication Route
app.get("/profile", authMiddleware, (req, res) => {
    res.json(req.user);
});

module.exports = app;