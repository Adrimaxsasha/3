const express = require("express");
const router = express.Router();

const {
  createSubmission,
} = require("../controllers/submission.controller");

const {
  validateSubmission,
} = require("../middlewares/validators/submission.validator");

router.post("/", validateSubmission, createSubmission);

module.exports = router;