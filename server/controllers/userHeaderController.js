const db = require("../models");
const User = db.user;

const userHeader = async (req, res) => {
  const userId = req.body.userId; // Extract user ID from the request body

  if (!userId) {
    return res.status(400).send("User ID is required");
  }

  try {
    // Fetch user details from the database using Sequelize
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).send("User not found");
    }

    res.json({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    });
  } catch (error) {
    console.error("Error fetching user info:", error);
    res.status(500).send("Internal Server Error");
  }
};

exports.userHeader = userHeader;
