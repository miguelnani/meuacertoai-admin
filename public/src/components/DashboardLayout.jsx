import React, { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../App'

const NAV_ITEMS = [
  { to: '/casos', icon: FolderIcon, label: 'Casos' },
  { to: '/relatorios', icon: ChartIcon, label: 'Relatórios' },
  { to: '/usuarios', icon: UsersIcon, label: 'Usuários' },
]

function FolderIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
    </svg>
  )
}
function ChartIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  )
}
function UsersIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  )
}
function LogoutIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  )
}

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div style={styles.root}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        {/* Logo */}
        <div style={styles.sidebarLogo}>
          <div style={styles.logoIcon}>
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#F97316"/>
              <path d="M8 22L14 10L20 18L24 14" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <div style={styles.logoTitle}>Meu Acerto AI</div>
            <div style={styles.logoBadge}>Admin</div>
          </div>
        </div>

        <div style={styles.divider} />

        {/* Nav */}
        <nav style={styles.nav}>
          {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              style={({ isActive }) => ({
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {}),
              })}
            >
              <Icon size={17} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom: user + logout */}
        <div style={styles.sidebarBottom}>
          <div style={styles.divider} />
          <div style={styles.userRow}>
            <div style={styles.avatar}>{user?.avatar || user?.name?.[0] || 'A'}</div>
            <div style={styles.userInfo}>
              <div style={styles.userName}>{user?.name?.split(' ')[0] || 'Admin'}</div>
              <div style={styles.userEmail}>{user?.email}</div>
            </div>
          </div>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            <LogoutIcon size={16} />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main style={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}

const styles = {
  root: {
    display: 'flex', minHeight: '100vh',
    background: '#0F172A',
  },
  sidebar: {
    width: 240,
    flexShrink: 0,
    background: 'rgba(15,23,42,0.95)',
    borderRight: '1px solid rgba(203,213,225,0.08)',
    display: 'flex', flexDirection: 'column',
    padding: '24px 16px',
    position: 'sticky', top: 0, height: '100vh',
    backdropFilter: 'blur(12px)',
  },
  sidebarLogo: {
    display: 'flex', alignItems: 'center', gap: 10, padding: '0 8px 0 6px',
  },
  logoIcon: {
    width: 36, height: 36, borderRadius: 9, overflow: 'hidden', flexShrink: 0,
  },
  logoTitle: {
    fontFamily: "'Sora', sans-serif",
    fontWeight: 700, fontSize: 14, color: '#F8FAFC',
  },
  logoBadge: {
    fontSize: 10, color: '#F97316', fontWeight: 600,
    background: 'rgba(249,115,22,0.12)',
    borderRadius: 4, padding: '1px 6px', display: 'inline-block', marginTop: 2,
  },
  divider: {
    height: 1, background: 'rgba(203,213,225,0.07)', margin: '20px 0',
  },
  nav: {
    display: 'flex', flexDirection: 'column', gap: 4, flex: 1,
  },
  navItem: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '10px 12px', borderRadius: 10,
    color: '#94A3B8', fontSize: 14, fontWeight: 500,
    textDecoration: 'none',
    transition: 'all 0.15s',
  },
  navItemActive: {
    color: '#F8FAFC',
    background: 'rgba(249,115,22,0.12)',
    borderLeft: '2px solid #F97316',
    paddingLeft: 10,
  },
  sidebarBottom: { marginTop: 'auto' },
  userRow: {
    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 8px',
  },
  avatar: {
    width: 34, height: 34, borderRadius: '50%',
    background: 'linear-gradient(135deg, #F97316, #EA580C)',
    color: '#fff', fontWeight: 700, fontSize: 13,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: "'Sora', sans-serif",
    flexShrink: 0,
  },
  userInfo: { overflow: 'hidden' },
  userName: {
    fontSize: 13, fontWeight: 600, color: '#F8FAFC',
    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
  },
  userEmail: {
    fontSize: 11, color: '#64748B',
    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
  },
  logoutBtn: {
    display: 'flex', alignItems: 'center', gap: 8,
    width: '100%', padding: '9px 12px',
    background: 'transparent', border: '1px solid rgba(203,213,225,0.08)',
    borderRadius: 8, color: '#64748B', fontSize: 13, fontWeight: 500,
    cursor: 'pointer', transition: 'all 0.15s', marginTop: 6,
    fontFamily: "'Inter', sans-serif",
  },
}
