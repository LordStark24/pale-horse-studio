//This one works jan 14 2024
const db = require("../../models");
const Certifications = db.certification;

const addCertification = async (req, res, next) => {
  try {
    // Extracting certification data from request body
    const {
      userId,
      assessmentId,
      certName,
      score,
      dateOfAssessment,
      certNumber,
      attempts,
      passFail,
    } = req.body;

    // Creating a new certification record
    const newCertification = await Certifications.create({
      userId,
      assessmentId,
      certName,
      score,
      dateOfAssessment,
      certNumber,
      attempts,
      passFail,
    });

    // Sending response back to client
    res.status(201).json(newCertification);
  } catch (error) {
    // Handling any errors
    res.status(400).json({ error: error.message });
  }
};

exports.addCertification = addCertification;
