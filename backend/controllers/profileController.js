const { pool } = require("../config/db");
const fs = require("fs");
const path = require("path");

// GET LOGGED-IN USER PROFILE
const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const [users] = await pool.query(
      `SELECT id, name, email, phone, address, bio, profile_image
       FROM users WHERE id = ?`,
      [userId],
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.status(200).json({
      success: true,
      profile: users[0],
    });
  } catch (error) {
    console.error("Get Profile Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch profile.",
    });
  }
};

// UPDATE PERSONAL INFORMATION
const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, phone, address, bio } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required.",
      });
    }

    await pool.query(
      `UPDATE users
       SET name = ?, phone = ?, address = ?, bio = ?
       WHERE id = ?`,
      [name.trim(), phone || null, address || null, bio || null, userId],
    );

    res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
    });
  } catch (error) {
    console.error("Update Profile Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update profile.",
    });
  }
};

// UPLOAD PROFILE PHOTO
const uploadProfileImage = async (req, res) => {
  try {
    const userId = req.user.id;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image.",
      });
    }

    const imagePath = `uploads/profile/${req.file.filename}`;

    const [users] = await pool.query(
      "SELECT profile_image FROM users WHERE id = ?",
      [userId],
    );

    if (users.length === 0) {
      fs.unlinkSync(req.file.path);

      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const oldImage = users[0].profile_image;

    await pool.query("UPDATE users SET profile_image = ? WHERE id = ?", [
      imagePath,
      userId,
    ]);

    // Delete previous profile photo, if it belongs to this upload folder
    if (oldImage && oldImage.startsWith("uploads/profile/")) {
      const oldImagePath = path.join(__dirname, "..", oldImage);

      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }

    res.status(200).json({
      success: true,
      message: "Profile photo uploaded successfully.",
      profile_image: imagePath,
    });
  } catch (error) {
    console.error("Profile Photo Upload Error:", error);

    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      success: false,
      message: "Failed to upload profile photo.",
    });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  uploadProfileImage,
};
