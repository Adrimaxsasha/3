const express = require("express");
const router = express.Router();

const {
  getSolvedChallengesStats,
  getTrendingCategories,
  getHeatmap,
} = require("../controllers/stats.controller");

router.get("/solved/:coder_id", getSolvedChallengesStats);
router.get("/trending-categories", getTrendingCategories);
router.get("/heatmap/:coder_id", getHeatmap);

module.exports = router;