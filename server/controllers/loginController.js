const { scrypt, randomBytes } = require("crypto");
const { promisify } = require("util");
const customLogger = require("../utils/logger");
const db = require("../models");
const Customer = db.Customer;
const jwt = require("jsonwebtoken");
require("dotenv").config();

const scryptAsync = promisify(scrypt);

const login = async (req, res) => {
  const { email, password } = req.body;
  customLogger(`Login attempt: ${email}`);

  try {
    // Find a customer by their email
    const customer = await Customer.findOne({ where: { email } });

    if (!customer) {
      customLogger("Customer not found.");
      return res.status(401).send("Authentication failed: Customer not found");
    }

    // Check if email is verified
    if (!customer.isEmailVerified) {
      customLogger(`Email not verified for: ${email}`);
      return res.status(401).send("Email not verified");
    }

    customLogger(`isEmailVerified Value: ${customer.isEmailVerified}`);

    // Check if the password is properly formatted
    if (!customer.password || !customer.password.includes(":")) {
      customLogger("Invalid password format in the database.");
      return res.status(500).send("Internal Server Error");
    }

    // Extract salt from stored password
    const [storedHash, salt] = customer.password.split(":");
    customLogger(`Stored Hash: ${storedHash}`);

    // Generate hash from user-entered password using the same salt
    const enteredHashBuffer = await scryptAsync(password, salt, 64);
    const enteredHash = enteredHashBuffer.toString("hex");
    customLogger(`Entered Hash: ${enteredHash}`);

    // Compare the generated hash with the stored hash
    if (enteredHash === storedHash) {
      // If password is correct, proceed to generate token
      const token = jwt.sign({ id: customer.id }, process.env.SECRET_KEY, {
        expiresIn: 6 * 60 * 60, // 6 hours in seconds
      });

      // Set the JWT token in a cookie
      res.cookie("jwt", token, {
        maxAge: 6 * 60 * 60 * 1000,
        httpOnly: true,
      }); // Adjusted to 6 hours to match token expiry

      customLogger("Login successful.");

      // Send customer data
      return res.status(200).json({
        token,
        customerId: customer.id,
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        role: customer.role,
      });
    } else {
      customLogger("Incorrect password.");
      return res.status(401).send("Authentication failed: Incorrect password");
    }
  } catch (error) {
    console.error("Error during login:", error);
    return res.status(500).send("Internal Server Error");
  }
};

exports.login = login;
