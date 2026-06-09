import mongoose from 'mongoose';
import { getMetrics } from '../middleware/metrics.js';

export function health(_req, res) {
  res.json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
}

export function metrics(_req, res) {
  res.json(getMetrics());
}
