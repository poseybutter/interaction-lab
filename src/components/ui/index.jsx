import { useState } from 'react'
import { colors, typography } from '../../styles/tokens.js'

export function Slider({ label, value, min, max, step, unit, onChange, accentColor = colors.purple }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: 11, color: colors.textMuted, fontFamily: typography.fontMono, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</span>
        <span style={{ fontSize: 11, color: colors.text, fontFamily: typography.fontMono, background: colors.purpleAlpha(0.15), padding: '1px 8px', borderRadius: 4, border: `1px solid ${colors.purpleAlpha(0.2)}` }}>{value}{unit}</span>
      </div>
      <div style={{ position: 'relative', height: 20, display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'absolute', width: '100%', height: 3, background: colors.textDim, borderRadius: 2 }} />
        <div style={{ position: 'absolute', width: `${pct}%`, height: 3, background: `linear-gradient(90deg, ${colors.purpleDim}, ${accentColor})`, borderRadius: 2 }} />
        <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(parseFloat(e.target.value))} style={{ position: 'absolute', width: '100%', opacity: 0, cursor: 'pointer', height: 20 }} />
        <div style={{ position: 'absolute', left: `calc(${pct}% - 7px)`, width: 14, height: 14, borderRadius: '50%', background: accentColor, border: `2px solid ${colors.bg}`, boxShadow: `0 0 8px ${accentColor}`, pointerEvents: 'none' }} />
      </div>
    </div>
  )
}

export function OptionGroup({ options, value, onChange }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {options.map(opt => {
        const isActive = value === opt.value
        return (
          <button key={String(opt.value)} onClick={() => onChange(opt.value)} style={{ padding: '5px 12px', borderRadius: 6, border: `1px solid ${isActive ? colors.purple : colors.border}`, background: isActive ? colors.purpleAlpha(0.2) : 'transparent', color: isActive ? colors.text : colors.textMuted, fontSize: 11, cursor: 'pointer', fontFamily: typography.fontMono, transition: 'all 0.15s', textAlign: 'left' }}>
            <div>{opt.label}</div>
            {opt.desc && <div style={{ fontSize: 9, color: colors.textDim, marginTop: 1 }}>{opt.desc}</div>}
          </button>
        )
      })}
    </div>
  )
}

export function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: 11, color: colors.purple, fontFamily: typography.fontMono, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${colors.purple}, transparent)` }} />
      {children}
    </div>
  )
}

export function CopyButton({ text, label = 'COPY' }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  return (
    <button onClick={handleCopy} style={{ fontSize: 10, color: copied ? colors.green : colors.purple, background: 'none', border: 'none', cursor: 'pointer', fontFamily: typography.fontMono }}>
      {copied ? '✓ COPIED' : `⎘ ${label}`}
    </button>
  )
}

export function CodePanel({ title, code, language = 'js' }) {
  const highlighted = highlight(code, language)
  return (
    <div style={{ background: colors.bg, borderRadius: 10, border: `1px solid ${colors.border}`, overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 14px', borderBottom: `1px solid ${colors.border}`, background: colors.surface }}>
        <span style={{ fontSize: 10, color: colors.textMuted, fontFamily: typography.fontMono, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{title}</span>
        <CopyButton text={code} />
      </div>
      <pre style={{ padding: 14, fontSize: 11, fontFamily: typography.fontMono, overflowX: 'auto', lineHeight: 1.7, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }} dangerouslySetInnerHTML={{ __html: highlighted }} />
    </div>
  )
}

function highlight(code, lang) {
  const e = code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
  if (lang === 'json') return e.replace(/"([^"]+)":/g,`<span style="color:#8B5CF6">"$1"</span>:`).replace(/: "([^"]+)"/g,`: <span style="color:#22D3A0">"$1"</span>`).replace(/: (\d+\.?\d*)/g,`: <span style="color:#F59E0B">$1</span>`)
  if (lang === 'js')   return e.replace(/\b(const|let|var|function|return|import|export|from|default|if|else)\b/g,`<span style="color:#8B5CF6">$1</span>`).replace(/'([^']+)'/g,`<span style="color:#22D3A0">'$1'</span>`).replace(/\/\/.*/g,`<span style="color:#4A4960">$&</span>`).replace(/\b(\d+\.?\d*)\b/g,`<span style="color:#F59E0B">$1</span>`)
  if (lang === 'css')  return e.replace(/\/\*.*?\*\//gs,`<span style="color:#4A4960">$&</span>`).replace(/([\w-]+):/g,`<span style="color:#8B5CF6">$1</span>:`).replace(/:\s*([^;{]+);/g,`: <span style="color:#22D3A0">$1</span>;`)
  return `<span style="color:#8B8AA0">${e}</span>`
}

export function Divider({ my = 24 }) {
  return <div style={{ height: 1, background: 'rgba(101,41,223,0.2)', margin: `${my}px 0` }} />
}
