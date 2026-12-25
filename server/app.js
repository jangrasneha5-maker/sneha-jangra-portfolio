import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import contactRoutes from './routes/contact.js';
import { isMailConfigured } from './services/mailService.js';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.use(helmet());

  const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin(origin, callback) {
        // Allow server-to-server / curl requests with no Origin header
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error('Origin not allowed by CORS'));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
    })
  );

  app.use(express.json({ limit: '20kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      mailConfigured: isMailConfigured(),
    });
  });

  app.use('/api/contact', contactRoutes);

  app.use((_req, res) => {
    res.status(404).json({ error: 'Endpoint not found.' });
  });

  // Centralized error handler — never leak stack traces or secrets
  app.use((err, _req, res, _next) => {
    if (err?.message === 'Origin not allowed by CORS') {
      return res.status(403).json({ error: 'Request origin is not permitted.' });
    }
    if (err?.type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
    console.error('[contact-api]', err?.message || err);
    return res.status(500).json({
      error: 'Something went wrong while sending your message. Please try again later.',
    });
  });

  return app;
}
