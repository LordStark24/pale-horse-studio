const axios = require("axios");
const dotenv = require("dotenv").config();

const clientId = process.env.PAYPAL_CLIENT_ID;
const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

const baseUrl = "https://api-m.sandbox.paypal.com"; // Use sandbox for testing; replace with production URL when live.

const getAccessToken = async () => {
  try {
    const { data } = await axios.post(
      `${baseUrl}/v1/oauth2/token`,
      "grant_type=client_credentials",
      {
        auth: {
          username: clientId,
          password: clientSecret,
        },
      }
    );
    return data.access_token;
  } catch (error) {
    console.error("PayPal Access Token Error:", error.response?.data || error);
    throw new Error("Failed to get PayPal access token");
  }
};

exports.createOrder = async (total) => {
  const accessToken = await getAccessToken();
  try {
    const { data } = await axios.post(
      `${baseUrl}/v2/checkout/orders`,
      {
        intent: "CAPTURE",
        purchase_units: [
          {
            amount: {
              currency_code: "USD",
              value: total.toFixed(2),
            },
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    return data; // Returns the PayPal order object.
  } catch (error) {
    console.error(
      "PayPal Order Creation Error:",
      error.response?.data || error
    );
    throw new Error("Failed to create PayPal order");
  }
};

exports.captureOrder = async (orderId) => {
  const accessToken = await getAccessToken();
  try {
    const { data } = await axios.post(
      `${baseUrl}/v2/checkout/orders/${orderId}/capture`,
      {},
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    return data; // Returns the PayPal capture details.
  } catch (error) {
    console.error("PayPal Capture Error:", error.response?.data || error);
    throw new Error("Failed to capture PayPal order");
  }
};
