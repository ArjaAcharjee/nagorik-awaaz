const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const { getRecentActivities } = require("../controllers/activityController");

const router = express.Router();

// Get logged-in user's recent activities
router.get("/recent", authMiddleware, getRecentActivities);

module.exports = router;
