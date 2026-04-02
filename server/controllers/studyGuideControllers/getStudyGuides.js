const db = require("../../models");
const ItemsPurchased = db.itemsPurchased;

const getStudyGuides = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Querying all certifications for the given user
    const purchases = await ItemsPurchased.findAll({
      where: {
        userId: userId,
        type: "study-guide",
      },
    });

    // Sending response back to client
    res.status(200).json(purchases);
  } catch (error) {
    // Handling any errors
    res.status(500).json({ error: error.message });
  }
};

exports.getStudyGuides = getStudyGuides;
