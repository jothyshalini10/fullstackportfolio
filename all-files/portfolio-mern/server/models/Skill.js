const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  category: { type: String, enum: ['language', 'web', 'tool', 'soft'], default: 'web' },
  level:    { type: Number, min: 0, max: 100, default: 70 },
  icon:     { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Skill', skillSchema);
