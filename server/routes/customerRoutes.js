const express = require("express");
const checkAuth = require("../models/check-auth");
const login = require("../controllers/loginController");
// const checkAuth = require("../models/check-auth");
const customerRegister = require("../controllers/customerRegisterController");

const emailVerification = require("../controllers/emailVerificationController");
const userInfo = require("../controllers/userInfoController");
const purchase = require("../controllers/purchases/purchaseController");
const purchasePDF = require("../controllers/purchases/PurchaseReceiptController");
const certifications = require("../controllers/certControllers/postCertification");
const getCertifications = require("../controllers/certControllers/getCertifications");
const updateCertification = require("../controllers/certControllers/updateCertification");
const downloadCertPackage = require("../controllers/CertDownload");
const studyGuides = require("../controllers/studyGuideControllers/getStudyGuides");
const downloadStudyGuide = require("../controllers/guideDownload");
const getAssessments = require("../controllers/assessmentController/getAssessments");
const requestChangeEmail = require("../controllers/emailChange/requestEmailChangeController");
const validateEmailToken = require("../controllers/emailChange/validateEmailToken");
const updateEmail = require("../controllers/emailChange/updateEmailController");
const requestPasswordReset = require("../controllers/passwordReset/requestPasswordResetController");
const updatePassword = require("../controllers/passwordReset/updateNewPassword");
const userHeading = require("../controllers/userHeaderController");
const userEnrollment = require("../controllers/userEnrollment");
const viewProducts = require("../controllers/getProducts");
const getCustomerOrders = require("../controllers/customer/getCustomerOrders");

const router = express.Router();

router.get("/products", viewProducts.getProducts);
router.get("/user/:userId", checkAuth, userHeading.userHeader);
router.get("/verify-email/:token", emailVerification.verifyEmail);
router.post("/request-reset", requestPasswordReset.requestPasswordReset);
router.get(
  "/certifications/:userId",
  getCertifications.getCertificationsForUser
);
router.get("/studyGuides/:userId", checkAuth, studyGuides.getStudyGuides);
router.get(
  "/assessments/:userId",
  checkAuth,
  getAssessments.getAssessmentsForUser
);
router.get("/allUsers", checkAuth, userInfo.getUserInfo);
router.get(
  "/download/:assessmentId",
  checkAuth,
  downloadCertPackage.downloadCertificate
);
router.get(
  "/pdfDownload/:assessmentId",
  checkAuth,
  downloadStudyGuide.downloadStudyGuide
);
router.get(
  "/verify-changed-email-token/:token",
  validateEmailToken.validateToken
);
router.get("/enrollment/:userId", userEnrollment.userEnrollmentList);
router.get(
  "/orders/:userId",
  checkAuth,
  getCustomerOrders.getLoggedInUserOrders
);

router.post("/register", customerRegister.register);
router.post("/login", login.login);
router.post("/purchase/:userId", checkAuth, purchasePDF.savePurchasesPDF);
router.post("/certifications", checkAuth, certifications.addCertification);
router.post(
  "/results",
  checkAuth,
  updateCertification.addOrUpdateCertification
);
router.post(
  "/email-change-request/:userId",
  checkAuth,
  requestChangeEmail.requestEmailChange
);
router.post("/reset-password/:token", updatePassword.updateNewPassword);
router.post("/update-email", updateEmail.updateEmail);
module.exports = router;
