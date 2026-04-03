const Manager = require("../models/manager.model");
const Coder = require("../models/coder.model");
const Challenge = require("../models/challenge.model");
const Submission = require("../models/submission.model");

const seedData = async () => {
  const existingManagers = await Manager.countDocuments();

  if (existingManagers > 0) {
    console.log("Seed skipped: data already exists");
    return;
  }

  const manager = await Manager.create({
    first_name: "Alice",
    last_name: "Manager",
    email: "alice.manager@example.com",
    password: "hashedpassword123",
    avatar: null,
  });

  const coder = await Coder.create({
    first_name: "Bob",
    last_name: "Coder",
    email: "bob.coder@example.com",
    password: "hashedpassword123",
    avatar: null,
    description: "I love algorithms and clean code.",
    score: 120,
  });

  const challenge = await Challenge.create({
    manager_id: manager._id,
    title: "factorial",
    category: "Math",
    description: "Compute the factorial of a non-negative integer n.",
    level: "Hard",
    code: {
      function_name: "factorial",
      code_text: [
        {
          language: "py",
          text: "def factorial(n):\\n    return 1",
        },
        {
          language: "js",
          text: "function factorial(n) {\\n  return 1\\n}",
        },
      ],
      inputs: [
        {
          name: "n",
          type: "number",
        },
      ],
    },
    tests: [
      {
        weight: 0.8,
        inputs: [
          {
            name: "n",
            value: 5,
          },
        ],
        output: 120,
      },
    ],
  });

  await Submission.create({
    coder_id: coder._id,
    challenge_id: challenge._id,
    passed: false,
    final_score: 20,
    lang: "py",
    code: "def factorial(n):\\n    return 1",
  });

  console.log("Dummy data inserted");
};

module.exports = seedData;
