import { colors, lightColors, typography } from '../styles/tokens.js'
import { GUIDE_TERMS, DESIGNER_CHECKLIST } from '../data/presets.js'
import { Divider } from '../components/ui/index.jsx'

export default function GuidePage({ darkMode }) {
  const c = darkMode ? colors : lightColors

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 24px', overflowY: 'auto', height: '100%' }}>
      <div style={{ marginBottom: 48 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, fontFamily: typography.fontDisplay, color: c.text, marginBottom: 8 }}>인터랙션 사전</h1>
        <p style={{ color: c.textMuted, fontSize: 13, fontFamily: typography.fontMono, lineHeight: 1.7 }}>
          디자이너와 퍼블리셔가 같은 언어로 소통하기 위한 공통 용어집.<br />
          토스 Rally 철학을 HTML/CSS/JS 환경에 맞게 적용했습니다.
        </p>
      </div>
      <div>
        {GUIDE_TERMS.map((item, idx) => (
          <div key={item.term} style={{ display: 'flex', gap: 24, alignItems: 'flex-start', paddingBottom: idx === GUIDE_TERMS.length - 1 ? 0 : 24 }}>
            <div style={{ width: 160, flexShrink: 0 }}>
              <div style={{ fontSize: 16, fontWeight: 700, fontFamily: typography.fontDisplay, color: c.text, marginBottom: 4 }}>{item.term}</div>
              <div style={{ fontSize: 11, color: c.textMuted, fontFamily: typography.fontMono }}>{item.ko}</div>
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 13, color: c.textMuted, lineHeight: 1.7, marginBottom: 10 }}>{item.desc}</p>
              <code style={{ fontSize: 11, color: c.green, fontFamily: typography.fontMono, background: darkMode ? 'rgba(34,211,160,0.08)' : 'rgba(22,163,74,0.08)', padding: '3px 10px', borderRadius: 4, display: 'inline-block', marginBottom: item.rallyNote ? 8 : 0 }}>{item.example}</code>
              {item.rallyNote && (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, marginTop: 8, padding: '6px 10px', borderRadius: 6, background: c.purpleAlpha(0.08), border: `1px solid ${c.purpleAlpha(0.2)}` }}>
                  <span style={{ fontSize: 10, color: c.purple, flexShrink: 0 }}>Rally</span>
                  <span style={{ fontSize: 11, color: c.textDim }}>{item.rallyNote}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <Divider my={48} />
      <div style={{ padding: 28, borderRadius: 12, border: `1px solid ${c.border}`, background: c.surface }}>
        <div style={{ fontSize: 14, fontWeight: 700, fontFamily: typography.fontDisplay, color: c.purple, marginBottom: 20 }}>✦ 디자이너가 전달해야 할 최소 정보</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {DESIGNER_CHECKLIST.map(item => (
            <div key={item.num} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 11, color: c.purple, fontFamily: typography.fontMono, minWidth: 24, flexShrink: 0 }}>{item.num}</span>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8, flex: 1 }}>
                <span style={{ fontSize: 13, color: c.text, fontWeight: 600, minWidth: 52, fontFamily: typography.fontDisplay, flexShrink: 0 }}>{item.label}</span>
                <div>
                  <div style={{ fontSize: 11, color: c.textDim, marginBottom: 4 }}>{item.desc}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {item.examples.map(ex => (
                      <code key={ex} style={{ fontSize: 10, color: c.textMuted, fontFamily: typography.fontMono, background: c.purpleAlpha(0.08), padding: '2px 8px', borderRadius: 4, border: `1px solid ${c.border}` }}>{ex}</code>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}