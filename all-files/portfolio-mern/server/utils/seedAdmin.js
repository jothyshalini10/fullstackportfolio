/**
 * Seeds the admin user defined in .env  (run: `npm run seed`)
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/db');

(async () => {
  await connectDB();
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error('Set ADMIN_EMAIL & ADMIN_PASSWORD in .env'); process.exit(1);
  }
  const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });
  if (existing) {
    console.log('✓ Admin already exists:', existing.email);
  } else {
    const u = await User.create({
      name: ADMIN_NAME || 'Admin',
      email: ADMIN_EMAIL.toLowerCase(),
      password: ADMIN_PASSWORD,
      role: 'admin',
    });
    console.log('✓ Admin created:', u.email);
  }
  await mongoose.disconnect();
  process.exit(0);
})();
