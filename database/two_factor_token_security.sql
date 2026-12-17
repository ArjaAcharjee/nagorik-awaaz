ALTER TABLE user_security_otps
ADD COLUMN purpose ENUM(
    'enable_2fa',
    'disable_2fa',
    'login_2fa'
) NOT NULL DEFAULT 'enable_2fa';
ALTER TABLE users
ADD COLUMN token_version INT NOT NULL DEFAULT 0;

SHOW COLUMNS FROM users LIKE 'token_version';

SHOW COLUMNS FROM user_security_otps LIKE 'purpose';



