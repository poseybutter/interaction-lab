# Interaction Lab Platform

퍼블리셔가 **복사해서 바로 쓸 수 있는 인터랙션 프리셋**(순수 HTML/CSS/JS)과, 이를 **React Viewer**에서 문서/프리뷰(iframe)로 확인하는 실험용 프로젝트입니다.

---

## 목차

1. [아키텍처 개요](#아키텍처-개요)
2. [폴더 구조](#폴더-구조)
3. [라우팅](#라우팅)
4. [빠르게 실행하기](#빠르게-실행하기)
5. [빌드](#빌드)
6. [배경 및 고민](#배경-및-고민)
7. [상세 안내](#상세-안내)
8. [라이선스](#라이선스)

---

## 아키텍처 개요

| 구분               | 역할                                                                                     |
| ------------------ | ---------------------------------------------------------------------------------------- |
| **Viewer (React)** | 실험용 UI, 메뉴, iframe 프리뷰, 코드 뷰 담당 (`app/`)                                    |
| **실제 산출물**    | iframe에서 실행되는 **순수 HTML/CSS/JS** (`content/`) — 퍼블리셔가 그대로 가져다 쓸 코드 |

-   **Viewer는 실행 엔진이 아닙니다.** 실제 인터랙션은 `/content/**/preview.html` 안에서 로드되는 **순수 JS**가 처리합니다.
-   **`content/`는 “퍼블리셔 산출물” 폴더입니다.** 빌드 후 `content/`가 `dist/content/`로 복사됩니다.
-   현재는 **JSON(설정·스키마)과 JS(런타임·프리뷰)** 에 집중하고 있고, SCSS 확장은 추후에 고민할 예정입니다.

---

## 폴더 구조

```text
interaction-lab/
├── index.html              # Vite HTML 엔트리, React 마운트 (#app)
├── vite.config.js          # Vite 설정 (React, base: "./", port 5173)
├── package.json
│
├── app/                    # React Viewer (엔트리: app/main.jsx)
│   ├── main.jsx            # React 진입점
│   ├── router.jsx          # React Router 라우트 정의
│   ├── interactionLabMenu.js   # 좌측 네비 메뉴 데이터 (Patterns / Demo 그룹·아이템)
│   ├── constants/
│   │   └── interactionGuide.js # 가이드(사전) 페이지용 상수
│   └── ui/
│       ├── AppLayout.jsx       # 레이아웃(사이드바 + 아웃렛)
│       ├── components/
│       │   └── CodeBlock.jsx   # 코드 블록 컴포넌트
│       └── pages/
│           ├── guide/InteractionGuidePage.jsx   # 가이드(사전)
│           ├── patterns/PatternsBasicsFadePage.jsx  # Patterns > Fade
│           ├── demo/DemoLabPage.jsx              # Demo 랩(iframe 프리뷰)
│           └── NotReadyPage.jsx                  # 준비 중 페이지
│
├── content/                # 퍼블리셔 산출물 (순수 HTML/CSS/JS)
│   ├── demos/              # Demo용 iframe 프리뷰
│   │   ├── fade/           # preview.html, preview.js, preview.css
│   │   ├── scale/
│   │   ├── rotate/
│   │   ├── drawSvg/
│   │   └── shared/         # demo-preview.css 등 공통
│   ├── patterns/           # Patterns 문서·코드·Export
│   │   └── fade/           # docs.html, preview.html, pattern.css, pattern.js, export.js, export.schema.json
│   └── runtime/            # (옵션) 런타임 엔진 예시
│       ├── interaction.js
│       ├── interaction-lab.runtime.js
│       └── fonts.css
│
├── public/                 # 정적 리소스
│   └── assets/icons/      # Remix Icon(webfont), KRDS SVG 아이콘
│
├── src/
│   ├── scss/               # Viewer UI용 SCSS (common.scss가 엔트리)
│   │   ├── common.scss     # base → layout → components → pages 순 @use
│   │   ├── base/           # variables, mixins, motion-tokens, utilities 등
│   │   ├── layout/         # grid, header, sidebar
│   │   ├── components/     # icon, button, form, code-block, krds
│   │   └── pages/          # _guide.scss, _demo-lab.scss, _patterns.scss
│   ├── krds-tokens.css     # KRDS 디자인 토큰 (CSS 변수)
│   └── common.css / default.css
│
└── scripts/
    └── copy-content.mjs    # build 후 content/ → dist/content/ 복사
```

---

## 라우팅

| 경로                              | 페이지                                     |
| --------------------------------- | ------------------------------------------ |
| `/`                               | `/guide`로 리다이렉트                      |
| `/guide`                          | 가이드(사전) — 인터랙션 용어·전달 방식     |
| `/patterns/basics/fade`           | Patterns > Fade 문서/프리뷰                |
| `/demo`                           | Demo 랩 (쿼리 `?id=fade` 등으로 데모 선택) |
| `/demo/fade`, `/demo/basics/fade` | `/demo?id=fade`로 리다이렉트               |
| 그 외 `patterns/*`, `demo/*`      | 준비 중 페이지                             |
| 매칭 안 됨                        | 404                                        |

---

## 빠르게 실행하기

### 필요 환경

-   **Node.js** (LTS 권장) — `node -v`, `npm -v`로 확인
-   **npm** (Node 설치 시 포함)

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

터미널에 예시처럼 나오면 성공입니다.

```text
  VITE v6.x.x  ready in xxx ms
  ➜  Local:   http://127.0.0.1:5173/
```

### 3. 브라우저에서 확인

**http://127.0.0.1:5173/** 로 접속합니다.

-   **가이드 (사전)**: 인터랙션 용어·전달 방식 (기본 진입 페이지)
-   **Demo**: fade / scale / rotate / drawSvg 등 프리셋 선택 후 트리거·대상·stagger 실험

서버 종료: 터미널에서 `Ctrl + C`

---

## 빌드

```bash
npm run build
```

-   `vite build` → `dist/` 생성
-   `node scripts/copy-content.mjs` → `content/`를 `dist/content/`로 복사

### 개발 환경 요약

| 항목           | 설명                  |
| -------------- | --------------------- |
| Node.js        | LTS 권장              |
| 패키지 매니저  | npm                   |
| 개발 서버 주소 | http://127.0.0.1:5173 |

---

## 배경 및 고민

### 이 프로젝트를 시작한 이유

**토스 기술 레퍼런스**의 **Rally** 프로젝트 이야기를 통해 인사이트를 얻었습니다. 디자이너와 개발자가 인터랙션을 함께 다루는 방식이 인상 깊어, “우리 팀에도 비슷한 걸 해보면 어떨까?” 하는 생각으로 시작했습니다.

목표는 **디자이너와 퍼블리셔 사이의 간극을 좁히는 것**입니다.  
다만 우리 환경은 React가 아니라 **HTML, CSS, JS만 쓰는 퍼블리싱 환경**이라 Rally를 그대로 쓰기 어렵습니다.  
그래서 “Rally처럼 디자이너–개발자 협업을 돕는 도구”라는 방향은 유지하되, **우리 환경에 맞게 커스텀**해서 만들고 있습니다.

### 지금까지의 고민

-   **인터랙션 표준화**  
    디자이너와 퍼블리셔가 **같은 이름**(예: fade-enter, slide-up-enter)과 **같은 강도**(빠름/기본/느림 → ms)를 쓰도록, 이름·숫자·적용 단위를 통일하는 방법

-   **디자이너가 적어주면 좋은 “최소 정보”**  
    언제 시작하는지, 무엇이 움직이는지, 어떻게 움직이는지, 어느 정도로(강도) — 이 네 가지만 있으면 퍼블이 판단 없이 구현하기 쉬워짐

-   **전달 순서**  
    “모션 이름 → 트리거 → 대상 → 강도(·특이사항)” 순으로 전달되면 퍼블리셔 입장에서 가장 편함

-   **시안에 없는데 퍼블이 매번 채우는 것들**  
    스크롤 진입 타이밍, 리스트 stagger 간격, hover/focus 범위, 탭 전환 방식 등 — 이게 많을수록 표준/가이드가 필요해짐

이 고민들이 **가이드(사전)** 메뉴와 **Demo 랩**에 반영돼 있습니다. 앱에서 가이드 페이지로 용어와 전달 방식을 확인하고, Demo에서 트리거·대상·강도·stagger를 직접 바꿔 보며 실험할 수 있습니다.

---

## 상세 안내

### `/content` 경로 규칙

Viewer가 fetch/iframe으로 로드하는 경로입니다.

-   **Patterns** (Fade 예시)
    -   `/content/patterns/fade/docs.html`
    -   `/content/patterns/fade/preview.html`
    -   `/content/patterns/fade/pattern.css`
    -   `/content/patterns/fade/pattern.js`
    -   `/content/patterns/fade/export.js`
    -   `/content/patterns/fade/export.schema.json`
-   **Demo** (예: fade / scale / rotate)
    -   `/content/demos/<demoId>/preview.html`

### SCSS (Viewer UI용)

Viewer 화면용 스타일은 `src/scss/`에 있으며, `app/main.jsx`에서 `common.scss`를 불러옵니다.  
프로젝트 방향상 지금은 JSON·JS에 집중하고, SCSS 확장/정리는 추후에 고민할 예정입니다.

필요 시 다음 스크립트를 사용할 수 있습니다.

-   `npm run css:build` — `sass src/scss/common.scss css/main.css --no-source-map`
-   `npm run css:watch` — SCSS 감시 빌드

### 아이콘/폰트

-   **Remix Icon(Webfont)**: `public/assets/icons/remixicon/fonts/remixicon.css`
-   **KRDS SVG 아이콘**: `public/assets/icons/KRDS`

아이콘/폰트 파일은 직접 수정하지 않고, 리소스 경로를 고정해 사용합니다.

---

## 라이선스

-   프로젝트 루트의 `LICENSE`를 따릅니다.
-   Remix Icon은 `public/assets/icons/remixicon/LICENSE.txt` 조건을 따릅니다.
