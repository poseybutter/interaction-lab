import { useState } from 'react'
import { colors, lightColors, typography } from '../../styles/tokens.js'
import { PRESETS, CATEGORIES } from '../../data/presets.js'

export function PresetSidebar({ activePreset, onSelect, darkMode }) {
  const c = darkMode ? colors : lightColors
  const [activeCategory, setActiveCategory] = useState('전체')
  const filtered = PRESETS.filter(
    p => activeCategory === '전체' || p.category === activeCategory
  )

  return (
    <div style={{ borderRight: `1px solid ${c.border}`, overflowY: 'auto', padding: 20, width: 260, flexShrink: 0 }}>
      <div style={{ fontSize: 10, color: c.textDim, fontFamily: typography.fontMono, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>
        Preset
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 16 }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '3px 10px', borderRadius: 4,
              border: `1px solid ${activeCategory === cat ? c.purple : c.border}`,
              background: activeCategory === cat ? c.purpleAlpha(0.15) : 'transparent',
              color: activeCategory === cat ? c.text : c.textDim,
              fontSize: 10, cursor: 'pointer', fontFamily: typography.fontMono, transition: 'all 0.15s',
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {filtered.map(preset => {
          const isActive = activePreset === preset.id
          return (
            <button
              key={preset.id}
              onClick={() => onSelect(preset.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 14px', borderRadius: 8,
                border: `1px solid ${isActive ? c.purple : c.border}`,
                background: isActive ? c.purpleAlpha(0.15) : 'transparent',
                cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s', width: '100%',
              }}
            >
              <div style={{
                width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: isActive ? c.purpleAlpha(0.3) : darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(101,41,223,0.06)',
                borderRadius: 6, fontSize: 13, flexShrink: 0,
              }}>
                {preset.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: isActive ? c.text : c.textMuted, fontFamily: typography.fontDisplay, fontWeight: 600 }}>
                  {preset.label}
                </div>
                <div style={{ fontSize: 10, color: c.textDim, fontFamily: typography.fontMono }}>
                  {preset.labelKo}
                </div>
              </div>
              {isActive && (
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: c.purple, flexShrink: 0 }} />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}