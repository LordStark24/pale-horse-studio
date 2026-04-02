// Updated addItemToCart.js
const express = require("express");
const customLogger = require("../../utils/logger");
const db = require("../../models");
const Cart = db.Cart;
const Product = db.Product;

const addItemToCart = async (req, res, next) => {
  const { userId, productId, quantity } = req.body;

  customLogger(`Received add to cart info: ${JSON.stringify(req.body)}`);

  const customerId = userId;

  if (!userId || !productId || !quantity || quantity <= 0) {
    return res.status(400).json({
      message:
        "Invalid input. userId, productId, and quantity are required, and quantity must be greater than zero.",
    });
  }

  try {
    // Check if the product exists and has enough stock
    const product = await Product.findByPk(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found. Please provide a valid productId.",
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        message: `Insufficient stock. Only ${product.stock} items available.`,
      });
    }

    // Add or update the cart item
    const [cartItem, created] = await Cart.findOrCreate({
      where: { customerId, productId },
      defaults: { quantity },
    });

    if (!created) {
      // If the item already exists, update the quantity
      if (cartItem.quantity + quantity > product.stock) {
        return res.status(400).json({
          message: `Adding ${quantity} exceeds available stock. Current quantity in cart: ${cartItem.quantity}.`,
        });
      }

      cartItem.quantity += quantity;
      await cartItem.save();
    }

    return res.status(200).json({
      message: "Item successfully added to cart.",
      cartItem,
    });
  } catch (error) {
    customLogger(`Error adding item to cart: ${error.message}`);
    return res.status(500).json({
      message:
        "An error occurred while adding the item to the cart. Please try again later.",
    });
  }
};

module.exports = { addItemToCart };

// const express = require("express");
// const customLogger = require("../../utils/logger");
// const router = express.Router();
// const db = require("../../models");
// const Cart = db.Cart;

// const addItemToCart = async (req, res, next) => {
//   const { userId, productId, quantity } = req.body;
//   customLogger(`received add to Cart info: ${JSON.stringify(req.body)}`);
//   console.log("received cart item:");

//   const customerId = userId;

//   try {
//     const [cartItem, created] = await Cart.findOrCreate({
//       where: { customerId, productId },
//       defaults: { quantity },
//     });

//     if (!created) {
//       cartItem.quantity += quantity;
//       await cartItem.save();
//     }

//     res.status(201).json(cartItem);
//   } catch (error) {
//     res.status(500).json({ error: "Failed to add item to cart" });
//   }
// };

// exports.addItemToCart = addItemToCart;
