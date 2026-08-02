const API_BASE = 'http://localhost:3001/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export async function uploadFile(file) {
  const form = new FormData();
  form.append('file', file);
  const res = await fetch(`${API_BASE}/convert`, { method: 'POST', body: form });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Upload failed');
  return data;
}

export async function listCapsules() {
  return request('/capsules');
}

export async function getCapsule(id) {
  return request(`/capsules/${id}`);
}

export async function downloadCapsule(id, type) {
  const res = await fetch(`${API_BASE}/capsules/${id}/download/${type}`);
  if (!res.ok) throw new Error('Download failed');
  const blob = await res.blob();
  const disposition = res.headers.get('content-disposition');
  const match = disposition?.match(/filename="?(.+?)"?$/);
  const filename = match?.[1] || `capsule.${type === 'markdown' ? 'md' : 'json'}`;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export async function summarizeWithGrok(capsuleId, apiKey) {
  return request(`/capsules/${capsuleId}/summarize`, {
    method: 'POST',
    headers: apiKey ? { 'x-grok-api-key': apiKey } : {},
  });
}

export async function grokChat(messages, capsuleId, apiKey) {
  return request('/grok/chat', {
    method: 'POST',
    body: JSON.stringify({ messages, capsuleId }),
    headers: apiKey ? { 'x-grok-api-key': apiKey } : {},
  });
}

export async function healthCheck() {
  return request('/health');
}
