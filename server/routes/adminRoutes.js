const express = require("express");
const upload = require("../middlewares/uploadImage");
const isAdmin = require("../middlewares/isAdmin");
const checkAuth = require("../models/check-auth");
const allUsers = require("../controllers/admin/getAllUsers");
const createClass = require("../controllers/admin/createClass");
const allClasses = require("../controllers/admin/getClasses");
const deleteTrainingClass = require("../controllers/admin/deleteClass");
const deleteUser = require("../controllers/admin/deleteUser");
const searchUser = require("../controllers/admin/userSearch");
const updateUserInfo = require("../controllers/admin/updateUser");
const updateUser = require("../controllers/admin/userUpdates/updateUser");
const assignAssessment = require("../controllers/admin/assignAssessment");
const getClassEnrolledUsers = require("../controllers/admin/getClassEnrolledUsers");
const viewOrders = require("../controllers/admin/viewCustomerOrders");
// const validateProduct = require("../middlewares/validateProduct");
const postProduct = require("../controllers/productController");

const router = express.Router();

router.get("/allUsers", allUsers.getAllUsers);
router.get("/allClasses", allClasses.getAllClasses);
router.get("/user/:searchParam", searchUser.userSearch);
router.get(
  "/class/enrolled-users/:classNumber",
  getClassEnrolledUsers.getClassEnrolledUsers
);
router.get("/orders/:customerId", viewOrders.getCustomerOrders);

router.post("/products", upload.single("image"), postProduct.createProduct);

router.post("/addClass", createClass.addTrainingClass);
router.post("/user/assignAssessment", assignAssessment.assignAssessment);
router.post("/user/:id", updateUserInfo.updateUser);

router.put("/user/updateInfo", updateUser.updateUser);

router.delete("/class/:id", deleteTrainingClass.deleteTrainingClass);
router.delete("/user/:userId", deleteUser.deleteUser);

module.exports = router;
