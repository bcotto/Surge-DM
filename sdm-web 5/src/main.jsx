import React, { useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import SDMHub from './SDMHub.jsx'

const G = '#16C060'

// ── API Key Setup Screen ──────────────────────────────────────────────────
function SetupScreen({ onSave }) {
  const [key,   setKey]   = useState('')
  const [show,  setShow]  = useState(false)
  const [error, setError] = useState('')

  const save = () => {
    const trimmed = key.trim()
    if (!trimmed.startsWith('sk-ant-')) {
      setError('Key should start with sk-ant- — paste it exactly from console.anthropic.com')
      return
    }
    onSave(trimmed)
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #f0fdf4 0%, #f8fafc 60%, #ecfdf5 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      padding: '24px 20px',
    }}>
      <div style={{ width: '100%', maxWidth: 440, background: '#fff', borderRadius: 20, boxShadow: '0 8px 48px rgba(0,0,0,0.10)', overflow: 'hidden' }}>
        <div style={{ background: G, padding: '28px 28px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <img src="/logo.png" alt="Surge" style={{ width: 48, height: 48, borderRadius: 10, objectFit: 'contain', background: 'rgba(255,255,255,0.15)', padding: 4 }} />
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#fff' }}>SDM Business Hub</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 1 }}>Surge Digital Marketing</div>
            </div>
          </div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.9)', lineHeight: 1.6 }}>
            One-time setup for AI features (Invoice Assistant &amp; Copywriter).
          </div>
        </div>

        <div style={{ padding: '24px 28px 28px' }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#1e293b', marginBottom: 6 }}>Anthropic API Key</div>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 14, lineHeight: 1.6 }}>
            Get a free key at{' '}
            <a href="https://console.anthropic.com" target="_blank" rel="noreferrer"
              style={{ color: G, fontWeight: 600, textDecoration: 'none' }}>
              console.anthropic.com
            </a>
            {' '}→ API Keys → Create Key.
          </div>

          <div style={{ position: 'relative', marginBottom: 8 }}>
            <input
              type={show ? 'text' : 'password'}
              value={key}
              onChange={e => { setKey(e.target.value); setError('') }}
              onKeyDown={e => e.key === 'Enter' && save()}
              placeholder="sk-ant-api03-..."
              style={{ paddingRight: 64 }}
            />
            <button onClick={() => setShow(s => !s)} style={{
              position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', fontSize: 12, color: '#64748b',
              padding: '2px 8px', borderRadius: 4, cursor: 'pointer',
            }}>
              {show ? 'Hide' : 'Show'}
            </button>
          </div>

          {error && (
            <div style={{ fontSize: 11, color: '#ef4444', marginBottom: 12, padding: '8px 12px', background: '#fef2f2', borderRadius: 8 }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <button onClick={() => onSave('NO_KEY')} style={{
              flex: 1, padding: '11px 0', borderRadius: 10, border: '1px solid #e2e8f0',
              background: '#f8fafc', color: '#64748b', fontSize: 13, fontWeight: 500,
            }}>
              Skip
            </button>
            <button onClick={save} style={{
              flex: 2, padding: '11px 0', borderRadius: 10, border: 'none',
              background: G, color: '#fff', fontSize: 14, fontWeight: 700,
            }}>
              Save &amp; Launch →
            </button>
          </div>

          <div style={{ marginTop: 16, padding: '10px 14px', background: '#f0fdf4', borderRadius: 10, fontSize: 11, color: '#166534', lineHeight: 1.7 }}>
            🔒 Your API key is stored locally on this device only.
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Settings cog ──────────────────────────────────────────────────────────
function SettingsOverlay({ onReset }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button onClick={() => setOpen(o => !o)} style={{
        position: 'fixed', bottom: 'calc(20px + env(safe-area-inset-bottom))', right: 16,
        zIndex: 9998, width: 36, height: 36, borderRadius: '50%',
        border: '1px solid #e2e8f0', background: '#fff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 16, cursor: 'pointer', color: '#64748b',
      }} title="Settings">⚙️</button>

      {open && (
        <div style={{
          position: 'fixed', bottom: 'calc(64px + env(safe-area-inset-bottom))', right: 16,
          zIndex: 9999, background: '#fff', border: '1px solid #e2e8f0',
          borderRadius: 14, boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          padding: '8px 0', minWidth: 200,
        }}>
          <div style={{ padding: '6px 16px', fontSize: 11, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Settings</div>
          <button onClick={() => { setOpen(false); onReset() }} style={{
            display: 'block', width: '100%', textAlign: 'left', padding: '10px 16px',
            background: 'none', border: 'none', fontSize: 14, color: '#ef4444', cursor: 'pointer',
          }}>
            🔑 Reset API Key
          </button>
          <button onClick={() => setOpen(false)} style={{
            display: 'block', width: '100%', textAlign: 'left', padding: '10px 16px',
            background: 'none', border: 'none', fontSize: 14, color: '#64748b', cursor: 'pointer',
          }}>
            Close
          </button>
        </div>
      )}
    </>
  )
}

// ── Root ──────────────────────────────────────────────────────────────────
function AppWrapper() {
  const stored  = localStorage.getItem('sdm_anthropic_key')
  const [apiKey, setApiKey] = useState(stored || '')
  const [ready,  setReady]  = useState(!!stored)

  // Patch fetch to inject API key for Anthropic calls
  useEffect(() => {
    const key = apiKey && apiKey !== 'NO_KEY' ? apiKey : null
    if (!key) return
    const _fetch = window.fetch.bind(window)
    window.fetch = (url, opts = {}) => {
      if (typeof url === 'string' && url.includes('api.anthropic.com')) {
        opts = {
          ...opts,
          headers: {
            ...opts.headers,
            'x-api-key': key,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true',
          },
        }
      }
      return _fetch(url, opts)
    }
    return () => { window.fetch = _fetch }
  }, [apiKey])

  const handleSave = (key) => {
    localStorage.setItem('sdm_anthropic_key', key)
    setApiKey(key); setReady(true)
  }
  const handleReset = () => {
    localStorage.removeItem('sdm_anthropic_key')
    setApiKey(''); setReady(false)
  }

  if (!ready) return <SetupScreen onSave={handleSave} />
  return (
    <>
      <SDMHub />
      <SettingsOverlay onReset={handleReset} />
    </>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><AppWrapper /></React.StrictMode>
)
