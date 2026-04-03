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

const codeTextSchema = Joi.object({
  language: Joi.string().valid("py", "js").required(),
  text: Joi.string().required(),
});

const inputSchema = Joi.object({
  name: Joi.string().required(),
  type: Joi.string().required(),
});

const testInputSchema = Joi.object({
  name: Joi.string().required(),
  value: Joi.any().required(),
});

const testSchema = Joi.object({
  weight: Joi.number().min(0).max(1).required(),
  inputs: Joi.array().items(testInputSchema).min(1).required(),
  output: Joi.any().required(),
});

const codeSchema = Joi.object({
  function_name: Joi.string().required(),
  code_text: Joi.array().items(codeTextSchema).min(1).required(),
  inputs: Joi.array().items(inputSchema).min(1).required(),
});

const challengeCreationSchema = Joi.object({
  title: Joi.string().trim().min(1).max(100).required(),
  category: Joi.string().trim().min(1).required(),
  description: Joi.string().min(1).required(),
  level: Joi.string().valid("Easy", "Medium", "Hard").required(),
  code: codeSchema.required(),
  tests: Joi.array().items(testSchema).min(1).required(),
});

module.exports = {
  validateChallengeCreation: validate(challengeCreationSchema),
};