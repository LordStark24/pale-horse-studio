const db = require("../../models");
const Order = db.Order;
const PayPal = require("./paypalService");

exports.createOrder = async (req, res) => {
  const { subtotal, tax, total, items } = req.body;
  try {
    const order = await PayPal.createOrder(total);
    const newOrder = new Order({
      items,
      subtotal,
      tax,
      total,
      paypalOrderId: order.id,
    });
    await newOrder.save();
    res.status(201).json({ id: order.id });
  } catch (error) {
    console.error("Create Order Error:", error);
    res.status(500).json({ message: "Failed to create order" });
  }
};

exports.captureOrder = async (req, res) => {
  const { id } = req.params;
  try {
    const captureResponse = await PayPal.captureOrder(id);
    const order = await Order.findOneAndUpdate(
      { paypalOrderId: id },
      { status: "captured" },
      { new: true }
    );
    res.status(200).json(order);
  } catch (error) {
    console.error("Capture Order Error:", error);
    res.status(500).json({ message: "Failed to capture order" });
  }
};

exports.getOrder = async (req, res) => {
  const { id } = req.params;
  try {
    const order = await Order.findOne({ paypalOrderId: id });
    res.status(200).json(order);
  } catch (error) {
    console.error("Get Order Error:", error);
    res.status(500).json({ message: "Failed to fetch order" });
  }
};
