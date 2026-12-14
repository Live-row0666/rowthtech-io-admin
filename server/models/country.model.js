const mongoose = require('mongoose');

const countrySchema = new mongoose.Schema({
  name: {
    common: String,
    official: String,
    nativeName: mongoose.Schema.Types.Mixed
  },
  idd: {
    root: String,
    suffixes: [String]
  },
  cca2: String,
  flags: {
    png: String,
    svg: String,
    alt: String
  }
});

module.exports = mongoose.model('Country', countrySchema);
