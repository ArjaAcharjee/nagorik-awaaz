const nodemailer = require("nodemailer");

const smtpPort = Number(process.env.SMTP_PORT || 587);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: smtpPort,
  secure: smtpPort === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS?.replace(/\s/g, ""),
  },
});

const sendOTPEmail = async (email, otp, purpose) => {
  try {
    // Check environment configuration
    const requiredVariables = [
      "SMTP_HOST",
      "SMTP_USER",
      "SMTP_PASS",
      "SMTP_FROM",
    ];

    const missing = requiredVariables.filter((key) => !process.env[key]);

    if (missing.length > 0) {
      throw new Error(
        `Missing SMTP environment variables: ${missing.join(", ")}`,
      );
    }

    if (
      process.env.SMTP_USER.includes("your_email") ||
      process.env.SMTP_PASS.includes("your_")
    ) {
      throw new Error("SMTP credentials still contain placeholder values.");
    }

    const subject =
      purpose === "login_2fa"
        ? "Your Nagorik Awaaz Login OTP"
        : "Nagorik Awaaz Security Verification";

    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject,
      text: `Your verification code is ${otp}. It expires in 5 minutes. Do not share this code with anyone.`,
      html: `
        <div style="font-family:Arial,sans-serif;padding:20px">
          <h2>Nagorik Awaaz</h2>
          <p>Your verification code is:</p>
          <h1 style="letter-spacing:8px">${otp}</h1>
          <p>This code expires in 5 minutes.</p>
          <p>Never share this code with anyone.</p>
        </div>
      `,
    });

    console.log("OTP Email sent successfully:", info.messageId);

    return info;
  } catch (error) {
    console.error("SMTP EMAIL ERROR:", {
      message: error.message,
      code: error.code,
      responseCode: error.responseCode,
      command: error.command,
    });

    throw error;
  }
};

module.exports = { sendOTPEmail };
