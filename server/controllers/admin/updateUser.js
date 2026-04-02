const express = require("express");
const db = require("../../models");

const updateUser = async (req, res) => {
  const { id } = req.params;
  try {
    const [updated] = await db.user.update(req.body, { where: { id } });
    if (updated) {
      const updatedUser = await db.user.findByPk(id);
      res.status(200).json(updatedUser);
    } else {
      res.status(404).send("User not found");
    }
  } catch (error) {
    console.error("Error updating user:", error); // It's a good practice to log the error
    res.status(500).send("Error updating user");
  }
};

exports.updateUser = updateUser;
