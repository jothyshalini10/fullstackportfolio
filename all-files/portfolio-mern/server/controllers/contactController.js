const Message = require('../models/Message');
const { sendMail } = require('../utils/mailer');

exports.create = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    const ip = req.headers['x-forwarded-for']?.split(',')[0] || req.ip;
    const saved = await Message.create({ name, email, subject, message, ip });

    // Optional email notification — silently ignored if SMTP not configured
    sendMail({
      subject: `Portfolio contact: ${subject || 'New message'} — ${name}`,
      html: `
        <h2>New portfolio inquiry</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Subject:</b> ${subject || '(none)'}</p>
        <hr/>
        <p>${(message || '').replace(/\n/g, '<br/>')}</p>
      `,
    }).catch(err => console.warn('[mailer] skipped:', err.message));

    res.status(201).json({ ok: true, id: saved._id });
  } catch (err) { next(err); }
};

exports.list = async (_req, res, next) => {
  try {
    res.json(await Message.find().sort({ createdAt: -1 }));
  } catch (err) { next(err); }
};

exports.markRead = async (req, res, next) => {
  try {
    const m = await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
    if (!m) return res.status(404).json({ message: 'Message not found' });
    res.json(m);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const m = await Message.findByIdAndDelete(req.params.id);
    if (!m) return res.status(404).json({ message: 'Message not found' });
    res.json({ message: 'Deleted', id: req.params.id });
  } catch (err) { next(err); }
};
