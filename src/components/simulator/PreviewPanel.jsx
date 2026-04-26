import { colors, lightColors } from '../../styles/tokens.js'
import { PRESETS } from '../../data/presets.js'

export function PreviewPanel({ config, animKey, darkMode }) {
  const c = darkMode ? colors : lightColors
  const isStagger = config.playback === 'stagger' || config.preset === 'stagger'
  const items = isStagger ? [0,1,2,3,4] : [0]
  const preset = PRESETS.find(p => p.id === config.preset)
  const cssVars = {
    '--il-duration': `${config.duration}s`,
    '--il-delay':    `${config.delay}s`,
    '--il-distance': `${config.distance}px`,
    '--il-easing':   config.easing,
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden', borderRadius: 12,
        background: darkMode
          ? `radial-gradient(ellipse at 50% 50%, rgba(101,41,223,0.08) 0%, transparent 70%), ${colors.surface}`
          : `radial-gradient(ellipse at 50% 50%, rgba(101,41,223,0.06) 0%, transparent 70%), ${lightColors.surface}`,
        border: `1px solid ${c.border}`, minHeight: 280,
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `linear-gradient(rgba(101,41,223,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(101,41,223,0.06) 1px, transparent 1px)`,
          backgroundSize: '32px 32px', borderRadius: 12,
        }} />
        <div key={animKey} className={`il-preset-${config.preset}`} style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '80%', maxWidth: 320, position: 'relative', zIndex: 1, ...cssVars }}>
          {isStagger ? items.map((_, i) => (
            <div key={i} className="il-animate" style={{
              animationDelay: `${config.delay + i * config.stagger}s`,
              background: `linear-gradient(135deg, rgba(101,41,223,0.25), rgba(101,41,223,0.1))`,
              border: `1px solid ${c.border}`, borderRadius: 10, padding: '14px 18px',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: `linear-gradient(135deg, ${c.purple}, ${c.purpleLight})`, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ height: 8, background: c.textDim, borderRadius: 4, marginBottom: 6, width: `${60 + i * 8}%` }} />
                <div style={{ height: 6, background: c.textDim, borderRadius: 4, width: `${40 + i * 5}%`, opacity: 0.5 }} />
              </div>
            </div>
          )) : (
            <div className="il-animate" style={{
              background: `linear-gradient(135deg, rgba(101,41,223,0.25), rgba(101,41,223,0.1))`,
              border: `1px solid ${c.border}`, borderRadius: 16, padding: 28, textAlign: 'center',
            }}>
              <div style={{ width: 56, height: 56, borderRadius: 14, background: `linear-gradient(135deg, ${c.purple}, ${c.purpleLight})`, margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{preset?.emoji || '◎'}</div>
              <div style={{ height: 10, background: c.textDim, borderRadius: 5, marginBottom: 8, width: '60%', margin: '0 auto 8px' }} />
              <div style={{ height: 7, background: c.textDim, borderRadius: 4, width: '40%', margin: '0 auto', opacity: 0.5 }} />
            </div>
          )}
        </div>
        <div style={{ position: 'absolute', bottom: 12, right: 14, fontSize: 9, color: c.textDim, fontFamily: "'Space Mono', monospace", letterSpacing: '0.1em', userSelect: 'none' }}>INTERACTION-LAB</div>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {[
          { label: 'Duration', value: `${config.duration}s` },
          { label: 'Delay',    value: `${config.delay}s` },
          { label: 'PlayCount',value: config.playCount === 0 ? '∞' : `${config.playCount}×` },
          { label: 'Playback', value: config.playback },
          { label: 'Trigger',  value: config.trigger },
        ].map(item => (
          <div key={item.label} style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 6, padding: '4px 10px', display: 'flex', gap: 6, alignItems: 'center' }}>
            <span style={{ fontSize: 9, color: c.textDim, fontFamily: "'Space Mono', monospace", textTransform: 'uppercase' }}>{item.label}</span>
            <span style={{ fontSize: 10, color: c.purpleLight, fontFamily: "'Space Mono', monospace" }}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}