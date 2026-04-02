const db = require("../../models");

const User = db.user;

// Middleware to delete a user by ID
const deleteUser = async (req, res, next) => {
  const { userId } = req.params;
  console.log("User Id to Delete:", userId);

  try {
    // Attempt to delete the user directly using the ID
    const numDeleted = await User.destroy({
      where: { id: userId },
    });

    // Check if any user was deleted (numDeleted)
    if (numDeleted === 0) {
      // If no user was deleted, it means the user doesn't exist
      return res.status(404).send({ message: "User not found" });
    }

    // Send a success response
    res.send({ message: "User deleted successfully" });
  } catch (error) {
    // If an error occurs, send a 500 response
    console.error("Error deleting user:", error);
    res.status(500).send({ message: "Error deleting the user" });
  }
};

exports.deleteUser = deleteUser;
