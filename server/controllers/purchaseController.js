// POST route for creating a new purchase
app.post("/api/purchases", async (req, res) => {
  const transaction = await db.sequelize.transaction();

  try {
    const { userId, purchaseItems } = req.body;

    // Validation for userId and purchaseItems goes here

    for (const item of purchaseItems) {
      const purchase = {
        userId: userId,
        purchaseDate: item.purchaseDate,
        name: item.name,
        price: item.price,
        type: item.type,
        quantity: item.quantity,
      };

      const newPurchase = await db.purchase.create(purchase, { transaction });

      // If the item type is 'assessment', also create a record in the certifications table
      if (item.type === "assessment") {
        await db.certification.create(
          {
            userId: userId,
            assessmentId: item.id, // Assuming this maps to `assessmentId` in the `certifications` table
            certName: item.name, // This is an assumption, adjust according to your data
            // Other fields like score, dateOfAssessment, certNumber, attempts, passFail
            // You will need to adjust these based on your application logic
          },
          { transaction }
        );
      }
    }

    // Commit the transaction
    await transaction.commit();
    res.status(201).json({ message: "Purchase created successfully" });
  } catch (error) {
    // If something goes wrong, rollback the transaction
    await transaction.rollback();
    res.status(400).json({ error: error.message });
  }
});
