/* Demo Fade Preview (순수 JS)
  - 부모(React) → iframe: LAB_CONFIG_UPDATE
  - iframe → 부모(React): LAB_READY, LAB_ERROR
*/

(function () {
  var TARGET_SELECTOR = '[data-lab-target="fade"]';
  var target = document.querySelector(TARGET_SELECTOR);

  var lastConfig = null;
  var triggerCleanup = null;
  var seqId = 0;
  var onEnd = null;

  var clamp = function (n, min, max) {
    var v = Number(n);
    if (!Number.isFinite(v)) v = min;
    return Math.min(max, Math.max(min, v));
  };

  var normalizeConfig = function (cfg) {
    var c = cfg || {};
    var pc = c.playCount != null ? c.playCount : c.iterations;
    var playCount = 1;
    if (typeof pc === "string" && pc.trim().toLowerCase() === "infinite") {
      playCount = "infinite";
    } else {
      var n = Math.floor(Number(pc));
      playCount = Number.isFinite(n) && n >= 1 && n <= 99 ? n : 1;
    }
    var vp = c.viewport && typeof c.viewport === "object" ? c.viewport : { breakpoints: [] };
    return {
      direction:
        c.direction === "left" || c.direction === "right" || c.direction === "top" || c.direction === "bottom"
          ? c.direction
          : "bottom",
      duration: clamp(c.duration, 0, 8000),
      delay: clamp(c.delay, 0, 8000),
      playCount: playCount,
      easing: typeof c.easing === "string" && c.easing.trim() ? c.easing.trim() : "cubic-bezier(0.2, 0.8, 0.2, 1)",
      distance: Math.abs(clamp(c.distance, 0, 400)),
      opacity: clamp(c.opacity, 0, 1),
      stagger: Math.max(0, clamp(c.stagger, 0, 5000)),
      staggerFrom: c.staggerFrom === "center" || c.staggerFrom === "end" ? c.staggerFrom : "start",
      viewport: { breakpoints: Array.isArray(vp.breakpoints) ? vp.breakpoints : [] },
      trigger: c.trigger && typeof c.trigger === "object" ? c.trigger : { type: "immediate" }
    };
  };

  /** 현재 너비에 맞는 config 반환 (viewport.breakpoints 기준) */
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

  var getStaggerDelayIndex = function (index, length, from) {
    if (from === "end") return length - 1 - index;
    if (from === "center") {
      var half = (length - 1) / 2;
      return Math.abs(index - half);
    }
    return index;
  };

  var getTargets = function (config) {
    var list = Array.prototype.slice.call(document.querySelectorAll(TARGET_SELECTOR));
    if (list.length === 0) return [];
    return list;
  };

  var resolveXY = function (direction, distance) {
    var d = Number(distance);
    if (!Number.isFinite(d)) d = 0;
    d = Math.abs(d);
    if (direction === "left") return { x: -d, y: 0 };
    if (direction === "right") return { x: d, y: 0 };
    if (direction === "top") return { x: 0, y: -d };
    return { x: 0, y: d }; // bottom
  };

  var applyConfig = function (config) {
    var targets = getTargets(config);
    if (targets.length === 0) return;
    var xy = resolveXY(config.direction, config.distance);
    var len = targets.length;
    for (var i = 0; i < len; i++) {
      var el = targets[i];
      var staggerIdx = getStaggerDelayIndex(i, len, config.staggerFrom);
      var delayMs = config.delay + staggerIdx * config.stagger;
      el.style.setProperty("--lab-duration", config.duration + "ms");
      el.style.setProperty("--lab-delay", delayMs + "ms");
      el.style.setProperty("--lab-play-count", String(config.playCount));
      el.style.setProperty("--lab-easing", config.easing);
      el.style.setProperty("--lab-x", xy.x + "px");
      el.style.setProperty("--lab-y", xy.y + "px");
      el.style.setProperty("--lab-opacity", String(config.opacity));
    }
  };

  var reset = function (config) {
    var targets = getTargets(config || lastConfig);
    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      el.classList.remove("is-fade-animating");
      el.classList.add("is-fade-ready");
    }
  };

  var play = function (config) {
    var targets = getTargets(config || lastConfig);
    if (targets.length === 0) return;
    reset(config);
    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      void el.offsetWidth;
      el.classList.add("is-fade-animating");
    }
  };

  var parsePlayCount = function (v) {
    if (v === "infinite") return Infinity;
    var n = Math.floor(Number(v));
    return Number.isFinite(n) && n >= 1 && n <= 99 ? n : 1;
  };

  var playSequence = function () {
    var targets = getTargets(lastConfig);
    if (targets.length === 0 || !lastConfig) return;
    var firstEl = targets[0];

    seqId += 1;
    if (onEnd) {
      try {
        firstEl.removeEventListener("animationend", onEnd);
      } catch (e) {}
      onEnd = null;
    }

    var myId = seqId;
    var remaining = parsePlayCount(lastConfig.playCount);

    onEnd = function (e) {
      if (myId !== seqId) return;
      if (e && e.target !== firstEl) return;

      if (remaining !== Infinity) remaining -= 1;
      if (remaining === Infinity || remaining > 0) {
        play(lastConfig);
      } else {
        try {
          firstEl.removeEventListener("animationend", onEnd);
        } catch (err) {}
        onEnd = null;
      }
    };

    firstEl.addEventListener("animationend", onEnd);
    play(lastConfig);
  };

  // 직렬화 형태(trigger.scroll, trigger.clickTarget) 또는 예전 flat 형태 모두 수용 → 내부용 flat 반환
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
      try {
        triggerCleanup();
      } catch (e) {}
      triggerCleanup = null;
    }

    var targets = getTargets(config);
    if (targets.length === 0) return;
    var firstTarget = targets[0];

    var t = normalizeTrigger(config && config.trigger);
    var spacers = Array.prototype.slice.call(document.querySelectorAll(".demo-spacer"));
    for (var si = 0; si < spacers.length; si++) {
      spacers[si].style.display = t.type === "scroll" ? "" : "none";
    }
    var run = function () {
      try {
        if (lastConfig) applyConfig(lastConfig);
        playSequence();
      } catch (e) {
        // noop
      }
    };

    reset(config);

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
      var onClick = function () {
        run();
      };
      clickTarget.addEventListener("click", onClick);
      triggerCleanup = function () {
        clickTarget.removeEventListener("click", onClick);
      };
      return;
    }

    // scroll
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

    for (var oi = 0; oi < targets.length; oi++) obs.observe(targets[oi]);
    triggerCleanup = function () {
      try {
        obs.disconnect();
      } catch (e) {}
      try {
        window.removeEventListener("scroll", onScroll);
      } catch (e) {}
    };
  };

  var safePostToParent = function (msg) {
    try {
      window.parent.postMessage(msg, "*");
    } catch (e) {
      // noop
    }
  };

  var applyResolved = function () {
    if (!lastConfig) return;
    var resolved = getResolvedConfig(lastConfig, window.innerWidth || document.documentElement.clientWidth);
    applyConfig(resolved);
  };

  var handleMessage = function (e) {
    var data = e && e.data;
    if (!data || typeof data !== "object") return;
    if (data.type !== "LAB_CONFIG_UPDATE") return;

    try {
      lastConfig = normalizeConfig(data.payload);
      var resolved = getResolvedConfig(lastConfig, window.innerWidth || document.documentElement.clientWidth);
      applyConfig(resolved);
      attachTrigger(resolved);
    } catch (err) {
      safePostToParent({
        type: "LAB_ERROR",
        payload: {
          message: String(err && err.message ? err.message : err),
          stack: err && err.stack ? String(err.stack) : ""
        }
      });
    }
  };

  window.addEventListener("message", handleMessage);

  // 버튼(프리뷰 내 재생)
  var replayBtn = document.querySelector(".js-replay");
  if (replayBtn) {
    replayBtn.addEventListener("click", function () {
      try {
        if (lastConfig) {
          var resolved = getResolvedConfig(lastConfig, window.innerWidth || document.documentElement.clientWidth);
          applyConfig(resolved);
        }
        play(lastConfig);
      } catch (err) {
        safePostToParent({
          type: "LAB_ERROR",
          payload: { message: String(err), stack: err && err.stack ? String(err.stack) : "" }
        });
      }
    });
  }

  // 초기 상태 1회
  if (getTargets({}).length > 0) {
    var initial = normalizeConfig({});
    lastConfig = initial;
    var initialResolved = getResolvedConfig(initial, window.innerWidth || document.documentElement.clientWidth);
    applyConfig(initialResolved);
    attachTrigger(initialResolved);
  }

  window.addEventListener("resize", function () {
    applyResolved();
  });

  // READY
  safePostToParent({ type: "LAB_READY", payload: { demoId: "fade" } });
})();

