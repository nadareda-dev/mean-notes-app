const User = require("../models/User");
const Note = require("../models/Note");

// Get All Users
const getAllUsers = async (req, res) => {
    try {

        const users = await User.find().select("-password");

        res.status(200).json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Get All Notes
const getAllNotes = async (req, res) => {

    try {

        const notes = await Note.find().populate("user", "name email");

        res.status(200).json(notes);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Delete Any Note
const deleteAnyNote = async (req, res) => {

    try {

        const note = await Note.findByIdAndDelete(req.params.id);

        if (!note) {

            return res.status(404).json({
                message: "Note not found"
            });

        }

        res.status(200).json({
            message: "Note Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    getAllUsers,
    getAllNotes,
    deleteAnyNote
};