const express = require("express");
const db = require("../../models");

const User = db.user;

const updateEmail = async (req, res) => {
  try {
    const { userId, newEmail } = req.body;
    const updateResult = await User.update(
      { email: newEmail },
      { where: { id: userId } }
    );

    if (updateResult[0] === 0) {
      return res.status(400).send("Email update failed.");
    }

    res.send("Email updated successfully");
  } catch (error) {
    res.status(500).send("Failed to update email");
  }
};

exports.updateEmail = updateEmail;
