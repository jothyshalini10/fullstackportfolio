const Skill = require('../models/Skill');

exports.list   = async (_req, res, next) => { try { res.json(await Skill.find().sort({ category: 1, name: 1 })); } catch (e) { next(e); } };
exports.create = async (req,  res, next) => { try { res.status(201).json(await Skill.create(req.body)); } catch (e) { next(e); } };
exports.update = async (req,  res, next) => {
  try {
    const s = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!s) return res.status(404).json({ message: 'Skill not found' });
    res.json(s);
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try {
    const s = await Skill.findByIdAndDelete(req.params.id);
    if (!s) return res.status(404).json({ message: 'Skill not found' });
    res.json({ message: 'Deleted', id: req.params.id });
  } catch (e) { next(e); }
};
