const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const {
  getProfile,
  updateProfile,
  uploadProfileImage,
} = require("../controllers/profileController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Create profile upload folder if it doesn't exist
const uploadDir = path.join(__dirname, "../uploads/profile");
fs.mkdirSync(uploadDir, { recursive: true });

// Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `profile-${req.user.id}-${Date.now()}${path.extname(file.originalname)}`;

    cb(null, uniqueName);
  },
});

// Only allow image files
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

// Profile Routes
router.get("/", authMiddleware, getProfile);

router.put("/", authMiddleware, updateProfile);

router.post(
  "/upload-photo",
  authMiddleware,
  upload.single("profile_image"),
  uploadProfileImage,
);

module.exports = router;
