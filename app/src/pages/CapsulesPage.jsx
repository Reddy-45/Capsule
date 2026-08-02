import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { listCapsules, downloadCapsule } from '../api';

export default function CapsulesPage() {
  const [capsules, setCapsules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadCapsules();
  }, []);

  async function loadCapsules() {
    setLoading(true);
    setError('');
    try {
      const data = await listCapsules();
      setCapsules(data.capsules);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
      });
    } catch { return iso; }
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

  return (
    <div className="page">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 900, textTransform: 'uppercase' }}>
            🧊 Your Capsules
          </h1>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-sm" onClick={loadCapsules}>🔄 Refresh</button>
            <button className="btn btn-sm btn-primary" onClick={() => navigate('/')}>+ New Capsule</button>
          </div>
        </div>

        {error && (
          <div className="card" style={{ marginBottom: '1.5rem', background: '#ffeaea', color: 'var(--red)' }}>
            ❌ {error}
          </div>
        )}

        {capsules.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📭</div>
            <h2>No capsules yet</h2>
            <p>Upload a document or AI chat export to create your first capsule.</p>
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              ⚡ Convert a Document
            </button>
          </div>
        ) : (
          <div className="capsules-grid">
            {capsules.map((c) => (
              <div key={c.id} className="capsule-card" onClick={() => navigate(`/capsules/${c.id}`)} style={{ cursor: 'pointer' }}>
                <div className="card-title">{c.title}</div>
                <div className="card-meta">{formatDate(c.extractedAt)}</div>
                <div className="card-stats">
                  <span className="badge">{c.sourceType}</span>
                  <span className="badge">{(c.wordCount || 0).toLocaleString()} words</span>
                  {c.hasSummary && <span className="badge" style={{ background: 'var(--green)', color: 'white' }}>Summarized</span>}
                </div>
                <div className="card-actions" onClick={(e) => e.stopPropagation()}>
                  <button className="btn btn-sm" onClick={() => navigate(`/capsules/${c.id}`)}>
                    🔍 View
                  </button>
                  <button className="btn btn-sm" onClick={() => downloadCapsule(c.id, 'markdown')}>
                    📥 MD
                  </button>
                  <button className="btn btn-sm" onClick={() => downloadCapsule(c.id, 'json')}>
                    📥 JSON
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
