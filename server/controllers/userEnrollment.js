const express = require("express");
const db = require("../models"); // Adjust the path according to your project structure
const TrainingClass = db.trainingClass;

const userEnrollmentList = async (req, res) => {
  try {
    const userId = req.params.userId;
    // Fetch all ClassEnrollments for the user, including the related TrainingClass data
    const enrollments = await db.classEnrollment.findAll({
      where: { userId: userId },
      include: [
        {
          model: db.trainingClass,
          as: "trainingClass", // Match the alias defined in your associations
          attributes: [
            "id",
            "className",
            "classNumber",
            "description",
            "startDate",
            "endDate",
          ],
        },
      ],
    });

    // Map the enrollments to extract just the TrainingClass data
    const enrolledClasses = enrollments.map(
      (enrollment) => enrollment.trainingClass
    ); // Corrected mapping

    res.json(enrolledClasses);
  } catch (error) {
    console.error("Error fetching enrolled classes:", error);
    res.status(500).send("Internal server error");
  }
};

exports.userEnrollmentList = userEnrollmentList;
