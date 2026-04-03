const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    coder_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Coder",
      required: true,
    },
    challenge_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Challenge",
      required: true,
    },
    submitted_at: {
      type: Date,
      default: Date.now,
    },
    passed: {
      type: Boolean,
      default: false,
    },
    final_score: {
      type: Number,
      default: 0,
      min: 0,
    },
    lang: {
      type: String,
      enum: ["py", "js"],
      required: true,
    },
    code: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Submission", submissionSchema);