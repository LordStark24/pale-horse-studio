const { Cart } = require("../../models");
const customLogger = require("../../utils/logger");

const increaseQuantity = async (req, res) => {
  const { cartId } = req.params; // Cart entry ID
  try {
    // Find the cart item by ID
    const cartItem = await Cart.findByPk(cartId);

    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found." });
    }

    // Increment the quantity
    cartItem.quantity += 1;
    await cartItem.save();

    customLogger(`Increased quantity for cart item ID: ${cartId}`);
    res.status(200).json({ message: "Quantity increased.", cartItem });
  } catch (error) {
    customLogger(`Error increasing quantity: ${error.message}`);
    res
      .status(500)
      .json({ message: "An error occurred while increasing quantity." });
  }
};

module.exports = { increaseQuantity };
