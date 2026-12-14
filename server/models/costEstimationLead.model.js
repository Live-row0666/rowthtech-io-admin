const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
  userEmail: { type: String, trim: true, lowercase: true, required: true },
  userName:  { type: String, trim: true },

  // Partial selections captured at the time the user clicked "Reveal quote"
  selections: [
    {
      heading:     { type: mongoose.Schema.Types.ObjectId, ref: 'costEstimationHeading' },
      headingName: { type: String },
      labels: [
        {
          labelId:      { type: mongoose.Schema.Types.ObjectId, ref: 'costEstimationLabel' },
          labelName:    { type: String },
          features:     [{ type: mongoose.Schema.Types.ObjectId, ref: 'FeatureTable' }],
          featureNames: [{ type: String }],
        },
      ],
    },
  ],

  // Calculated totals from the partial selections
  totalCost:  { type: Number, min: 0, default: 0 },
  totalHours: { type: Number, min: 0, default: 0 },

  // Which virtual-step index the user was on when they hit "Reveal quote"
  stepsCompleted: { type: Number, default: 0 },

  createdAt: { type: Date, default: Date.now },
});

const CostEstimationLead = mongoose.model('CostEstimationLead', LeadSchema);

module.exports = CostEstimationLead;
