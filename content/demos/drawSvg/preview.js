/* Demo Draw SVG Preview (SVG Artista 스타일 스트로크 애니메이션)
   - LAB_CONFIG_UPDATE 수신 → path 길이 설정 후 재생
   - LAB_READY / LAB_ERROR 응답
*/

(function () {
  var TARGET_SELECTOR = '[data-lab-target="drawSvg"] .svg-draw-path';
  var lastConfig = null;
  var triggerCleanup = null;

  var clamp = function (n, min, max) {
    var v = Number(n);
    if (!Number.isFinite(v)) v = min;
    return Math.min(max, Math.max(min, v));
  };

  var getStaggerDelayIndex = function (index, length, from) {
    if (from === "end") return length - 1 - index;
    if (from === "center") {
      var half = (length - 1) / 2;
      return Math.abs(index - half);
    }
    return index;
  };

  var getPaths = function () {
    return Array.prototype.slice.call(document.querySelectorAll(TARGET_SELECTOR));
  };

  var normalizeConfig = function (cfg) {
    var c = cfg || {};
    var vp = c.viewport && typeof c.viewport === "object" ? c.viewport : { breakpoints: [] };
    return {
      duration: clamp(c.duration, 0, 8000),
      delay: clamp(c.delay, 0, 8000),
      easing: typeof c.easing === "string" && c.easing.trim() ? c.easing.trim() : "cubic-bezier(0.2, 0.8, 0.2, 1)",
      stagger: Math.max(0, clamp(c.stagger, 0, 5000)),
      staggerFrom: c.staggerFrom === "center" || c.staggerFrom === "end" ? c.staggerFrom : "start",
      viewport: { breakpoints: Array.isArray(vp.breakpoints) ? vp.breakpoints : [] },
      trigger: c.trigger && typeof c.trigger === "object" ? c.trigger : { type: "immediate" }
    };
  };

  var getResolvedConfig = function (config, width) {
    if (!config) return config;
    var breakpoints = (config.viewport && config.viewport.breakpoints) || [];
    if (!breakpoints.length) return config;
    var w = Number(width);
    if (!Number.isFinite(w)) return config;
    var matched = breakpoints.find(function (b) {
      return b && Number(b.maxWidth) >= 0 && w <= Number(b.maxWidth);
    });
    if (!matched || !matched.vars || typeof matched.vars !== "object") return config;
    return Object.assign({}, config, matched.vars);
  };

  var applyConfig = function (config) {
    var paths = getPaths();
    if (paths.length === 0) return;
    var len = paths.length;
    for (var i = 0; i < len; i++) {
      var path = paths[i];
      var length = path.getTotalLength ? path.getTotalLength() : 500;
      var staggerIdx = getStaggerDelayIndex(i, len, config.staggerFrom);
      var delayMs = config.delay + staggerIdx * config.stagger;
      path.style.setProperty("--lab-path-length", String(length));
      path.style.setProperty("--lab-duration", config.duration + "ms");
      path.style.setProperty("--lab-delay", delayMs + "ms");
      path.style.setProperty("--lab-easing", config.easing);
    }
  };

  var reset = function () {
    getPaths().forEach(function (path) {
      path.classList.remove("is-draw-animating");
      path.classList.add("is-draw-ready");
    });
  };

  var play = function () {
    var paths = getPaths();
    if (paths.length === 0) return;
    reset();
    paths.forEach(function (path) {
      void path.offsetWidth;
      path.classList.remove("is-draw-ready");
      path.classList.add("is-draw-animating");
    });
  };

  var normalizeTrigger = function (trigger) {
    var t = trigger && typeof trigger === "object" ? trigger : {};
    var scroll = t.scroll && typeof t.scroll === "object" ? t.scroll : {};
    var type = t.type === "scroll" || t.type === "click" || t.type === "immediate" ? t.type : "immediate";
    var scrollDirection = scroll.direction === "down" || scroll.direction === "up" || scroll.direction === "both"
      ? scroll.direction
      : (t.scrollDirection === "down" || t.scrollDirection === "up" || t.scrollDirection === "both" ? t.scrollDirection : "both");
    var scrollVisibleRatio = typeof scroll.visibleRatio === "number" ? scroll.visibleRatio
      : (typeof t.scrollVisibleRatio === "number" ? t.scrollVisibleRatio : (typeof t.threshold === "number" ? t.threshold : 0.2));
    var scrollEntryMargin = typeof scroll.entryMargin === "string" ? scroll.entryMargin
      : (typeof t.scrollEntryMargin === "string" ? t.scrollEntryMargin : (typeof t.rootMargin === "string" ? t.rootMargin : "0px 0px -10% 0px"));
    var playOnce = scroll.playOnce !== undefined ? !!scroll.playOnce : (t.playOnce !== undefined ? !!t.playOnce : (t.once !== false));
    var clickSelector = typeof t.clickTarget === "string" ? t.clickTarget : (typeof t.clickSelector === "string" ? t.clickSelector : (typeof t.selector === "string" ? t.selector : ""));
    return {
      type: type,
      playOnce: playOnce,
      scrollDirection: scrollDirection,
      scrollVisibleRatio: scrollVisibleRatio,
      scrollEntryMargin: scrollEntryMargin,
      clickSelector: clickSelector
    };
  };

  var attachTrigger = function (config) {
    if (triggerCleanup) {
      try { triggerCleanup(); } catch (e) {}
      triggerCleanup = null;
    }

    var paths = getPaths();
    if (paths.length === 0) return;
    var container = document.querySelector('[data-lab-target="drawSvg"]');
    var firstTarget = container || paths[0];

    var t = normalizeTrigger(config && config.trigger);
    var spacers = Array.prototype.slice.call(document.querySelectorAll(".demo-spacer"));
    spacers.forEach(function (s) { s.style.display = t.type === "scroll" ? "" : "none"; });

    var run = function () {
      try {
        if (lastConfig) applyConfig(lastConfig);
        play();
      } catch (e) {}
    };

    reset();

    if (t.type === "immediate") {
      run();
      triggerCleanup = function () {};
      return;
    }

    if (t.type === "click") {
      var clickTarget = null;
      try {
        clickTarget = t.clickSelector ? document.querySelector(t.clickSelector) : firstTarget;
      } catch (e) {}
      if (!clickTarget) {
        run();
        triggerCleanup = function () {};
        return;
      }
      clickTarget.addEventListener("click", run);
      triggerCleanup = function () { clickTarget.removeEventListener("click", run); };
      return;
    }

    if (!("IntersectionObserver" in window)) {
      run();
      triggerCleanup = function () {};
      return;
    }

    var lastY = window.scrollY || 0;
    var dir = "both";
    var onScroll = function () {
      var y = window.scrollY || 0;
      dir = y > lastY ? "down" : y < lastY ? "up" : dir;
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    var inView = false;
    var obs = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < (entries || []).length; i++) {
          var ent = entries[i];
          if (!ent || !ent.isIntersecting) {
            inView = false;
            continue;
          }
          if (inView) continue;
          if (t.scrollDirection !== "both" && dir !== t.scrollDirection) continue;
          inView = true;
          run();
          if (t.playOnce) obs.unobserve(ent.target);
        }
      },
      { root: null, rootMargin: t.scrollEntryMargin, threshold: t.scrollVisibleRatio }
    );
    if (container) obs.observe(container);
    triggerCleanup = function () {
      try { obs.disconnect(); } catch (e) {}
      try { window.removeEventListener("scroll", onScroll); } catch (e) {}
    };
  };

  var applyResolved = function () {
    if (!lastConfig) return;
    var resolved = getResolvedConfig(lastConfig, window.innerWidth || document.documentElement.clientWidth);
    applyConfig(resolved);
  };

  var safePost = function (msg) {
    try { window.parent.postMessage(msg, "*"); } catch (e) {}
  };

  window.addEventListener("message", function (e) {
    var data = e && e.data;
    if (!data || typeof data !== "object" || data.type !== "LAB_CONFIG_UPDATE") return;
    try {
      lastConfig = normalizeConfig(data.payload);
      var resolved = getResolvedConfig(lastConfig, window.innerWidth || document.documentElement.clientWidth);
      applyConfig(resolved);
      attachTrigger(resolved);
    } catch (err) {
      safePost({ type: "LAB_ERROR", payload: { message: String(err && err.message ? err.message : err), stack: err && err.stack ? String(err.stack) : "" } });
    }
  });

  var replayBtn = document.querySelector(".js-replay");
  if (replayBtn) {
    replayBtn.addEventListener("click", function () {
      try {
        if (lastConfig) applyResolved();
        play();
      } catch (err) {
        safePost({ type: "LAB_ERROR", payload: { message: String(err), stack: err && err.stack ? String(err.stack) : "" } });
      }
    });
  }

  if (getPaths().length > 0) {
    var initial = normalizeConfig({});
    lastConfig = initial;
    var initialResolved = getResolvedConfig(initial, window.innerWidth || document.documentElement.clientWidth);
    applyConfig(initialResolved);
    attachTrigger(initialResolved);
  }

  window.addEventListener("resize", applyResolved);
  safePost({ type: "LAB_READY", payload: { demoId: "drawSvg" } });
})();
