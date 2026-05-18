import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../App'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, user } = useAuth()
  const navigate = useNavigate()

  if (user) { navigate('/casos'); return null }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const ok = login(email.trim(), password)
    setLoading(false)
    if (ok) navigate('/casos')
    else setError('E-mail ou senha incorretos.')
  }

  return (
    <div style={styles.root}>
      <div style={styles.bg} />
      <div style={styles.card}>
        {/* Logo area */}
        <div style={styles.logoArea}>
          <div style={styles.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#F97316"/>
              <path d="M8 22L14 10L20 18L24 14" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <div style={styles.logoTitle}>Meu Acerto AI</div>
            <div style={styles.logoSub}>Painel Administrativo</div>
          </div>
        </div>

        <h1 style={styles.heading}>Bem-vindo de volta</h1>
        <p style={styles.subheading}>Acesse o painel com suas credenciais</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>E-mail</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={styles.input}
              placeholder="seu@email.com"
              required
              autoFocus
            />
          </div>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Senha</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={styles.input}
              placeholder="••••••••••••"
              required
            />
          </div>
          {error && <div style={styles.error}>{error}</div>}
          <button type="submit" style={{...styles.btn, opacity: loading ? 0.7 : 1}} disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar no painel'}
          </button>
        </form>

        <div style={styles.footer}>
          Meu Acerto AI © {new Date().getFullYear()} — Uso interno
        </div>
      </div>
    </div>
  )
}

const styles = {
  root: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0F172A',
    position: 'relative',
    overflow: 'hidden',
  },
  bg: {
    position: 'absolute', inset: 0,
    background: 'radial-gradient(ellipse at 20% 50%, rgba(249,115,22,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(59,130,246,0.06) 0%, transparent 50%)',
    pointerEvents: 'none',
  },
  card: {
    position: 'relative',
    width: '100%', maxWidth: 420,
    background: 'rgba(30,41,59,0.9)',
    border: '1px solid rgba(203,213,225,0.1)',
    borderRadius: 20,
    padding: '40px 36px',
    backdropFilter: 'blur(20px)',
    boxShadow: '0 24px 80px rgba(0,0,0,0.4)',
  },
  logoArea: {
    display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32,
  },
  logoIcon: {
    width: 44, height: 44,
    borderRadius: 10,
    overflow: 'hidden',
    flexShrink: 0,
  },
  logoTitle: {
    fontFamily: "'Sora', sans-serif",
    fontWeight: 700, fontSize: 17,
    color: '#F8FAFC',
  },
  logoSub: {
    fontSize: 12, color: '#94A3B8', marginTop: 1,
  },
  heading: {
    fontFamily: "'Sora', sans-serif",
    fontSize: 24, fontWeight: 700, color: '#F8FAFC',
    marginBottom: 6,
  },
  subheading: {
    fontSize: 14, color: '#94A3B8', marginBottom: 32,
  },
  form: { display: 'flex', flexDirection: 'column', gap: 20 },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: 7 },
  label: {
    fontSize: 13, fontWeight: 500, color: '#CBD5E1', letterSpacing: '0.02em',
  },
  input: {
    background: 'rgba(15,23,42,0.8)',
    border: '1px solid rgba(203,213,225,0.15)',
    borderRadius: 10,
    padding: '12px 14px',
    color: '#F8FAFC',
    fontSize: 14,
    outline: 'none',
    transition: 'border-color 0.2s',
    fontFamily: "'Inter', sans-serif",
  },
  error: {
    background: 'rgba(239,68,68,0.1)',
    border: '1px solid rgba(239,68,68,0.3)',
    borderRadius: 8,
    padding: '10px 14px',
    color: '#FCA5A5',
    fontSize: 13,
  },
  btn: {
    background: 'linear-gradient(135deg, #F97316, #EA580C)',
    border: 'none', borderRadius: 10,
    padding: '14px',
    color: '#fff',
    fontFamily: "'Sora', sans-serif",
    fontWeight: 600, fontSize: 14,
    cursor: 'pointer',
    marginTop: 4,
    transition: 'opacity 0.2s, transform 0.1s',
    letterSpacing: '0.02em',
  },
  footer: {
    marginTop: 32, textAlign: 'center',
    fontSize: 12, color: '#475569',
  },
}
