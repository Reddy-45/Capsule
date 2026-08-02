import fs from 'fs/promises';
import path from 'path';

/**
 * Extract text content from various source types.
 * Each parser returns: { text, metadata }
 */

// ── PDF Parser ──────────────────────────────────────────────
export async function parsePDF(filePath) {
  const pdfParse = (await import('pdf-parse')).default;
  const dataBuffer = await fs.readFile(filePath);
  const data = await pdfParse(dataBuffer);
  return {
    text: data.text,
    metadata: {
      title: data.info?.Title || path.basename(filePath, '.pdf'),
      author: data.info?.Author || 'Unknown',
      pages: data.numpages,
      format: 'pdf',
      source: filePath,
    },
  };
}

// ── DOCX Parser ─────────────────────────────────────────────
export async function parseDOCX(filePath) {
  const mammoth = await import('mammoth');
  const buffer = await fs.readFile(filePath);
  const result = await mammoth.extractRawText({ buffer });
  return {
    text: result.value,
    metadata: {
      title: path.basename(filePath, '.docx'),
      format: 'docx',
      source: filePath,
      warnings: result.messages?.filter(m => m.type === 'warning').map(m => m.message),
    },
  };
}

// ── AI Chat Parser ──────────────────────────────────────────
// Handles ChatGPT, Claude, Gemini export formats

function stripMarkdownCodeBlocks(text) {
  return text.replace(/```[\s\S]*?```/g, '').trim();
}

function parseChatGPTExport(text) {
  // ChatGPT exports: "You said: ..." / "ChatGPT said: ..."
  const messages = [];
  const lines = text.split('\n');
  let currentRole = null;
  let currentContent = [];

  for (const line of lines) {
    const userMatch = line.match(/^You[:：]?\s*(.*)/);
    const asstMatch = line.match(/^(ChatGPT|Claude|Gemini|Assistant)[:：]?\s*(.*)/);
    const dividerMatch = line.match(/^[-]{3,}|^[*]{3,}/);

    if (userMatch) {
      if (currentRole && currentContent.length) {
        messages.push({ role: currentRole, content: currentContent.join('\n').trim() });
      }
      currentRole = 'user';
      currentContent = [userMatch[1]];
    } else if (asstMatch) {
      if (currentRole && currentContent.length) {
        messages.push({ role: currentRole, content: currentContent.join('\n').trim() });
      }
      currentRole = 'assistant';
      currentContent = [asstMatch[2]];
    } else if (dividerMatch) {
      if (currentRole && currentContent.length) {
        messages.push({ role: currentRole, content: currentContent.join('\n').trim() });
      }
      currentRole = null;
      currentContent = [];
    } else {
      if (currentRole) {
        currentContent.push(line);
      }
    }
  }
  if (currentRole && currentContent.length) {
    messages.push({ role: currentRole, content: currentContent.join('\n').trim() });
  }

  return messages;
}

function parseJSONChatExport(text) {
  // Some AI chats export as JSON array of messages
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      return parsed
        .filter(m => m.role && m.content)
        .map(m => ({ role: m.role, content: typeof m.content === 'string' ? m.content : JSON.stringify(m.content) }));
    }
  } catch {
    // Not JSON, fall through
  }
  return null;
}

function parseMarkdownChatExport(text) {
  // Claude often exports as markdown with "**Human:**" / "**Assistant:**"
  const messages = [];
  const lines = text.split('\n');
  let currentRole = null;
  let currentContent = [];

  for (const line of lines) {
    const humanMatch = line.match(/^\*{0,2}(?:Human|User|Me)\*{0,2}[:：]?\s*(.*)/i);
    const asstMatch = line.match(/^\*{0,2}(?:Assistant|Claude|ChatGPT|Gemini|Bot|AI)\*{0,2}[:：]?\s*(.*)/i);

    if (humanMatch) {
      if (currentRole && currentContent.length) {
        messages.push({ role: currentRole, content: currentContent.join('\n').trim() });
      }
      currentRole = 'user';
      currentContent = [humanMatch[1]];
    } else if (asstMatch) {
      if (currentRole && currentContent.length) {
        messages.push({ role: currentRole, content: currentContent.join('\n').trim() });
      }
      currentRole = 'assistant';
      currentContent = [asstMatch[1]];
    } else if (line.trim() === '' && currentContent.length > 0) {
      // Empty line between messages
      if (currentContent.some(l => l.trim())) {
        currentContent.push('');
      }
    } else {
      if (currentRole) {
        currentContent.push(line);
      }
    }
  }
  if (currentRole && currentContent.length) {
    messages.push({ role: currentRole, content: currentContent.join('\n').trim() });
  }

  return messages.length > 0 ? messages : null;
}

function extractChatTitle(messages, rawText) {
  // Use first user message content as title
  if (messages) {
    const firstUser = messages.find(m => m.role === 'user');
    if (firstUser) {
      const firstLine = firstUser.content.split('\n')[0].trim();
      if (firstLine && firstLine.length < 80) return firstLine;
    }
  }
  // Fall back to first line of raw text
  const firstLine = rawText.split('\n').find(l => l.trim());
  if (firstLine) {
    return firstLine.replace(/^(You|ChatGPT|Claude|Gemini|Assistant|Human)[:：]\s*/i, '').slice(0, 80);
  }
  return null;
}

export function parseAIChat(text) {
  // Try JSON first
  const jsonMessages = parseJSONChatExport(text);
  if (jsonMessages) {
    const title = extractChatTitle(jsonMessages, text) || 'AI Chat Export';
    return {
      text: jsonMessages.map(m => `**${m.role}**: ${m.content}`).join('\n\n'),
      messages: jsonMessages,
      metadata: { format: 'ai-chat-json', source_type: 'AI Chat (JSON)', title },
    };
  }

  // Try ChatGPT/Claude structured export
  const chatGptMessages = parseChatGPTExport(text);
  if (chatGptMessages.length > 0) {
    const hasUser = chatGptMessages.some(m => m.role === 'user');
    const hasAssistant = chatGptMessages.some(m => m.role === 'assistant');
    if (hasUser || hasAssistant) {
      const title = extractChatTitle(chatGptMessages, text) || 'AI Chat Export';
      return {
        text: chatGptMessages.map(m => `**${m.role}**: ${m.content}`).join('\n\n'),
        messages: chatGptMessages,
        metadata: { format: 'ai-chat-structured', source_type: 'AI Chat (Structured)', title },
      };
    }
  }

  // Try Markdown export (Claude style)
  const mdMessages = parseMarkdownChatExport(text);
  if (mdMessages && mdMessages.length > 0) {
    const title = extractChatTitle(mdMessages, text) || 'AI Chat Export';
    return {
      text: mdMessages.map(m => `**${m.role}**: ${m.content}`).join('\n\n'),
      messages: mdMessages,
      metadata: { format: 'ai-chat-markdown', source_type: 'AI Chat (Markdown)', title },
    };
  }

  // Fallback: return raw text
  return {
    text: text,
    messages: [{ role: 'unknown', content: text }],
    metadata: { format: 'raw', source_type: 'Raw Text' },
  };
}

// ── Text Parser ─────────────────────────────────────────────
export function parsePlainText(filePath, content) {
  // Try to extract a title from markdown heading or first line
  let title = path.basename(filePath);
  const lines = content.split('\n');
  for (const line of lines) {
    const headingMatch = line.match(/^#\s+(.+)/);
    if (headingMatch) {
      title = headingMatch[1].trim();
      break;
    }
    // Use first non-empty line if it's short enough
    const trimmed = line.trim();
    if (trimmed && trimmed.length < 100 && !trimmed.startsWith('=') && !trimmed.startsWith('-')) {
      title = trimmed;
      break;
    }
  }

  return {
    text: content,
    metadata: {
      title,
      format: 'text',
      source: filePath,
    },
  };
}
