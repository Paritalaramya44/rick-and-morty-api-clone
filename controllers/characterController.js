const Character = require("../models/Character");

// CREATE
const createCharacter = async (req, res) => {
    try {
        const character = await Character.create(req.body);
        res.status(201).json(character);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET ALL
const getAllCharacters = async (req, res) => {
    try {
        const {
            name,
            status,
            species,
            sort = "createdAt",
            order = "desc",
            page = 1,
            limit = 10
        } = req.query;

        let filter = {};

        if (name)
            filter.name = { $regex: name, $options: "i" };

        if (status)
            filter.status = status;

        if (species)
            filter.species = species;

        let sortObj = {};
        sortObj[sort] = order === "asc" ? 1 : -1;

        const characters = await Character.find(filter)
            .sort(sortObj)
            .skip((page - 1) * limit)
            .limit(Number(limit));

        const total = await Character.countDocuments(filter);

        res.json({
            total,
            page: Number(page),
            totalPages: Math.ceil(total / limit),
            characters
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET ONE
const getCharacterById = async (req, res) => {
    try {
        const character = await Character.findById(req.params.id);

        if (!character)
            return res.status(404).json({ message: "Character not found" });

        res.json(character);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// UPDATE
const updateCharacter = async (req, res) => {
    try {

        const character = await Character.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true
            }
        );

        if (!character)
            return res.status(404).json({
                message: "Character not found"
            });

        res.json(character);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// DELETE
const deleteCharacter = async (req, res) => {
    try {

        const character = await Character.findByIdAndDelete(req.params.id);

        if (!character)
            return res.status(404).json({
                message: "Character not found"
            });

        res.json({
            message: "Character deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

module.exports = {
    createCharacter,
    getAllCharacters,
    getCharacterById,
    updateCharacter,
    deleteCharacter
};