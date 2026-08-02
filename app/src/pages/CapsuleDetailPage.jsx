import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCapsule, downloadCapsule, summarizeWithGrok, grokChat } from '../api';

export default function CapsuleDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [capsule, setCapsule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [summary, setSummary] = useState(null);
  const [summarizing, setSummarizing] = useState(false);
  const [summaryError, setSummaryError] = useState('');

  // Grok Chat state
  const [chatMessages, setChatMessages] = useState([
    { role: 'system', content: 'Ask me anything about this capsule content!' },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    loadCapsule();
  }, [id]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  async function loadCapsule() {
    setLoading(true);
    setError('');
    try {
      const data = await getCapsule(id);
      setCapsule(data.capsule);
      if (data.capsule.summary) setSummary(data.capsule.summary);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSummarize() {
    setSummarizing(true);
    setSummaryError('');
    try {
      const data = await summarizeWithGrok(id);
      setSummary(data.summary);
    } catch (err) {
      setSummaryError(err.message);
    } finally {
      setSummarizing(false);
    }
  }

  async function handleChatSend(e) {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text || chatLoading) return;

    const userMsg = { role: 'user', content: text };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setChatLoading(true);

    try {
      const history = [...chatMessages.filter(m => m.role !== 'system'), userMsg];
      const data = await grokChat(history, id);
      setChatMessages(prev => [...prev, { role: 'assistant', content: data.content }]);
    } catch (err) {
      setChatMessages(prev => [...prev, { role: 'system', content: `⚠️ Error: ${err.message}` }]);
    } finally {
      setChatLoading(false);
    }
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleString();
    } catch { return iso; }
  }

  function metadataEntries(obj) {
    if (!obj) return [];
    return Object.entries(obj).filter(([k, v]) => v !== null && v !== undefined && k !== 'originalName');
  }

  if (loading) {
    return (
      <div className="page">
        <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
          <span className="spinner" style={{ width: '3rem', height: '3rem' }} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <div className="container">
          <div className="card" style={{ background: '#ffeaea', color: 'var(--red)' }}>
            ❌ {error}
            <br /><br />
            <button className="btn btn-sm" onClick={() => navigate('/capsules')}>← Back to Capsules</button>
          </div>
        </div>
      </div>
    );
  }

  if (!capsule) return null;

  return (
    <div className="page">
      <div className="container">
        {/* Back link */}
        <button className="btn btn-sm" onClick={() => navigate('/capsules')} style={{ marginBottom: '1rem' }}>
          ← Back to Capsules
        </button>

        {/* Header */}
        <div className="capsule-detail-header">
          <div>
            <h1>{capsule.title}</h1>
            <div className="meta-list">
              <span className="badge">{capsule.sourceType}</span>
              <span className="badge">{(capsule.wordCount || 0).toLocaleString()} words</span>
              <span className="badge">{(capsule.characterCount || 0).toLocaleString()} chars</span>
              {capsule.metadata?.pages && <span className="badge">{capsule.metadata.pages} pages</span>}
              <span className="badge">{formatDate(capsule.extractedAt)}</span>
            </div>
          </div>
          <div className="actions">
            <button className="btn btn-sm btn-primary" onClick={() => downloadCapsule(id, 'markdown')}>
              📥 Download MD
            </button>
            <button className="btn btn-sm" onClick={() => downloadCapsule(id, 'json')}>
              📥 Download JSON
            </button>
          </div>
        </div>

        {/* Metadata table */}
        {metadataEntries(capsule.metadata).length > 0 && (
          <div className="card" style={{ marginBottom: '1.5rem', padding: '1rem', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', textTransform: 'uppercase', fontSize: '0.85rem' }}>
              📋 Source Metadata
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.3rem 1rem', fontSize: '0.9rem' }}>
              {metadataEntries(capsule.metadata).map(([k, v]) => (
                <div key={k} style={{ display: 'contents' }}>
                  <span style={{ fontWeight: 700, color: 'var(--gray)' }}>{k}:</span>
                  <span>{String(v)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI Summary Section */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h3 style={{ fontWeight: 700, textTransform: 'uppercase', fontSize: '0.95rem' }}>🤖 AI Summary (Grok)</h3>
            {!summary && (
              <button className="btn btn-sm btn-green" onClick={handleSummarize} disabled={summarizing}>
                {summarizing ? <><span className="spinner" /> Summarizing...</> : '✨ Generate Summary'}
              </button>
            )}
          </div>
          {summary && (
            <div className="summary-box">
              <h3>📝 Summary</h3>
              <div style={{ whiteSpace: 'pre-wrap' }}>{summary}</div>
            </div>
          )}
          {summaryError && (
            <div className="card" style={{ background: '#ffeaea', color: 'var(--red)', marginBottom: '1rem' }}>
              ❌ {summaryError}
            </div>
          )}
        </div>

        {/* Content Preview */}
        <h3 style={{ fontWeight: 700, textTransform: 'uppercase', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
          📄 Extracted Content
        </h3>
        <div className="capsule-content-preview">
          {capsule.content}
        </div>

        {/* Grok Chat */}
        <h3 style={{ fontWeight: 700, textTransform: 'uppercase', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
          💬 Chat with Grok about this capsule
        </h3>
        <div className="chat-container">
          <div className="chat-header">
            <span>🧠 Grok AI</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--gray)' }}>Analyzing: {capsule.title}</span>
          </div>
          <div className="chat-messages">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.role}`}>
                {msg.content}
              </div>
            ))}
            {chatLoading && (
              <div className="chat-msg assistant">
                <span className="spinner" style={{ width: '1rem', height: '1rem' }} /> Thinking...
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <form className="chat-input-area" onSubmit={handleChatSend}>
            <input
              type="text"
              placeholder="Ask a question about the content..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              disabled={chatLoading}
            />
            <button type="submit" disabled={chatLoading || !chatInput.trim()}>
              {chatLoading ? '...' : 'Send'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
