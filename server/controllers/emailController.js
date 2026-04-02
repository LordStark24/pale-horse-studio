require("dotenv").config();
const nodemailer = require("nodemailer");

// Using environment variables for credentials
let transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT, // SSL Port
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER, // Your email user from environment variable
    pass: process.env.EMAIL_PASS, // Your password from environment variable
  },
});

// Async function to send email
const sendEmail = async (to, subject, htmlContent) => {
  let mailOptions = {
    from: process.env.EMAIL_USER,
    to: to, // list of receivers
    subject: subject,
    html: htmlContent, // HTML body content passed as a parameter
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Message sent: %s", info.messageId);
    return info;
  } catch (error) {
    console.error("Error sending email: ", error);
    throw error;
  }
};

module.exports = sendEmail;
