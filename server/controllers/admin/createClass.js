const express = require("express");
const db = require("../../models"); // Adjust the path according to your project structure
const TrainingClass = db.trainingClass;

// Middleware for adding a new training class
const addTrainingClass = async (req, res, next) => {
  console.log("Received Class Data:", req.body);
  try {
    const {
      className,
      shortName,
      classNumber,
      description,
      type,
      startDate,
      endDate,
      startTime,
      endTime,
      price,
    } = req.body;

    // Create a new record in the trainingClasses table
    const newClass = await TrainingClass.create({
      className,
      shortName,
      classNumber,
      description,
      type: "live-class",
      startDate,
      endDate,
      startTime,
      endTime,
      price,
    });

    console.log("New Class Created:", newClass); // Log the newly created class

    // Construct the response data
    const responseData = {
      message: "Training class added successfully",
      data: newClass,
    };

    console.log("Sending Response to Frontend:", responseData); // Log the response data

    // Send the response back to the client
    res.json(responseData);
  } catch (error) {
    console.error("Error adding training class:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.addTrainingClass = addTrainingClass;
