const Note = require("../models/Note");

// Add Note
const addNote = async (req, res) => {
    try {

        const { title, content } = req.body;

        const userId = req.user.id;

        const note = await Note.create({
            title,
            content,
            user: userId
        });

        res.status(201).json(note);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Get My Notes
const getMyNotes = async (req, res) => {
    try {

        const notes = await Note.find({
            user: req.user.id
        });

        res.status(200).json(notes);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

//update Note
const updateNote = async (req, res) => {

    try {

        const { title, content } = req.body;

        const note = await Note.findOneAndUpdate(

            {
                _id: req.params.id,
                user: req.user.id
            },

            {
                title,
                content
            },

            {
                new: true
            }

        );

        if (!note) {

            return res.status(404).json({

                message: "Note not found"

            });

        }

        res.status(200).json(note);

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

// Delete Note
const deleteNote = async (req, res) => {

    try {

        const note = await Note.findOneAndDelete({

            _id: req.params.id,
            user: req.user.id

        });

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
    addNote,
    getMyNotes,
    updateNote,
    deleteNote
};