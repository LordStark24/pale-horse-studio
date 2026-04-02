const express = require("express");
const paypal = require("@paypal/checkout-server-sdk");
const paypalClient = require("../../utils/paypalClient").client();

const tax = 0.13; // Define tax rate

const createOrder = async (req, res) => {
  console.log("Received order creation request from frontend...");

  // Log the raw request body
  console.log("Raw request body:", req.body);

  const { items, subtotal, tax, shipping, total } = req.body;

  // Validate the presence of required fields
  if (!items || !subtotal || !tax || !total) {
    return res.status(400).json({
      error: "Missing required order data (items, subtotal, tax, total)",
    });
  }

  console.log("Validated request body:", {
    items,
    subtotal,
    tax,
    shipping,
    total,
  });

  try {
    // Process the PayPal order
    const paypalItems = items.map((item) => ({
      name: item.name || "Unnamed Item",
      quantity: item.quantity.toString(),
      unit_amount: {
        currency_code: "CAD",
        value: item.price.toFixed(2),
      },
      category: "DIGITAL_GOODS",
    }));

    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer("return=representation");
    request.requestBody({
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: "CAD",
            value: total.toFixed(2),
            breakdown: {
              item_total: {
                currency_code: "CAD",
                value: subtotal.toFixed(2),
              },
              tax_total: {
                currency_code: "CAD",
                value: tax.toFixed(2),
              },
              shipping: {
                currency_code: "CAD",
                value: shipping.toFixed(2),
              },
            },
          },
          items: paypalItems,
        },
      ],
    });

    console.log("Sending PayPal create order request...");
    const order = await paypalClient.execute(request);

    console.log("Order successfully created:", order.result);
    res.status(200).json({ id: order.result.id });
  } catch (error) {
    console.error("Error creating PayPal order:", error.message);
    res.status(500).json({ error: "Failed to create PayPal order" });
  }
};

exports.createOrder = createOrder;

// const express = require("express");
// const db = require("../../models/index");
// const paypal = require("@paypal/checkout-server-sdk");
// const paypalClient = require("../../utils/paypalClient").client();
// const tax = 0.13;
// const { calculateShippingCost } = require("../../utils/shipping"); // Import shipping calculation utility

// const createOrder = async (req, res) => {
//   const { items, shippingAddress } = req.body;
//   console.log("Order being set for creation:", req.body);

//   let itemsTotal = 0; // Total price of all items before tax
//   let totalTax = 0; // Total tax for the order

//   // Convert items to PayPal-friendly format and calculate totals
//   const paypalItems = items.map((item) => {
//     // Use 'name' if available, otherwise fall back to 'className' or 'certName'
//     const itemName =
//       item.name || item.className || item.certName || "Item Name Not Available";
//     const itemSubtotal = item.price * item.quantity; // Item price * quantity
//     const itemTax = itemSubtotal * tax; // Tax for this item

//     itemsTotal += itemSubtotal; // Add to items total before tax
//     totalTax += itemTax; // Add to total tax

//     return {
//       name: itemName,
//       description: item.description || "No description available",
//       quantity: item.quantity.toString(),
//       unit_amount: {
//         currency_code: "CAD",
//         value: item.price.toFixed(2), // Just the item price, tax calculation is separate
//       },
//       category: "DIGITAL_GOODS",
//     };
//   });

//   // Calculate shipping cost based on shippingAddress and items
//   const shippingCost = calculateShippingCost(shippingAddress, items);

//   const totalAmount = (itemsTotal + totalTax + shippingCost).toFixed(2); // Total order amount including tax and shipping

//   const request = new paypal.orders.OrdersCreateRequest();
//   request.prefer("return=representation");
//   request.requestBody({
//     intent: "CAPTURE",
//     purchase_units: [
//       {
//         amount: {
//           currency_code: "CAD",
//           value: totalAmount,
//           breakdown: {
//             item_total: {
//               currency_code: "CAD",
//               value: itemsTotal.toFixed(2), // Total price of items before tax
//             },
//             tax_total: {
//               currency_code: "CAD",
//               value: totalTax.toFixed(2), // Total tax
//             },
//             shipping: {
//               currency_code: "CAD",
//               value: shippingCost.toFixed(2), // Shipping cost
//             },
//           },
//         },
//         items: paypalItems,
//       },
//     ],
//     payment_source: {
//       paypal: {
//         experience_context: {
//           payment_method_preference: "IMMEDIATE_PAYMENT_REQUIRED",
//           brand_name: "Black Hat Casting",
//           locale: "en-CA",
//           landing_page: "LOGIN",
//           shipping_preference: "SET_PROVIDED_ADDRESS", // Set this to use provided shippingAddress
//           user_action: "PAY_NOW",
//           return_url: "https://blackhatcasting.com",
//           cancel_url: "https://blackhatcasting.com",
//         },
//       },
//     },
//   });

//   try {
//     const order = await paypalClient.execute(request);
//     res.json({ id: order.result.id });
//   } catch (error) {
//     console.error("Error creating PayPal order: ", error);
//     res.status(500).json({ error: "Error creating PayPal order" });
//   }
// };

// exports.createOrder = createOrder;
