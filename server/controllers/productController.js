const customLogger = require("../utils/logger");
const db = require("../models");
const Product = db.Product;

const createProduct = async (req, res) => {
  try {
    const { name, price, description, category, stock } = req.body;
    // Use the file from the middleware
    const imagePath = req.file ? `/productImages/${req.file.filename}` : null;
    const product = await Product.create({
      name,
      price,
      description,
      category,
      stock,
      image: imagePath,
    });
    res.status(201).json({ message: "Product created successfully.", product });
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ error: "Internal Server Error." });
  }
};

module.exports = { createProduct };
