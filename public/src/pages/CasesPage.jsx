import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { getStoredCases, CATEGORIES } from '../lib/data'
import Papa from 'papaparse'

const STATUS_LABELS = {
  novo: { label: 'Novo', color: '#3B82F6', bg: 'rgba(59,130,246,0.12)' },
  em_analise: { label: 'Em análise', color: '#F97316', bg: 'rgba(249,115,22,0.12)' },
  resolvido: { label: 'Resolvido', color: '#10B981', bg: 'rgba(16,185,129,0.12)' },
}

function LeadBadge({ score }) {
  const hot = score === 'quente'
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 10px', borderRadius: 20,
      fontSize: 12, fontWeight: 600,
      color: hot ? '#F97316' : '#94A3B8',
      background: hot ? 'rgba(249,115,22,0.12)' : 'rgba(148,163,184,0.08)',
      border: `1px solid ${hot ? 'rgba(249,115,22,0.25)' : 'rgba(148,163,184,0.15)'}`,
    }}>
      <span style={{ fontSize: 8 }}>●</span>
      {hot ? 'Lead Quente' : 'Lead Frio'}
    </span>
  )
}

function StatusBadge({ status }) {
  const s = STATUS_LABELS[status] || STATUS_LABELS.novo
  return (
    <span style={{
      padding: '3px 10px', borderRadius: 20,
      fontSize: 12, fontWeight: 500,
      color: s.color, background: s.bg,
    }}>
      {s.label}
    </span>
  )
}

export default function CasesPage() {
  const navigate = useNavigate()
  const allCases = getStoredCases()

  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('all')
  const [leadFilter, setLeadFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = useMemo(() => {
    return allCases.filter(c => {
      const matchSearch = !search ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase()) ||
        c.id.toLowerCase().includes(search.toLowerCase())
      const matchCat = catFilter === 'all' || c.category === catFilter
      const matchLead = leadFilter === 'all' || c.leadScore === leadFilter
      const matchStatus = statusFilter === 'all' || c.status === statusFilter
      return matchSearch && matchCat && matchLead && matchStatus
    })
  }, [allCases, search, catFilter, leadFilter, statusFilter])

  const exportCSV = () => {
    const rows = filtered.map(c => ({
      ID: c.id,
      Nome: c.name,
      Email: c.email,
      Telefone: c.phone,
      Categoria: CATEGORIES[c.category]?.label || c.category,
      Status: STATUS_LABELS[c.status]?.label || c.status,
      Lead: c.leadScore === 'quente' ? 'Lead Quente' : 'Lead Frio',
      'Valor Estimado': c.value,
      Resumo: c.summary,
      'Análise IA': c.aiAnalysis,
      Data: new Date(c.createdAt).toLocaleDateString('pt-BR'),
    }))
    const csv = Papa.unparse(rows)
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `casos_meuacertoai_${new Date().toISOString().slice(0,10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(filtered, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `casos_meuacertoai_${new Date().toISOString().slice(0,10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const stats = {
    total: allCases.length,
    hot: allCases.filter(c => c.leadScore === 'quente').length,
    cold: allCases.filter(c => c.leadScore === 'frio').length,
    new: allCases.filter(c => c.status === 'novo').length,
  }

  return (
    <div style={styles.root}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Casos</h1>
          <p style={styles.subtitle}>Todos os casos recebidos pela plataforma</p>
        </div>
        <div style={styles.exportBtns}>
          <button onClick={exportCSV} style={styles.btnSecondary}>
            <DownloadIcon /> Exportar CSV
          </button>
          <button onClick={exportJSON} style={styles.btnSecondary}>
            <DownloadIcon /> Exportar JSON
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div style={styles.statsRow}>
        {[
          { label: 'Total de casos', value: stats.total, color: '#CBD5E1' },
          { label: 'Leads Quentes', value: stats.hot, color: '#F97316' },
          { label: 'Leads Frios', value: stats.cold, color: '#64748B' },
          { label: 'Casos Novos', value: stats.new, color: '#3B82F6' },
        ].map(s => (
          <div key={s.label} style={styles.statCard}>
            <div style={{ ...styles.statValue, color: s.color }}>{s.value}</div>
            <div style={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={styles.filtersRow}>
        <input
          type="text"
          placeholder="Buscar por nome, e-mail ou ID..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={styles.searchInput}
        />
        <select value={catFilter} onChange={e => setCatFilter(e.target.value)} style={styles.select}>
          <option value="all">Todas categorias</option>
          {Object.entries(CATEGORIES).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
        <select value={leadFilter} onChange={e => setLeadFilter(e.target.value)} style={styles.select}>
          <option value="all">Todos leads</option>
          <option value="quente">Lead Quente</option>
          <option value="frio">Lead Frio</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={styles.select}>
          <option value="all">Todos status</option>
          <option value="novo">Novo</option>
          <option value="em_analise">Em análise</option>
          <option value="resolvido">Resolvido</option>
        </select>
      </div>

      {/* Table */}
      <div style={styles.tableWrap}>
        <div style={styles.tableResultsBar}>
          <span style={styles.resultsCount}>{filtered.length} caso{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}</span>
        </div>
        <table style={styles.table}>
          <thead>
            <tr>
              {['ID', 'Nome', 'Categoria', 'Lead', 'Status', 'Valor Est.', 'Data', ''].map(h => (
                <th key={h} style={styles.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr
                key={c.id}
                style={styles.tr}
                onClick={() => navigate(`/casos/${c.id}`)}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(203,213,225,0.04)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={styles.td}>
                  <span style={styles.idBadge}>{c.id}</span>
                </td>
                <td style={styles.td}>
                  <div style={styles.nameCell}>
                    <div style={styles.nameAvatar}>{c.name[0]}</div>
                    <div>
                      <div style={styles.namePrimary}>{c.name}</div>
                      <div style={styles.nameSecondary}>{c.email}</div>
                    </div>
                  </div>
                </td>
                <td style={styles.td}>
                  <span style={{
                    ...styles.catBadge,
                    color: CATEGORIES[c.category]?.color,
                    background: CATEGORIES[c.category]?.bg,
                  }}>
                    {CATEGORIES[c.category]?.label || c.category}
                  </span>
                </td>
                <td style={styles.td}><LeadBadge score={c.leadScore} /></td>
                <td style={styles.td}><StatusBadge status={c.status} /></td>
                <td style={styles.td}><span style={styles.value}>{c.value}</span></td>
                <td style={styles.td}>
                  <span style={styles.date}>{new Date(c.createdAt).toLocaleDateString('pt-BR')}</span>
                </td>
                <td style={styles.td}>
                  <button style={styles.viewBtn} onClick={e => { e.stopPropagation(); navigate(`/casos/${c.id}`) }}>
                    Ver →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={styles.emptyState}>Nenhum caso encontrado com os filtros aplicados.</div>
        )}
      </div>
    </div>
  )
}

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  )
}

const styles = {
  root: { padding: '32px 36px', maxWidth: 1200, margin: '0 auto' },
  header: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28 },
  title: { fontFamily: "'Sora', sans-serif", fontSize: 24, fontWeight: 700, color: '#F8FAFC' },
  subtitle: { fontSize: 14, color: '#64748B', marginTop: 4 },
  exportBtns: { display: 'flex', gap: 10 },
  btnSecondary: {
    display: 'flex', alignItems: 'center',
    padding: '9px 16px', borderRadius: 8,
    background: 'rgba(203,213,225,0.06)',
    border: '1px solid rgba(203,213,225,0.12)',
    color: '#CBD5E1', fontSize: 13, fontWeight: 500,
    cursor: 'pointer', transition: 'all 0.15s',
    fontFamily: "'Inter', sans-serif",
  },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 },
  statCard: {
    background: 'rgba(30,41,59,0.8)',
    border: '1px solid rgba(203,213,225,0.08)',
    borderRadius: 14, padding: '20px 22px',
  },
  statValue: { fontFamily: "'Sora', sans-serif", fontSize: 28, fontWeight: 700 },
  statLabel: { fontSize: 13, color: '#64748B', marginTop: 4 },
  filtersRow: { display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' },
  searchInput: {
    flex: 1, minWidth: 200,
    background: 'rgba(30,41,59,0.8)',
    border: '1px solid rgba(203,213,225,0.1)',
    borderRadius: 10, padding: '10px 14px',
    color: '#F8FAFC', fontSize: 14,
    outline: 'none', fontFamily: "'Inter', sans-serif",
  },
  select: {
    background: 'rgba(30,41,59,0.8)',
    border: '1px solid rgba(203,213,225,0.1)',
    borderRadius: 10, padding: '10px 14px',
    color: '#CBD5E1', fontSize: 13,
    outline: 'none', cursor: 'pointer',
    fontFamily: "'Inter', sans-serif",
  },
  tableWrap: {
    background: 'rgba(15,23,42,0.6)',
    border: '1px solid rgba(203,213,225,0.08)',
    borderRadius: 16, overflow: 'hidden',
  },
  tableResultsBar: {
    padding: '14px 20px',
    borderBottom: '1px solid rgba(203,213,225,0.06)',
  },
  resultsCount: { fontSize: 13, color: '#64748B' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    padding: '12px 16px', textAlign: 'left',
    fontSize: 11, fontWeight: 600, color: '#475569',
    letterSpacing: '0.06em', textTransform: 'uppercase',
    borderBottom: '1px solid rgba(203,213,225,0.06)',
  },
  tr: { cursor: 'pointer', transition: 'background 0.12s' },
  td: {
    padding: '14px 16px',
    borderBottom: '1px solid rgba(203,213,225,0.04)',
    verticalAlign: 'middle',
  },
  idBadge: {
    fontSize: 12, fontWeight: 600, color: '#64748B',
    fontFamily: 'monospace',
  },
  nameCell: { display: 'flex', alignItems: 'center', gap: 10 },
  nameAvatar: {
    width: 32, height: 32, borderRadius: '50%',
    background: 'rgba(249,115,22,0.15)',
    color: '#F97316', fontWeight: 700, fontSize: 13,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0, fontFamily: "'Sora', sans-serif",
  },
  namePrimary: { fontSize: 14, fontWeight: 500, color: '#E2E8F0' },
  nameSecondary: { fontSize: 12, color: '#64748B', marginTop: 1 },
  catBadge: {
    padding: '3px 10px', borderRadius: 20,
    fontSize: 12, fontWeight: 500,
  },
  value: { fontSize: 13, fontWeight: 600, color: '#F8FAFC', fontFamily: 'monospace' },
  date: { fontSize: 12, color: '#64748B' },
  viewBtn: {
    background: 'rgba(249,115,22,0.08)',
    border: '1px solid rgba(249,115,22,0.2)',
    borderRadius: 7, padding: '5px 12px',
    color: '#F97316', fontSize: 12, fontWeight: 500,
    cursor: 'pointer', fontFamily: "'Inter', sans-serif",
  },
  emptyState: {
    padding: '60px', textAlign: 'center',
    color: '#475569', fontSize: 14,
  },
}
