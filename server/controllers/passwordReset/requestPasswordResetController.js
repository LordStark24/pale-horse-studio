const db = require("../../models");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv").config();
const sendEmail = require("../emailController");
const User = db.user;
const Validation = db.verification;

const requestPasswordReset = async (req, res) => {
  try {
    const { email } = req.body;

    // Find user by email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).send("User not found");
    }

    const token = jwt.sign({ email }, process.env.secretKey, {
      expiresIn: "1h",
    });

    // Base64 encode the token
    const base64Token = Buffer.from(token).toString("base64");

    // Store the token
    await Validation.update(
      {
        passwordResetToken: base64Token,
        passwordResetExpires: new Date(Date.now() + 3600000),
      },
      { where: { userId: user.id } }
    );

    // Sending verification email
    const verificationLink = `${process.env.BASE_URL}/reset-password/${base64Token}`;
    const verificationHtml = `<p>Please click the following link to reset your password:</p>
                               <a href="${verificationLink}">Reset Password</a>`;
    await sendEmail(email, "Password Reset", verificationHtml);

    res.send("Password reset email sent.");
  } catch (error) {
    console.error(error);
    res.status(500).send("An error occurred while processing your request.");
  }
};

exports.requestPasswordReset = requestPasswordReset;
