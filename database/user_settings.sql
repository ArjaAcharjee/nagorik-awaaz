SELECT id, name, email, password
FROM users
WHERE email = 'alakaacharya81@gmail.com';
SELECT DATABASE();
SELECT DATABASE() AS current_database;
SELECT id, name, email FROM users;

SELECT id, name, email
FROM nagorik_awaaz.users;

USE nagorik_awaaz;

SELECT * FROM reports
ORDER BY id DESC;

ALTER TABLE users
ADD COLUMN default_view VARCHAR(30) NOT NULL DEFAULT 'dashboard',
ADD COLUMN items_per_page INT NOT NULL DEFAULT 10,
ADD COLUMN show_map TINYINT(1) NOT NULL DEFAULT 1,
ADD COLUMN enable_sound TINYINT(1) NOT NULL DEFAULT 1;

ALTER TABLE users
ADD COLUMN report_updates TINYINT(1) NOT NULL DEFAULT 1,
ADD COLUMN security_alerts TINYINT(1) NOT NULL DEFAULT 1;


ALTER TABLE users
ADD COLUMN profile_visibility ENUM('public', 'private')
NOT NULL DEFAULT 'public',

ADD COLUMN login_alerts TINYINT(1)
NOT NULL DEFAULT 1,

ADD COLUMN activity_status TINYINT(1)
NOT NULL DEFAULT 1;

USE nagorik_awaaz;

ALTER TABLE users
ADD COLUMN nearby_issues TINYINT(1) NOT NULL DEFAULT 1,
ADD COLUMN high_accuracy TINYINT(1) NOT NULL DEFAULT 1,
ADD COLUMN auto_detect_area TINYINT(1) NOT NULL DEFAULT 1;
SHOW COLUMNS FROM users LIKE 'location_services';

ALTER TABLE users
ADD COLUMN preferred_language VARCHAR(20) NOT NULL DEFAULT 'english',
ADD COLUMN preferred_timezone VARCHAR(10) NOT NULL DEFAULT 'IST',
ADD COLUMN date_format VARCHAR(20) NOT NULL DEFAULT 'DD MMM YYYY';
DESCRIBE users;
SELECT
    preferred_language,
    preferred_timezone,
    date_format
FROM users;
