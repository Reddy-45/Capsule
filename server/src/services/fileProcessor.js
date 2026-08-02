import fs from 'fs/promises';
import path from 'path';
import { parsePDF, parseDOCX, parseAIChat, parsePlainText } from './parsers.js';
import { generateCapsule } from './capsuleGenerator.js';

/**
 * Orchestrates file parsing → capsule generation
 */

export async function processFile(filePath, originalName, options = {}) {
  const ext = path.extname(originalName).toLowerCase();
  const basename = path.basename(originalName);

  let parsed;

  switch (ext) {
    case '.pdf':
      parsed = await parsePDF(filePath);
      break;
    case '.docx':
      parsed = await parseDOCX(filePath);
      break;
    case '.txt':
    case '.md':
    case '.markdown': {
      const content = await fs.readFile(filePath, 'utf-8');
      // Heuristic: check if it's an AI chat export
      const chatResult = parseAIChat(content);
      if (chatResult.metadata.format !== 'raw') {
        parsed = chatResult;
      } else {
        parsed = parsePlainText(filePath, content);
      }
      break;
    }
    case '.json': {
      const content = await fs.readFile(filePath, 'utf-8');
      // Check if it looks like an AI chat export
      const chatResult = parseAIChat(content);
      if (chatResult.messages.length > 1 || chatResult.metadata.format !== 'raw') {
        parsed = chatResult;
      } else {
        parsed = parsePlainText(filePath, content);
      }
      break;
    }
    case '.html':
    case '.htm': {
      const content = await fs.readFile(filePath, 'utf-8');
      // Strip HTML tags for basic extraction
      const text = content
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&[a-z]+;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

      // Check for AI chat indicators
      if (/(ChatGPT|Claude|Gemini)\s*(said|export)/i.test(content) ||
          /\*\*Human:\*\*|\*\*Assistant:\*\*/i.test(content)) {
        const chatResult = parseAIChat(text);
        parsed = chatResult;
      } else {
        parsed = parsePlainText(filePath, text);
      }
      break;
    }
    default:
      throw new Error(`Unsupported file type: ${ext}. Supported: .pdf, .docx, .txt, .md, .json, .html`);
  }

  // Determine source type label — let AI chat detection take priority
  let sourceType = parsed.metadata.source_type || parsed.metadata.format || ext.slice(1);
  if (parsed.messages && parsed.messages.length > 1 && ['ai-chat-structured', 'ai-chat-markdown', 'ai-chat-json'].includes(parsed.metadata?.format)) {
    sourceType = 'AI Chat Export';
  } else if (ext === '.pdf') {
    sourceType = 'PDF Document';
  } else if (ext === '.docx') {
    sourceType = 'Word Document';
  } else if (ext === '.md' || ext === '.markdown') {
    sourceType = 'Markdown';
  }

  // Generate capsule — use parser's title if available
  const capsule = await generateCapsule({
    text: parsed.text,
    metadata: {
      ...parsed.metadata,
      originalName: basename,
      fileSize: (await fs.stat(filePath)).size,
    },
    messages: parsed.messages || null,
    sourceType,
    title: parsed.metadata?.title,
  });

  // Clean up uploaded file
  await fs.unlink(filePath).catch(() => {});

  return capsule;
}
