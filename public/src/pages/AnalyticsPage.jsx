import React from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend,
} from 'recharts'
import { ANALYTICS, CATEGORIES } from '../lib/data'

const ORANGE = '#F97316'
const BLUE = '#3B82F6'
const SLATE = '#94A3B8'

function MetricCard({ label, value, sub, color = '#F8FAFC', icon }) {
  return (
    <div style={cardStyles.root}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ ...cardStyles.value, color }}>{value}</div>
          <div style={cardStyles.label}>{label}</div>
        </div>
        {icon && <span style={cardStyles.icon}>{icon}</span>}
      </div>
      {sub && <div style={cardStyles.sub}>{sub}</div>}
    </div>
  )
}

const cardStyles = {
  root: {
    background: 'rgba(30,41,59,0.7)',
    border: '1px solid rgba(203,213,225,0.08)',
    borderRadius: 16, padding: '22px 24px',
  },
  value: { fontFamily: "'Sora', sans-serif", fontSize: 32, fontWeight: 800 },
  label: { fontSize: 13, color: '#64748B', marginTop: 4 },
  sub: { fontSize: 12, color: '#475569', marginTop: 10 },
  icon: { fontSize: 22 },
}

const tooltipStyle = {
  background: '#1E293B',
  border: '1px solid rgba(203,213,225,0.1)',
  borderRadius: 8,
  color: '#F8FAFC',
  fontSize: 13,
}

export default function AnalyticsPage() {
  const d = ANALYTICS

  return (
    <div style={styles.root}>
      <div style={styles.header}>
        <h1 style={styles.title}>Relatórios & Analytics</h1>
        <p style={styles.subtitle}>Visão geral da plataforma Meu Acerto AI</p>
      </div>

      {/* KPI row */}
      <div style={styles.kpiGrid}>
        <MetricCard label="Total de casos" value={d.totalCases} icon="📁" />
        <MetricCard label="Novos este mês" value={d.newThisMonth} color={BLUE} icon="📬" sub="↑ 16% vs mês anterior" />
        <MetricCard label="Leads Quentes" value={`${d.hotLeads}%`} color={ORANGE} icon="🔥" sub="do total de casos" />
        <MetricCard label="Taxa de conversão" value={`${d.conversionRate}%`} color="#10B981" icon="📈" />
        <MetricCard label="Leads Frios" value={`${d.coldLeads}%`} color={SLATE} icon="❄️" sub="do total de casos" />
        <MetricCard label="Tempo médio de resposta" value={d.avgResponseTime} color="#8B5CF6" icon="⚡" />
      </div>

      {/* Charts row 1 */}
      <div style={styles.chartsRow}>
        {/* Monthly trend */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Evolução mensal de casos</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={d.monthlyTrend} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(203,213,225,0.06)" />
              <XAxis dataKey="month" stroke="#475569" tick={{ fontSize: 12 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#94A3B8' }} />
              <Line type="monotone" dataKey="cases" stroke={BLUE} strokeWidth={2} dot={false} name="Casos" />
              <Line type="monotone" dataKey="leads" stroke={ORANGE} strokeWidth={2} dot={false} name="Leads Quentes" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie by category */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Distribuição por categoria</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <PieChart width={160} height={160}>
              <Pie
                data={d.byCategory}
                cx={80} cy={80}
                innerRadius={45} outerRadius={72}
                dataKey="value"
                stroke="none"
              >
                {d.byCategory.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
            <div style={{ flex: 1 }}>
              {d.byCategory.map((item, i) => (
                <div key={i} style={styles.legendItem}>
                  <span style={{ ...styles.legendDot, background: item.color }} />
                  <span style={styles.legendName}>{item.name}</span>
                  <span style={styles.legendVal}>{item.value}</span>
                  <span style={styles.legendPct}>
                    {((item.value / d.totalCases) * 100).toFixed(0)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div style={styles.chartsRow}>
        {/* Lead quality by category */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Lead Quente × Frio por categoria (%)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={d.leadByCategory} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(203,213,225,0.06)" />
              <XAxis dataKey="category" stroke="#475569" tick={{ fontSize: 11 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 12 }} unit="%" />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#94A3B8' }} />
              <Bar dataKey="quente" name="Lead Quente %" fill={ORANGE} radius={[4, 4, 0, 0]} />
              <Bar dataKey="frio" name="Lead Frio %" fill="#334155" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Cases by category bar */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Volume de casos por categoria</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={d.byCategory} layout="vertical" margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(203,213,225,0.06)" horizontal={false} />
              <XAxis type="number" stroke="#475569" tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="name" stroke="#475569" tick={{ fontSize: 11 }} width={70} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="value" name="Casos" radius={[0, 4, 4, 0]}>
                {d.byCategory.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category deep-dive table */}
      <div style={styles.tableCard}>
        <h3 style={styles.chartTitle}>Detalhamento por categoria</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              {['Categoria', 'Total', '% do Total', 'Lead Quente', 'Lead Frio', 'Taxa Quente'].map(h => (
                <th key={h} style={styles.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {d.byCategory.map((item, i) => {
              const ldData = d.leadByCategory.find(l => l.category === item.name)
              return (
                <tr key={i}>
                  <td style={styles.td}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: item.color, display: 'inline-block' }} />
                      {item.name}
                    </span>
                  </td>
                  <td style={{ ...styles.td, fontWeight: 600, color: '#F8FAFC' }}>{item.value}</td>
                  <td style={styles.td}>{((item.value / d.totalCases) * 100).toFixed(1)}%</td>
                  <td style={{ ...styles.td, color: ORANGE }}>{ldData ? `${ldData.quente}%` : '—'}</td>
                  <td style={{ ...styles.td, color: SLATE }}>{ldData ? `${ldData.frio}%` : '—'}</td>
                  <td style={styles.td}>
                    <div style={styles.progressBar}>
                      <div style={{ ...styles.progressFill, width: `${ldData?.quente || 0}%`, background: item.color }} />
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const styles = {
  root: { padding: '32px 36px', maxWidth: 1200, margin: '0 auto' },
  header: { marginBottom: 28 },
  title: { fontFamily: "'Sora', sans-serif", fontSize: 24, fontWeight: 700, color: '#F8FAFC' },
  subtitle: { fontSize: 14, color: '#64748B', marginTop: 4 },
  kpiGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 },
  chartsRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 },
  chartCard: {
    background: 'rgba(30,41,59,0.7)',
    border: '1px solid rgba(203,213,225,0.08)',
    borderRadius: 16, padding: '22px 24px',
  },
  chartTitle: {
    fontFamily: "'Sora', sans-serif", fontSize: 14, fontWeight: 600,
    color: '#CBD5E1', marginBottom: 16,
  },
  legendItem: {
    display: 'flex', alignItems: 'center', gap: 8,
    marginBottom: 8, fontSize: 12,
  },
  legendDot: { width: 8, height: 8, borderRadius: '50%', flexShrink: 0 },
  legendName: { flex: 1, color: '#94A3B8' },
  legendVal: { fontWeight: 600, color: '#F8FAFC', minWidth: 30, textAlign: 'right' },
  legendPct: { color: '#475569', minWidth: 36, textAlign: 'right' },
  tableCard: {
    background: 'rgba(30,41,59,0.7)',
    border: '1px solid rgba(203,213,225,0.08)',
    borderRadius: 16, padding: '22px 24px',
    marginTop: 16,
  },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    padding: '10px 14px', textAlign: 'left',
    fontSize: 11, fontWeight: 600, color: '#475569',
    letterSpacing: '0.06em', textTransform: 'uppercase',
    borderBottom: '1px solid rgba(203,213,225,0.06)',
  },
  td: {
    padding: '12px 14px', fontSize: 13, color: '#94A3B8',
    borderBottom: '1px solid rgba(203,213,225,0.04)',
  },
  progressBar: {
    height: 6, background: 'rgba(203,213,225,0.08)',
    borderRadius: 3, overflow: 'hidden', width: 120,
  },
  progressFill: { height: '100%', borderRadius: 3, transition: 'width 0.3s' },
}
