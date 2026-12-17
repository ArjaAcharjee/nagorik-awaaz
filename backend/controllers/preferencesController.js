const { pool } = require("../config/db");

// GET PREFERENCES
const getPreferences = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT
        email_notifications,
        push_notifications,
        location_services,
        nearby_issues,
        high_accuracy,
        auto_detect_area,
        preferred_theme,
        default_view,
        items_per_page,
        show_map,
        enable_sound,
        report_updates,
        security_alerts,
        profile_visibility,
        login_alerts,
        activity_status,
        preferred_language,
        preferred_timezone,
        date_format
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [req.user.id],
    );

    if (!rows.length) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const data = rows[0];

    return res.status(200).json({
      success: true,
      preferences: {
        email: Boolean(data.email_notifications),
        push: Boolean(data.push_notifications),
        location: Boolean(data.location_services),

        nearbyIssues: Boolean(data.nearby_issues),
        highAccuracy: Boolean(data.high_accuracy),
        autoDetectArea: Boolean(data.auto_detect_area),

        theme: data.preferred_theme,
        defaultView: data.default_view,
        itemsPerPage: data.items_per_page,
        showMap: Boolean(data.show_map),
        enableSound: Boolean(data.enable_sound),

        reportUpdates: Boolean(data.report_updates),
        securityAlerts: Boolean(data.security_alerts),

        profileVisibility: data.profile_visibility,
        loginAlerts: Boolean(data.login_alerts),
        activityStatus: Boolean(data.activity_status),

        language: data.preferred_language,
        timeZone: data.preferred_timezone,
        dateFormat: data.date_format,
      },
    });
  } catch (error) {
    console.error("[Get Preferences Error]:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load preferences.",
    });
  }
};

// UPDATE PREFERENCES
const updatePreferences = async (req, res) => {
  try {
    const {
      email,
      push,
      location,
      nearbyIssues,
      highAccuracy,
      autoDetectArea,
      theme,
      defaultView,
      itemsPerPage,
      showMap,
      enableSound,
      reportUpdates,
      securityAlerts,
      profileVisibility,
      loginAlerts,
      activityStatus,
      language,
      timeZone,
      dateFormat,
    } = req.body || {};

    // BOOLEAN VALIDATION
    const booleanFields = [
      email,
      push,
      location,
      nearbyIssues,
      highAccuracy,
      autoDetectArea,
      showMap,
      enableSound,
      reportUpdates,
      securityAlerts,
      loginAlerts,
      activityStatus,
    ];

    if (
      booleanFields.some(
        (value) => value !== undefined && typeof value !== "boolean",
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Boolean preferences must contain true or false.",
      });
    }

    // THEME VALIDATION
    if (theme !== undefined && !["light", "dark"].includes(theme)) {
      return res.status(400).json({
        success: false,
        message: "Theme must be either light or dark.",
      });
    }

    // DEFAULT VIEW VALIDATION
    if (
      defaultView !== undefined &&
      !["dashboard", "reports", "notifications", "profile"].includes(
        defaultView,
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid default view.",
      });
    }

    // ITEMS PER PAGE VALIDATION
    if (itemsPerPage !== undefined && ![5, 10, 20, 50].includes(itemsPerPage)) {
      return res.status(400).json({
        success: false,
        message: "Items per page must be 5, 10, 20 or 50.",
      });
    }

    // PROFILE VISIBILITY VALIDATION
    if (
      profileVisibility !== undefined &&
      !["public", "private"].includes(profileVisibility)
    ) {
      return res.status(400).json({
        success: false,
        message: "Profile visibility must be public or private.",
      });
    }

    // LANGUAGE VALIDATION
    if (
      language !== undefined &&
      !["english", "bengali", "hindi"].includes(language)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid preferred language.",
      });
    }

    // TIME ZONE VALIDATION
    if (timeZone !== undefined && !["IST", "UTC", "BST"].includes(timeZone)) {
      return res.status(400).json({
        success: false,
        message: "Invalid preferred time zone.",
      });
    }

    // DATE FORMAT VALIDATION
    if (
      dateFormat !== undefined &&
      !["DD MMM YYYY", "MM DD YYYY", "YYYY MM DD"].includes(dateFormat)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format.",
      });
    }

    const updates = [];
    const values = [];

    const addBooleanUpdate = (field, column, value) => {
      if (value !== undefined) {
        updates.push(`${column} = ?`);
        values.push(value ? 1 : 0);
      }
    };

    // BOOLEAN SETTINGS
    addBooleanUpdate("email", "email_notifications", email);
    addBooleanUpdate("push", "push_notifications", push);
    addBooleanUpdate("location", "location_services", location);

    addBooleanUpdate("nearbyIssues", "nearby_issues", nearbyIssues);
    addBooleanUpdate("highAccuracy", "high_accuracy", highAccuracy);
    addBooleanUpdate("autoDetectArea", "auto_detect_area", autoDetectArea);

    addBooleanUpdate("showMap", "show_map", showMap);
    addBooleanUpdate("enableSound", "enable_sound", enableSound);
    addBooleanUpdate("reportUpdates", "report_updates", reportUpdates);
    addBooleanUpdate("securityAlerts", "security_alerts", securityAlerts);
    addBooleanUpdate("loginAlerts", "login_alerts", loginAlerts);
    addBooleanUpdate("activityStatus", "activity_status", activityStatus);

    // THEME
    if (theme !== undefined) {
      updates.push("preferred_theme = ?");
      values.push(theme);
    }

    // DEFAULT VIEW
    if (defaultView !== undefined) {
      updates.push("default_view = ?");
      values.push(defaultView);
    }

    // ITEMS PER PAGE
    if (itemsPerPage !== undefined) {
      updates.push("items_per_page = ?");
      values.push(itemsPerPage);
    }

    // PROFILE VISIBILITY
    if (profileVisibility !== undefined) {
      updates.push("profile_visibility = ?");
      values.push(profileVisibility);
    }

    // LANGUAGE & REGION
    if (language !== undefined) {
      updates.push("preferred_language = ?");
      values.push(language);
    }

    if (timeZone !== undefined) {
      updates.push("preferred_timezone = ?");
      values.push(timeZone);
    }

    if (dateFormat !== undefined) {
      updates.push("date_format = ?");
      values.push(dateFormat);
    }

    // CHECK EMPTY UPDATE
    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No preference changes supplied.",
      });
    }

    values.push(req.user.id);

    // UPDATE DATABASE
    await pool.query(
      `UPDATE users
       SET ${updates.join(", ")}
       WHERE id = ?`,
      values,
    );

    // FETCH UPDATED DATA
    return getPreferences(req, {
      status: (statusCode) => ({
        json: (response) =>
          res.status(statusCode).json({
            ...response,
            message: "Preferences updated successfully.",
          }),
      }),
    });
  } catch (error) {
    console.error("[Update Preferences Error]:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update preferences.",
    });
  }
};

module.exports = {
  getPreferences,
  updatePreferences,
};
