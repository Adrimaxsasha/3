const statsService = require("../services/stats.service");

const getSolvedChallengesStats = async (req, res, next) => {
  try {
    const { coder_id } = req.params;
    const stats = await statsService.getSolvedChallengesStats(coder_id);
    res.status(200).json({ data: stats });
  } catch (error) {
    next(error);
  }
};

const getTrendingCategories = async (req, res, next) => {
  try {
    const trending = await statsService.getTrendingCategories();
    res.status(200).json({ data: trending });
  } catch (error) {
    next(error);
  }
};

const getHeatmap = async (req, res, next) => {
  try {
    const { coder_id } = req.params;
    const { start_date, end_date } = req.query;

    const heatmap = await statsService.getHeatmap(coder_id, {
      start_date,
      end_date,
    });

    res.status(200).json({ data: heatmap });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSolvedChallengesStats,
  getTrendingCategories,
  getHeatmap,
};