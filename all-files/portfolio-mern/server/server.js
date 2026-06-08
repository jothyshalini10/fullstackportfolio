require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const connectDB = require('./config/db');
const errorHandler = require('./middleware/error');

const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const certRoutes = require('./routes/certifications');
const skillRoutes = require('./routes/skills');
const contactRoutes = require('./routes/contact');
const visitorRoutes = require('./routes/visitor');
const githubRoutes = require('./routes/github');

const app = express();

// ---- Security & infra
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL?.split(',') || '*',
  credentials: true,
}));
app.use(express.json({ limit: '2mb' }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'tiny' : 'dev'));
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

// ---- Health
app.get('/', (_req, res) => res.json({ ok: true, service: 'portfolio-api' }));
app.get('/api/health', (_req, res) => res.json({ ok: true, time: new Date().toISOString() }));

// ---- Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/certifications', certRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/visitor', visitorRoutes);
app.use('/api/github', githubRoutes);

// ---- 404 + error handler
app.use((_req, res) => res.status(404).json({ message: 'Not found' }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`API ready → http://localhost:${PORT}`));
});
