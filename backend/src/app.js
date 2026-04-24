// Main application file — connects everything together

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const authRoutes        = require('./routes/authRoutes');
const patientRoutes     = require('./routes/patientRoutes');
const recordRoutes      = require('./routes/recordRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const errorHandler      = require('./middleware/errorHandler');

const app = express();

// ─── Security middleware ───────────────────────────────
// helmet adds security-related HTTP headers
app.use(helmet());

// ─── CORS — allow frontend to communicate ─────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// ─── Request logging ──────────────────────────────────
// morgan logs every request like: GET /api/patients 200 45ms
app.use(morgan('dev'));

// ─── Body parser — read JSON from requests ────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ─── Health check (Kubernetes uses this to check app) ─
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'UNHRS Backend API',
    version: '1.0.0'
  });
});

// ─── API Routes ───────────────────────────────────────
app.use('/api/auth',         authRoutes);
app.use('/api/patients',     patientRoutes);
app.use('/api/records',      recordRoutes);
app.use('/api/appointments', appointmentRoutes);

// ─── 404 handler ──────────────────────────────────────
// ─── 404 handler ──────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

// ─── Central error handler ────────────────────────────
app.use(errorHandler);

module.exports = app;