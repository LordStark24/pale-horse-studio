const db = require("../../models");

const User = db.user;
const Purchase = db.purchase;
const Certification = db.certification;
const ItemsPurchased = db.itemsPurchased;

const savePurchases = async (req, res) => {
  try {
    const { userId, purchaseSummary, purchaseItems } = req.body;
    console.log("Data Received:", req.body);

    // Step 0: Verify if user exists
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Step 1: Loop through each purchase item and create a record
    const purchase = await Purchase.create({
      userId: userId,
      orderNumber: purchaseSummary.orderNumber,
      subtotal: purchaseSummary.subtotal,
      tax: purchaseSummary.tax,
      total: purchaseSummary.total,
      purchaseDate: purchaseSummary.purchaseDate,
    });

    // Loop through each item and create corresponding records in itemsPurchased
    for (const item of purchaseItems) {
      try {
        await ItemsPurchased.create({
          userId: userId,
          itemId: item.itemId,
          orderNumber: purchaseSummary.orderNumber,
          itemName: item.itemName,
          itemDescription: item.itemDescription,
          type: item.type,
          quantity: item.quantity,
          price: item.price,
        });
      } catch (err) {
        console.error("Error creating item purchased record for item:", item);
        console.error("Detailed error:", err);
        return res.status(500).json({
          message: "Error processing item purchase",
          error: err.message,
        });
        // Optionally, you might want to break the loop or handle the error differently.
      }

      console.log("purchase data:", purchase);

      // Step 2: Check if item type is 'assessment' and handle certification
      if (item.type === "assessment") {
        const [certification, created] = await Certification.findOrCreate({
          where: {
            userId: userId,
            assessmentId: item.assessmentId,
          },
          defaults: {
            userId: userId,
            certName: item.certName,
            assessmentId: item.assessmentId,
            score: 0,
            attempts: 0,
          },
        });

        if (!created) {
          // Update certification if it already exists
          await Certification.update(
            {
              score: 0,
              attempts: 0,
              // Update other fields as necessary
            },
            {
              where: {
                id: certification.id,
              },
            }
          );
        }

        console.log("certification data:", certification.get({ plain: true }));
      }
    }

    // Send a success response
    res.status(200).json({ message: "Purchase saved successfully" });
  } catch (error) {
    console.error("Error handling purchase:", error);
    // Send an error response
    res
      .status(500)
      .json({ message: "Error processing purchase", error: error.message });
  }
};

exports.savePurchases = savePurchases;
