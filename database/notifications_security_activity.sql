USE nagorik_awaaz;
CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    report_id INT NULL,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(30) DEFAULT 'updates',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_notifications_user (user_id),
    INDEX idx_notifications_report (report_id)
);

INSERT INTO notifications
(user_id, report_id, title, message, type)
VALUES
(1, 1, 'Test Notification', 'This is a test notification.', 'updates');

SELECT * 
FROM notifications
ORDER BY created_at DESC;
SELECT id, user_id, report_id, title, created_at
FROM notifications
ORDER BY id DESC;
DESCRIBE users;
SHOW TABLES;
ALTER TABLE users
ADD COLUMN address VARCHAR(255) NULL AFTER phone,
ADD COLUMN bio TEXT NULL AFTER address;



-- User Preferences
ALTER TABLE users
ADD COLUMN email_notifications BOOLEAN NOT NULL DEFAULT TRUE,
ADD COLUMN push_notifications BOOLEAN NOT NULL DEFAULT TRUE,
ADD COLUMN location_services BOOLEAN NOT NULL DEFAULT TRUE,
ADD COLUMN preferred_theme ENUM('light', 'dark') NOT NULL DEFAULT 'light';

-- Two Factor Authentication
ALTER TABLE users
ADD COLUMN two_factor_enabled BOOLEAN NOT NULL DEFAULT FALSE;

-- OTP verification storage
CREATE TABLE user_security_otps (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    otp_hash VARCHAR(255) NOT NULL,
    expires_at DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);

-- Google Account Linking
CREATE TABLE user_linked_accounts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    provider VARCHAR(30) NOT NULL,
    provider_user_id VARCHAR(255) NOT NULL,
    email VARCHAR(150),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_provider_user (provider, provider_user_id),
    UNIQUE KEY unique_user_provider (user_id, provider),
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);
SELECT
    TABLE_NAME
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = DATABASE();



DESCRIBE user_activities;

CREATE TABLE IF NOT EXISTS user_activities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    report_id INT DEFAULT NULL,
    activity_type VARCHAR(50) NOT NULL,
    activity_message VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_user_activity (user_id, created_at)
);




