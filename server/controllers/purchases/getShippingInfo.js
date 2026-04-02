const db = require("../../models"); // Import Sequelize models
const Customer = db.Customer; // Access the Customer model

// Get shipping information
const getShippingInfo = async (req, res) => {
  try {
    const customerId = req.query.customerId || req.user?.id;
    console.log("Customer ID received:", customerId);

    if (!customerId) {
      return res.status(400).json({ message: "Customer ID is required." });
    }

    const customer = await Customer.findByPk(customerId, {
      attributes: [
        "shippingAddress",
        "shippingCity",
        "shippingStateOrProvince", // Ensure the field matches the model
        "shippingZipOrPostalCode",
        "shippingCountry",
        "shippingMethod",
      ],
    });

    if (!customer) {
      return res.status(404).json({ message: "Customer not found." });
    }

    res.status(200).json(customer);
  } catch (error) {
    console.error("Error fetching shipping information:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

module.exports = { getShippingInfo };
