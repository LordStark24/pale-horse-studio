const db = require("../../models");
const Customer = db.Customer;
const Order = db.Order;
const OrderItem = db.OrderItem;
const Product = db.Product;

// Function to fetch logged-in user's purchases
const getLoggedInUserOrders = async (req, res) => {
  try {
    // Validate req.userData and extract userId
    if (!req.userData || !req.userData.userId) {
      return res
        .status(401)
        .json({ message: "Unauthorized: User data is missing or invalid." });
    }

    const customerId = req.userData.userId;
    console.log("Received customerId:", customerId);

    // Fetch customer details along with orders, order items, and products
    const customerWithOrders = await Customer.findByPk(customerId, {
      include: [
        {
          model: Order,
          include: [
            {
              model: OrderItem,
              include: [
                {
                  model: Product,
                  attributes: ["name", "price", "description", "image"], // Include only necessary fields
                },
              ],
            },
          ],
        },
      ],
    });

    // Handle case where customer or orders are not found
    if (!customerWithOrders) {
      console.warn(`No orders found for customer ID: ${customerId}`);
      return res.status(404).json({ message: "Customer or orders not found." });
    }

    console.log(`Fetched orders for customer ID: ${customerId}`);
    res.json(customerWithOrders);
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res
      .status(500)
      .json({ message: "An error occurred while fetching user orders." });
  }
};

module.exports = { getLoggedInUserOrders };
