const express = require("express");
const db = require("../../models");

const TrainingClass = db.trainingClass;

// Function to get all users
const getAllClasses = async (req, res) => {
  try {
    const users = await TrainingClass.findAll();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getAllClasses = getAllClasses;
