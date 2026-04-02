const db = require("../../models");
const Customer = db.Customer;

// Update shipping information
const updateShippingInfo = async (req, res) => {
  console.log("Received Shipping Info to update:", req.body);
  console.log("Customer ID:", req.body.customerId);

  try {
    const customerId = req.body.customerId || req.user?.id; // Retrieve customerId from request or authenticated user

    if (!customerId) {
      return res.status(400).json({ message: "Customer ID is required." });
    }

    const {
      shippingAddress,
      shippingCity,
      shippingStateOrProvince,
      shippingZipOrPostalCode,
      shippingCountry,
      shippingMethod,
    } = req.body;

    // Validate required fields
    if (
      !shippingAddress ||
      !shippingCity ||
      !shippingStateOrProvince ||
      !shippingZipOrPostalCode ||
      !shippingCountry ||
      !shippingMethod
    ) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Update the customer's shipping information
    const [rowsUpdated] = await Customer.update(
      {
        shippingAddress,
        shippingCity,
        shippingStateOrProvince,
        shippingZipOrPostalCode,
        shippingCountry,
        shippingMethod,
      },
      {
        where: { id: customerId }, // Specify which customer to update
      }
    );

    if (rowsUpdated === 0) {
      return res.status(404).json({ message: "Customer not found." });
    }

    return res
      .status(200)
      .json({ message: "Shipping information updated successfully." });
  } catch (error) {
    console.error("Error updating shipping information:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

module.exports = { updateShippingInfo };
