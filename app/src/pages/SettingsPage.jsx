import { useState, useEffect } from 'react';
import { healthCheck } from '../api';

const STORAGE_KEY = 'capsuleforge_grok_key';

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem(STORAGE_KEY) || '');
  const [saved, setSaved] = useState(false);
  const [serverStatus, setServerStatus] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    checkHealth();
  }, []);

  async function checkHealth() {
    setChecking(true);
    try {
      const data = await healthCheck();
      setServerStatus(data);
    } catch {
      setServerStatus(null);
    } finally {
      setChecking(false);
    }
  }

  function handleSaveKey() {
    localStorage.setItem(STORAGE_KEY, apiKey);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleClearKey() {
    setApiKey('');
    localStorage.removeItem(STORAGE_KEY);
    setSaved(false);
  }

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '700px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '2rem' }}>
          ⚙️ Settings
        </h1>

        {/* Server Status */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', textTransform: 'uppercase', fontSize: '0.9rem' }}>
            🖥️ Server Status
          </h3>
          {checking ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="spinner" /> Checking...
            </div>
          ) : serverStatus ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                <span style={{ color: 'var(--green)', fontSize: '1.2rem' }}>●</span>
                <strong>Connected</strong>
                <span className="badge">v{serverStatus.version}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>
                API: http://localhost:3001/api &nbsp;|&nbsp;
                Grok: {serverStatus.grokConfigured ? '✅ Configured' : '❌ Not configured'}
              </p>
            </div>
          ) : (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                <span style={{ color: 'var(--red)', fontSize: '1.2rem' }}>●</span>
                <strong>Disconnected</strong>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>
                Make sure the server is running: <code style={{ background: '#eee', padding: '0.1rem 0.3rem' }}>npm run dev</code> in server/
              </p>
            </div>
          )}
          <button className="btn btn-sm" onClick={checkHealth} style={{ marginTop: '0.5rem' }}>
            🔄 Re-check
          </button>
        </div>

        {/* Grok API Key */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', textTransform: 'uppercase', fontSize: '0.9rem' }}>
            🤖 Grok API Key (xAI)
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--gray)', marginBottom: '1rem' }}>
            Enter your Grok API key from <a href="https://x.ai/api" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>x.ai</a>.
            The key is stored locally in your browser and sent with each request. You can also set it in <code style={{ background: '#eee', padding: '0.1rem 0.3rem' }}>server/.env</code> for persistence.
          </p>
          <div className="api-key-input">
            <input
              type="password"
              placeholder="xai-..."
              value={apiKey}
              onChange={(e) => { setApiKey(e.target.value); setSaved(false); }}
            />
            <button className="btn btn-sm btn-primary" onClick={handleSaveKey}>
              {saved ? '✅ Saved' : 'Save'}
            </button>
            {apiKey && (
              <button className="btn btn-sm btn-danger" onClick={handleClearKey}>
                Clear
              </button>
            )}
          </div>
          {saved && (
            <p style={{ color: 'var(--green)', fontWeight: 700, fontSize: '0.85rem' }}>
              ✅ API key saved to browser local storage.
            </p>
          )}
        </div>

        {/* Info */}
        <div className="card" style={{ background: '#fffbe6' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', textTransform: 'uppercase', fontSize: '0.9rem' }}>
            📖 About CapsuleForge
          </h3>
          <ul style={{ fontSize: '0.9rem', lineHeight: '1.8', paddingLeft: '1.2rem' }}>
            <li><strong>Conversion</strong> — Upload PDF, DOCX, TXT, MD, JSON, HTML files</li>
            <li><strong>AI Chat Parsing</strong> — ChatGPT, Claude, Gemini exports auto-detected</li>
            <li><strong>Capsule Output</strong> — Each conversion generates Markdown + JSON</li>
            <li><strong>Grok Integration</strong> — Summarize content and chat about it</li>
            <li><strong>Local Storage</strong> — All capsules saved in <code style={{ background: '#eee', padding: '0.1rem 0.3rem' }}>capsules/</code></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
