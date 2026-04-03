const Joi = require("joi");

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    return res.status(400).json({
      message: "Validation error",
      details: error.details.map((d) => d.message),
    });
  }

  next();
};

const submissionSchema = Joi.object({
  challenge_id: Joi.string().trim().required(),
  lang: Joi.string().valid("py", "js").required(),
  code: Joi.string().min(1).required(),
});

module.exports = {
  validateSubmission: validate(submissionSchema),
};