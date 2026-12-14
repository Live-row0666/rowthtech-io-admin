const mongoose = require('mongoose');

const costEstimationHeadingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  description: {
    type: String,
    trim: true
  },
  sequence: {
    type: Number,
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isMultiple:{
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('costEstimationHeading', costEstimationHeadingSchema);
