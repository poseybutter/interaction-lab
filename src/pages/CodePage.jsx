import { useState } from 'react'
import { colors, lightColors, typography } from '../styles/tokens.js'
import { CodePanel, Divider } from '../components/ui/index.jsx'

const TABS = ['일반 환경', 'KRDS 환경']

const SNIPPETS = {
  fouc: `/* GSAP 실행 전 CSS로 초기값 선주입 → FOUC 방지 */
.il-hidden { opacity: 0 !important; }

/* JS 로드 후 클래스 제거 */
document.querySelectorAll('.il-hidden')
  .forEach(el => el.classList.remove('il-hidden'))`,
  initBasic: `InteractionLab.init({
  target: '.section',
  preset: 'fadeUp',
  duration: 0.6,
  delay: 0.1,
  easing: 'ease-out',
  distance: 30,
  playCount: 1,
  playback: 'single',
  trigger: 'scroll'
})`,
  initStagger: `InteractionLab.init({
  target: '.card-list .card',
  preset: 'fadeUp',
  duration: 0.5,
  delay: 0,
  easing: 'ease-out',
  distance: 20,
  playCount: 1,
  playback: 'stagger',
  stagger: 0.1,
  trigger: 'scroll'
})`,
  gsapPattern: `/* 1. CSS로 초기 숨김 (FOUC 방지) */
.section {
  opacity: 0;
  transform: translateY(40px);
}

/* 2. GSAP로 진입 */
gsap.to('.section', {
  opacity: 1,
  y: 0,
  duration: 0.6,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: '.section',
    start: 'top 80%',
    once: true
  }
})`,
  timingPattern: `// DOM 준비 후 즉시 실행 (텍스트, 레이아웃 요소)
document.addEventListener('DOMContentLoaded', () => {
  InteractionLab.init({
    target: '.hero-title',
    preset: 'fadeUp',
    trigger: 'load'
  })
})

// 이미지 포함 요소는 window.load 후 실행
window.addEventListener('load', () => {
  InteractionLab.init({
    target: '.hero-image',
    preset: 'fadeIn',
    trigger: 'load',
    delay: 0.3
  })
})`,
  krdsBasic: `/* krds-tokens.css import 후 사용 */
.il-section {
  opacity: 0;
  transform: translateY(var(--space-7, 28px));
  transition:
    opacity var(--duration-normal, 0.6s) var(--easing-decelerate),
    transform var(--duration-normal, 0.6s) var(--easing-decelerate);
}
.il-section.is-visible {
  opacity: 1;
  transform: translateY(0);
}`,
  krdsJs: `const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
    }
  })
}, { threshold: 0.1 })

document.querySelectorAll('.il-section')
  .forEach(el => observer.observe(el))`,
}

export default function CodePage({ darkMode }) {
  const c = darkMode ? colors : lightColors
  const [activeTab, setActiveTab] = useState('일반 환경')

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 24px', overflowY: 'auto', height: '100%' }}>
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, fontFamily: typography.fontDisplay, color: c.text, marginBottom: 8 }}>코드 레퍼런스</h1>
        <p style={{ color: c.textMuted, fontSize: 13, fontFamily: typography.fontMono }}>시뮬레이터에서 설정한 값을 그대로 복사해서 사용하세요.</p>
      </div>
      <div style={{ display: 'flex', gap: 2, marginBottom: 32, borderBottom: `1px solid ${c.border}` }}>
        {TABS.map(tab => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            style={{
              border: 'none',
              borderBottom: activeTab === tab ? `2px solid ${c.purple}` : '2px solid transparent',
              background: activeTab === tab ? c.purpleAlpha(0.1) : 'transparent',
              color: activeTab === tab ? c.text : c.textMuted,
              fontSize: 13,
              cursor: 'pointer',
              fontFamily: typography.fontDisplay,
              fontWeight: 600,
              transition: 'all 0.15s',
            }}
          >
            {tab}
          </button>
        ))}
      </div>
      {activeTab === '일반 환경' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <SectionTitle c={c}>FOUC 방지 패턴</SectionTitle>
          <p style={{ fontSize: 12, color: c.textMuted, lineHeight: 1.7 }}>GSAP의 autoAlpha: 0이 JS 실행 전 HTML이 먼저 렌더링되면서 요소가 깜빡이는 현상을 방지합니다.</p>
          <CodePanel title="FOUC 방지" code={SNIPPETS.fouc} language="css" darkMode={darkMode} />
          <Divider darkMode={darkMode} />
          <SectionTitle c={c}>기본 사용</SectionTitle>
          <CodePanel title="단일 요소" code={SNIPPETS.initBasic} language="js" darkMode={darkMode} />
          <Divider darkMode={darkMode} />
          <SectionTitle c={c}>GSAP + CSS 혼용 패턴</SectionTitle>
          <CodePanel title="GSAP + CSS" code={SNIPPETS.gsapPattern} language="js" darkMode={darkMode} />
          <Divider darkMode={darkMode} />
          <SectionTitle c={c}>타이밍 분기 패턴</SectionTitle>
          <p style={{ fontSize: 12, color: c.textMuted, lineHeight: 1.7 }}>이미지가 있는 요소는 반드시 window.load 이후에 실행하세요.</p>
          <CodePanel title="타이밍 분기" code={SNIPPETS.timingPattern} language="js" darkMode={darkMode} />
        </div>
      )}
      {activeTab === 'KRDS 환경' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ padding: '12px 16px', borderRadius: 8, background: c.purpleAlpha(0.08), border: `1px solid ${c.purpleAlpha(0.2)}`, fontSize: 12, color: c.textMuted, lineHeight: 1.7 }}>
            KRDS 환경에서는 krds-tokens.css의 CSS 변수를 활용합니다. GSAP 대신 CSS transition을 권장하며, IntersectionObserver로 스크롤 진입을 감지합니다.
          </div>
          <SectionTitle c={c}>CSS 패턴</SectionTitle>
          <CodePanel title="KRDS CSS" code={SNIPPETS.krdsBasic} language="css" darkMode={darkMode} />
          <SectionTitle c={c}>JS 패턴</SectionTitle>
          <CodePanel title="KRDS JS" code={SNIPPETS.krdsJs} language="js" darkMode={darkMode} />
          <Divider darkMode={darkMode} />
          <div style={{ padding: 20, borderRadius: 12, border: `1px solid ${c.border}`, background: c.surface }}>
            <div style={{ fontSize: 13, fontWeight: 700, fontFamily: typography.fontDisplay, color: c.amber, marginBottom: 12 }}>KRDS 토큰 참고</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { token: '--duration-fast',     value: '0.3s',                        desc: 'fast' },
                { token: '--duration-normal',   value: '0.6s',                        desc: 'default' },
                { token: '--duration-slow',     value: '1.0s',                        desc: 'slow' },
                { token: '--easing-standard',   value: 'cubic-bezier(0.4,0,0.2,1)',   desc: '표준' },
                { token: '--easing-decelerate', value: 'cubic-bezier(0, 0, 0.2, 1)',  desc: '감속 (진입)' },
                { token: '--easing-accelerate', value: 'cubic-bezier(0.4,0,1,1)',     desc: '가속 (퇴장)' },
              ].map(item => (
                <div key={item.token} style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 11 }}>
                  <code style={{ color: c.purple, fontFamily: typography.fontMono, minWidth: 200 }}>{item.token}</code>
                  <code style={{ color: c.green,  fontFamily: typography.fontMono, flex: 1 }}>{item.value}</code>
                  <span style={{ color: c.textDim }}>{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function SectionTitle({ children, c }) {
  return (
    <h2 style={{ fontSize: 14, fontWeight: 700, fontFamily: typography.fontDisplay, color: c.text, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ width: 3, height: 14, background: c.purple, display: 'inline-block' }} />
      {children}
    </h2>
  )
}