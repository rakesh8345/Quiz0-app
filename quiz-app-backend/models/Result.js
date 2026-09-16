const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: [true, 'Clerk User ID is required'],
      index: true,
    },
    userEmail: {
      type: String,
      required: [true, 'User Email is required'],
      trim: true,
    },
    userName: {
      type: String,
      default: 'Anonymous',
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      index: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
    },
    totalQuestions: {
      type: Number,
      required: true,
      min: 1,
    },
    percentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    timeTaken: {
      type: Number,
      default: 0, // In seconds
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Result', resultSchema);
