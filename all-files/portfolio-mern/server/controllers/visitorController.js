const Visitor = require('../models/Visitor');

exports.hit = async (_req, res, next) => {
  try {
    const v = await Visitor.findOneAndUpdate(
      { key: 'global' },
      { $inc: { count: 1 }, $set: { lastVisit: new Date() } },
      { new: true, upsert: true }
    );
    res.json({ count: v.count, lastVisit: v.lastVisit });
  } catch (err) { next(err); }
};
