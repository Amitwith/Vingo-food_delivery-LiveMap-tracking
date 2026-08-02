const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 465,
  secure: false,
  auth: {
    user: process.env.GMAIL,
    pass: process.env.PASS, // Gmail App Password
  },
});
const sendMail = async (to, otp) => {
  try {
    await transporter.sendMail({
      from: process.env.GMAIL,
      to,
      subject: "Vingo Reset Password",

      html: `
    <div style="font-family: Arial, sans-serif; max-width:600px; margin:auto; padding:20px; border:1px solid #ddd; border-radius:8px;">
      <h2 style="color:#2563eb;">Vingo Password Reset</h2>

      <p>Hello,</p>

      <p>Your One-Time Password (OTP) is:</p>

      <h1 style="letter-spacing:5px; color:#2563eb;">${otp}</h1>

      <p>This OTP is valid for <b>5 minutes</b>.</p>

      <p>If you did not request a password reset, please ignore this email.</p>

      <hr>

      <p style="font-size:12px; color:#777;">
        © 2026 Vingo. All rights reserved.
      </p>
    </div>
  `,
    });
  } catch (error) {
    console.log("send mail error", error);
  }
};

module.exports = sendMail;
