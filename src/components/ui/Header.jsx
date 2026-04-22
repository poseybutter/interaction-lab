import { Link, useLocation } from 'react-router-dom'
import { colors, typography, layout } from '../../styles/tokens.js'

const NAV_ITEMS = [
  { path: '/simulator', label: 'Simulator' },
  { path: '/guide',     label: 'Guide' },
  { path: '/code',      label: 'Code' },
]

export function Header({ darkMode, onToggleDark }) {
  const { pathname } = useLocation()
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100, height: layout.headerHeight, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', borderBottom: `1px solid ${colors.border}`, background: 'rgba(10,10,15,0.92)', backdropFilter: 'blur(12px)' }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: `linear-gradient(135deg, ${colors.purple}, ${colors.purpleLight})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>✦</div>
        <span style={{ fontFamily: typography.fontDisplay, fontWeight: 700, fontSize: 14, letterSpacing: '0.05em', color: colors.text }}>INTERACTION LAB</span>
        <span style={{ fontSize: 10, color: colors.purple, fontFamily: typography.fontMono, background: colors.purpleAlpha(0.15), padding: '2px 8px', borderRadius: 4, border: `1px solid ${colors.purpleAlpha(0.3)}` }}>v2.0</span>
      </Link>
      <nav style={{ display: 'flex', gap: 2 }}>
        {NAV_ITEMS.map(item => {
          const isActive = pathname.startsWith(item.path)
          return (
            <Link key={item.path} to={item.path} style={{ padding: '6px 16px', borderRadius: 6, background: isActive ? colors.purpleAlpha(0.2) : 'transparent', color: isActive ? colors.text : colors.textMuted, fontSize: 12, fontFamily: typography.fontDisplay, fontWeight: 600, letterSpacing: '0.04em', textDecoration: 'none', transition: 'all 0.15s' }}>
              {item.label}
            </Link>
          )
        })}
    </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: colors.green, boxShadow: `0 0 6px ${colors.green}`, animation: 'pulseGlow 2s infinite' }} />
          <span style={{ fontSize: 10, color: colors.textMuted, fontFamily: typography.fontMono }}>LIVE</span>
        </div>
        <button onClick={onToggleDark} style={{ width: 32, height: 32, borderRadius: 8, border: `1px solid ${colors.border}`, background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }} title="테마 전환">
          {darkMode ? '☀' : '☽'}
        </button>
      </div>
    </header>
  )
}
