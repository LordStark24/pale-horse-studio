const express = require("express");
const db = require("../../models");

const getClassEnrolledUsers = async (req, res) => {
  const classNumber = req.params.classNumber;
  try {
    const trainingClass = await db.trainingClass.findOne({
      where: { classNumber: classNumber },
    });

    if (!trainingClass) {
      return res.status(404).json({ message: "Class not found" });
    }

    const enrollments = await db.classEnrollment.findAll({
      where: { classId: trainingClass.id },
      include: [
        {
          model: db.user,
          as: "user",
          attributes: ["id", "firstName", "lastName", "email"],
        },
      ],
    });

    const usersEnrolled = enrollments.map((enrollment) => enrollment.user);

    // Modify the response to include class details and enrolled users
    res.json({
      classNumber: trainingClass.classNumber,
      className: trainingClass.className,
      usersEnrolled: usersEnrolled,
    });
  } catch (error) {
    console.error("Error finding users enrolled in class:", error);
    res.status(500).json({ message: "Failed to retrieve users" });
  }
};

exports.getClassEnrolledUsers = getClassEnrolledUsers;
