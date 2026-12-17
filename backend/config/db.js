const mysql = require("mysql2/promise");
require("dotenv").config();

const requiredEnvVars = ["DB_HOST", "DB_USER", "DB_PASSWORD", "DB_NAME"];
const missingVars = requiredEnvVars.filter((key) => !process.env[key]);

if (missingVars.length > 0) {
  console.error(
    `❌ Setup Error: Missing required DB variables in .env: ${missingVars.join(", ")}`,
  );
  process.exit(1);
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT, 10) || 3306,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const connectDB = async () => {
  try {
    const connection = await pool.getConnection();

    console.log(
      "🚀 MySQL Database connected successfully! Ready to handle requests.",
    );

    connection.release();
  } catch (error) {
    console.error("💥 Critical Database Connection Failure!");
    console.error(`Details: ${error.stack || error.message}`);

    process.exit(1);
  }
};

module.exports = {
  pool,
  connectDB,
};
