const Cert = require('../models/Certification');

exports.list   = async (_req, res, next) => { try { res.json(await Cert.find().sort({ createdAt: -1 })); } catch (e) { next(e); } };
exports.create = async (req,  res, next) => { try { res.status(201).json(await Cert.create(req.body)); } catch (e) { next(e); } };
exports.update = async (req,  res, next) => {
  try {
    const c = await Cert.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!c) return res.status(404).json({ message: 'Certification not found' });
    res.json(c);
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try {
    const c = await Cert.findByIdAndDelete(req.params.id);
    if (!c) return res.status(404).json({ message: 'Certification not found' });
    res.json({ message: 'Deleted', id: req.params.id });
  } catch (e) { next(e); }
};
