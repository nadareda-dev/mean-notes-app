const express = require("express");

const router = express.Router();

const { getAllUsers,
    getAllNotes,
    deleteAnyNote
 } = require("../controllers/adminController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.get(
    "/users",
    authMiddleware,
    adminMiddleware,
    getAllUsers,
);

router.get(
    "/notes",
    authMiddleware,
    adminMiddleware,
    getAllNotes,
);

router.delete(
    "/notes/:id",
    authMiddleware,
    adminMiddleware,
    deleteAnyNote
);

module.exports = router;