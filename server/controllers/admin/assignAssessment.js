const db = require("../../models");
const Certification = db.certification;

const assignAssessment = async (req, res) => {
  const { userId, assessmentId, certName } = req.body;

  try {
    // Directly using Sequelize's `create` method to insert a new record
    await Certification.create({
      userId,
      assessmentId,
      certName,
      score: null,
      dateOfAssessment: null,
      certNumber: null,
      attempts: null,
      passFail: null,
      // You can set default or null values for other fields if required
    });
    res.status(200).json({ message: "Assessment assigned successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to assign assessment" });
  }
};

exports.assignAssessment = assignAssessment;
