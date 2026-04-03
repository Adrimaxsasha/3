const mongoose = require("mongoose");

const codeTextSchema = new mongoose.Schema(
  {
    language: {
      type: String,
      enum: ["py", "js"],
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

const functionInputDefinitionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const functionInputValueSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    value: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  { _id: false }
);

const testCaseSchema = new mongoose.Schema(
  {
    weight: {
      type: Number,
      required: true,
      min: 0,
      max: 1,
    },
    inputs: {
      type: [functionInputValueSchema],
      default: [],
      required: true,
    },
    output: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  { _id: false }
);

const codeSchema = new mongoose.Schema(
  {
    function_name: {
      type: String,
      required: true,
      trim: true,
    },
    code_text: {
      type: [codeTextSchema],
      default: [],
      required: true,
    },
    inputs: {
      type: [functionInputDefinitionSchema],
      default: [],
      required: true,
    },
  },
  { _id: false }
);

const challengeSchema = new mongoose.Schema(
  {
    manager_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Manager",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    level: {
      type: String,
      enum: ["Easy", "Moderate", "Hard"],
      required: true,
    },
    code: {
      type: codeSchema,
      required: true,
    },
    tests: {
      type: [testCaseSchema],
      default: [],
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Challenge", challengeSchema);