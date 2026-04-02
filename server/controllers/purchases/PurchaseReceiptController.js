const PDFDocument = require("pdfkit");
const fs = require("fs");
const nodemailer = require("nodemailer");
const path = require("path");
const db = require("../../models");

const User = db.user;
const Purchase = db.purchase;
const Certification = db.certification;
const ItemsPurchased = db.itemsPurchased;

// Function to generate a table row
function generateTableRow(
  doc,
  y,
  c1,
  c2,
  c3,
  isHeader,
  startX,
  itemColWidth,
  qtyColWidth,
  priceColWidth
) {
  const fontSize = isHeader ? 12 : 10;
  doc.fontSize(fontSize);
  doc
    .text(c1, startX, y, { width: itemColWidth })
    .text(c2, startX + itemColWidth, y, { width: qtyColWidth, align: "right" })
    .text(c3, startX + itemColWidth + qtyColWidth, y, {
      width: priceColWidth,
      align: "right",
    });
}

// Function to create the receipt PDF
async function createReceiptPDF(
  purchaseSummary,
  purchaseItems,
  filePath,
  user
) {
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(filePath));

  // Page layout variables
  const pageWidth = 600;
  const tableWidth = 500;
  const startX = (pageWidth - tableWidth) / 2;
  const itemColWidth = 200;
  const qtyColWidth = 150;
  const priceColWidth = 150;

  // Add logo
  const logoPath = path.join(__dirname, "../../images/logo.png");
  doc.image(logoPath, 50, 45, { width: 150 });

  // Add company details
  doc
    .fontSize(20)
    .text("INVOICE", 200, 65, { align: "right" })
    .fontSize(10)
    .text("https://starkagile.com", 50, 80, { align: "left" })
    .text("inquire@starkagile.com", 50, 95, { align: "left" });

  // Format date
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Add order and account details
  doc
    .fontSize(12)
    .text(`Invoice Details`, 50, 185)
    .fontSize(10)
    .text(`Invoice Number: ${purchaseSummary.orderNumber}`, 50, 200)
    .text(`Invoice Date: ${formattedDate}`, 50, 215)
    .fontSize(12)
    .text(`Bill to:`, 400, 185)
    .fontSize(10)
    .text(user.firstName + " " + user.lastName, 400, 200)
    .text(user.email, 400, 215);

  // Add table header
  let yPosition = 330;
  generateTableRow(
    doc,
    yPosition,
    "Item",
    "Quantity",
    "Price",
    true,
    startX,
    itemColWidth,
    qtyColWidth,
    priceColWidth
  );

  // List items in the table
  for (let i = 0; i < purchaseItems.length; i++) {
    const item = purchaseItems[i];
    yPosition += 20;
    generateTableRow(
      doc,
      yPosition,
      item.itemName,
      item.quantity.toString(),
      `$${item.price.toFixed(2)}`,
      false,
      startX,
      itemColWidth,
      qtyColWidth,
      priceColWidth
    );
  }

  // Add subtotal, tax, and total
  yPosition += 30;
  doc
    .fontSize(10)
    .text(
      `Subtotal: $${purchaseSummary.subtotal.toFixed(2)}`,
      startX + itemColWidth + qtyColWidth,
      yPosition,
      { width: priceColWidth, align: "right" }
    )
    .text(
      `Tax: $${purchaseSummary.tax.toFixed(2)}`,
      startX + itemColWidth + qtyColWidth,
      yPosition + 15,
      { width: priceColWidth, align: "right" }
    )
    .text(
      `Total: $${purchaseSummary.total.toFixed(2)}`,
      startX + itemColWidth + qtyColWidth,
      yPosition + 30,
      { width: priceColWidth, align: "right" }
    )
    .text(
      `Amount Paid: $${purchaseSummary.total.toFixed(2)}`,
      startX + itemColWidth + qtyColWidth,
      yPosition + 60,
      { width: priceColWidth, align: "right" }
    )
    .text(
      `Balance Owing: $${
        purchaseSummary.total.toFixed(2) - purchaseSummary.total.toFixed(2)
      }`,
      startX + itemColWidth + qtyColWidth,
      yPosition + 75,
      { width: priceColWidth, align: "right" }
    );

  // Footer text
  doc.fontSize(10).text("Thank you for your business.", 50, 650, {
    align: "center",
    width: 500,
  });

  doc.end();
}

// Function to send the receipt email
async function sendEmail(to, subject, htmlContent, attachments) {
  let transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  let mailOptions = {
    from: process.env.EMAIL_USER,
    to: to,
    subject: subject,
    html: htmlContent,
    attachments: attachments,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Message sent: %s", info.messageId);
  } catch (error) {
    console.error("Error sending email: ", error);
    throw error;
  }
}

// Main function to handle purchase saving, PDF generation, and email sending
const savePurchasesPDF = async (req, res) => {
  try {
    const { userId, purchaseSummary, purchaseItems } = req.body;

    // Verify if user exists
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Create a purchase record
    const purchase = await Purchase.create({
      userId: userId,
      orderNumber: purchaseSummary.orderNumber,
      subtotal: purchaseSummary.subtotal,
      tax: purchaseSummary.tax,
      total: purchaseSummary.total,
      purchaseDate: purchaseSummary.purchaseDate,
    });

    // Create records for each purchased item
    for (const item of purchaseItems) {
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

      // Check if the item type is 'assessment' and save to Certifications table
      if (item.type === "assessment") {
        await Certification.create({
          userId: userId,
          assessmentId: item.assessmentId, // assuming assessmentId is part of the item
          certName: item.certName, // assuming certName is part of the item
          // Add other necessary fields if any
        });
      }
    }

    // Generate a custom file name for the PDF
    const fileName = `${user.firstName}_${user.lastName}_${purchaseSummary.orderNumber}.pdf`;
    const filePath = `receipts/${fileName}`;

    // Generate PDF receipt
    await createReceiptPDF(purchaseSummary, purchaseItems, filePath, user);

    // Send email with the receipt
    const userEmail = user.email; // Ensure you have the user's email
    const emailContent =
      "Thank you for your business. Please find your paid invoice as receipt attached.";
    const attachments = [{ filename: fileName, path: filePath }];

    await sendEmail(
      userEmail,
      "Your Purchase Receipt from Stark Agile",
      emailContent,
      attachments
    );

    // Send a success response
    res.status(200).json({ message: "Purchase saved successfully" });
  } catch (error) {
    console.error("Error handling purchase:", error);
    res
      .status(500)
      .json({ message: "Error processing purchase", error: error.message });
  }
};

exports.savePurchasesPDF = savePurchasesPDF;
