const mongoose = require('mongoose');

const FAQSchema = new mongoose.Schema({
  subheading: {
    type: String,
    trim: true
  },
  heading: {
    type: String,
    trim: true
  },
  question: {
    type: String,
    required: true,
    trim: true
  },
  answer: {
    type: String,
    required: true
  },
  pageUrl: {
    type: String,
    trim: true,
    lowercase: true
  },
  category: {
    type: String,
    default: 'general'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('FAQ', FAQSchema);
