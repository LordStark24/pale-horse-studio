const { scrypt, randomBytes } = require("crypto");
const { promisify } = require("util");
const jwt = require("jsonwebtoken");
const uuid = require("uuid");
require("dotenv").config();
const sendEmail = require("./emailController");
const customLogger = require("../utils/logger");
const db = require("../models");
const Customer = db.Customer;
const Validation = db.Validation;

const scryptAsync = promisify(scrypt);

const register = async (req, res) => {
  console.log("received items:", req.body);
  customLogger(`Received details: ${JSON.stringify(req.body)}`);
  try {
    const { firstName, lastName, email, password } = req.body;
    customLogger(`Attempting to create customer: ${JSON.stringify(req.body)}`);

    // Check if customer already exists
    const existingCustomer = await Customer.findOne({ where: { email } });
    if (existingCustomer) {
      customLogger(`Customer already exists with email: ${email}`);
      return res.status(409).send("Customer already exists with this email");
    }

    // Hash the password
    const salt = randomBytes(16).toString("hex");
    const hashedPasswordBuffer = await scryptAsync(password, salt, 64);
    const hashedPassword = `${hashedPasswordBuffer.toString("hex")}:${salt}`;

    // Create the customer
    const customer = await Customer.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      // Optional fields initialized explicitly
      // phone: null,
      // billingAddress: null,
      // city: null,
      // state: null,
      // postalCode: null,
    });
    customLogger(`Customer created successfully: ${customer.id}`);

    // Generate email verification token
    const emailVerificationToken = uuid.v4();

    // Create a record in the validations table
    if (Validation) {
      await Validation.create({
        customerId: customer.id, // Use customer.id for customerId
        emailVerificationToken,
      });
    }

    // Send verification email
    const verificationLink = `${process.env.BASE_URL}/verify-email/${emailVerificationToken}`;
    const verificationHtml = `<p>Please click the following link to verify your email address:</p>
                               <a href="${verificationLink}">Verify Email</a>`;
    await sendEmail(email, "Verify Your Email", verificationHtml);

    // Generate JWT token
    const token = jwt.sign({ id: customer.id }, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });

    // Set the JWT token in a cookie
    res.cookie("jwt", token, { maxAge: 24 * 60 * 60 * 1000, httpOnly: true });

    // Respond with success
    res.status(201).json({ userId: customer.id, email: customer.email });
  } catch (error) {
    customLogger(`Error during customer registration: ${error.message}`);
    res.status(500).send("Signup failed, please try again");
  }
};

exports.register = register;
