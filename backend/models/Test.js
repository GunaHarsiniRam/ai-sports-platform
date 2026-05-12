const mongoose = require('mongoose');

const testSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['measurement', 'strength', 'speed', 'agility', 'endurance', 'flexibility']
  },
  description: String,
  instructions: [String],
  videoRequired: {
    type: Boolean,
    default: true
  },
  unit: String,
  aiEnabled: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Test', testSchema);
