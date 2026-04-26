import { Link, useLocation } from 'react-router-dom'
import { colors, lightColors, typography, layout } from '../../styles/tokens.js'

const NAV_ITEMS = [
  { path: '/simulator', label: 'Simulator' },
  { path: '/guide',     label: 'Guide' },
  { path: '/code',      label: 'Code' },
]

export function Header({ darkMode, onToggleDark }) {
  const { pathname } = useLocation()
  const c = darkMode ? colors : lightColors

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 100,
      height: layout.headerHeight,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px',
      borderBottom: `1px solid ${c.border}`,
      background: darkMode ? 'rgba(10,10,15,0.92)' : 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(12px)',
      transition: 'background 0.3s, border-color 0.3s',
    }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: `linear-gradient(135deg, ${c.purple}, ${c.purpleLight})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>✦</div>
        <span style={{ fontFamily: typography.fontDisplay, fontWeight: 700, fontSize: 14, letterSpacing: '0.05em', color: c.text }}>INTERACTION LAB</span>
        <span style={{ fontSize: 10, color: c.purple, fontFamily: typography.fontMono, background: c.purpleAlpha(0.15), padding: '2px 8px', borderRadius: 4, border: `1px solid ${c.purpleAlpha(0.3)}` }}>v2.0</span>
      </Link>
      <nav style={{ display: 'flex', gap: 2 }}>
        {NAV_ITEMS.map(item => {
          const isActive = pathname.startsWith(item.path)
          return (
            <Link key={item.path} to={item.path} style={{
              padding: '6px 16px', borderRadius: 6,
              background: isActive ? c.purpleAlpha(0.15) : 'transparent',
              color: isActive ? (darkMode ? c.text : c.purple) : c.textMuted,
              fontSize: 12, fontFamily: typography.fontDisplay, fontWeight: 600,
              letterSpacing: '0.04em', textDecoration: 'none', transition: 'all 0.15s',
            }}>
              {item.label}
            </Link>
          )
        })}
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: c.green, boxShadow: `0 0 6px ${c.green}`, animation: 'pulseGlow 2s infinite' }} />
          <span style={{ fontSize: 10, color: c.textMuted, fontFamily: typography.fontMono }}>LIVE</span>
        </div>
        <button
          onClick={onToggleDark}
          style={{ width: 32, height: 32, borderRadius: 8, border: `1px solid ${c.border}`, background: darkMode ? 'transparent' : c.purpleAlpha(0.06), cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}
          title="테마 전환"
        >
          {darkMode ? '☀' : '☽'}
        </button>
      </div>
    </header>
  )
}