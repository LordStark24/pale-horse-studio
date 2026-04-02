const db = require("../../models");
const Customer = db.Customer;
const Order = db.Order;
const OrderItem = db.OrderItem;
const Product = db.Product;

// Function to fetch all information for a specific customer, including orders
const getCustomerOrders = async (req, res) => {
  const { customerId } = req.params;

  console.log("Requested customer ID:", customerId);

  try {
    // Validate that the customerId is provided and numeric
    if (!customerId || isNaN(customerId)) {
      return res
        .status(400)
        .json({ message: "Invalid or missing customerId." });
    }

    // Fetch customer details along with their orders and order items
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
                },
              ],
            },
          ],
        },
      ],
    });
    console.log("returned Info", customerWithOrders);
    // If no customer or orders are found, return a 404 response
    if (!customerWithOrders) {
      return res.status(404).json({ message: "Customer or orders not found." });
    }

    // Respond with all customer data including orders
    res.json(customerWithOrders);
  } catch (error) {
    console.error("Error fetching customer data and orders:", error);
    res
      .status(500)
      .json({ message: "An error occurred while fetching customer data." });
  }
};

module.exports = { getCustomerOrders };
