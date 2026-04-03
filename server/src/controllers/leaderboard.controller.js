const leaderboardService = require("../services/leaderboard.service");

const getLeaderboard = async (req, res, next) => {
  try {
    const leaderboard = await leaderboardService.getLeaderboard();
    res.status(200).json({ data: leaderboard });
  } catch (error) {
    next(error);
  }
};

const getTopKCoders = async (req, res, next) => {
  try {
    const k = parseInt(req.query.k, 10);

    if (!k || isNaN(k) || k < 1) {
      return res.status(400).json({
        message: "Query parameter 'k' must be a positive integer",
      });
    }

    const coders = await leaderboardService.getTopKCoders(k);
    res.status(200).json({ data: coders });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getLeaderboard,
  getTopKCoders,
};