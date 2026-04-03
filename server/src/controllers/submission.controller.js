const submissionService = require("../services/submission.service");

const createSubmission = async (req, res, next) => {
  try {
    const result = await submissionService.createSubmission(req.body);
    res.status(201).json({
      message: "Submission received",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createSubmission };