const challengeService = require("../services/challenge.service");

const createChallenge = async (req, res, next) => {
  try {
    const challenge = await challengeService.createChallenge(req.body);
    res.status(201).json({
      message: "Challenge created successfully",
      data: challenge,
    });
  } catch (error) {
    next(error);
  }
};

const getAllChallenges = async (req, res, next) => {
  try {
    const { category } = req.query;
    const challenges = await challengeService.getAllChallenges(category);
    res.status(200).json({ data: challenges });
  } catch (error) {
    next(error);
  }
};

const getChallengeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const challenge = await challengeService.getChallengeById(id);
    res.status(200).json({ data: challenge });
  } catch (error) {
    next(error);
  }
};

const getCategories = async (req, res, next) => {
  try {
    const categories = await challengeService.getCategories();
    res.status(200).json({ data: categories });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createChallenge,
  getAllChallenges,
  getChallengeById,
  getCategories,
};