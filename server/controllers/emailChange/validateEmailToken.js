const express = require("express");
const db = require("../../models");

const Validation = db.verification;

const validateToken = async (req, res) => {
  const { token } = req.params;
  try {
    const validationEntry = await Validation.findOne({
      where: { emailVerificationToken: token },
    });

    if (!validationEntry) {
      return res.status(404).send("Invalid or expired token");
    }

    // Update the emailVerified field to true
    await Validation.update(
      { emailVerified: true },
      { where: { emailVerificationToken: token } }
    );

    // Token is valid, return necessary information for updating email
    res.send({
      userId: validationEntry.userId,
      newEmailRequested: validationEntry.newEmailRequested,
    });
  } catch (error) {
    console.log("Error:", error);
    res.status(500).send("Failed to verify email change");
  }
};

exports.validateToken = validateToken;
