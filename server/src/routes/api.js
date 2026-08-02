import { Router } from 'express';
import { uploadSingle } from '../middleware/upload.js';
import { processFile } from '../services/fileProcessor.js';
import { listCapsules, getCapsuleById } from '../services/capsuleGenerator.js';
import { chatCompletion, summarizeContent, setApiKey, getApiKey } from '../services/aiService.js';
import fs from 'fs/promises';
import path from 'path';

const router = Router();

// ── Health Check ──────────────────────────────────────────
router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    aiConfigured: !!getApiKey() && getApiKey() !== 'your-gemini-api-key-here',
    aiProvider: 'Gemini 1.5 Flash',
    contextWindow: '~5K tokens (truncated to 3500 chars)',
    version: '1.1.0',
  });
});

// ── Upload & Convert ──────────────────────────────────────
router.post('/convert', (req, res) => {
  uploadSingle(req, res, async (err) => {
    if (err) {
      const message = err.code === 'LIMIT_FILE_SIZE'
        ? 'File too large. Maximum size is 50MB.'
        : err.message || 'Upload failed.';
      return res.status(400).json({ error: message });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded.' });
    }

    try {
      const result = await processFile(req.file.path, req.file.originalname);
      res.json({
        success: true,
        capsuleId: result.capsuleId,
        title: result.capsule.title,
        sourceType: result.capsule.sourceType,
        wordCount: result.capsule.wordCount,
        files: result.files,
        capsule: result.capsule,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
});

// ── List Capsules ─────────────────────────────────────────
router.get('/capsules', async (_req, res) => {
  try {
    const capsules = await listCapsules();
    res.json({ capsules });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── Get Single Capsule ────────────────────────────────────
router.get('/capsules/:id', async (req, res) => {
  try {
    const capsule = await getCapsuleById(req.params.id);
    if (!capsule) {
      return res.status(404).json({ error: 'Capsule not found.' });
    }
    res.json({ capsule });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── Download Capsule File ─────────────────────────────────
router.get('/capsules/:id/download/:type', async (req, res) => {
  try {
    const { id, type } = req.params;
    if (!['markdown', 'json'].includes(type)) {
      return res.status(400).json({ error: 'Invalid type. Use "markdown" or "json".' });
    }

    const capsule = await getCapsuleById(id);
    if (!capsule) {
      return res.status(404).json({ error: 'Capsule not found.' });
    }

    const capsulesDir = path.resolve('capsules');
    const files = await fs.readdir(capsulesDir);
    const ext = type === 'markdown' ? '.md' : '.json';
    const file = files.find(f => f.includes(id) && f.endsWith(ext));

    if (!file) {
      return res.status(404).json({ error: 'File not found.' });
    }

    const filePath = path.join(capsulesDir, file);
    const contentType = type === 'markdown' ? 'text/markdown' : 'application/json';
    const downloadName = `${capsule.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-capsule${ext}`;

    res.download(filePath, downloadName, { headers: { 'Content-Type': contentType } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── Gemini Summarization ──────────────────────────────────
router.post('/capsules/:id/summarize', async (req, res) => {
  try {
    const apiKey = req.headers['x-gemini-api-key'];
    if (apiKey) {
      setApiKey(apiKey);
    }

    const capsule = await getCapsuleById(req.params.id);
    if (!capsule) {
      return res.status(404).json({ error: 'Capsule not found.' });
    }

    if (!getApiKey()) {
      return res.status(400).json({
        error: 'Gemini API key not configured.',
        hint: 'Set GEMINI_API_KEY in server/.env or pass x-gemini-api-key header.',
      });
    }

    const summary = await summarizeContent(capsule.content, capsule.title);

    // Update capsule files with summary
    const { updateCapsuleSummary } = await import('../services/capsuleGenerator.js');
    await updateCapsuleSummary(req.params.id, summary);

    res.json({ success: true, summary });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── Gemini Chat ───────────────────────────────────────────
router.post('/gemini/chat', async (req, res) => {
  try {
    const { messages, capsuleId } = req.body;

    const apiKey = req.headers['x-gemini-api-key'];
    if (apiKey) {
      setApiKey(apiKey);
    }

    if (!getApiKey()) {
      return res.status(400).json({
        error: 'Gemini API key not configured.',
        hint: 'Set GEMINI_API_KEY in server/.env or pass x-gemini-api-key header.',
      });
    }

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    // If capsuleId is provided, prepend capsule context (limited for 5K token window)
    let contextMessages = [...messages];
    if (capsuleId) {
      const capsule = await getCapsuleById(capsuleId);
      if (capsule) {
        // Truncate capsule content to ~2500 chars to fit 5K token context
        const truncatedContent = capsule.content
          ? capsule.content.slice(0, 2500) + (capsule.content.length > 2500 ? '\n\n[...content truncated to fit 5K context window...]' : '')
          : '';
        contextMessages = [
          {
            role: 'system',
            content: `You are analyzing content from a capsule titled "${capsule.title}" (${capsule.sourceType}). Use this context to answer questions. Context:\n\n${truncatedContent}`,
          },
          ...messages,
        ];
      }
    }

    const response = await chatCompletion({ messages: contextMessages });
    res.json({
      success: true,
      content: response.choices?.[0]?.message?.content || '',
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── Set/Update Gemini API Key ─────────────────────────────
router.post('/gemini/key', (req, res) => {
  const { apiKey } = req.body;
  if (!apiKey || typeof apiKey !== 'string') {
    return res.status(400).json({ error: 'apiKey is required.' });
  }
  setApiKey(apiKey);
  res.json({ success: true, configured: true, provider: 'Gemini 1.5 Flash' });
});

export default router;
