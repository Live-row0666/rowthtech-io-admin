const mongoose = require('mongoose');

const FeatureSchema = new mongoose.Schema({
  name: {
    type: String,
    // required: true,
    trim: true
  },
  feature: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'costEstimationLabel',
    required: true
  },
  cost: {
    type: Number,
    // required: true,
    min: 0
  },
  costPerHr: {
    type: Number,
    // required: true,
    min: 0
  },
  hours: {
    type: Number,
    // required: true,
    min: 0
  },
  // Per app-size pricing (flat price only)
  smallPrice: { type: Number, min: 0, default: 0 },
  mediumPrice: { type: Number, min: 0, default: 0 },
  largePrice: { type: Number, min: 0, default: 0 },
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
  }
}, {
  timestamps: true
});

// Compound index to ensure uniqueness of name within a heading
FeatureSchema.index({ name: 1, feature: 1 });

module.exports = mongoose.model('FeatureTable', FeatureSchema);
