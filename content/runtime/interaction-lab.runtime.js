/*!
 * Interaction Lab Runtime (MVP)
 * - 퍼블리셔는 interaction.js에서 설정만 관리
 * - 이 파일은 실행 엔진(트리거/재생/변수 적용)을 담당
 *
 * 지원 preset(MVP): fade, scale, rotate
 * 지원 trigger.type: immediate | scroll | click
 */

(() => {
  const VERSION = "0.2.0";

  const isBrowser = typeof window !== "undefined" && typeof document !== "undefined";
  if (!isBrowser) return;

  const state = {
    cleanups: [],
    appliedEntries: [] // { raw, preset, elements }[] for viewport resize
  };

  /** 현재 너비에 맞는 vars 반환 (max-width breakpoint 기준) */
  const resolveVarsForWidth = (width, baseVars, breakpoints) => {
    if (!baseVars || typeof baseVars !== "object") return baseVars || {};
    if (!breakpoints || !breakpoints.length) return { ...baseVars };
    const w = Number(width);
    if (!Number.isFinite(w)) return { ...baseVars };
    const matched = breakpoints.find((b) => b && Number(b.maxWidth) >= 0 && w <= Number(b.maxWidth));
    if (!matched || !matched.vars || typeof matched.vars !== "object") return { ...baseVars };
    return { ...baseVars, ...matched.vars };
  };

  const toArray = (x) => (Array.isArray(x) ? x : x ? [x] : []);

  const parseJsonSafe = (raw) => {
    try {
      return { ok: true, data: JSON.parse(String(raw || "").trim()) };
    } catch (e) {
      return { ok: false, data: null, error: e };
    }
  };

  const normalizeInteractions = (data) => {
    // 지원 포맷:
    // 1) 배열: [{...}, {...}]
    // 2) 단일 엔트리: { preset, target, trigger, vars, ... }
    // 3) 래핑: { interactions: [...] }
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (typeof data === "object" && Array.isArray(data.interactions)) return data.interactions;
    if (typeof data === "object" && data.preset && data.target) return [data];
    return [];
  };

  // ---------------------------------------------------------------------------
  // 연결 JS 내부 key-value 스키마 (커스텀 JS는 target, duration 등 사용 → 여기서 변환)
  // 커스텀 키 → 연결(내부) 키 매핑
  // ---------------------------------------------------------------------------
  const CUSTOM_TO_CONNECTION_TOP = {
    target: "sel",
    trigger: "trg",
    vars: "v"
  };

  const CUSTOM_TO_CONNECTION_VARS = {
    duration: "dur",
    delay: "dly",
    easing: "eas",
    playCount: "pc",
    iterations: "pc",
    fromScale: "fsc",
    opacity: "op",
    fromDeg: "fdg",
    direction: "dir",
    distance: "dist"
  };

  const customToConnection = (entry) => {
    if (!entry || typeof entry !== "object") return entry;
    const out = {};
    for (const [customKey, connKey] of Object.entries(CUSTOM_TO_CONNECTION_TOP)) {
      if (entry[customKey] !== undefined) out[connKey] = entry[customKey];
    }
    if (entry.preset !== undefined) out.preset = entry.preset;
    if (entry.id !== undefined) out.id = entry.id;

    const vars = entry.vars || entry.v;
    if (vars && typeof vars === "object") {
      const v = {};
      for (const [customKey, connKey] of Object.entries(CUSTOM_TO_CONNECTION_VARS)) {
        if (vars[customKey] !== undefined) v[connKey] = vars[customKey];
      }
      out.v = v;
    }
    return out;
  };

  const qsAll = (selector, root = document) => {
    try {
      return Array.from(root.querySelectorAll(selector));
    } catch {
      return [];
    }
  };

  const forceReflow = (el) => {
    // eslint-disable-next-line no-unused-expressions
    el && el.offsetWidth;
  };

  const setVars = (el, vars) => {
    if (!el || !vars || typeof vars !== "object") return;
    for (const [k, v] of Object.entries(vars)) {
      if (v === undefined) continue;
      el.style.setProperty(`--lab-${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`, String(v));
    }
  };

  const normalizePlayCount = (raw) => {
    const s = String(raw ?? "").trim().toLowerCase();
    if (!s) return "1";
    if (s === "infinite") return "infinite";
    const n = Math.floor(Number(s));
    if (Number.isFinite(n) && n >= 1 && n <= 99) return String(n);
    return "1";
  };

  const resolveFadeXY = (direction, distance) => {
    let d = Number(distance);
    if (!Number.isFinite(d)) d = 0;
    d = Math.abs(d);
    if (direction === "left") return { x: -d, y: 0 };
    if (direction === "right") return { x: d, y: 0 };
    if (direction === "top") return { x: 0, y: -d };
    return { x: 0, y: d }; // bottom
  };

  // 연결 JS 내부: vars는 v 로, 키는 dur/dly/eas/fsc/op/fdg 등만 사용
  const PRESETS = {
    fade: {
      targetClass: "is-fade",
      readyClass: "is-fade-ready",
      animClass: "is-fade-animating",
      apply: (el, v) => {
        const dir = v?.dir || "bottom";
        const dist = v?.dist ?? 0;
        const xy = resolveFadeXY(dir, dist);
        el.style.setProperty("--lab-x", `${xy.x || 0}px`);
        el.style.setProperty("--lab-y", `${xy.y || 0}px`);
        el.style.setProperty("--lab-duration", `${Number(v?.dur ?? 0)}ms`);
        el.style.setProperty("--lab-delay", `${Number(v?.dly ?? 0)}ms`);
        el.style.setProperty("--lab-play-count", normalizePlayCount(v?.pc));
        el.style.setProperty("--lab-easing", String(v?.eas || "ease"));
        el.style.setProperty("--lab-opacity", String(v?.op ?? 0));
      }
    },
    scale: {
      targetClass: "is-scale",
      readyClass: "is-scale-ready",
      animClass: "is-scale-animating",
      apply: (el, v) => {
        el.style.setProperty("--lab-duration", `${Number(v?.dur ?? 0)}ms`);
        el.style.setProperty("--lab-delay", `${Number(v?.dly ?? 0)}ms`);
        el.style.setProperty("--lab-play-count", normalizePlayCount(v?.pc));
        el.style.setProperty("--lab-easing", String(v?.eas || "ease"));
        el.style.setProperty("--lab-from-scale", String(v?.fsc ?? 0.9));
        el.style.setProperty("--lab-opacity", String(v?.op ?? 0));
      }
    },
    rotate: {
      targetClass: "is-rotate",
      readyClass: "is-rotate-ready",
      animClass: "is-rotate-animating",
      apply: (el, v) => {
        el.style.setProperty("--lab-duration", `${Number(v?.dur ?? 0)}ms`);
        el.style.setProperty("--lab-delay", `${Number(v?.dly ?? 0)}ms`);
        el.style.setProperty("--lab-play-count", normalizePlayCount(v?.pc));
        el.style.setProperty("--lab-easing", String(v?.eas || "ease"));
        el.style.setProperty("--lab-from-rotate", `${Number(v?.fdg ?? 0)}deg`);
        el.style.setProperty("--lab-opacity", String(v?.op ?? 0));
      }
    }
  };

  const reset = (preset, el) => {
    if (!preset || !el) return;
    el.classList.remove(preset.animClass);
    el.classList.add(preset.readyClass);
  };

  const play = (preset, el) => {
    if (!preset || !el) return;
    reset(preset, el);
    forceReflow(el);
    el.classList.add(preset.animClass);
  };

  // 직렬화 형태(trigger.scroll, trigger.clickTarget) 또는 예전 flat 형태 모두 수용 → 내부용 flat 반환
  const normalizeTrigger = (trigger) => {
    const t = trigger && typeof trigger === "object" ? trigger : {};
    const scroll = t.scroll && typeof t.scroll === "object" ? t.scroll : {};
    const type = t.type === "scroll" || t.type === "click" || t.type === "immediate" ? t.type : "immediate";
    const scrollDirection = scroll.direction === "down" || scroll.direction === "up" || scroll.direction === "both"
      ? scroll.direction
      : (t.scrollDirection === "down" || t.scrollDirection === "up" || t.scrollDirection === "both" ? t.scrollDirection : "both");
    const scrollVisibleRatio = typeof scroll.visibleRatio === "number" ? scroll.visibleRatio
      : (typeof t.scrollVisibleRatio === "number" ? t.scrollVisibleRatio : (typeof t.threshold === "number" ? t.threshold : 0.2));
    const scrollEntryMargin = typeof scroll.entryMargin === "string" ? scroll.entryMargin
      : (typeof t.scrollEntryMargin === "string" ? t.scrollEntryMargin : (typeof t.rootMargin === "string" ? t.rootMargin : "0px 0px -10% 0px"));
    const playOnce = scroll.playOnce !== undefined ? !!scroll.playOnce : (t.playOnce !== undefined ? !!t.playOnce : (t.once !== false));
    const clickSelector = typeof t.clickTarget === "string" ? t.clickTarget : (typeof t.clickSelector === "string" ? t.clickSelector : (typeof t.selector === "string" ? t.selector : ""));
    return {
      type,
      playOnce,
      scrollDirection,
      scrollVisibleRatio,
      scrollEntryMargin,
      clickSelector
    };
  };

  const attachTrigger = ({ preset, el, trigger, run }) => {
    const t = normalizeTrigger(trigger);

    if (t.type === "immediate") {
      run();
      return () => {};
    }

    if (t.type === "click") {
      const clickTarget = t.clickSelector ? document.querySelector(t.clickSelector) : el;
      if (!clickTarget) {
        run();
        return () => {};
      }
      const onClick = () => run();
      clickTarget.addEventListener("click", onClick);
      return () => clickTarget.removeEventListener("click", onClick);
    }

    // scroll
    if (!("IntersectionObserver" in window)) {
      run();
      return () => {};
    }

    let lastY = window.scrollY || 0;
    let dir = "both";
    const onScroll = () => {
      const y = window.scrollY || 0;
      dir = y > lastY ? "down" : y < lastY ? "up" : dir;
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    let inView = false;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const ent of entries || []) {
          if (!ent.isIntersecting) {
            inView = false;
            continue;
          }
          if (inView) continue;
          // 방향 조건
          if (t.scrollDirection !== "both" && dir !== t.scrollDirection) continue;
          inView = true;
          run();
          if (t.playOnce) obs.unobserve(ent.target);
        }
      },
      { root: null, rootMargin: t.scrollEntryMargin, threshold: t.scrollVisibleRatio }
    );

    obs.observe(el);
    return () => {
      try {
        obs.disconnect();
      } catch {
        // noop
      }
      try {
        window.removeEventListener("scroll", onScroll);
      } catch {
        // noop
      }
    };
  };

  const applyViewportResize = () => {
    const width = window.innerWidth || document.documentElement.clientWidth;
    for (const { raw, preset, elements } of state.appliedEntries) {
      const effectiveVars = resolveVarsForWidth(width, raw.vars || raw.v, raw.viewport?.breakpoints);
      const entry = customToConnection({ ...raw, vars: effectiveVars });
      const v = entry?.v || entry?.vars || {};
      for (const el of elements) {
        try {
          preset.apply(el, v);
        } catch (e) {
          // noop
        }
      }
    }
  };

  const init = (entries = []) => {
    const list = toArray(entries);
    const localCleanups = [];
    state.appliedEntries = [];

    for (const raw of list) {
      const width = window.innerWidth || document.documentElement.clientWidth;
      const effectiveVars = resolveVarsForWidth(width, raw.vars || raw.v, raw.viewport?.breakpoints);
      const entry = customToConnection({ ...raw, vars: effectiveVars });
      const presetId = String(entry?.preset || "").trim();
      const preset = PRESETS[presetId];
      if (!preset) {
        console.warn(`[InteractionLab] 지원하지 않는 preset: ${presetId}`);
        continue;
      }

      const targetSel = String(entry?.sel || entry?.target || "").trim() || `.${preset.targetClass}`;
      const targets = qsAll(targetSel);
      if (!targets.length) {
        console.warn(`[InteractionLab] target을 찾지 못했습니다: ${targetSel}`);
        continue;
      }

      state.appliedEntries.push({ raw, preset, elements: [...targets] });

      const v = entry?.v || entry?.vars || {};
      const trg = entry?.trg ?? entry?.trigger;

      for (const el of targets) {
        try {
          preset.apply(el, v);
          reset(preset, el);
        } catch (e) {
          console.warn("[InteractionLab] 초기화 실패:", e);
        }

        const cleanup = attachTrigger({
          preset,
          el,
          trigger: trg,
          run: () => {
            try {
              const w = window.innerWidth || document.documentElement.clientWidth;
              const ev = resolveVarsForWidth(w, raw.vars || raw.v, raw.viewport?.breakpoints);
              const e = customToConnection({ ...raw, vars: ev });
              preset.apply(el, e?.v || e?.vars || {});
              play(preset, el);
            } catch (e) {
              console.warn("[InteractionLab] 재생 실패:", e);
            }
          }
        });

        localCleanups.push(cleanup);
      }
    }

    const resizeHandler = () => applyViewportResize();
    window.addEventListener("resize", resizeHandler);
    localCleanups.push(() => window.removeEventListener("resize", resizeHandler));

    const destroy = () => {
      state.appliedEntries = [];
      for (const fn of localCleanups.splice(0)) {
        try {
          fn && fn();
        } catch {
          // noop
        }
      }
    };

    state.cleanups.push(destroy);
    return destroy;
  };

  const destroyAll = () => {
    for (const fn of state.cleanups.splice(0)) {
      try {
        fn && fn();
      } catch {
        // noop
      }
    }
  };

  const initFromJson = (jsonLike, options = {}) => {
    // jsonLike: string | object | array
    // options.destroyBeforeInit: 기본 true
    const destroyBeforeInit = options.destroyBeforeInit !== false;
    if (destroyBeforeInit) destroyAll();

    const data = typeof jsonLike === "string" ? parseJsonSafe(jsonLike) : { ok: true, data: jsonLike };
    if (!data.ok) {
      console.warn("[InteractionLab] JSON 파싱 실패:", data.error);
      return () => {};
    }

    const interactions = normalizeInteractions(data.data);
    if (!interactions.length) {
      console.warn("[InteractionLab] interactions를 찾지 못했습니다. (배열 / {interactions} / 단일 엔트리만 지원)");
      return () => {};
    }

    return init(interactions);
  };

  const initFromDom = (options = {}) => {
    // 퍼블리셔 사용 예:
    // <script type="application/json" data-interaction-lab>
    //   [{...}, {...}]
    // </script>
    //
    // 또는:
    // <script type="application/json" id="interaction-lab">
    //   { "interactions": [ ... ] }
    // </script>
    const selector =
      options.selector ||
      'script[type="application/json"][data-interaction-lab],script[type="application/json"]#interaction-lab';

    const destroyBeforeInit = options.destroyBeforeInit !== false;
    if (destroyBeforeInit) destroyAll();

    const scripts = qsAll(selector);
    if (!scripts.length) return () => {};

    const interactions = [];
    for (const el of scripts) {
      const raw = el.textContent || "";
      const parsed = parseJsonSafe(raw);
      if (!parsed.ok) {
        console.warn("[InteractionLab] DOM JSON 파싱 실패:", parsed.error);
        continue;
      }
      interactions.push(...normalizeInteractions(parsed.data));
    }

    if (!interactions.length) {
      console.warn("[InteractionLab] DOM에서 유효한 interactions가 없습니다.");
      return () => {};
    }

    return init(interactions);
  };

  const autoInit = () => {
    // 의도: JSON 스크립트가 있는 사이트에서만 “조용히” 자동 실행
    // - 기존 방식(interaction.js에서 init 호출)과 충돌을 줄이기 위해,
    //   DOM에 data-interaction-lab / #interaction-lab 이 없으면 아무 것도 하지 않음.
    try {
      initFromDom({ destroyBeforeInit: false });
    } catch (e) {
      console.warn("[InteractionLab] autoInit 실패:", e);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoInit, { once: true });
  } else {
    autoInit();
  }

  window.InteractionLab = {
    version: VERSION,
    init,
    initFromJson,
    initFromDom,
    destroyAll
  };
})();

