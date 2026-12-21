const express = require("express");
const router = express.Router();
const {
    addNote,
    getMyNotes,
    updateNote,
    deleteNote
} = require("../controllers/noteController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, addNote);
router.get("/", authMiddleware, getMyNotes);
router.put("/:id", authMiddleware, updateNote);
router.delete("/:id", authMiddleware, deleteNote);

module.exports = router;