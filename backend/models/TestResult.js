const mongoose = require('mongoose');

const testResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  testId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Test',
    required: true
  },
  videoPath: String,
  score: Number,
  metrics: {
    repetitions: Number,
    distance: Number,
    time: Number,
    height: Number,
    accuracy: Number
  },
  aiAnalysis: {
    processed: {
      type: Boolean,
      default: false
    },
    confidence: Number,
    detectedIssues: [String],
    frameCount: Number,
    validPose: Boolean
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'rejected'],
    default: 'pending'
  },
  adminNotes: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('TestResult', testResultSchema);
