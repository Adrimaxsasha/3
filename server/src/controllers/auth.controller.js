const authService = require("../services/auth.service");

const registerCoder = async (req, res, next) => {
  try {
    const result = await authService.registerCoder(req.body);
    res.status(201).json({
      message: "Coder registered successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const registerManager = async (req, res, next) => {
  try {
    const result = await authService.registerManager(req.body);
    res.status(201).json({
      message: "Manager registered successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const loginCoder = async (req, res, next) => {
  try {
    const result = await authService.loginCoder(req.body);
    res.status(200).json({
      message: "Coder logged in successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const loginManager = async (req, res, next) => {
  try {
    const result = await authService.loginManager(req.body);
    res.status(200).json({
      message: "Manager logged in successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerCoder,
  registerManager,
  loginCoder,
  loginManager,
};