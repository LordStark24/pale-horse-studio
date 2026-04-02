const { calculateShippingCost } = require("../../utils/shipping");

const getShippingCost = (req, res) => {
  console.log("INformation for shipping Cost Calculation:", req.body);
  try {
    const { address, items } = req.body;

    // Validate input
    if (!address || !items) {
      return res.status(400).json({ error: "Address and items are required" });
    }

    const shippingCost = calculateShippingCost(address, items);
    res.status(200).json({ shippingCost });
  } catch (error) {
    console.error("Error calculating shipping cost:", error.message);
    res.status(500).json({ error: "Failed to calculate shipping cost" });
  }
};

module.exports = { getShippingCost };
