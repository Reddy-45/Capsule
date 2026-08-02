/**
 * Gemini 1.5 API Integration Service
 * Uses Google Generative Language API
 * Context window limited to ~5K tokens for user's plan.
 * We keep inputs well under 3,500 characters to stay safe.
 */

import https from 'https';

const GEMINI_API_BASE = 'generativelanguage.googleapis.com';
const GEMINI_API_PATH = '/v1beta/models/gemini-1.5-flash:generateContent';

let apiKey = process.env.GEMINI_API_KEY || '';

export function setApiKey(key) {
  apiKey = key;
}

export function getApiKey() {
  return apiKey;
}

/**
 * Truncate text to stay within context limits (~3500 chars ≈ 875 tokens)
 */
function truncateForContext(text, maxChars = 3500) {
  if (!text || text.length <= maxChars) return text;
  return text.slice(0, maxChars) + '\n\n[...content truncated to fit context window...]';
}

/**
 * Send a prompt to Gemini 1.5 Flash and get the response text.
 */
export async function generateContent({ prompt, systemInstruction }) {
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY not configured. Please set your API key in Settings.');
  }

  const contents = [];
  if (systemInstruction) {
    contents.push({ role: 'user', parts: [{ text: systemInstruction }] });
    contents.push({ role: 'model', parts: [{ text: 'Understood. I will follow those instructions.' }] });
  }
  contents.push({ role: 'user', parts: [{ text: prompt }] });

  const body = JSON.stringify({ contents });

  const url = `${GEMINI_API_PATH}?key=${encodeURIComponent(apiKey)}`;

  return new Promise((resolve, reject) => {
    const options = {
      hostname: GEMINI_API_BASE,
      path: url,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (res.statusCode !== 200) {
            const msg = parsed.error?.message || data;
            reject(new Error(`Gemini API error ${res.statusCode}: ${msg}`));
          } else {
            resolve(parsed);
          }
        } catch (e) {
          reject(new Error(`Gemini API parse error: ${e.message}`));
        }
      });
    });

    req.on('error', (e) => reject(new Error(`Gemini API request failed: ${e.message}`)));
    req.write(body);
    req.end();
  });
}

/**
 * Chat-style completion with messages array.
 * Gemini doesn't have native chat completions like OpenAI, so we format as a single prompt.
 */
export async function chatCompletion({ messages }) {
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY not configured. Please set your API key.');
  }

  // Build a single prompt from messages, respecting context limits
  const parts = [];
  for (const msg of messages) {
    if (msg.role === 'system') {
      parts.push(`[System Instruction]\n${truncateForContext(msg.content, 1000)}`);
    } else if (msg.role === 'user') {
      parts.push(`[User]\n${truncateForContext(msg.content, 1200)}`);
    } else if (msg.role === 'assistant') {
      parts.push(`[Assistant]\n${truncateForContext(msg.content, 1200)}`);
    }
  }

  const prompt = parts.join('\n\n') + '\n\n[Assistant]\n';
  const truncatedPrompt = truncateForContext(prompt, 3500);

  const result = await generateContent({ prompt: truncatedPrompt });
  const text = result.candidates?.[0]?.content?.parts?.[0]?.text || '';
  return {
    choices: [{ message: { content: text } }],
  };
}

/**
 * Summarize capsule content using Gemini 1.5
 * Keeps input under 3K chars to respect 5K token window with margin.
 */
export async function summarizeContent(content, title) {
  const systemInstruction = `You are a knowledge extraction assistant. Summarize content concisely.`;
  const truncated = truncateForContext(content, 3000);
  const prompt = `Summarize this document titled "${title || 'Untitled'}".

${truncated}

Format your summary with:
1. **Key Topics** — what is this about?
2. **Main Points** — bullet list of takeaways
3. **Notable Details** — important specifics

Keep under 250 words. Use markdown.`;

  const result = await generateContent({ prompt, systemInstruction });
  return result.candidates?.[0]?.content?.parts?.[0]?.text || 'No summary generated.';
}
