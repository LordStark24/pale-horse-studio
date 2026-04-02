const db = require("../models");
const customLogger = require("../utils/logger");
const Customer = db.Customer; // Ensure correct capitalization of Customer model
const Validation = db.Validation; // Ensure correct capitalization of Validation model

const verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;
    customLogger(`Email Validation Process - Token Received: ${token}`);

    // Find the validation record with the given token
    const validation = await Validation.findOne({
      where: { emailVerificationToken: token },
    });

    if (validation) {
      // Update the corresponding customer's emailVerified field
      const customer = await Customer.findByPk(validation.customerId); // Assuming customerId links Validation to Customer
      if (!customer) {
        return res.status(404).send("Customer not found for this token.");
      }

      // Update the emailVerified field in the Customer table
      customer.isEmailVerified = true; // Assuming isEmailVerified exists in Customer model
      await customer.save();

      // Optionally, you can remove or invalidate the token
      await validation.destroy(); // Delete the validation record

      res.send("Email successfully verified.");
    } else {
      res.status(404).send("Invalid or expired verification link");
    }
  } catch (error) {
    console.error("Error verifying email:", error);
    res.status(500).send("Error verifying email");
  }
};

exports.verifyEmail = verifyEmail;
