const express = require("express");
const addToCart = require("../controllers/cartControllers/addItemToCart");
const getCart = require("../controllers/cartControllers/fetchCustomerCart");
const increaseCartItem = require("../controllers/cartControllers/increaseCartItemQTY");
const decreaseCartItem = require("../controllers/cartControllers/decreaseCartItemQTY");
const deleteCartItem = require("../controllers/cartControllers/deleteCartItem");
const orderCall = require("../controllers/paymentControllers/orderController");
const getShippingCost = require("../controllers/purchases/getShippingCost");
const getShippingInfo = require("../controllers/purchases/getShippingInfo");
const updateShippingInfo = require("../controllers/purchases/updateShippingInfo");

const router = express.Router();

router.post("/addToCart/:userId", addToCart.addItemToCart);

router.get("/getCart/:userId", getCart.fetchCustomerCart);
router.get("/shippingInfo", getShippingInfo.getShippingInfo);

router.put("/shippingInfo", updateShippingInfo.updateShippingInfo);

router.patch("/:cartId/increase", increaseCartItem.increaseQuantity);
router.patch("/:cartId/decrease", decreaseCartItem.decreaseQuantity);

router.delete("/:cartId", deleteCartItem.deleteProductFromCart);

router.post("/shippingCost", getShippingCost.getShippingCost);

router.get("/order/:id", orderCall.getOrder);

module.exports = router;
