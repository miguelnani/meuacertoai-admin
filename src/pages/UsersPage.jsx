import React, { useState } from 'react'
import { getStoredUsers, saveUsers } from '../lib/data'
import { useAuth } from '../App'

function genId() { return Math.random().toString(36).slice(2, 8).toUpperCase() }

function initials(name) {
  return name.split(' ').slice(0, 2).map(p => p[0]).join('').toUpperCase()
}

export default function UsersPage() {
  const { user: currentUser } = useAuth()
  const [users, setUsers] = useState(getStoredUsers())
  const [showForm, setShowForm] = useState(false)
  const [editUser, setEditUser] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'admin' })
  const [errors, setErrors] = useState({})
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [success, setSuccess] = useState('')

  const resetForm = () => { setForm({ name: '', email: '', password: '', role: 'admin' }); setErrors({}); setEditUser(null) }

  const openAdd = () => { resetForm(); setShowForm(true) }
  const openEdit = (u) => {
    setForm({ name: u.name, email: u.email, password: '', role: u.role })
    setEditUser(u)
    setShowForm(true)
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Nome obrigatório'
    if (!form.email.trim() || !form.email.includes('@')) e.email = 'E-mail inválido'
    if (!editUser && !form.password) e.password = 'Senha obrigatória'
    if (form.password && form.password.length < 6) e.password = 'Mínimo 6 caracteres'
    // Check duplicate email
    const dup = users.find(u => u.email === form.email.trim() && (!editUser || u.id !== editUser.id))
    if (dup) e.email = 'E-mail já cadastrado'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length > 0) { setErrors(e); return }

    let updated
    if (editUser) {
      updated = users.map(u => u.id === editUser.id ? {
        ...u,
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role,
        avatar: initials(form.name.trim()),
        ...(form.password ? { password: form.password } : {}),
      } : u)
      setSuccess('Usuário atualizado com sucesso.')
    } else {
      const newUser = {
        id: Date.now(),
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role,
        avatar: initials(form.name.trim()),
        createdAt: new Date().toISOString(),
      }
      updated = [...users, newUser]
      setSuccess('Usuário criado com sucesso.')
    }
    setUsers(updated)
    saveUsers(updated)
    setShowForm(false)
    resetForm()
    setTimeout(() => setSuccess(''), 3000)
  }

  const handleDelete = (id) => {
    if (id === currentUser.id) return
    const updated = users.filter(u => u.id !== id)
    setUsers(updated)
    saveUsers(updated)
    setDeleteConfirm(null)
    setSuccess('Usuário removido.')
    setTimeout(() => setSuccess(''), 3000)
  }

  const ROLE_COLORS = {
    admin: { color: '#F97316', bg: 'rgba(249,115,22,0.12)', label: 'Admin' },
    viewer: { color: '#3B82F6', bg: 'rgba(59,130,246,0.12)', label: 'Visualizador' },
  }

  return (
    <div style={styles.root}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Usuários</h1>
          <p style={styles.subtitle}>Gerencie os acessos ao painel administrativo</p>
        </div>
        <button onClick={openAdd} style={styles.addBtn}>
          + Adicionar usuário
        </button>
      </div>

      {success && (
        <div style={styles.successBanner}>{success}</div>
      )}

      {/* User cards */}
      <div style={styles.grid}>
        {users.map(u => {
          const role = ROLE_COLORS[u.role] || ROLE_COLORS.admin
          const isMe = u.id === currentUser?.id
          return (
            <div key={u.id} style={styles.userCard}>
              <div style={styles.cardTop}>
                <div style={styles.avatarLarge}>{u.avatar || initials(u.name)}</div>
                <div style={{ flex: 1 }}>
                  <div style={styles.userName}>
                    {u.name}
                    {isMe && <span style={styles.meBadge}>Você</span>}
                  </div>
                  <div style={styles.userEmail}>{u.email}</div>
                </div>
                <span style={{ ...styles.roleBadge, color: role.color, background: role.bg }}>
                  {role.label}
                </span>
              </div>

              <div style={styles.cardMeta}>
                <span style={styles.metaItem}>
                  🕐 {u.createdAt
                    ? new Date(u.createdAt).toLocaleDateString('pt-BR')
                    : 'Fundador'}
                </span>
              </div>

              <div style={styles.cardActions}>
                <button onClick={() => openEdit(u)} style={styles.editBtn}>
                  Editar
                </button>
                {!isMe && (
                  <button
                    onClick={() => setDeleteConfirm(u)}
                    style={styles.deleteBtn}
                  >
                    Remover
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Add/Edit Modal */}
      {showForm && (
        <div style={styles.overlay} onClick={() => { setShowForm(false); resetForm() }}>
          <div style={styles.modal} onClick={e => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>{editUser ? 'Editar usuário' : 'Novo usuário'}</h2>
              <button onClick={() => { setShowForm(false); resetForm() }} style={styles.closeBtn}>✕</button>
            </div>

            <div style={styles.formFields}>
              <Field label="Nome completo" error={errors.name}>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  style={{ ...styles.input, borderColor: errors.name ? '#EF4444' : 'rgba(203,213,225,0.1)' }}
                  placeholder="Ex: João Silva"
                  autoFocus
                />
              </Field>

              <Field label="E-mail" error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  style={{ ...styles.input, borderColor: errors.email ? '#EF4444' : 'rgba(203,213,225,0.1)' }}
                  placeholder="email@exemplo.com"
                />
              </Field>

              <Field label={editUser ? 'Nova senha (deixe vazio para manter)' : 'Senha'} error={errors.password}>
                <input
                  type="password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  style={{ ...styles.input, borderColor: errors.password ? '#EF4444' : 'rgba(203,213,225,0.1)' }}
                  placeholder="••••••••"
                />
              </Field>

              <Field label="Perfil de acesso">
                <div style={{ display: 'flex', gap: 10 }}>
                  {[
                    { value: 'admin', label: 'Admin', desc: 'Acesso total' },
                    { value: 'viewer', label: 'Visualizador', desc: 'Somente leitura' },
                  ].map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setForm({ ...form, role: opt.value })}
                      style={{
                        ...styles.roleBtn,
                        ...(form.role === opt.value ? styles.roleBtnActive : {}),
                      }}
                    >
                      <div style={styles.roleBtnLabel}>{opt.label}</div>
                      <div style={styles.roleBtnDesc}>{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </Field>
            </div>

            <div style={styles.modalFooter}>
              <button onClick={() => { setShowForm(false); resetForm() }} style={styles.cancelModalBtn}>
                Cancelar
              </button>
              <button onClick={handleSubmit} style={styles.submitBtn}>
                {editUser ? 'Salvar alterações' : 'Criar usuário'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirm modal */}
      {deleteConfirm && (
        <div style={styles.overlay} onClick={() => setDeleteConfirm(null)}>
          <div style={{ ...styles.modal, maxWidth: 380 }} onClick={e => e.stopPropagation()}>
            <h2 style={{ ...styles.modalTitle, marginBottom: 12 }}>Remover usuário?</h2>
            <p style={styles.deleteText}>
              Tem certeza que deseja remover <strong style={{ color: '#F8FAFC' }}>{deleteConfirm.name}</strong>?
              Esta ação não pode ser desfeita.
            </p>
            <div style={{ ...styles.modalFooter, marginTop: 20 }}>
              <button onClick={() => setDeleteConfirm(null)} style={styles.cancelModalBtn}>Cancelar</button>
              <button onClick={() => handleDelete(deleteConfirm.id)} style={styles.confirmDeleteBtn}>Remover</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
      <label style={{ fontSize: 13, fontWeight: 500, color: '#CBD5E1' }}>{label}</label>
      {children}
      {error && <span style={{ fontSize: 12, color: '#F87171' }}>{error}</span>}
    </div>
  )
}

const styles = {
  root: { padding: '32px 36px', maxWidth: 1100, margin: '0 auto' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 },
  title: { fontFamily: "'Sora', sans-serif", fontSize: 24, fontWeight: 700, color: '#F8FAFC' },
  subtitle: { fontSize: 14, color: '#64748B', marginTop: 4 },
  addBtn: {
    padding: '11px 20px', borderRadius: 10,
    background: 'linear-gradient(135deg, #F97316, #EA580C)',
    border: 'none', color: '#fff', fontSize: 13, fontWeight: 600,
    cursor: 'pointer', fontFamily: "'Sora', sans-serif",
  },
  successBanner: {
    background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
    borderRadius: 10, padding: '12px 16px', color: '#6EE7B7',
    fontSize: 13, marginBottom: 20,
  },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 },
  userCard: {
    background: 'rgba(30,41,59,0.7)',
    border: '1px solid rgba(203,213,225,0.08)',
    borderRadius: 16, padding: '22px',
    display: 'flex', flexDirection: 'column', gap: 14,
  },
  cardTop: { display: 'flex', alignItems: 'center', gap: 12 },
  avatarLarge: {
    width: 46, height: 46, borderRadius: '50%',
    background: 'linear-gradient(135deg, #F97316, #EA580C)',
    color: '#fff', fontWeight: 700, fontSize: 16,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: "'Sora', sans-serif", flexShrink: 0,
  },
  userName: {
    fontSize: 15, fontWeight: 600, color: '#F8FAFC',
    display: 'flex', alignItems: 'center', gap: 8,
  },
  meBadge: {
    fontSize: 10, fontWeight: 600, color: '#64748B',
    background: 'rgba(100,116,139,0.12)', borderRadius: 4, padding: '2px 6px',
  },
  userEmail: { fontSize: 12, color: '#64748B', marginTop: 2 },
  roleBadge: {
    padding: '4px 10px', borderRadius: 20,
    fontSize: 11, fontWeight: 600,
  },
  cardMeta: { display: 'flex', gap: 12 },
  metaItem: { fontSize: 12, color: '#475569' },
  cardActions: { display: 'flex', gap: 8, marginTop: 4 },
  editBtn: {
    flex: 1, padding: '8px', borderRadius: 8,
    background: 'rgba(203,213,225,0.06)',
    border: '1px solid rgba(203,213,225,0.1)',
    color: '#CBD5E1', fontSize: 12, fontWeight: 500,
    cursor: 'pointer', fontFamily: "'Inter', sans-serif",
  },
  deleteBtn: {
    flex: 1, padding: '8px', borderRadius: 8,
    background: 'rgba(239,68,68,0.06)',
    border: '1px solid rgba(239,68,68,0.15)',
    color: '#FCA5A5', fontSize: 12, fontWeight: 500,
    cursor: 'pointer', fontFamily: "'Inter', sans-serif",
  },
  overlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    background: '#1E293B',
    border: '1px solid rgba(203,213,225,0.1)',
    borderRadius: 20, padding: '32px',
    width: '100%', maxWidth: 480,
    boxShadow: '0 40px 120px rgba(0,0,0,0.5)',
  },
  modalHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  modalTitle: { fontFamily: "'Sora', sans-serif", fontSize: 18, fontWeight: 700, color: '#F8FAFC' },
  closeBtn: {
    background: 'none', border: 'none', color: '#64748B',
    fontSize: 18, cursor: 'pointer',
  },
  formFields: { display: 'flex', flexDirection: 'column', gap: 18 },
  input: {
    background: 'rgba(15,23,42,0.8)',
    border: '1px solid',
    borderRadius: 10, padding: '11px 14px',
    color: '#F8FAFC', fontSize: 14, outline: 'none',
    fontFamily: "'Inter', sans-serif",
  },
  roleBtn: {
    flex: 1, padding: '12px 14px', borderRadius: 10, textAlign: 'left',
    background: 'rgba(15,23,42,0.5)',
    border: '1px solid rgba(203,213,225,0.08)',
    cursor: 'pointer', transition: 'all 0.15s',
    fontFamily: "'Inter', sans-serif",
  },
  roleBtnActive: {
    background: 'rgba(249,115,22,0.1)',
    border: '1px solid rgba(249,115,22,0.3)',
  },
  roleBtnLabel: { fontSize: 13, fontWeight: 600, color: '#F8FAFC', marginBottom: 3 },
  roleBtnDesc: { fontSize: 11, color: '#64748B' },
  modalFooter: { display: 'flex', gap: 10, marginTop: 28, justifyContent: 'flex-end' },
  cancelModalBtn: {
    padding: '10px 18px', borderRadius: 8,
    background: 'rgba(203,213,225,0.06)',
    border: '1px solid rgba(203,213,225,0.1)',
    color: '#94A3B8', fontSize: 13, cursor: 'pointer',
    fontFamily: "'Inter', sans-serif",
  },
  submitBtn: {
    padding: '10px 22px', borderRadius: 8,
    background: 'linear-gradient(135deg, #F97316, #EA580C)',
    border: 'none', color: '#fff', fontSize: 13, fontWeight: 600,
    cursor: 'pointer', fontFamily: "'Sora', sans-serif",
  },
  confirmDeleteBtn: {
    padding: '10px 22px', borderRadius: 8,
    background: 'rgba(239,68,68,0.9)',
    border: 'none', color: '#fff', fontSize: 13, fontWeight: 600,
    cursor: 'pointer', fontFamily: "'Inter', sans-serif",
  },
  deleteText: { fontSize: 14, color: '#94A3B8', lineHeight: 1.6 },
}
