const db = require("../../models");
const Certifications = db.certification;

const addOrUpdateCertification = async (req, res, next) => {
  try {
    const {
      userId,
      assessmentId,
      score,
      dateOfAssessment,
      certNumber, // This field might be null
      attempts,
      passFail,
    } = req.body;

    // If certNumber is null, default it to 0
    const validCertNumber = certNumber != null ? certNumber : 0;

    // Using findOrCreate to find or create a new certification record
    const [certification, created] = await Certifications.findOrCreate({
      where: {
        userId: userId,
        assessmentId: assessmentId,
      },
      defaults: {
        userId,
        assessmentId,
        score,
        dateOfAssessment,
        certNumber: validCertNumber,
        attempts: 1, // Initialize with 1 on creation
        passFail,
      },
    });

    // If the record already exists and is not newly created, increment attempts and update
    if (!created) {
      let newAttempts = certification.attempts + 1; // Increment attempts

      await certification.update({
        score,
        dateOfAssessment,
        certNumber: validCertNumber, // Update certNumber
        attempts: newAttempts, // Update with incremented attempts
        passFail,
      });
    }

    // Sending response back to client
    res.status(201).json(certification);
  } catch (error) {
    // Handling any errors
    res.status(400).json({ error: error.message });
  }
};

exports.addOrUpdateCertification = addOrUpdateCertification;
