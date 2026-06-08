const Project = require('../models/Project');

exports.list = async (req, res, next) => {
  try {
    const { q, tag, featured } = req.query;
    const filter = {};
    if (q) filter.$or = [
      { title:       { $regex: q, $options: 'i' } },
      { description: { $regex: q, $options: 'i' } },
      { techStack:   { $regex: q, $options: 'i' } },
    ];
    if (tag) filter.techStack = { $regex: `^${tag}$`, $options: 'i' };
    if (featured === 'true') filter.featured = true;

    const projects = await Project.find(filter).sort({ featured: -1, order: 1, createdAt: -1 });
    res.json(projects);
  } catch (err) { next(err); }
};

exports.get = async (req, res, next) => {
  try {
    const p = await Project.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Project not found' });
    res.json(p);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const p = await Project.create(req.body);
    res.status(201).json(p);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const p = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!p) return res.status(404).json({ message: 'Project not found' });
    res.json(p);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const p = await Project.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ message: 'Project not found' });
    res.json({ message: 'Deleted', id: req.params.id });
  } catch (err) { next(err); }
};
