const mongoose = require("mongoose");

const characterSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        status: {
            type: String,
            required: true,
            enum: ["Alive", "Dead", "Unknown"]
        },

        species: {
            type: String,
            required: true,
            trim: true
        },

        gender: {
            type: String,
            required: true,
            enum: ["Male", "Female", "Genderless", "Unknown"]
        },

        origin: {
            type: String,
            required: true,
            trim: true
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        image: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Character", characterSchema);