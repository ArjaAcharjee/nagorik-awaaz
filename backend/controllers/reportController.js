const { pool } = require("../config/db");
const fs = require("fs");

// ==========================================
// CREATE A NEW REPORT
// ==========================================

const createReport = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      priority,
      location,
      latitude,
      longitude,
    } = req.body;

    // VALIDATION
    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof location !== "string" ||
      !location.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Title, description and location are required.",
      });
    }

    if (title.trim().length > 100) {
      return res.status(400).json({
        success: false,
        message: "Title cannot exceed 100 characters.",
      });
    }

    if (description.trim().length > 500) {
      return res.status(400).json({
        success: false,
        message: "Description cannot exceed 500 characters.",
      });
    }

    const allowedCategories = [
      "Road / Pothole",
      "Street Light",
      "Garbage",
      "Water Supply",
      "Others",
    ];

    if (category && !allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid report category.",
      });
    }

    const allowedPriorities = ["Low", "Medium", "High", "Critical"];

    if (priority && !allowedPriorities.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid report priority.",
      });
    }

    const userId = req.user.id;

    // ==========================================
    // DEBUG DATABASE CONNECTION
    // ==========================================

    const [dbInfo] = await pool.query("SELECT DATABASE() AS database_name");

    console.log("Connected Database:", dbInfo[0].database_name);
    console.log("Logged-in User ID:", userId);

    // ==========================================
    // CREATE REPORT
    // ==========================================

    const [result] = await pool.query(
      `INSERT INTO reports
      (
        user_id,
        title,
        description,
        category,
        priority,
        location,
        latitude,
        longitude
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        title.trim(),
        description.trim(),
        category || "Others",
        priority || "Medium",
        location.trim(),
        latitude ?? null,
        longitude ?? null,
      ],
    );

    const reportId = result.insertId;

    console.log("New Report ID:", reportId);

    // ==========================================
    // CREATE RECENT ACTIVITY
    // ==========================================

    const [activityResult] = await pool.query(
      `INSERT INTO user_activities
      (
        user_id,
        report_id,
        activity_type,
        activity_message
      )
      VALUES (?, ?, ?, ?)`,
      [
        userId,
        reportId,
        "report_created",
        `You submitted a new report: "${title.trim()}"`,
      ],
    );

    console.log("Activity Created:", activityResult.insertId);

    // ==========================================
    // CREATE NOTIFICATION
    // ==========================================

    const [notificationResult] = await pool.query(
      `INSERT INTO notifications
      (user_id, report_id, title, message, type)
      VALUES (?, ?, ?, ?, ?)`,
      [
        userId,
        reportId,
        "Report Submitted",
        `Your report "${title.trim()}" has been successfully submitted.`,
        "updates",
      ],
    );

    console.log("Notification ID:", notificationResult.insertId);

    // ==========================================
    // SUCCESS RESPONSE
    // ==========================================

    return res.status(201).json({
      success: true,
      message: "Report submitted successfully.",
      report: {
        id: reportId,
        user_id: userId,
        title: title.trim(),
        description: description.trim(),
        category: category || "Others",
        priority: priority || "Medium",
        location: location.trim(),
        latitude: latitude ?? null,
        longitude: longitude ?? null,
        status: "Pending",
      },
    });
  } catch (error) {
    console.error("Create Report Error:", error);

    return res.status(500).json({
      success: false,
      message: "An error occurred while submitting the report.",
    });
  }
};

// ==========================================
// UPLOAD IMAGES FOR AN EXISTING REPORT
// ==========================================

const uploadReportImages = async (req, res) => {
  let connection;
  let transactionStarted = false;

  try {
    const { reportId } = req.params;
    const userId = req.user.id;
    const files = req.files;

    if (!/^[1-9]\d*$/.test(reportId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid report ID.",
      });
    }

    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one image.",
      });
    }

    connection = await pool.getConnection();

    // CHECK REPORT OWNERSHIP
    const [reports] = await connection.query(
      "SELECT id FROM reports WHERE id = ? AND user_id = ?",
      [reportId, userId],
    );

    if (reports.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Report not found or you do not have permission.",
      });
    }

    await connection.beginTransaction();
    transactionStarted = true;

    const imageUrls = [];

    for (const file of files) {
      const imageUrl = `/uploads/${file.filename}`;

      await connection.query(
        `INSERT INTO report_images (report_id, image_url)
         VALUES (?, ?)`,
        [reportId, imageUrl],
      );

      imageUrls.push(imageUrl);
    }

    await connection.commit();
    transactionStarted = false;

    return res.status(201).json({
      success: true,
      message: "Images uploaded successfully.",
      reportId: Number(reportId),
      images: imageUrls,
    });
  } catch (error) {
    if (connection && transactionStarted) {
      try {
        await connection.rollback();
      } catch (rollbackError) {
        console.error("Transaction Rollback Error:", rollbackError.message);
      }
    }

    // REMOVE UPLOADED FILES IF SAVING FAILS
    if (req.files) {
      for (const file of req.files) {
        try {
          await fs.promises.unlink(file.path);
        } catch (unlinkError) {
          if (unlinkError.code !== "ENOENT") {
            console.error("Image Cleanup Error:", unlinkError.message);
          }
        }
      }
    }

    console.error("Image Upload Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "An error occurred while uploading images.",
    });
  } finally {
    if (connection) {
      connection.release();
    }
  }
};

// ==========================================
// GET MY REPORTS
// ==========================================

const getMyReports = async (req, res) => {
  try {
    const userId = req.user.id;

    // FETCH USER REPORTS
    const [reports] = await pool.query(
      `SELECT
        id,
        user_id,
        title,
        description,
        category,
        priority,
        location,
        latitude,
        longitude,
        status,
        created_at
      FROM reports
      WHERE user_id = ?
      ORDER BY created_at DESC`,
      [userId],
    );

    if (reports.length === 0) {
      return res.status(200).json({
        success: true,
        count: 0,
        reports: [],
      });
    }

    // FETCH REPORT IMAGES
    const reportIds = reports.map((report) => report.id);
    const placeholders = reportIds.map(() => "?").join(",");

    const [images] = await pool.query(
      `SELECT
        id,
        report_id,
        image_url
      FROM report_images
      WHERE report_id IN (${placeholders})
      ORDER BY id ASC`,
      reportIds,
    );

    // ATTACH IMAGES TO REPORTS
    const reportsWithImages = reports.map((report) => ({
      ...report,
      images: images
        .filter((image) => String(image.report_id) === String(report.id))
        .map((image) => image.image_url),
    }));

    return res.status(200).json({
      success: true,
      count: reportsWithImages.length,
      reports: reportsWithImages,
    });
  } catch (error) {
    console.error("Get My Reports Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch your reports.",
    });
  }
};

// ==========================================
// EXPORT CONTROLLERS
// ==========================================

module.exports = {
  createReport,
  uploadReportImages,
  getMyReports,
};
