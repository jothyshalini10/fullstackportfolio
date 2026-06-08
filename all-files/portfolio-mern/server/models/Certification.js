const mongoose = require('mongoose');

const certSchema = new mongoose.Schema({
  title:     { type: String, required: true, trim: true },
  issuer:    { type: String, required: true, trim: true },
  year:      { type: String, default: '' },
  url:       { type: String, default: '' },
  image:     { type: String, default: '' },
  badge:     { type: String, default: '🏆' },
}, { timestamps: true });

module.exports = mongoose.model('Certification', certSchema);
