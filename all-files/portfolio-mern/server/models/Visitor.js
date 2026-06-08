const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema({
  key:   { type: String, default: 'global', unique: true },
  count: { type: Number, default: 0 },
  lastVisit: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Visitor', visitorSchema);
