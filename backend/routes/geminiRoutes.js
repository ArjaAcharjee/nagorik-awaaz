const express = require("express");

const { chatWithGemini } = require("../controllers/geminiController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/chat", authMiddleware, chatWithGemini);

module.exports = router;
