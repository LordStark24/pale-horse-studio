const { Cart } = require("../../models");
const customLogger = require("../../utils/logger");

const deleteProductFromCart = async (req, res) => {
  const { cartId } = req.params; // Cart entry ID
  try {
    // Find the cart item by ID
    const cartItem = await Cart.findByPk(cartId);

    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found." });
    }

    // Delete the cart item
    await cartItem.destroy();

    customLogger(`Deleted cart item ID: ${cartId}`);
    res.status(200).json({ message: "Product removed from cart." });
  } catch (error) {
    customLogger(`Error deleting cart item: ${error.message}`);
    res
      .status(500)
      .json({ message: "An error occurred while deleting cart item." });
  }
};

module.exports = { deleteProductFromCart };
