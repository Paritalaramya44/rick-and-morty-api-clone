const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    createCharacter,
    getAllCharacters,
    getCharacterById,
    updateCharacter,
    deleteCharacter
} = require("../controllers/characterController");

router.get("/", getAllCharacters);
router.get("/:id", getCharacterById);

router.post("/", auth, createCharacter);
router.put("/:id", auth, updateCharacter);
router.delete("/:id", auth, deleteCharacter);

module.exports = router;