const express = require("express");
const router = express.Router();

const {
  getCoderProfile,
  getManagerProfile,
  updateCoderProfile,
  updateManagerProfile,
} = require("../controllers/profile.controller");

const {
  validateUpdateProfile,
} = require("../middlewares/validators/profile.validator");

router.get("/coder/:id", getCoderProfile);
router.patch("/coder/:id", validateUpdateProfile, updateCoderProfile);

router.get("/manager/:id", getManagerProfile);
router.patch("/manager/:id", validateUpdateProfile, updateManagerProfile);

module.exports = router;