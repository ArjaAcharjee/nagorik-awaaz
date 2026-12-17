const { pool } = require("../config/db");

const getRecentActivities = async (req, res) => {
  try {
    const userId = req.user.id;

    const [activities] = await pool.query(
      `SELECT
        id,
        activity_type,
        activity_message,
        created_at
      FROM user_activities
      WHERE user_id = ?
      ORDER BY created_at DESC
      LIMIT 20`,
      [userId],
    );

    return res.status(200).json({
      success: true,
      activities,
    });
  } catch (error) {
    console.error("Get Recent Activities Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch recent activities.",
    });
  }
};

module.exports = { getRecentActivities };
