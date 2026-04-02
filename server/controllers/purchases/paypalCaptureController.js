const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");
const nodemailer = require("nodemailer");
const paypal = require("@paypal/checkout-server-sdk");
const db = require("../../models");
const paypalClient = require("../../utils/paypalClient").client();
const dotenv = require("dotenv").config();

const Customer = db.Customer;
const Order = db.Order;
const OrderItem = db.OrderItem;
const Product = db.Product;
const Cart = db.Cart;

// Utility function for generating table rows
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
  doc
    .fontSize(fontSize)
    .text(c1, startX, y, { width: itemColWidth })
    .text(c2, startX + itemColWidth, y, { width: qtyColWidth, align: "right" })
    .text(c3, startX + itemColWidth + qtyColWidth, y, {
      width: priceColWidth,
      align: "right",
    });
}

// Function to generate a PDF receipt
async function createReceiptPDF(
  purchaseSummary,
  purchaseItems,
  filePath,
  user,
  orderId
) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument();
    const writeStream = fs.createWriteStream(filePath);

    writeStream.on("finish", () => {
      console.log("PDF successfully written to:", filePath);
      resolve();
    });

    writeStream.on("error", (err) => {
      console.error("Error writing PDF:", err);
      reject(err);
    });

    doc.pipe(writeStream);

    const pageWidth = 600;
    const tableWidth = 500;
    const startX = (pageWidth - tableWidth) / 2;
    const itemColWidth = 200;
    const qtyColWidth = 150;
    const priceColWidth = 150;

    doc.image(path.join(__dirname, "../../images/logo.png"), 50, 45, {
      width: 150,
    });
    doc
      .fontSize(20)
      .text("INVOICE", 200, 65, { align: "right" })
      .fontSize(10)
      .text("https://blackhatcasting.com", 50, 90, { align: "left" })
      .text("inquire@blackhatcasting.com", 50, 105, { align: "left" });

    const formattedDate = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    doc
      .fontSize(12)
      .text(`Invoice Details`, 50, 185)
      .fontSize(10)
      .text(`Invoice Number: ${orderId}`, 50, 200)
      .text(`Invoice Date: ${formattedDate}`, 50, 215)
      .fontSize(12)
      .text(`Bill to:`, 400, 185)
      .fontSize(10)
      .text(`${user.firstName} ${user.lastName}`, 400, 200)
      .text(user.email, 400, 215);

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

    purchaseItems.forEach((item) => {
      yPosition += 20;
      generateTableRow(
        doc,
        yPosition,
        item.name,
        item.quantity.toString(),
        `$${item.price.toFixed(2)}`,
        false,
        startX,
        itemColWidth,
        qtyColWidth,
        priceColWidth
      );
    });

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
      );

    doc.fontSize(10).text("Thank you for your business.", 50, 650, {
      align: "center",
      width: 500,
    });

    doc.end();
  });
}

// Function to send notification email
async function sendNotificationEmail(order, user, purchaseItems) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const itemsDetails = purchaseItems
    .map(
      (item) =>
        `- ${item.name} (Quantity: ${
          item.quantity
        }, Price: $${item.price.toFixed(2)})`
    )
    .join("\n");

  const emailContent = `
    New order placed!

    Customer Details:
    Name: ${user.firstName} ${user.lastName}
    Email: ${user.email}

    Order Details:
    Order ID: ${order.id}
    Subtotal: $${parseFloat(order.subtotal).toFixed(2)}
    Tax: $${parseFloat(order.tax).toFixed(2)}
    Total: $${parseFloat(order.total).toFixed(2)}

    Items:
    ${itemsDetails}
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.NOTIFICATION_EMAIL,
    subject: `New Order Received - Order ID: ${order.id}`,
    text: emailContent,
  });

  console.log(`Notification email sent to ${process.env.NOTIFICATION_EMAIL}`);
}

// Main PayPal capture order function
const paypalCaptureOrder = async (req, res) => {
  console.log("Order ID from Frontend:", req.params.orderId);
  console.log("Received request body:", req.body);

  const { purchaseSummary, purchaseItems } = req.body;

  if (!purchaseSummary || !purchaseSummary.userId) {
    return res
      .status(400)
      .json({ error: "Missing purchase summary or user ID" });
  }

  const customerId = purchaseSummary.userId;

  try {
    console.log("Fetching user...");
    const user = await Customer.findByPk(customerId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    console.log("User fetched:", user);

    const result = await db.sequelize.transaction(async (t) => {
      console.log("Capturing order from PayPal...");
      const captureOrder = new paypal.orders.OrdersCaptureRequest(
        req.params.orderId
      );
      const captureResponse = await paypalClient.execute(captureOrder);

      const captures =
        captureResponse.result.purchase_units?.[0]?.payments?.captures?.[0];
      if (!captures) {
        throw new Error("Payment capture details not available");
      }

      const orderData = {
        customerId,
        paypalOrderId: req.params.orderId,
        subtotal: purchaseSummary.subtotal,
        tax: purchaseSummary.tax,
        total: purchaseSummary.total,
        purchaseDate: new Date(captures.create_time),
      };

      console.log("Creating order...");
      const order = await Order.create(orderData, { transaction: t });

      for (const item of purchaseItems) {
        console.log(`Processing item: ${item.name}`);
        await OrderItem.create(
          {
            orderId: order.id,
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          },
          { transaction: t }
        );

        const product = await Product.findByPk(item.productId, {
          transaction: t,
        });
        if (!product) {
          throw new Error(`Product with ID ${item.productId} not found.`);
        }
        await product.decrement("stock", {
          by: item.quantity,
          transaction: t,
        });
      }

      console.log("Clearing cart...");
      await Cart.destroy({
        where: { customerId },
        transaction: t,
      });

      return order;
    });

    console.log("Generating receipt...");
    const fileName = `${user.firstName}_${user.lastName}_${req.params.orderId}.pdf`;
    const filePath = path.join(__dirname, "../../receipts", fileName);

    const receiptsDir = path.join(__dirname, "../../receipts");
    if (!fs.existsSync(receiptsDir)) {
      console.log("Receipts directory not found. Creating it...");
      fs.mkdirSync(receiptsDir, { recursive: true });
    }

    await createReceiptPDF(
      purchaseSummary,
      purchaseItems,
      filePath,
      user,
      req.params.orderId
    );

    if (!fs.existsSync(filePath)) {
      console.error("Receipt file not found:", filePath);
      throw new Error(
        "Receipt file does not exist. Cannot send receipt email."
      );
    }

    console.log("Waiting 5 seconds before sending receipt email...");
    await new Promise((resolve) => setTimeout(resolve, 5000));

    console.log("Sending receipt email...");
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: true,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      console.log(
        "Attempting to send receipt email with attachment:",
        filePath
      );
      const info = await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: "Your Purchase Receipt from Black Hat Casting.",
        text:
          "Thank you for your business. Please find your paid invoice attached.",
        attachments: [{ filename: fileName, path: filePath }],
      });
      console.log(
        "Receipt email sent successfully. Message ID:",
        info.messageId
      );
    } catch (error) {
      console.error("Failed to send receipt email:", error);
      throw error;
    }

    console.log("Sending notification email...");
    await sendNotificationEmail(result, user, purchaseItems);

    res.status(200).json({
      message: "Payment captured and order saved successfully",
      order: result,
    });
  } catch (error) {
    console.error("Error capturing payment or processing order:", error);
    res
      .status(500)
      .json({ error: "Error processing payment", details: error.message });
  }
};

module.exports = { paypalCaptureOrder };

// const fs = require("fs");
// const path = require("path");
// const PDFDocument = require("pdfkit");
// const nodemailer = require("nodemailer");
// const paypal = require("@paypal/checkout-server-sdk");
// const db = require("../../models");
// const paypalClient = require("../../utils/paypalClient").client();
// const dotenv = require("dotenv").config();

// const Customer = db.Customer;
// const Order = db.Order;
// const OrderItem = db.OrderItem;
// const Product = db.Product;
// const Cart = db.Cart;

// // Utility function for generating table rows
// function generateTableRow(
//   doc,
//   y,
//   c1,
//   c2,
//   c3,
//   isHeader,
//   startX,
//   itemColWidth,
//   qtyColWidth,
//   priceColWidth
// ) {
//   const fontSize = isHeader ? 12 : 10;
//   doc
//     .fontSize(fontSize)
//     .text(c1, startX, y, { width: itemColWidth })
//     .text(c2, startX + itemColWidth, y, { width: qtyColWidth, align: "right" })
//     .text(c3, startX + itemColWidth + qtyColWidth, y, {
//       width: priceColWidth,
//       align: "right",
//     });
// }

// // Function to generate a PDF receipt
// async function createReceiptPDF(
//   purchaseSummary,
//   purchaseItems,
//   filePath,
//   user,
//   orderId
// ) {
//   const doc = new PDFDocument();
//   doc.pipe(fs.createWriteStream(filePath));

//   const pageWidth = 600;
//   const tableWidth = 500;
//   const startX = (pageWidth - tableWidth) / 2;
//   const itemColWidth = 200;
//   const qtyColWidth = 150;
//   const priceColWidth = 150;

//   doc.image(path.join(__dirname, "../../images/logo.png"), 50, 45, {
//     width: 150,
//   });
//   doc
//     .fontSize(20)
//     .text("INVOICE", 200, 65, { align: "right" })
//     .fontSize(10)
//     .text("https://blackhatcasting.com", 50, 90, { align: "left" })
//     .text("inquire@blackhatcasting.com", 50, 105, { align: "left" });

//   const formattedDate = new Date().toLocaleDateString("en-US", {
//     year: "numeric",
//     month: "long",
//     day: "numeric",
//   });

//   doc
//     .fontSize(12)
//     .text(`Invoice Details`, 50, 185)
//     .fontSize(10)
//     .text(`Invoice Number: ${orderId}`, 50, 200)
//     .text(`Invoice Date: ${formattedDate}`, 50, 215)
//     .fontSize(12)
//     .text(`Bill to:`, 400, 185)
//     .fontSize(10)
//     .text(`${user.firstName} ${user.lastName}`, 400, 200)
//     .text(user.email, 400, 215);

//   let yPosition = 330;
//   generateTableRow(
//     doc,
//     yPosition,
//     "Item",
//     "Quantity",
//     "Price",
//     true,
//     startX,
//     itemColWidth,
//     qtyColWidth,
//     priceColWidth
//   );

//   purchaseItems.forEach((item) => {
//     yPosition += 20;
//     generateTableRow(
//       doc,
//       yPosition,
//       item.name,
//       item.quantity.toString(),
//       `$${item.price.toFixed(2)}`,
//       false,
//       startX,
//       itemColWidth,
//       qtyColWidth,
//       priceColWidth
//     );
//   });

//   yPosition += 30;
//   doc
//     .fontSize(10)
//     .text(
//       `Subtotal: $${purchaseSummary.subtotal.toFixed(2)}`,
//       startX + itemColWidth + qtyColWidth,
//       yPosition,
//       { width: priceColWidth, align: "right" }
//     )
//     .text(
//       `Tax: $${purchaseSummary.tax.toFixed(2)}`,
//       startX + itemColWidth + qtyColWidth,
//       yPosition + 15,
//       { width: priceColWidth, align: "right" }
//     )
//     .text(
//       `Total: $${purchaseSummary.total.toFixed(2)}`,
//       startX + itemColWidth + qtyColWidth,
//       yPosition + 30,
//       { width: priceColWidth, align: "right" }
//     );

//   doc.fontSize(10).text("Thank you for your business.", 50, 650, {
//     align: "center",
//     width: 500,
//   });
//   doc.end();
// }

// // Main PayPal capture order function
// const paypalCaptureOrder = async (req, res) => {
//   console.log("Order ID from Frontend:", req.params.orderId);
//   console.log("Received request body:", req.body);

//   const { purchaseSummary, purchaseItems } = req.body;

//   if (!purchaseSummary || !purchaseSummary.userId) {
//     return res
//       .status(400)
//       .json({ error: "Missing purchase summary or user ID" });
//   }

//   const customerId = purchaseSummary.userId;

//   try {
//     console.log("Fetching user...");
//     const user = await Customer.findByPk(customerId);
//     if (!user) {
//       return res.status(404).json({ error: "User not found" });
//     }
//     console.log("User fetched:", user);

//     const result = await db.sequelize.transaction(async (t) => {
//       console.log("Capturing order from PayPal...");
//       const captureOrder = new paypal.orders.OrdersCaptureRequest(
//         req.params.orderId
//       );
//       const captureResponse = await paypalClient.execute(captureOrder);

//       console.log(
//         "PayPal capture response details:",
//         JSON.stringify(captureResponse, null, 2)
//       );

//       const captures =
//         captureResponse.result.purchase_units?.[0]?.payments?.captures?.[0];
//       if (!captures) {
//         throw new Error("Payment capture details not available");
//       }

//       const orderData = {
//         customerId,
//         paypalOrderId: req.params.orderId,
//         subtotal: purchaseSummary.subtotal,
//         tax: purchaseSummary.tax,
//         total: purchaseSummary.total,
//         purchaseDate: new Date(captures.create_time),
//       };

//       console.log("Creating order...");
//       const order = await Order.create(orderData, { transaction: t });

//       for (const item of purchaseItems) {
//         console.log(`Processing item: ${item.name}`);
//         await OrderItem.create(
//           {
//             orderId: order.id,
//             productId: item.productId,
//             quantity: item.quantity,
//             price: item.price,
//           },
//           { transaction: t }
//         );

//         const product = await Product.findByPk(item.productId, {
//           transaction: t,
//         });
//         if (!product) {
//           throw new Error(`Product with ID ${item.productId} not found.`);
//         }
//         await product.decrement("stock", {
//           by: item.quantity,
//           transaction: t,
//         });
//       }

//       console.log("Clearing cart...");
//       await Cart.destroy({
//         where: { customerId },
//         transaction: t,
//       });

//       return order;
//     });

//     console.log("Generating receipt...");
//     const fileName = `${user.firstName}_${user.lastName}_${req.params.orderId}.pdf`;
//     const filePath = path.join(__dirname, "../../receipts", fileName);

//     await createReceiptPDF(
//       purchaseSummary,
//       purchaseItems,
//       filePath,
//       user,
//       req.params.orderId
//     );

//     console.log("Sending email...");
//     const transporter = nodemailer.createTransport({
//       host: process.env.SMTP_HOST,
//       port: process.env.SMTP_PORT,
//       secure: true,
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: process.env.EMAIL_USER,
//       to: user.email,
//       subject: "Your Purchase Receipt from Black Hat Casting.",
//       text:
//         "Thank you for your business. Please find your paid invoice attached.",
//       attachments: [{ filename: fileName, path: filePath }],
//     });

//     res.status(200).json({
//       message: "Payment captured and order saved successfully",
//       order: result,
//     });
//   } catch (error) {
//     console.error("Error capturing payment or processing order:", error);
//     res
//       .status(500)
//       .json({ error: "Error processing payment", details: error.message });
//   }
// };

// module.exports = { paypalCaptureOrder };
