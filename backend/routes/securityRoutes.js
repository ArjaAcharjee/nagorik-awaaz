const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  changePassword,
  requestTwoFactorOTP,
  verifyTwoFactorOTP,
  verifyLoginOTP,
  linkGoogleAccount,
  getLinkedAccounts,
  unlinkGoogleAccount,
  getTwoFactorStatus,
} = require("../controllers/securityController");

// Password Management
router.post("/change-password", authMiddleware, changePassword);

// Two-Factor Authentication
router.get("/2fa/status", authMiddleware, getTwoFactorStatus);
router.post("/2fa/request", authMiddleware, requestTwoFactorOTP);
router.post("/2fa/verify", authMiddleware, verifyTwoFactorOTP);

// Login OTP Verification
router.post("/2fa/verify-login", verifyLoginOTP);

// Linked Accounts
router.get("/linked-accounts", authMiddleware, getLinkedAccounts);
router.post("/google/link", authMiddleware, linkGoogleAccount);
router.delete("/google/unlink", authMiddleware, unlinkGoogleAccount);

module.exports = router;
