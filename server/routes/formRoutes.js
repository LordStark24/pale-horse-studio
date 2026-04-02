const express = require("express");
const formSubmit = require("../controllers/formSubmissionController");

const router = express.Router();

router.post("/submitform", formSubmit.formSubmission);

module.exports = router;
