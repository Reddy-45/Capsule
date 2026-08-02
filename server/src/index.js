import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import apiRouter from './routes/api.js';
import { setApiKey } from './services/aiService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const PORT = process.env.PORT || 3001;

// ── Initialize Gemini API Key ──────────────────────────
if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your-gemini-api-key-here') {
  setApiKey(process.env.GEMINI_API_KEY);
  console.log('✓ Gemini API key loaded from environment');
} else if (process.env.GEMINI_API_KEY) {
  setApiKey(process.env.GEMINI_API_KEY);
  console.log('✓ Gemini API key loaded from environment');
}

// ── Ensure required directories exist ───────────────────
['uploads', 'capsules'].forEach(dir => {
  const dirPath = path.resolve(dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✓ Created directory: ${dir}/`);
  }
});

// ── Middleware ──────────────────────────────────────────
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'], credentials: true }));
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ── API Routes ─────────────────────────────────────────
app.use('/api', apiRouter);

// ── Serve capsule downloads directly (fallback) ────────
app.use('/capsules', express.static(path.resolve('capsules'), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.md')) {
      res.setHeader('Content-Type', 'text/markdown');
    } else if (filePath.endsWith('.json')) {
      res.setHeader('Content-Type', 'application/json');
    }
  },
}));

// ── Error Handler ──────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: process.env.NODE_ENV === 'production'
      ? 'Internal server error.'
      : err.message || 'Internal server error.',
  });
});

// ── Start ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n╔══════════════════════════════════════════╗`);
  console.log(`║       🚀 CapsuleForge Server v1.0        ║`);
  console.log(`╠══════════════════════════════════════════╣`);
  console.log(`║  API:    http://localhost:${PORT}/api        ║`);
  console.log(`║  Health: http://localhost:${PORT}/api/health ║`);
  console.log(`╚══════════════════════════════════════════╝\n`);
});
