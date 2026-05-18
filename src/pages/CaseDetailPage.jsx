import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getStoredCases, saveCases, CATEGORIES } from '../lib/data'

const STATUS_OPTIONS = [
  { value: 'novo', label: 'Novo' },
  { value: 'em_analise', label: 'Em análise' },
  { value: 'resolvido', label: 'Resolvido' },
]

export default function CaseDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [cases, setCases] = useState(getStoredCases())
  const [analyzing, setAnalyzing] = useState(false)
  const [aiResult, setAiResult] = useState(null)
  const [apiKey, setApiKey] = useState(localStorage.getItem('maa_api_key') || '')
  const [showApiInput, setShowApiInput] = useState(false)

  const caseData = cases.find(c => c.id === id)

  if (!caseData) return (
    <div style={styles.root}>
      <div style={styles.notFound}>Caso não encontrado. <button onClick={() => navigate('/casos')} style={styles.backLink}>Voltar</button></div>
    </div>
  )

  const cat = CATEGORIES[caseData.category] || {}

  const updateStatus = (status) => {
    const updated = cases.map(c => c.id === id ? { ...c, status } : c)
    setCases(updated)
    saveCases(updated)
  }

  const updateLead = (leadScore) => {
    const updated = cases.map(c => c.id === id ? { ...c, leadScore } : c)
    setCases(updated)
    saveCases(updated)
  }

  const runAIAnalysis = async () => {
    const key = apiKey || localStorage.getItem('maa_api_key')
    if (!key) { setShowApiInput(true); return }
    setAnalyzing(true)
    setAiResult(null)
    try {
      const prompt = `Você é um assistente especializado em análise de casos jurídicos e de consumidor para a plataforma Meu Acerto AI.

Analise o seguinte caso e forneça:
1. Classificação de lead: QUENTE (alta probabilidade de resolução favorável, documentação adequada, valor relevante) ou FRIO (baixa probabilidade, pouca documentação, valor baixo ou questão fora do escopo)
2. Score de complexidade: Baixo / Médio / Alto / Muito Alto
3. Valor estimado de resolução (se possível estimar)
4. Pontos fortes do caso (documentação, evidências, precedentes)
5. Pontos de atenção ou fragilidades
6. Próximos passos recomendados

CASO:
- Categoria: ${CATEGORIES[caseData.category]?.label}
- Nome: ${caseData.name}
- Resumo: ${caseData.summary}
- Documentos anexados: ${caseData.documents.join(', ') || 'Nenhum'}
- Análise inicial: ${caseData.aiAnalysis}

Seja objetivo, claro e direto. Formate em seções bem definidas usando markdown simples.`

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': key,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{ role: 'user', content: prompt }],
        }),
      })
      const data = await res.json()
      if (data.content?.[0]?.text) {
        setAiResult(data.content[0].text)
        // Auto-update lead score based on AI
        const text = data.content[0].text.toLowerCase()
        if (text.includes('quente') && !text.includes('frio antes')) updateLead('quente')
        else if (text.includes('frio')) updateLead('frio')
      } else {
        setAiResult('Erro ao processar análise. Verifique a chave API.')
      }
    } catch (err) {
      setAiResult('Erro de conexão: ' + err.message)
    }
    setAnalyzing(false)
  }

  const saveApiKey = () => {
    localStorage.setItem('maa_api_key', apiKey)
    setShowApiInput(false)
    runAIAnalysis()
  }

  return (
    <div style={styles.root}>
      {/* Back nav */}
      <button onClick={() => navigate('/casos')} style={styles.backBtn}>
        ← Voltar para casos
      </button>

      <div style={styles.grid}>
        {/* Left: main info */}
        <div style={styles.leftCol}>
          {/* Header card */}
          <div style={styles.card}>
            <div style={styles.caseHeader}>
              <div style={styles.caseAvatar}>{caseData.name[0]}</div>
              <div style={{ flex: 1 }}>
                <h1 style={styles.caseName}>{caseData.name}</h1>
                <div style={styles.caseContacts}>
                  <span>{caseData.email}</span>
                  <span style={styles.dot}>·</span>
                  <span>{caseData.phone}</span>
                </div>
              </div>
              <span style={styles.caseId}>{caseData.id}</span>
            </div>

            <div style={styles.tagsRow}>
              <span style={{ ...styles.catTag, color: cat.color, background: cat.bg }}>
                {cat.label}
              </span>
              <LeadBadgeLarge score={caseData.leadScore} onChange={updateLead} />
              <span style={styles.date}>
                {new Date(caseData.createdAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
              </span>
            </div>
          </div>

          {/* Summary */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Resumo do caso</h3>
            <p style={styles.summaryText}>{caseData.summary}</p>
          </div>

          {/* Initial AI analysis */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Análise inicial da plataforma</h3>
            <div style={styles.analysisBox}>
              <div style={styles.analysisIcon}>🤖</div>
              <p style={styles.analysisText}>{caseData.aiAnalysis}</p>
            </div>
          </div>

          {/* Documents */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Documentos anexados</h3>
            {caseData.documents.length > 0 ? (
              <div style={styles.docsList}>
                {caseData.documents.map((doc, i) => (
                  <div key={i} style={styles.docItem}>
                    <span style={styles.docIcon}>📄</span>
                    <span style={styles.docName}>{doc}</span>
                    <span style={styles.docType}>{doc.split('.').pop().toUpperCase()}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={styles.noDocs}>Nenhum documento anexado</p>
            )}
          </div>
        </div>

        {/* Right: controls + AI */}
        <div style={styles.rightCol}>
          {/* Status & value */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Gerenciar caso</h3>
            <div style={styles.controlGroup}>
              <label style={styles.controlLabel}>Status</label>
              <div style={styles.statusBtns}>
                {STATUS_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => updateStatus(opt.value)}
                    style={{
                      ...styles.statusBtn,
                      ...(caseData.status === opt.value ? styles.statusBtnActive : {}),
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div style={styles.valueRow}>
              <span style={styles.valueLabel}>Valor estimado</span>
              <span style={styles.valueAmount}>{caseData.value}</span>
            </div>
          </div>

          {/* AI Deep Analysis */}
          <div style={styles.card}>
            <div style={styles.aiHeader}>
              <div>
                <h3 style={styles.cardTitle}>Análise IA Profunda</h3>
                <p style={styles.aiSubtitle}>Análise detalhada via Claude AI</p>
              </div>
              <div style={styles.aiIcon}>✦</div>
            </div>

            {showApiInput ? (
              <div style={styles.apiKeyArea}>
                <p style={styles.apiKeyLabel}>Insira sua chave Anthropic API:</p>
                <input
                  type="password"
                  value={apiKey}
                  onChange={e => setApiKey(e.target.value)}
                  placeholder="sk-ant-..."
                  style={styles.apiKeyInput}
                />
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={saveApiKey} style={styles.aiBtn}>Salvar e analisar</button>
                  <button onClick={() => setShowApiInput(false)} style={styles.cancelBtn}>Cancelar</button>
                </div>
              </div>
            ) : (
              <button
                onClick={runAIAnalysis}
                disabled={analyzing}
                style={{ ...styles.aiBtn, opacity: analyzing ? 0.7 : 1, width: '100%', justifyContent: 'center' }}
              >
                {analyzing ? (
                  <><SpinIcon /> Analisando com IA...</>
                ) : (
                  <>✦ Executar análise profunda</>
                )}
              </button>
            )}

            {aiResult && (
              <div style={styles.aiResult}>
                <div style={styles.aiResultHeader}>Resultado da análise</div>
                <div style={styles.aiResultText}>
                  {aiResult.split('\n').map((line, i) => {
                    if (line.startsWith('## ') || line.startsWith('# ')) {
                      return <div key={i} style={styles.aiSection}>{line.replace(/^#+\s/, '')}</div>
                    }
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return <div key={i} style={styles.aiBold}>{line.replace(/\*\*/g, '')}</div>
                    }
                    if (line.startsWith('- ')) {
                      return <div key={i} style={styles.aiBullet}>• {line.slice(2)}</div>
                    }
                    return line ? <div key={i} style={styles.aiPara}>{line}</div> : <div key={i} style={{ height: 8 }} />
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function LeadBadgeLarge({ score, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      {['quente', 'frio'].map(s => (
        <button
          key={s}
          onClick={() => onChange(s)}
          style={{
            padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600,
            cursor: 'pointer', border: '1px solid',
            color: s === 'quente' ? '#F97316' : '#94A3B8',
            background: score === s ? (s === 'quente' ? 'rgba(249,115,22,0.15)' : 'rgba(148,163,184,0.12)') : 'transparent',
            borderColor: score === s ? (s === 'quente' ? 'rgba(249,115,22,0.4)' : 'rgba(148,163,184,0.3)') : 'rgba(203,213,225,0.1)',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          {s === 'quente' ? '🔥 Lead Quente' : '❄️ Lead Frio'}
        </button>
      ))}
    </div>
  )
}

function SpinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 6, animation: 'spin 1s linear infinite' }}>
      <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/>
      <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
      <line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>
      <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </svg>
  )
}

const styles = {
  root: { padding: '32px 36px', maxWidth: 1200, margin: '0 auto' },
  notFound: { textAlign: 'center', color: '#94A3B8', padding: 60, fontSize: 16 },
  backLink: { background: 'none', border: 'none', color: '#F97316', cursor: 'pointer', fontSize: 14 },
  backBtn: {
    background: 'none', border: 'none', color: '#64748B', fontSize: 13, cursor: 'pointer',
    marginBottom: 24, display: 'flex', alignItems: 'center', gap: 6,
    fontFamily: "'Inter', sans-serif",
    transition: 'color 0.15s',
  },
  grid: { display: 'grid', gridTemplateColumns: '1fr 360px', gap: 20, alignItems: 'start' },
  leftCol: { display: 'flex', flexDirection: 'column', gap: 16 },
  rightCol: { display: 'flex', flexDirection: 'column', gap: 16 },
  card: {
    background: 'rgba(30,41,59,0.7)',
    border: '1px solid rgba(203,213,225,0.08)',
    borderRadius: 16, padding: '22px 24px',
  },
  caseHeader: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 },
  caseAvatar: {
    width: 48, height: 48, borderRadius: '50%',
    background: 'linear-gradient(135deg, rgba(249,115,22,0.2), rgba(249,115,22,0.1))',
    color: '#F97316', fontWeight: 700, fontSize: 20,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: "'Sora', sans-serif", flexShrink: 0,
  },
  caseName: { fontFamily: "'Sora', sans-serif", fontSize: 20, fontWeight: 700, color: '#F8FAFC' },
  caseContacts: { display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, color: '#64748B', marginTop: 3 },
  dot: { color: '#334155' },
  caseId: { fontSize: 12, fontWeight: 600, color: '#475569', fontFamily: 'monospace' },
  tagsRow: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  catTag: { padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 500 },
  date: { fontSize: 12, color: '#475569', marginLeft: 'auto' },
  cardTitle: {
    fontFamily: "'Sora', sans-serif", fontSize: 15, fontWeight: 600,
    color: '#E2E8F0', marginBottom: 14,
  },
  summaryText: { fontSize: 14, lineHeight: 1.7, color: '#94A3B8' },
  analysisBox: {
    display: 'flex', gap: 12, alignItems: 'flex-start',
    background: 'rgba(59,130,246,0.05)', borderRadius: 10,
    padding: '14px 16px', border: '1px solid rgba(59,130,246,0.1)',
  },
  analysisIcon: { fontSize: 20, flexShrink: 0 },
  analysisText: { fontSize: 14, lineHeight: 1.7, color: '#94A3B8' },
  docsList: { display: 'flex', flexDirection: 'column', gap: 8 },
  docItem: {
    display: 'flex', alignItems: 'center', gap: 10,
    background: 'rgba(15,23,42,0.5)', borderRadius: 8,
    padding: '10px 14px', border: '1px solid rgba(203,213,225,0.06)',
  },
  docIcon: { fontSize: 16 },
  docName: { flex: 1, fontSize: 13, color: '#CBD5E1' },
  docType: {
    fontSize: 10, fontWeight: 600, color: '#64748B',
    background: 'rgba(100,116,139,0.1)', borderRadius: 4, padding: '2px 6px',
  },
  noDocs: { fontSize: 13, color: '#475569', fontStyle: 'italic' },
  controlGroup: { marginBottom: 18 },
  controlLabel: { fontSize: 12, color: '#64748B', fontWeight: 500, marginBottom: 8, display: 'block' },
  statusBtns: { display: 'flex', gap: 6, flexWrap: 'wrap' },
  statusBtn: {
    padding: '7px 14px', borderRadius: 8, fontSize: 12, fontWeight: 500,
    background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(203,213,225,0.1)',
    color: '#94A3B8', cursor: 'pointer', transition: 'all 0.15s',
    fontFamily: "'Inter', sans-serif",
  },
  statusBtnActive: {
    background: 'rgba(249,115,22,0.12)',
    border: '1px solid rgba(249,115,22,0.3)',
    color: '#F97316',
  },
  valueRow: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '12px 14px', background: 'rgba(15,23,42,0.5)',
    borderRadius: 10, border: '1px solid rgba(203,213,225,0.06)',
  },
  valueLabel: { fontSize: 13, color: '#64748B' },
  valueAmount: { fontSize: 16, fontWeight: 700, color: '#F8FAFC', fontFamily: 'monospace' },
  aiHeader: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 },
  aiSubtitle: { fontSize: 12, color: '#475569', marginTop: 2 },
  aiIcon: { fontSize: 20, color: '#F97316' },
  aiBtn: {
    display: 'flex', alignItems: 'center',
    padding: '11px 18px', borderRadius: 10,
    background: 'linear-gradient(135deg, #F97316, #EA580C)',
    border: 'none', color: '#fff', fontSize: 13, fontWeight: 600,
    cursor: 'pointer', transition: 'opacity 0.2s',
    fontFamily: "'Sora', sans-serif", letterSpacing: '0.02em',
    gap: 6,
  },
  cancelBtn: {
    padding: '11px 14px', borderRadius: 10,
    background: 'rgba(203,213,225,0.06)', border: '1px solid rgba(203,213,225,0.1)',
    color: '#94A3B8', fontSize: 13, cursor: 'pointer',
    fontFamily: "'Inter', sans-serif",
  },
  apiKeyArea: { display: 'flex', flexDirection: 'column', gap: 10 },
  apiKeyLabel: { fontSize: 13, color: '#94A3B8' },
  apiKeyInput: {
    background: 'rgba(15,23,42,0.8)',
    border: '1px solid rgba(203,213,225,0.12)',
    borderRadius: 8, padding: '10px 12px',
    color: '#F8FAFC', fontSize: 13, outline: 'none',
    fontFamily: 'monospace',
  },
  aiResult: {
    marginTop: 16,
    background: 'rgba(15,23,42,0.6)',
    border: '1px solid rgba(249,115,22,0.12)',
    borderRadius: 12, overflow: 'hidden',
  },
  aiResultHeader: {
    padding: '10px 14px',
    background: 'rgba(249,115,22,0.08)',
    borderBottom: '1px solid rgba(249,115,22,0.1)',
    fontSize: 11, fontWeight: 600, color: '#F97316',
    letterSpacing: '0.06em', textTransform: 'uppercase',
  },
  aiResultText: { padding: '14px 16px', maxHeight: 400, overflowY: 'auto' },
  aiSection: {
    fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 13,
    color: '#E2E8F0', marginTop: 12, marginBottom: 6,
    borderBottom: '1px solid rgba(203,213,225,0.07)', paddingBottom: 6,
  },
  aiBold: { fontWeight: 600, color: '#CBD5E1', fontSize: 13, marginBottom: 4 },
  aiBullet: { fontSize: 13, color: '#94A3B8', lineHeight: 1.6, paddingLeft: 4, marginBottom: 3 },
  aiPara: { fontSize: 13, color: '#94A3B8', lineHeight: 1.6, marginBottom: 4 },
}
