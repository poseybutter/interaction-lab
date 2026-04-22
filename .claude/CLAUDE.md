# interaction-lab v2

## 나는 누구인가
- 직군: 웹 퍼블리셔 / 프론트엔드 개발자
- 주요 업무: 공공기관·기업 웹사이트 구축 (전자정부프레임워크 Java, PHP 프로젝트)
- 작업 환경: HTML, CSS/SCSS, JavaScript (jQuery, GSAP, Swiper), JSP, PHP
- 툴: VSCode, Cursor, Eclipse, IntelliJ, Git/SVN, SFTP
- 역할: 퍼블리싱 팀 전체 프로세스 관리
- 현재 상황: 백엔드 부트캠프 수강 중 (커리어 확장 목표)
- 고민: 회사에서 퍼블리셔 소멸 분위기 → 프로세스 혁신으로 포지션 재정의

## 프로젝트 목적
- 디자이너가 레퍼런스 URL 던지며 "이거랑 비슷하게" → 주관적 소통 → 핑퐁 반복 문제 해결
- 퍼블리셔마다 GSAP/CSS 구현 방식이 달라 유지보수 어려움
- FOUC 같은 타이밍 문제를 매번 개인이 해결하는 비효율 제거
- 토스 Rally처럼 디자이너↔퍼블리셔 소통을 수치로 표준화
- 최종 목표: 팀 단위 도입 → 전사 도구 → 관리자 페이지 + 백엔드 확장

## 핵심 철학 (토스 Rally → HTML/CSS/JS 환경 적용)
- 주관적 소통을 수치로 대체: 시뮬레이터에서 파라미터 조작 → JSON 출력
- PlayCount: 총 재생 횟수 (반복 횟수 아님 — 플랫폼별 해석 차이 제거)
- Playback: parallel(동시) / serial(순차) / stagger(시차) — Rally Timeline 개념
- 디자이너 최소 전달 4가지: 언제(trigger) / 무엇이(target) / 어떻게(preset) / 얼마나(강도)
- GSAP + CSS 혼용: CSS 초기값 선주입(FOUC 방지) + GSAP 애니메이션
- DOM load vs window.load 타이밍 분기를 라이브러리 내부에서 처리
- KRDS(한국 정부 디자인 시스템) 환경 별도 지원

## 기술 스택
- Frontend: React + Vite + react-router-dom
- 디자인 토큰: src/styles/tokens.js (보라색 #6529DF 계열 다크 테마)
- 폰트: PretendardGOV(본문) + Syne(디스플레이) + Space Mono(코드/수치)
- 아이콘: Remixicon (public/assets/icons/remixicon/)
- KRDS 토큰: src/krds-tokens.css

## 현재 구현 (Phase 1 완료)
- /simulator: 프리셋 10종 + 파라미터 조작 + 실시간 미리보기 + JSON/JS 코드 출력
- /guide: 인터랙션 사전 (용어 정의, Rally 철학, 디자이너 전달 최소 정보)
- /code: 코드 레퍼런스 (일반 환경 / KRDS 환경, FOUC 방지, GSAP+CSS 패턴)

## 확장 로드맵
### Phase 2 — 플레이그라운드
- CodePen처럼 시연 저장/공유
- slug 기반 공유 URL
- 회원가입/로그인

### Phase 3 — 관리자 페이지
- 프리셋 CRUD
- 가이드 콘텐츠 편집
- 사용자 관리

### Phase 4 — 백엔드
- Node.js + Express
- MySQL + Redis
- JWT 인증 (Access Token 1h + Refresh Token 7d, HttpOnly Cookie)
- Rate Limiting, bcrypt, CORS, Helmet.js
- DB: users / presets / playgrounds / playground_tags / likes / guide_contents

### Phase 5 — 배포
- Frontend: Vercel
- Backend: Railway 또는 Render
- 커스텀 도메인

## 작업 스타일
- 전체 파일 출력 선호 (부분 diff 말고)
- 코드 변경 전 설명 먼저
- 단계별로 확인하면서 진행

## 해결된 이슈 기록

### index.html 문제 (2025-04-22)
- 증상: npm run dev 실행 시 기존 viewer UI가 뜸
- 원인: index.html이 `/app/main.jsx`와 `id="app"`을 가리키고 있었음
- 해결: index.html을 `/src/main.jsx`와 `id="root"`로 교체

### 폰트 경로
- 실제 경로: /assets/fonts/PretendardGOV/PretendardGOV-Regular.subset.woff2
- global.css에서 /public 없이 /assets/fonts/... 로 참조해야 함

## 현재 작동 확인된 구조
- src/App.jsx → BrowserRouter + 3개 라우트
- src/main.jsx → id="root"에 마운트
- src/styles/global.css → 폰트 + 애니메이션 정의
- src/styles/tokens.js → 컬러/타이포/레이아웃 토큰
- src/data/presets.js → 프리셋/옵션 데이터
- src/components/ui/ → Header, Slider, OptionGroup 등
- src/components/simulator/ → PresetSidebar, PreviewPanel, ControlPanel
- src/pages/ → SimulatorPage, GuidePage, CodePage

## 해결된 이슈 (절대 건드리지 말 것)

### index.html
- 반드시 `/src/main.jsx` 와 `id="root"` 사용
- `/app/main.jsx` 또는 `id="app"` 으로 바꾸면 기존 viewer로 돌아감

### 폰트 경로
- /assets/fonts/PretendardGOV/PretendardGOV-Regular.subset.woff2
- /public 없이 /assets/fonts/... 로 참조

### 현재 작동 확인된 구조
- React + Vite + react-router-dom
- 진입점: src/main.jsx → id="root"
- 라우터: src/App.jsx
- 토큰: src/styles/tokens.js
- 전역CSS: src/styles/global.css
- 데이터: src/data/presets.js
- 컴포넌트: src/components/ui/, src/components/simulator/
- 페이지: src/pages/ (Simulator, Guide, Code)

## Claude Code에서 작업 시 주의사항
- index.html 절대 수정 금지
- src/styles/tokens.js 색상 토큰 유지
- 기존 scss/ 폴더는 건드리지 말 것 (레거시)
