// Assuming you have Express and Sequelize set up
const express = require("express");
const db = require("../../../models"); // Adjust path as necessary
const router = express.Router();

const User = db.user;

const updateUser = async (req, res) => {
  const { id, firstName, lastName, email, role } = req.body;

  try {
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).send("User not found");
    }

    // Update user fields
    user.firstName = firstName;
    user.lastName = lastName;
    user.email = email;
    user.role = role;
    // `email` and `role` could also be updated here, but ensure you handle them carefully due to their sensitive nature
    await user.save();

    res.json(user); // Send back the updated user data
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).send("Error updating user information");
  }
};

exports.updateUser = updateUser;
