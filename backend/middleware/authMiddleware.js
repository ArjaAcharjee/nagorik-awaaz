const jwt = require("jsonwebtoken");
const { pool } = require("../config/db");

const authMiddleware = async (req, res, next) => {
  try {
    // 1. Get authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authorization token required",
      });
    }

    // 2. Extract token
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Invalid authorization token",
      });
    }

    // 3. Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Validate user ID
    if (!decoded.id) {
      return res.status(401).json({
        success: false,
        message: "Invalid token payload",
      });
    }

    // 5. Check user and token version
    const [users] = await pool.query(
      `SELECT id, token_version
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [decoded.id],
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: "User account not found",
      });
    }

    const currentVersion = users[0].token_version ?? 0;
    const tokenVersion = decoded.token_version ?? 0;

    // 6. Reject old sessions
    if (currentVersion !== tokenVersion) {
      return res.status(401).json({
        success: false,
        message: "Session expired. Please log in again.",
      });
    }

    // 7. Attach authenticated user
    req.user = decoded;

    return next();
  } catch (error) {
    console.error("Authentication Middleware:", error.message);

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Session expired, please log in again",
      });
    }

    if (error.name === "JsonWebTokenError" || error.name === "NotBeforeError") {
      return res.status(401).json({
        success: false,
        message: "Invalid token",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Authentication service error",
    });
  }
};

module.exports = authMiddleware;
