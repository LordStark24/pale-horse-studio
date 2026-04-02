const PDFDocument = require("pdfkit");
const fs = require("fs");

async function createOrderSummaryPDF(data) {
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream("order-summary.pdf"));

  // Example of creating a table-like structure
  doc.text("Order Summary", { align: "center" });

  // Headers
  doc.text("Item", 100, 100);
  doc.text("Price", 250, 100);
  doc.moveDown();

  // Items
  data.purchaseItems.forEach((item) => {
    doc.text(item.itemName, 100);
    doc.text(item.price.toString(), 250);
    doc.moveDown();
  });

  // Totals
  doc.text("Subtotal:", 100);
  doc.text(data.purchaseSummary.subtotal.toString(), 250);
  doc.moveDown();

  doc.text("Tax:", 100);
  doc.text(data.purchaseSummary.tax.toString(), 250);
  doc.moveDown();

  doc.text("Total:", 100);
  doc.text(data.purchaseSummary.total.toString(), 250);

  doc.end();
}

// Example usage
const orderData = await fetchDataFromAPI();
createOrderSummaryPDF(orderData);
