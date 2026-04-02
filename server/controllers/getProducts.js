const customLogger = require("../utils/logger");
const db = require("../models");
const Product = db.Product;

// Fetch all products
const getProducts = async (req, res) => {
  console.log("received request for products", req.body);
  try {
    // Retrieve all products from the database
    const products = await Product.findAll();

    customLogger(`Fetched ${products.length} products from the database.`);
    res
      .status(200)
      .json({ message: "Products retrieved successfully.", products });
    console.log("returned products", products);
  } catch (error) {
    console.error("Error retrieving products:", error);
    res.status(500).json({ error: "Internal Server Error." });
  }
};

module.exports = { getProducts };
