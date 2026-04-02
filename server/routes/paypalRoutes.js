const express = require("express");
const checkAuth = require("../models/check-auth");
const paypalOrderController = require("../controllers/purchases/paypalOrderController");
const paypalCaptureController = require("../controllers/purchases/paypalCaptureController");

const router = express.Router();

router.post("/order/create", paypalOrderController.createOrder);
router.post(
  "/order/:orderId/capture",
  paypalCaptureController.paypalCaptureOrder
);

module.exports = router;
