const mongoose = require('mongoose');

const filmSchema = new mongoose.Schema({
  codefilm: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  titre: {
    type: String,
    required: true,
    trim: true
  },
  datepublication: {
    type: Date,
    required: true,
    default: Date.now
  },
  url: {
    type: String,
    required: true,
    trim: true
  },
  miniature: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Film', filmSchema);