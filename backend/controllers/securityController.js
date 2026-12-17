const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { OAuth2Client } = require("google-auth-library");
const { pool } = require("../config/db");
const { sendOTPEmail } = require("../utils/emailService");

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const generateOTP = () => crypto.randomInt(100000, 1000000).toString();

// ---------------------------------------------
// OTP HELPERS
// ---------------------------------------------

const saveOTP = async (userId, otp, purpose) => {
  const otpHash = await bcrypt.hash(otp, 10);

  await pool.query(
    `DELETE FROM user_security_otps
     WHERE user_id = ? AND purpose = ?`,
    [userId, purpose],
  );

  await pool.query(
    `INSERT INTO user_security_otps
     (user_id, otp_hash, purpose, expires_at)
     VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL 5 MINUTE))`,
    [userId, otpHash, purpose],
  );
};

const verifyOTP = async (userId, otp, purpose) => {
  const [rows] = await pool.query(
    `SELECT id, otp_hash
     FROM user_security_otps
     WHERE user_id = ?
       AND purpose = ?
       AND expires_at > NOW()
     ORDER BY id DESC
     LIMIT 1`,
    [userId, purpose],
  );

  if (!rows.length) {
    return false;
  }

  const isValid = await bcrypt.compare(String(otp), rows[0].otp_hash);

  if (isValid) {
    await pool.query("DELETE FROM user_security_otps WHERE id = ?", [
      rows[0].id,
    ]);
  }

  return isValid;
};

// ---------------------------------------------
// CHANGE PASSWORD
// ---------------------------------------------

const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (
      typeof currentPassword !== "string" ||
      typeof newPassword !== "string" ||
      !currentPassword ||
      !newPassword
    ) {
      return res.status(400).json({
        success: false,
        message: "Both passwords are required.",
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 8 characters.",
      });
    }

    if (newPassword === currentPassword) {
      return res.status(400).json({
        success: false,
        message: "New password must be different from the current password.",
      });
    }

    const [users] = await pool.query(
      `SELECT password
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [req.user.id],
    );

    if (!users.length) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      users[0].password,
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect.",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await pool.query(
      `UPDATE users
       SET password = ?,
           token_version = token_version + 1
       WHERE id = ?`,
      [hashedPassword, req.user.id],
    );

    return res.status(200).json({
      success: true,
      message: "Password changed successfully. Please log in again.",
    });
  } catch (error) {
    console.error("[Change Password Error]:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to change password.",
    });
  }
};

// ---------------------------------------------
// GET TWO-FACTOR AUTHENTICATION STATUS
// ---------------------------------------------

const getTwoFactorStatus = async (req, res) => {
  try {
    const [users] = await pool.query(
      `SELECT two_factor_enabled
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [req.user.id],
    );

    if (!users.length) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      two_factor_enabled: Boolean(users[0].two_factor_enabled),
    });
  } catch (error) {
    console.error("[Get 2FA Status Error]:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load two-factor authentication status.",
    });
  }
};

// ---------------------------------------------
// REQUEST 2FA OTP
// ---------------------------------------------

const requestTwoFactorOTP = async (req, res) => {
  try {
    const { action } = req.body;

    if (!["enable_2fa", "disable_2fa"].includes(action)) {
      return res.status(400).json({
        success: false,
        message: "Invalid security action.",
      });
    }

    const [users] = await pool.query(
      `SELECT email, two_factor_enabled
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [req.user.id],
    );

    if (!users.length) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const isEnabled = Boolean(users[0].two_factor_enabled);

    if (action === "enable_2fa" && isEnabled) {
      return res.status(400).json({
        success: false,
        message: "Two-factor authentication is already enabled.",
      });
    }

    if (action === "disable_2fa" && !isEnabled) {
      return res.status(400).json({
        success: false,
        message: "Two-factor authentication is already disabled.",
      });
    }

    const otp = generateOTP();

    await saveOTP(req.user.id, otp, action);

    await sendOTPEmail(users[0].email, otp, action);

    return res.status(200).json({
      success: true,
      message: "Verification code sent to your registered email.",
    });
  } catch (error) {
    console.error("[Request 2FA OTP Error]:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to send verification email.",
    });
  }
};

// ---------------------------------------------
// VERIFY ENABLE / DISABLE 2FA
// ---------------------------------------------

const verifyTwoFactorOTP = async (req, res) => {
  try {
    const { action, otp } = req.body;

    if (
      !["enable_2fa", "disable_2fa"].includes(action) ||
      !/^\d{6}$/.test(String(otp || ""))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid verification details.",
      });
    }

    const valid = await verifyOTP(req.user.id, String(otp), action);

    if (!valid) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP.",
      });
    }

    const enabled = action === "enable_2fa" ? 1 : 0;

    await pool.query(
      `UPDATE users
       SET two_factor_enabled = ?
       WHERE id = ?`,
      [enabled, req.user.id],
    );

    return res.status(200).json({
      success: true,
      two_factor_enabled: Boolean(enabled),
      message: enabled
        ? "Two-factor authentication enabled successfully."
        : "Two-factor authentication disabled successfully.",
    });
  } catch (error) {
    console.error("[Verify 2FA OTP Error]:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to verify OTP.",
    });
  }
};

// ---------------------------------------------
// VERIFY LOGIN OTP
// ---------------------------------------------

const verifyLoginOTP = async (req, res) => {
  try {
    const { challengeToken, otp } = req.body;

    if (!challengeToken || !/^\d{6}$/.test(String(otp || ""))) {
      return res.status(400).json({
        success: false,
        message: "Challenge token and valid OTP are required.",
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: "Authentication service is not configured.",
      });
    }

    const challenge = jwt.verify(challengeToken, process.env.JWT_SECRET);

    if (!challenge.id || challenge.purpose !== "login_2fa") {
      return res.status(401).json({
        success: false,
        message: "Invalid login challenge.",
      });
    }

    const valid = await verifyOTP(challenge.id, String(otp), "login_2fa");

    if (!valid) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired OTP.",
      });
    }

    const [users] = await pool.query(
      `SELECT id, name, email, role,
              token_version, two_factor_enabled
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [challenge.id],
    );

    if (!users.length || !users[0].two_factor_enabled) {
      return res.status(401).json({
        success: false,
        message: "Login verification failed.",
      });
    }

    const user = users[0];

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
        token_version: user.token_version ?? 0,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("[Login OTP Verification Error]:", error);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired login challenge.",
    });
  }
};

// ---------------------------------------------
// LINK GOOGLE ACCOUNT
// ---------------------------------------------

const linkGoogleAccount = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential || !process.env.GOOGLE_CLIENT_ID) {
      return res.status(400).json({
        success: false,
        message: "Google authentication is not configured.",
      });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload || !payload.sub || !payload.email || !payload.email_verified) {
      return res.status(401).json({
        success: false,
        message: "Google account verification failed.",
      });
    }

    const [existing] = await pool.query(
      `SELECT user_id
       FROM user_linked_accounts
       WHERE provider = 'google'
         AND provider_user_id = ?
       LIMIT 1`,
      [payload.sub],
    );

    if (
      existing.length &&
      Number(existing[0].user_id) !== Number(req.user.id)
    ) {
      return res.status(409).json({
        success: false,
        message: "This Google account is already linked to another user.",
      });
    }

    const [userGoogleAccounts] = await pool.query(
      `SELECT provider_user_id
       FROM user_linked_accounts
       WHERE user_id = ?
         AND provider = 'google'
       LIMIT 1`,
      [req.user.id],
    );

    if (
      userGoogleAccounts.length &&
      userGoogleAccounts[0].provider_user_id !== payload.sub
    ) {
      return res.status(409).json({
        success: false,
        message: "Another Google account is already linked. Unlink it first.",
      });
    }

    if (!existing.length) {
      await pool.query(
        `INSERT INTO user_linked_accounts
         (user_id, provider, provider_user_id, email)
         VALUES (?, 'google', ?, ?)`,
        [req.user.id, payload.sub, payload.email],
      );
    }

    return res.status(200).json({
      success: true,
      message: "Google account linked successfully.",
      email: payload.email,
    });
  } catch (error) {
    console.error("[Google Linking Error]:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "This Google account is already linked.",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Unable to verify or link Google account.",
    });
  }
};

// ---------------------------------------------
// GET LINKED ACCOUNTS
// ---------------------------------------------

const getLinkedAccounts = async (req, res) => {
  try {
    const [accounts] = await pool.query(
      `SELECT provider, email, created_at
       FROM user_linked_accounts
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [req.user.id],
    );

    return res.status(200).json({
      success: true,
      accounts,
    });
  } catch (error) {
    console.error("[Get Linked Accounts Error]:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load linked accounts.",
    });
  }
};

// ---------------------------------------------
// UNLINK GOOGLE ACCOUNT
// ---------------------------------------------

const unlinkGoogleAccount = async (req, res) => {
  try {
    const [result] = await pool.query(
      `DELETE FROM user_linked_accounts
       WHERE user_id = ?
         AND provider = 'google'`,
      [req.user.id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Google account is not linked.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Google account unlinked successfully.",
    });
  } catch (error) {
    console.error("[Unlink Google Error]:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to unlink Google account.",
    });
  }
};

// ---------------------------------------------
// EXPORT CONTROLLERS
// ---------------------------------------------

module.exports = {
  changePassword,
  getTwoFactorStatus,
  requestTwoFactorOTP,
  verifyTwoFactorOTP,
  verifyLoginOTP,
  linkGoogleAccount,
  getLinkedAccounts,
  unlinkGoogleAccount,
};
