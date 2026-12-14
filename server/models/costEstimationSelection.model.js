// const mongoose = require('mongoose');

// const SelectionSchema = new mongoose.Schema({
//   userName: {
//     type: String,
//     // required: true,
//     trim: true
//   },
//   userEmail: {
//     type: String,
//     // required: true,
//     trim: true,
//     lowercase: true
//   },
//   selections: [{
//     heading: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'costEstimationHeading',
//       // required: true
//     },
//     headingName: {
//       type: String,
//       // required: true
//     },
//     labels: [{
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'costEstimationLabel',
//       // required: true
//     }],
//     labelNames: [{
//       type: String,
//       // required: true
//     }],
//     features: [{
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'FeatureTable',
//       // required: true
//     }],
//     featureNames: [{
//       type: String,
//       // required: true
//     }]
//   }],
//   totalCost: {
//     type: Number,
//     // required: true,
//     min: 0
//   },
//   totalHours: {
//     type: Number,
//     // required: true,
//     min: 0
//   },
//   pdfBuffer: {
//     type: Buffer,
//     default: null
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now
//   }
// });

// const CostEstimationSelection = mongoose.model('CostEstimationSelection', SelectionSchema);

// module.exports = CostEstimationSelection;
const mongoose = require('mongoose');

const SelectionSchema = new mongoose.Schema({
  userName: { type: String, trim: true },
  userEmail: { type: String, trim: true, lowercase: true },
  phoneNumber: { type: String, trim: true },
  countryCode: { type: String, trim: true },
  country: { type: String, trim: true },

  selections: [
    {
      heading: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'costEstimationHeading',
      },
      headingName: { type: String },

      labels: [
        {
          labelId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'costEstimationLabel',
          },
          labelName: { type: String },
          features: [
            {
              type: mongoose.Schema.Types.ObjectId,
              ref: 'FeatureTable',
            },
          ],
          featureNames: [{ type: String }],
        },
      ],
    },
  ],

  totalCost: { type: Number, min: 0 },
  totalHours: { type: Number, min: 0 },
  pdfBuffer: { type: Buffer, default: null },
  createdAt: { type: Date, default: Date.now },
});

const CostEstimationSelection = mongoose.model(
  'CostEstimationSelection',
  SelectionSchema
);

module.exports = CostEstimationSelection;
