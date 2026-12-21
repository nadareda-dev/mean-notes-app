// Serverless entry point for Vercel.
//
// The Express app in notes-app/ is unchanged: this file only makes sure the
// MongoDB connection is open before a request is handled (serverless functions
// can be started and frozen at any time), then hands the request to the app
// with the /api prefix removed so the existing routes match.
const express = require("express");
const mongoose = require("mongoose");

const app = require("../notes-app/app");
const connectDB = require("../notes-app/config/db");

let connecting = null;

const ensureDatabase = () => {
  if (mongoose.connection.readyState === 1) {
    return Promise.resolve();
  }

  if (!connecting) {
    connecting = connectDB().catch((error) => {
      connecting = null;
      throw error;
    });
  }

  return connecting;
};

const handler = express();

handler.use(async (req, res, next) => {
  try {
    await ensureDatabase();
    next();
  } catch (error) {
    res.status(500).json({ message: "Database connection failed" });
  }
});

handler.use((req, res, next) => {
  req.url = req.url.replace(/^\/api(?=\/|$)/, "") || "/";
  next();
});

handler.use(app);

module.exports = handler;
