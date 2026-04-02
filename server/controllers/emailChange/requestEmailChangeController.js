const express = require("express");
const uuid = require("uuid");
require("dotenv").config();
const customLogger = require("../../utils/logger");
const sendEmail = require("../emailController"); // Assuming this is your email sending function
const db = require("../../models"); // Adjust the path to your models directory

const User = db.user;
const Validation = db.verification;

const requestEmailChange = async (req, res) => {
  try {
    const { userId } = req.params;
    const { newEmail } = req.body;
    customLogger("User email Change request Process Started");
    customLogger(`Data Received for Request: ${JSON.stringify(req.body)}`);
    customLogger(`User requesting email change: ${userId}`);
    customLogger(`User requesting email change new email ${newEmail}`);

    // Basic validation
    if (!newEmail) {
      return res.status(400).send("New email address is required");
    }

    // Check if new email is already in use
    const emailExists = await User.findOne({ where: { email: newEmail } });
    if (emailExists) {
      return res.status(400).send("Email already in use");
    }

    // Generate a verification token
    const emailVerificationToken = uuid.v4();

    // Save the token and temporary new email in the Validation table
    await Validation.update(
      {
        emailVerificationToken: emailVerificationToken,
        newEmailRequested: newEmail,
        emailVerified: "false",
        // Add logic here to store the new email
      },
      { where: { userId: userId } }
    );
    customLogger(`Update Result: ${JSON.stringify(Validation)}`);
    console.log("Validation model:", Validation);

    // Send verification email
    const verificationLink = `${process.env.BASE_URL}/verify-changed-email/${emailVerificationToken}`;
    const verificationHtml = `<p>Please click the following link to verify your new email address:</p>
                                 <a href="${verificationLink}">Verify New Email</a>`;
    await sendEmail(newEmail, "Verify Your New Email", verificationHtml);

    res.send("Verification email sent to the new email address");
  } catch (error) {
    console.log(error);
    customLogger({
      message: `Error in requestEmailChange`,
      error: error.message,
    });

    res.status(500).send("Failed to request email update");
  }
};

exports.requestEmailChange = requestEmailChange;
