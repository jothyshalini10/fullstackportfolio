const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  slug:        { type: String, unique: true, sparse: true, lowercase: true },
  description: { type: String, required: true },
  image:       { type: String, default: '' },          // URL (Cloudinary/Imgur/etc.)
  emoji:       { type: String, default: '🚀' },        // fallback visual
  techStack:   { type: [String], default: [] },
  category:    { type: String, default: 'web' },       // web | mobile | ai | …
  githubUrl:   { type: String, default: '' },
  liveUrl:     { type: String, default: '' },
  featured:    { type: Boolean, default: false },
  year:        { type: String, default: () => String(new Date().getFullYear()) },
  order:       { type: Number, default: 0 },
}, { timestamps: true });

projectSchema.pre('save', function (next) {
  if (this.isModified('title') && !this.slug) {
    this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  next();
});

module.exports = mongoose.model('Project', projectSchema);
