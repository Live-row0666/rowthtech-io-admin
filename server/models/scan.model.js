'use strict';
const mongoose = require('mongoose');

const FindingSchema = new mongoose.Schema({
  severity: String,
  text: String,
  category: String,
}, { _id: false });

const CategorySchema = new mongoose.Schema({
  code: String,
  name: String,
  score: Number,
  weight: Number,
  findings: [FindingSchema],
}, { _id: false });

const TechSchema = new mongoose.Schema({
  name: String,
  category: String,
  version: String,
  evidence: String,
}, { _id: false });

const ScanSchema = new mongoose.Schema({
  // User inputs
  full_name: { type: String, required: true, trim: true },
  email:     { type: String, required: true, trim: true, lowercase: true },
  domain:    { type: String, required: true, trim: true, lowercase: true },

  // Score
  overall_score: { type: Number, required: true },
  tier:          { type: String, enum: ['low', 'medium', 'high', 'critical'] },
  risk_label:    String,

  // Breakdown
  categories:   [CategorySchema],
  findings:     [FindingSchema],
  technologies: [TechSchema],

  // Raw data snapshots
  raw: {
    dns:            mongoose.Schema.Types.Mixed,
    tls:            mongoose.Schema.Types.Mixed,
    http:           mongoose.Schema.Types.Mixed,
    subdomains:     mongoose.Schema.Types.Mixed,
    rdap:           mongoose.Schema.Types.Mixed,
    geo:            mongoose.Schema.Types.Mixed,
    email_security: mongoose.Schema.Types.Mixed,
  },

  scanned_at: { type: Date, default: Date.now },
}, {
  collection: 'scans',
  timestamps: true,
});

// Index for quick lookup by domain or email
ScanSchema.index({ domain: 1, scanned_at: -1 });
ScanSchema.index({ email: 1, scanned_at: -1 });

module.exports = mongoose.model('Scan', ScanSchema);
