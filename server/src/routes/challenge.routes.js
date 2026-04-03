const express = require("express");
const router = express.Router();

const {
  createChallenge,
  getAllChallenges,
  getChallengeById,
  getCategories,
} = require("../controllers/challenge.controller");

const {
  validateChallengeCreation,
} = require("../middlewares/validators/challenge.validator");

router.post("/", validateChallengeCreation, createChallenge);
router.get("/", getAllChallenges);
router.get("/categories", getCategories);
router.get("/:id", getChallengeById);

module.exports = router;