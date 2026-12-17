const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { pool } = require("../config/db");
const { sendOTPEmail } = require("../utils/emailService");

// Email validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Register a new user
 */
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required.",
      });
    }

    // Sanitize input
    const sanitizedName = name.trim();
    const sanitizedEmail = email.trim().toLowerCase();

    // Validate name
    if (sanitizedName.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Name must be at least 2 characters long.",
      });
    }

    // Validate email
    if (!EMAIL_REGEX.test(sanitizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Validate password
    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long.",
      });
    }

    // Check existing user
    const [existingUsers] = await pool.query(
      "SELECT id FROM users WHERE email = ? LIMIT 1",
      [sanitizedEmail],
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        success: false,
        message: "This email is already registered.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const [result] = await pool.query(
      `INSERT INTO users (name, email, password,two_factor_enabled)
       VALUES (?, ?, ?)`,
      [sanitizedName, sanitizedEmail, hashedPassword],
    );

    return res.status(201).json({
      success: true,
      message: "User registered successfully.",
      user: {
        id: result.insertId,
        name: sanitizedName,
        email: sanitizedEmail,
      },
    });
  } catch (error) {
    console.error("[Registration Error]:", error);

    return res.status(500).json({
      success: false,
      message:
        "An internal server error occurred while processing your registration.",
    });
  }
};

/**
 * Login an existing user
 */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    // Sanitize email
    const sanitizedEmail = email.trim().toLowerCase();

    // Validate email
    if (!EMAIL_REGEX.test(sanitizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Check JWT secret
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing from .env");

      return res.status(500).json({
        success: false,
        message: "Authentication service is not configured properly.",
      });
    }

    // Find user
    const [users] = await pool.query(
      `SELECT
         id,
         name,
         email,
         password,
         role,
         two_factor_enabled,
         token_version
       FROM users
       WHERE email = ?
       LIMIT 1`,
      [sanitizedEmail],
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const user = users[0];

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // ---------------------------------
    // TWO-FACTOR AUTHENTICATION
    // ---------------------------------

    if (user.two_factor_enabled) {
      // Generate six-digit OTP
      const otp = crypto.randomInt(100000, 1000000).toString();

      // Hash OTP
      const otpHash = await bcrypt.hash(otp, 10);

      // Remove previous login OTP
      await pool.query(
        `DELETE FROM user_security_otps
         WHERE user_id = ?
         AND purpose = 'login_2fa'`,
        [user.id],
      );

      // Save OTP with five-minute expiry
      await pool.query(
        `INSERT INTO user_security_otps
         (user_id, otp_hash, purpose, expires_at)
         VALUES (
           ?,
           ?,
           'login_2fa',
           DATE_ADD(NOW(), INTERVAL 5 MINUTE)
         )`,
        [user.id, otpHash],
      );

      // Send OTP email
      await sendOTPEmail(user.email, otp, "login_2fa");

      // Temporary login challenge
      const challengeToken = jwt.sign(
        {
          id: user.id,
          purpose: "login_2fa",
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "5m",
        },
      );

      console.log(`2FA verification requested for: ${user.email}`);

      return res.status(200).json({
        success: true,
        requiresTwoFactor: true,
        challengeToken,
        message: "OTP sent to your registered email.",
      });
    }

    // ---------------------------------
    // NORMAL LOGIN
    // ---------------------------------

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

    console.log(`User logged in: ${user.name} (${user.email})`);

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
    console.error("[Login Error]:", error);

    return res.status(500).json({
      success: false,
      message: "An internal server error occurred while processing your login.",
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
};
