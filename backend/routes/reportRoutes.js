const express = require("express");

const {
  createReport,
  uploadReportImages,
  getMyReports,
} = require("../controllers/reportController");

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// Get logged-in user's reports
router.get("/my-reports", authMiddleware, getMyReports);

// Create a new report
router.post("/", authMiddleware, createReport);

// Upload images
router.post(
  "/:reportId/images",
  authMiddleware,
  upload.array("images", 5),
  uploadReportImages,
);

module.exports = router;
