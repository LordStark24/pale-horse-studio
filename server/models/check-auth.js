const jwt = require("jsonwebtoken");
require("dotenv").config();

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res
        .status(401)
        .json({ message: "Authentication failed: No token provided." });
    }

    const token = authHeader.split(" ")[1]; // Extract token from "Bearer <token>"
    if (!token) {
      return res
        .status(401)
        .json({ message: "Authentication failed: Token missing in header." });
    }

    // Verify the token
    const decodedToken = jwt.verify(token, process.env.SECRET_KEY); // Fixed: Use SECRET_KEY
    if (!decodedToken) {
      return res
        .status(401)
        .json({ message: "Authentication failed: Invalid token." });
    }

    // Attach the user ID to the request
    req.userData = { userId: decodedToken.id }; // Match the token's payload structure

    next(); // Allow the request to proceed
  } catch (err) {
    console.error("Error during authentication:", err.message);
    res.status(401).json({ message: "Authentication failed!" });
  }
};
