const db = require("../../models");
const Certification = db.certification;

const getCertificationsForUser = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Querying all certifications for the given user
    const certifications = await Certification.findAll({
      where: {
        userId: userId,
        passFail: "pass",
      },
    });

    // Sending response back to client
    res.status(200).json(certifications);
  } catch (error) {
    // Handling any errors
    res.status(500).json({ error: error.message });
  }
};

exports.getCertificationsForUser = getCertificationsForUser;
