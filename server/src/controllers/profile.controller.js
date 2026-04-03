const profileService = require("../services/profile.service");

const getCoderProfile = async (req, res, next) => {
  try {
    const { id } = req.params;
    const profile = await profileService.getCoderProfile(id);
    res.status(200).json({ data: profile });
  } catch (error) {
    next(error);
  }
};

const getManagerProfile = async (req, res, next) => {
  try {
    const { id } = req.params;
    const profile = await profileService.getManagerProfile(id);
    res.status(200).json({ data: profile });
  } catch (error) {
    next(error);
  }
};

const updateCoderProfile = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updated = await profileService.updateCoderProfile(id, req.body);
    res.status(200).json({
      message: "Coder profile updated",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

const updateManagerProfile = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updated = await profileService.updateManagerProfile(id, req.body);
    res.status(200).json({
      message: "Manager profile updated",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCoderProfile,
  getManagerProfile,
  updateCoderProfile,
  updateManagerProfile,
};