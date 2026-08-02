/**
 * Grok API Integration Service
 * Uses x.ai API (compatible with OpenAI SDK format)
 */

import https from 'https';

const GROK_API_BASE = 'api.x.ai';
const GROK_API_PATH = '/v1/chat/completions';

let grokApiKey = process.env.GROK_API_KEY || '';

export function setApiKey(key) {
  grokApiKey = key;
}

export function getApiKey() {
  return grokApiKey;
}

/**
 * Send a chat completion request to Grok
 */
export async function chatCompletion({ messages, model = 'grok-2-latest', temperature = 0.7, maxTokens = 1024 }) {
  if (!grokApiKey) {
    throw new Error('GROK_API_KEY not configured. Please set your API key.');
  }

  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      model,
      messages,
      temperature,
      max_tokens: maxTokens,
    });

    const options = {
      hostname: GROK_API_BASE,
      path: GROK_API_PATH,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${grokApiKey}`,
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
            reject(new Error(`Grok API error ${res.statusCode}: ${parsed.error?.message || data}`));
          } else {
            resolve(parsed);
          }
        } catch (e) {
          reject(new Error(`Grok API parse error: ${e.message}. Raw: ${data.slice(0, 200)}`));
        }
      });
    });

    req.on('error', (e) => reject(new Error(`Grok API request failed: ${e.message}`)));
    req.write(body);
    req.end();
  });
}

/**
 * Summarize capsule content using Grok
 */
export async function summarizeContent(content, title) {
  const systemPrompt = `You are a knowledge extraction assistant. Summarize the following content into a concise, well-structured markdown summary. Include:
1. **Key Topics** — what is this about?
2. **Main Points** — bullet list of the most important takeaways
3. **Notable Details** — any surprising or critical pieces of information

Keep the summary under 300 words. Use clear markdown formatting.`;

  const userMessage = `Title: ${title || 'Untitled'}\n\nContent:\n${content.slice(0, 8000)}`;

  const response = await chatCompletion({
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage },
    ],
    temperature: 0.3,
    maxTokens: 600,
  });

  const summary = response.choices?.[0]?.message?.content || 'No summary generated.';
  return summary;
}
