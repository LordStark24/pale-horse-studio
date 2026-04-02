const db = require("../../models");

// Function to search for a user by ID or email
const userSearch = async (req, res) => {
  const { searchParam } = req.params;

  try {
    // Determine whether searchParam is an ID (numeric) or email (string)
    const isNumeric = !isNaN(searchParam);
    let user;

    if (isNumeric) {
      user = await db.user.findByPk(searchParam);
    } else {
      user = await db.user.findOne({ where: { email: searchParam } });
    }

    // If user is found by ID or email, fetch additional details using the user's ID
    if (user) {
      const userWithDetails = await db.user.findByPk(user.id, {
        include: [
          { model: db.address },
          { model: db.certification },
          { model: db.purchase, include: [{ model: db.itemsPurchased }] },
          { model: db.course },
          { model: db.verification },
          // Add other models as needed
        ],
      });
      res.json(userWithDetails);
    } else {
      res.status(404).send("User not found");
    }
  } catch (error) {
    console.error("Error fetching user details:", error);
    res.status(500).send("Error fetching user details");
  }
};

exports.userSearch = userSearch;
