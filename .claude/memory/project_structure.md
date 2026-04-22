---
name: interaction-lab 실제 작동 구조
description: 현재 localhost:5173에서 작동 중인 앱의 진입점·파일 구조·절대 수정 금지 항목
type: project
---

## 절대 수정 금지

**Why:** index.html을 /app/main.jsx로 바꿨다가 앱이 깨진 이력 있음. CLAUDE.md에 명시됨.
**How to apply:** 아래 세 가지는 항상 이 상태로 유지.

- `index.html` → `id="root"` + `src="/src/main.jsx"`
- `app/` 디렉토리 → v2 실험 코드, 현재 미사용, 건드리지 말 것

## 파일 구조

- **진입점**: src/main.jsx → src/App.jsx (BrowserRouter)
- **라우트**: / → /simulator, /guide, /code
- **전역 CSS**: src/styles/global.css (다크 퍼플 #0A0A0F / #6529DF)
- **토큰**: src/styles/tokens.js (colors, typography, spacing, layout, motionTokens)
- **데이터**: src/data/presets.js (PRESETS 10종, GUIDE_TERMS, DESIGNER_CHECKLIST)
- **UI 컴포넌트**: src/components/ui/ (Header, Slider, OptionGroup, SectionLabel, CopyButton, CodePanel, Divider)
- **시뮬레이터**: src/components/simulator/ (PresetSidebar, PreviewPanel, ControlPanel)
- **페이지**: src/pages/ (SimulatorPage, GuidePage, CodePage)
