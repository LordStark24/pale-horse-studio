const paypal = require("@paypal/checkout-server-sdk");

function environment() {
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

  if (process.env.NODE_ENV === "production") {
    // Use the PayPal LiveEnvironment for production
    return new paypal.core.LiveEnvironment(clientId, clientSecret);
  } else {
    // Default to PayPal SandboxEnvironment for development/testing
    return new paypal.core.SandboxEnvironment(clientId, clientSecret);
  }
}

function client() {
  return new paypal.core.PayPalHttpClient(environment());
}

module.exports = {
  client,
};
