const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const authMiddleware = require("./middleware/authMiddleware");

const authRoutes = require("./routes/authRoutes");
const reportRoutes = require("./routes/reportRoutes");
const geminiRoutes = require("./routes/geminiRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const profileRoutes = require("./routes/profileRoutes");
const securityRoutes = require("./routes/securityRoutes");
const preferencesRoutes = require("./routes/preferencesRoutes");
const activityRoutes = require("./routes/activityRoutes");

const { connectDB, pool } = require("./config/db");

const app = express();

// ==========================================
// GLOBAL MIDDLEWARE CONFIGURATION
// ==========================================

app.use(cors());
app.use(express.json({ strict: true }));

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ==========================================
// API ROUTES
// ==========================================

// Auth Routes
app.use("/api/auth", authRoutes);

// Report Routes
app.use("/api/reports", reportRoutes);

// AI Routes
app.use("/api/ai", geminiRoutes);

// Notification Routes
app.use("/api/notifications", notificationRoutes);
app.use("/api/profile", profileRoutes);
// profile
app.use("/api/security", securityRoutes);
app.use("/api/preferences", preferencesRoutes);
app.use("/api/activities", activityRoutes);
// ==========================================
// TEMPORARY AUTH ROUTE TEST
// ==========================================

app.get("/api/auth/protected-test", authMiddleware, (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Protected route accessed successfully.",
    user: req.user,
  });
});

// ==========================================
// HEALTH CHECK ROUTE
// ==========================================

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    return res.status(200).json({
      success: true,
      message: "Nagorik Awaaz API is fully functional",
      database: "healthy",
      timestamp: new Date(),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "API running but Database connection is down",
      error: error.message,
    });
  }
});

// ==========================================
// SERVER CONFIGURATION
// ==========================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(`🚀 Server spinning up on http://localhost:${PORT}`);
    });

    // Graceful Shutdown
    const shutdown = async (signal) => {
      console.log(`\n🛑 Received ${signal}. Starting graceful shutdown...`);

      server.close(async () => {
        console.log("🔒 Express server closed.");

        await pool.end();

        console.log("🗄️ MySQL pool connections drained. Exit safe!");

        process.exit(0);
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("💥 Server failed to start:", error.message);
    process.exit(1);
  }
};

startServer();
