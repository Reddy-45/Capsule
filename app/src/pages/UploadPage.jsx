import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadFile } from '../api';

const ACCEPTED = '.pdf,.docx,.txt,.md,.json,.html,.htm';

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const inputRef = useRef();
  const navigate = useNavigate();

  const handleFile = useCallback((f) => {
    if (!f) return;
    setError('');
    setResult(null);
    const ext = '.' + f.name.split('.').pop().toLowerCase();
    if (!ACCEPTED.includes(ext)) {
      setError(`Unsupported file type "${ext}". Accepted: PDF, DOCX, TXT, MD, JSON, HTML`);
      setFile(null);
      return;
    }
    setFile(f);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
  }, [handleFile]);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      const data = await uploadFile(file);
      setResult(data);
      setFile(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
          📄 Convert → Capsule
        </h1>
        <p style={{ color: 'var(--gray)', marginBottom: '2rem', fontSize: '1.1rem' }}>
          Upload a PDF, Word document, or AI chat export. We'll extract the content and generate a portable capsule (Markdown + JSON).
        </p>

        {/* Upload Zone */}
        <div
          className={`upload-zone ${file ? 'has-file' : ''}`}
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add('dragover'); }}
          onDragLeave={(e) => e.currentTarget.classList.remove('dragover')}
        >
          <div className="upload-zone-icon">{file ? '📎' : '📂'}</div>
          {file ? (
            <p>{file.name}</p>
          ) : (
            <>
              <p>Drop your file here, or click to browse</p>
              <div className="formats">Accepted: PDF, DOCX, TXT, MD, JSON, HTML (max 50MB)</div>
            </>
          )}
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED}
            style={{ display: 'none' }}
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </div>

        {/* File preview */}
        {file && (
          <div className="file-preview">
            <span className="file-icon">
              {file.name.endsWith('.pdf') ? '📕' :
               file.name.endsWith('.docx') ? '📘' :
               file.name.endsWith('.json') ? '📋' :
               file.name.endsWith('.html') ? '🌐' : '📄'}
            </span>
            <div className="file-info">
              <div className="file-name">{file.name}</div>
              <div className="file-size">{formatSize(file.size)}</div>
            </div>
            <button className="btn btn-sm btn-danger" onClick={() => { setFile(null); setError(''); }}>
              ✕ Remove
            </button>
          </div>
        )}

        {/* Convert button */}
        {file && (
          <button className="btn btn-primary" onClick={handleUpload} disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
            {loading ? <><span className="spinner" /> Converting...</> : '⚡ Convert to Capsule'}
          </button>
        )}

        {/* Error */}
        {error && (
          <div className="card" style={{ marginTop: '1.5rem', background: '#ffeaea', color: 'var(--red)' }}>
            ❌ {error}
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="card" style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '1.5rem' }}>✅</span>
              <h2 style={{ fontWeight: 800 }}>Capsule Created!</h2>
            </div>
            <p><strong>Title:</strong> {result.title}</p>
            <p><strong>Source:</strong> {result.sourceType}</p>
            <p><strong>Words:</strong> {(result.wordCount || 0).toLocaleString()}</p>
            <div className="card-stats" style={{ margin: '1rem 0' }}>
              <span className="tag">{result.files.markdown}</span>
              <span className="tag">{result.files.json}</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button className="btn btn-sm btn-primary" onClick={() => navigate(`/capsules/${result.capsuleId}`)}>
                🔍 View Capsule
              </button>
              <button className="btn btn-sm" onClick={() => { setResult(null); setFile(null); }}>
                🔄 Convert Another
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
