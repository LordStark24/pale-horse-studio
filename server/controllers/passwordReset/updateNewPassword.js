const db = require("../../models");
const jwt = require("jsonwebtoken");
const { scrypt, randomBytes } = require("crypto");
const { promisify } = require("util");
const dotenv = require("dotenv").config();
const User = db.user;
const Validation = db.verification;

const scryptAsync = promisify(scrypt);

const updateNewPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    // Decode the base64 token
    const decodedBase64Token = Buffer.from(token, "base64").toString("ascii");

    // Verify the JWT token
    const decodedJwt = jwt.verify(decodedBase64Token, process.env.secretKey);

    // Find the validation record by token
    const validation = await Validation.findOne({
      where: { passwordResetToken: token },
    });

    if (!validation || validation.passwordResetExpires < new Date()) {
      return res.status(400).send("Token is invalid or has expired.");
    }

    // Retrieve the userId from the validation record
    const userId = validation.userId;

    // Hash the new password
    const salt = randomBytes(16).toString("hex");
    const hashedPasswordBuffer = await scryptAsync(newPassword, salt, 64);
    const hashedPassword = `${hashedPasswordBuffer.toString("hex")}:${salt}`;

    // Update the user's password using the userId
    await User.update({ password: hashedPassword }, { where: { id: userId } });

    // Optionally, invalidate the token after use
    await Validation.update(
      { passwordResetToken: null },
      { where: { userId: userId } }
    );

    res.send("Password has been successfully reset.");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error resetting password.");
  }
};

exports.updateNewPassword = updateNewPassword;
