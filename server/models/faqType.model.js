const mongoose = require('mongoose');
const { Schema } = mongoose;

const FaqTypeSchema = new Schema({
  name: {
    type: String,
  },
  description: {
    type: String
  },
  status: {
    type: Boolean,
    default: true
  }
},{timestamps: true});

const FaqType = mongoose.model('FaqType', FaqTypeSchema);

module.exports = FaqType;
