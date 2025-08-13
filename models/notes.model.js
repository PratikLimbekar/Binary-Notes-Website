// const mongoose = require('mongoose');
import mongoose from "mongoose";

const NotesSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: false
        },

        note: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true,
    }
)

const Note = mongoose.model('note', NotesSchema);

export default Note;