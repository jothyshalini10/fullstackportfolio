const nodemailer = require('nodemailer');

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

exports.sendMail = async ({ subject, html, to }) => {
  const tx = getTransporter();
  if (!tx) throw new Error('SMTP not configured');
  return tx.sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to:   to || process.env.MAIL_TO || process.env.SMTP_USER,
    subject,
    html,
  });
};
