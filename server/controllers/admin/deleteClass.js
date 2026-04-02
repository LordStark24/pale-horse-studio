const db = require("../../models");

const trainingClass = db.trainingClass; // Ensure this matches the export name in your Sequelize model

// Middleware to delete a class
const deleteTrainingClass = async (req, res, next) => {
  try {
    const classId = req.params.id; // Assuming the ID is passed as a URL parameter
    const deletedClass = await trainingClass.destroy({
      where: {
        id: classId,
      },
    });

    if (deletedClass) {
      res.status(200).send({ message: "Training class deleted successfully." });
    } else {
      // If no rows are deleted, Sequelize returns 0, which is falsy. Hence, this condition is for not found.
      res.status(404).send({ message: "Training class not found." });
    }
  } catch (error) {
    console.error("Error deleting training class:", error);
    res.status(500).send({ message: "Failed to delete training class." });
  }
};

exports.deleteTrainingClass = deleteTrainingClass;
