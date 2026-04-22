# Interaction Lab v2

디자이너와 퍼블리셔 사이의 인터랙션 소통 비용을 줄이기 위한 플랫폼.
토스 Rally 철학을 HTML/CSS/JS 퍼블리싱 환경에 맞게 적용했습니다.

## 핵심 철학

"레퍼런스 사이트랑 비슷하게 해주세요" 대신 → 시뮬레이터에서 파라미터 조작 후 JSON 출력.

- **PlayCount**: 총 재생 횟수 (반복 횟수 아님 — Rally 철학)
- **Playback**: parallel / serial / stagger — Rally Timeline 개념
- **디자이너 최소 전달 4가지**: 언제(trigger) / 무엇이(target) / 어떻게(preset) / 얼마나(강도)

## 페이지 구조

| 경로 | 대상 | 역할 |
|------|------|------|
| `/simulator` | 디자이너 + 퍼블리셔 | 프리셋 선택 + 파라미터 조작 + 실시간 미리보기 + JSON/JS 코드 출력 |
| `/guide` | 공통 | 인터랙션 사전 (용어 정의, Rally 철학, 디자이너 전달 최소 정보) |
| `/code` | 퍼블리셔 | 코드 레퍼런스 (일반 환경 / KRDS 환경, FOUC 방지 패턴) |

## 기술 스택

- **Frontend**: React + Vite + react-router-dom
- **디자인 토큰**: `src/styles/tokens.js` (보라색 #6529DF 다크 테마)
- **폰트**: PretendardGOV + Syne + Space Mono
- **아이콘**: Remixicon (`public/assets/icons/remixicon/`)
- **KRDS 토큰**: `src/krds-tokens.css`

## 폴더 구조
```bash
interaction-lab/
├── public/
│   └── assets/
│       ├── fonts/PretendardGOV/   # PretendardGOV 폰트
│       └── icons/remixicon/       # Remixicon 아이콘
├── src/
│   ├── components/
│   │   ├── simulator/             # PresetSidebar, PreviewPanel, ControlPanel
│   │   └── ui/                    # Header, Slider, OptionGroup, CodePanel 등
│   ├── data/
│   │   └── presets.js             # 프리셋 + 옵션 + 가이드 데이터
│   ├── pages/
│   │   ├── SimulatorPage.jsx
│   │   ├── GuidePage.jsx
│   │   └── CodePage.jsx
│   ├── styles/
│   │   ├── tokens.js              # 컬러/타이포/레이아웃 토큰
│   │   └── global.css             # 리셋 + 폰트 + 애니메이션
│   ├── App.jsx
│   └── main.jsx
├── .claude/
│   └── CLAUDE.md                  # Claude Code 컨텍스트
├── index.html
└── package.json
```

## 실행

```bash
npm install
npm run dev
```

`http://localhost:5173` 접속

## 로드맵

- **Phase 1** ✅ Simulator / Guide / Code 3페이지
- **Phase 2** 플레이그라운드 (CodePen처럼 저장/공유)
- **Phase 3** 관리자 페이지 (프리셋 CRUD, 콘텐츠 관리)
- **Phase 4** 백엔드 연동 (Node.js + MySQL + Redis)
- **Phase 5** 배포 (Vercel + Railway)

## 배경

토스 [Rally 프로젝트](https://youtu.be/QoPSnAgerpQ)에서 영감을 받아 시작했습니다.
디자이너가 Figma에 레퍼런스 URL을 남기는 대신, 시뮬레이터에서 직접 수치를 정하고
퍼블리셔는 JSON 한 줄로 구현하는 워크플로우를 목표로 합니다.
