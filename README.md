# Interaction Lab Platform

퍼블리셔가 **복사해서 바로 쓸 수 있는 인터랙션 프리셋**(순수 HTML/CSS/JS)과, 이를 **React Viewer**에서 문서/프리뷰(iframe)로 확인하는 실험용 프로젝트입니다.

---

## 이 프로젝트를 시작한 이유

**토스 기술 레퍼런스**를 보고 **Rally** 프로젝트에 대한 이야기를 들으면서 인사이트를 얻었습니다.
디자이너와 개발자가 인터랙션을 함께 다루는 방식이 인상 깊었고, “우리 팀에도 비슷한 걸 해보면 어떨까?” 하는 생각으로 이 프로젝트를 시작하게 됐습니다.

우리의 목표는 **디자이너와 퍼블리셔 사이의 간극을 좁히는 것**입니다.  
다만 우리가 일하는 환경은 React 기반이 아니라 **HTML, CSS, JS만 쓰는 퍼블리싱 환경**이라, 토스 Rally를 그대로 가져다 쓰기 어렵습니다.
그래서 “Rally처럼 디자이너–개발자 협업을 돕는 도구”라는 방향은 유지하되, **우리 환경에 맞게 커스텀**해서 만들고 있습니다.

-   **Viewer(React)**: 실험용 UI·메뉴·프리뷰·코드 뷰 담당 (`/app`)
-   **실제 산출물**: iframe에서 돌아가는 **순수 HTML/CSS/JS** (`/content`) — 퍼블리셔가 그대로 가져다 쓸 수 있는 코드

현재는 **JSON(설정·스키마)과 JS(런타임·프리뷰)** 에 집중하고 있고, SCSS는 추후에 고민할 예정입니다.

---

## 지금까지의 고민

이 프로젝트를 하면서 아래 같은 걸 계속 고민해 왔습니다.

-   **인터랙션 표준화**  
    디자이너와 퍼블리셔가 **같은 이름**(예: fade-enter, slide-up-enter)과 **같은 강도**(빠름/기본/느림 → ms)를 쓰도록, 이름·숫자·적용 단위를 통일하는 방법

-   **디자이너가 적어주면 좋은 “최소 정보”**  
    언제 시작하는지, 무엇이 움직이는지, 어떻게 움직이는지, 어느 정도로(강도) — 이 네 가지만 있으면 퍼블이 판단 없이 구현하기 쉬워짐

-   **전달 순서**  
    “모션 이름 → 트리거 → 대상 → 강도(·특이사항)” 순으로 전달되면 퍼블리셔 입장에서 가장 편함

-   **시안에 없는데 퍼블이 매번 채우는 것들**  
    스크롤 진입 타이밍, 리스트 stagger 간격, hover/focus 범위, 탭 전환 방식 등 — 이게 많을수록 표준/가이드가 필요해짐

이 고민들이 **가이드(사전)** 메뉴와 **Demo 랩**에 반영돼 있습니다. 앱에서 **가이드 (사전)** 페이지를 보시면 용어와 전달 방식이 정리돼 있고, **Demo**에서 직접 트리거·대상·강도·stagger를 바꿔 보며 실험할 수 있습니다.

---

## 빠르게 실행해 보기 (개발 서버)

처음 사용하시는 분도 따라 하실 수 있도록 단계별로 적었습니다.

### 1. 필요한 것

-   **Node.js** (LTS 버전 권장)  
    설치 여부 확인: 터미널에서 `node -v`, `npm -v` 입력 후 버전이 나오면 OK입니다.
-   **npm** (Node 설치 시 함께 들어 있습니다)

### 2. 의존성 설치

프로젝트 폴더에서 한 번만 실행하면 됩니다.

```bash
npm install
```

### 3. 개발 서버 켜기

**아래처럼 입력하세요.** (`npm dev run`이 아니라 `npm run dev`입니다.)

```bash
npm run dev
```

잠시 후 터미널에 예를 들어 다음과 같이 나옵니다.

```text
  VITE v6.x.x  ready in xxx ms
  ➜  Local:   http://127.0.0.1:5173/
```

### 4. 브라우저에서 확인

브라우저 주소창에 **http://127.0.0.1:5173/** 를 입력해 접속하면 됩니다.

-   **가이드 (사전)**: 인터랙션 용어·전달 방식 설명 (처음 들어가면 여기로 이동합니다)
-   **Demo**: fade / scale / rotate / drawSvg 등 프리셋을 고르고, 트리거·대상·stagger를 실험

### 5. 서버 끄기

터미널에서 `Ctrl + C`를 누르면 개발 서버가 종료됩니다.

---

## 빌드 (배포용 결과물 만들기)

```bash
npm run build
```

-   `vite build` → `dist/` 생성
-   `node scripts/copy-content.mjs` → `content/`를 `dist/content/`로 복사

---

## 개발 환경 요약

| 항목           | 설명                  |
| -------------- | --------------------- |
| Node.js        | LTS 권장              |
| 패키지 매니저  | npm                   |
| 개발 서버 주소 | http://127.0.0.1:5173 |

---

## 핵심 개념

-   **Viewer는 실행 엔진이 아닙니다.**  
    실제 인터랙션은 `/content/**/preview.html` 안에서 로드되는 **순수 JS**가 처리합니다.
-   **`/content`는 “퍼블리셔 산출물” 폴더입니다.**  
    빌드 후 `content/`가 `dist/content/`로 복사됩니다.
-   **아이콘/폰트**는 `public/assets/icons/**`를 사용합니다.  
    Remix Icon(Webfont) + 프로젝트 SVG 리소스를 그대로 씁니다.

---

## SCSS (Viewer UI용)

Viewer 화면용 스타일은 `src/scss/`에 있으며, `app/main.jsx`에서 `common.scss`를 불러옵니다.  
**프로젝트 방향상 지금은 JSON·JS에 집중하고, SCSS 확장/정리하는 건 추후에 고민할 예정**입니다.
필요 시 `npm run css:build`, `npm run css:watch` 스크립트를 그대로 사용할 수 있습니다.

---

## 폴더 구조(요약)

```text
app/                    # React Viewer (Vite 엔트리: /app/main.jsx)
  main.jsx
  router.jsx
  ui/
content/                # 퍼블리셔 산출물(순수 HTML/CSS/JS)
  demos/                # Demo 프리뷰(iframe에서 실행)
  patterns/             # Patterns 문서/코드/Export
  runtime/              # (옵션) 런타임 엔진 예시 스크립트
public/                 # 정적 리소스(아이콘/폰트 등)
src/scss/               # Viewer UI 스타일(현재는 확장 보류, 추후 고민)
scripts/copy-content.mjs # build 후 content → dist/content 복사
index.html              # Vite HTML 엔트리(React 마운트)
vite.config.js
```

---

## `/content` 경로 규칙

Viewer가 아래 경로를 fetch/iframe으로 로드합니다.

-   **Patterns** (Fade 예시)
    -   `/content/patterns/fade/docs.html`
    -   `/content/patterns/fade/preview.html`
    -   `/content/patterns/fade/pattern.css`
    -   `/content/patterns/fade/pattern.js`
    -   `/content/patterns/fade/export.js`
    -   `/content/patterns/fade/export.schema.json`
-   **Demo** (예: fade / scale / rotate)
    -   `/content/demos/<demoId>/preview.html`

---

## 아이콘/폰트

-   Remix Icon(Webfont): `public/assets/icons/remixicon/fonts/remixicon.css`
-   KRDS SVG 아이콘: `public/assets/icons/KRDS`

> 아이콘/폰트 파일은 직접 수정하지 않고, 리소스 경로를 고정해 사용합니다.

---

## 라이선스

-   프로젝트 루트의 `LICENSE`를 따릅니다.
-   Remix Icon은 `public/assets/icons/remixicon/LICENSE.txt` 조건을 따릅니다.
