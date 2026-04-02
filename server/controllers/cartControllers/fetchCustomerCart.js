const express = require("express");
const customLogger = require("../../utils/logger");
const router = express.Router();
const db = require("../../models");
const Cart = db.Cart;
const Product = db.Product;
const Customer = db.Customer;

const fetchCustomerCart = async (req, res) => {
  const { userId } = req.params;

  customLogger(`Fetching cart for userId: ${userId}`);

  if (!userId) {
    return res.status(400).json({ message: "User ID is required." });
  }

  try {
    const cartItems = await Cart.findAll({
      where: { customerId: userId },
      include: [
        {
          model: Product,
          as: "Product", // Use the correct alias
          attributes: [
            "id",
            "name",
            "price",
            "description",
            "category",
            "image",
          ],
        },
      ],
      logging: console.log, // Log the SQL query
    });

    if (!cartItems || cartItems.length === 0) {
      return res
        .status(404)
        .json({ message: "No cart items found for this user." });
    }

    customLogger(`Fetched cart items: ${JSON.stringify(cartItems, null, 2)}`);
    return res.status(200).json(cartItems);
  } catch (error) {
    customLogger(`Failed to fetch cart items: ${error.message}`);
    return res
      .status(500)
      .json({ message: "An error occurred while fetching cart items." });
  }
};

module.exports = { fetchCustomerCart };
