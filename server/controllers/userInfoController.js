const express = require("express");
const db = require("../models");

const User = db.user;

const getUserInfo = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id, {
      include: [
        {
          model: db.users,
        },
        {
          model: db.address,
        },
        {
          model: db.purchase,
        },
        {
          model: db.certification,
        },
        {
          model: db.course,
        },
      ],
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getUserInfo = getUserInfo;
