const { Cart } = require("../../models");
const customLogger = require("../../utils/logger");

const decreaseQuantity = async (req, res) => {
  const { cartId } = req.params; // Cart entry ID
  try {
    // Find the cart item by ID
    const cartItem = await Cart.findByPk(cartId);
    customLogger(`decrease item count for: ${cartId}`);

    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found." });
    }

    // Ensure quantity is greater than 1 before decrementing
    if (cartItem.quantity > 1) {
      cartItem.quantity -= 1;
      await cartItem.save();

      customLogger(`Decreased quantity for cart item ID: ${cartId}`);
      res.status(200).json({ message: "Quantity decreased.", cartItem });
    } else {
      res.status(400).json({ message: "Cannot decrease quantity below 1." });
    }
  } catch (error) {
    customLogger(`Error decreasing quantity: ${error.message}`);
    res
      .status(500)
      .json({ message: "An error occurred while decreasing quantity." });
  }
};

module.exports = { decreaseQuantity };
