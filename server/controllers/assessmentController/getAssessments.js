const db = require("../../models");
const Certification = db.certification;

const getAssessmentsForUser = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Querying all certifications for the given user where attempts are <= 3
    const certifications = await Certification.findAll({
      where: {
        userId: userId,
        // attempts: {
        //   [db.Sequelize.Op.lte]: 3, // Using the 'less than or equal' operator
        // },
        passFail: {
          [db.Sequelize.Op.is]: null, // 'Not equal' operator for passFail
        },
      },
    });

    // Sending response back to client
    res.status(200).json(certifications);
  } catch (error) {
    // Handling any errors
    res.status(500).json({ error: error.message });
  }
};

exports.getAssessmentsForUser = getAssessmentsForUser;
