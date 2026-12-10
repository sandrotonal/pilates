(() => {
  "use strict";

  const TILE_COUNT = 15;
  const TILE_IMAGES = ["ball.png", "block.png", "mat.png", "ring.png", "roller.png"].map((n) => `assets/images/${n}`);
  const SEGMENTS = 48;
  const ANGLE = Math.PI * 6;
  const SHRINK = 0.94;
  const DRIFT_PER_MS = 0.001;
  const PUSH_PER_PX = 0.0043;
  const PUSH_TAU_MS = 110;
  const FRAME_CAP_MS = 40;
  const INTRO_STAGGER_MS = 1050;
  const INTRO_DURATION_MS = 820;
  const INTRO_GLIDE = 2.4;
  const SPACING = 100 / TILE_COUNT;
  const ANNO_THRESHOLDS = [0.05, 0.36, 0.66];
  const SPRING_KG = { red: 25, blue: 18, green: 12, yellow: 5 };
  const SPRING_NAMES = ["red", "blue", "green", "yellow"];
  const LAB_DEFAULTS = { red: true, blue: true, green: false, yellow: false, foot: 1, length: 50 };
  const KEY_PIXELS = new Map([["ArrowDown", 120], ["ArrowUp", -120], ["PageDown", 600], ["PageUp", -600]]);

  const WEEK = [
    { day: "Monday", short: "Mon", sessions: [["07:00", "Flow", "Mara", 2], ["09:30", "Foundations", "Ilse", 4], ["12:15", "Flow", "Nina", 1], ["18:30", "Mat", "Joos", 3]] },
    { day: "Tuesday", short: "Tue", sessions: [["07:00", "Flow", "Mara", 3], ["09:30", "Prenatal", "Ilse", 2], ["12:15", "Mat", "Nina", 5], ["18:30", "Flow", "Joos", 0]] },
    { day: "Wednesday", short: "Wed", sessions: [["07:00", "Flow", "Nina", 1], ["09:30", "Foundations", "Ilse", 3], ["12:15", "Mat", "Mara", 4], ["18:30", "Flow", "Joos", 2]] },
    { day: "Thursday", short: "Thu", sessions: [["07:00", "Mat", "Joos", 4], ["09:30", "Flow", "Mara", 2], ["12:15", "Foundations", "Ilse", 1], ["18:30", "Prenatal", "Nina", 3]] },
    { day: "Friday", short: "Fri", sessions: [["07:00", "Flow", "Mara", 2], ["09:30", "Flow", "Nina", 0], ["12:15", "Mat", "Joos", 6], ["18:30", "Foundations", "Ilse", 4]] },
    { day: "Saturday", short: "Sat", sessions: [["09:00", "Flow", "Mara", 3], ["10:30", "Foundations", "Ilse", 2], ["12:00", "Mat", "Nina", 5]] },
    { day: "Sunday", short: "Sun", sessions: [] },
  ];

  const TEACHERS = [
    {
      name: "Mara",
      fullName: "Mara van Dijk",
      role: "Founder · Reformer Flow",
      lineage: "Romana's Pilates New York, 11 years teaching",
      languages: "Dutch, English",
      focus: "Breath-led flow, spinal articulation, and unhurried tempo on medium-light springs.",
      philosophy: "Mara teaches the carriage as a conversation with gravity. She rarely cues more than three adjustments in an hour, letting you feel the shift in your own ribs and pelvis before adding load.",
    },
    {
      name: "Ilse",
      fullName: "Ilse Vermeer",
      role: "Foundations & Prenatal",
      lineage: "Polestar Rehab & Pre/Postnatal Specialist, 9 years",
      languages: "Dutch, English, German",
      focus: "Pelvic stability, trimester adaptation, and patient first-month reformer mechanics.",
      philosophy: "Ilse slows the first ten minutes down so every new student learns where the springs actually meet the core. Her prenatal classes adapt week by week without losing precision.",
    },
    {
      name: "Nina",
      fullName: "Nina Bakker",
      role: "Flow & Breathwork",
      lineage: "BASI Comprehensive, former contemporary dancer",
      languages: "Dutch, English",
      focus: "Fluid transitions, unilateral balance, and long eccentric spring control.",
      philosophy: "With a background in floor work, Nina uses light spring combinations to expose subtle asymmetries and build effortless length across the upper back and hips.",
    },
    {
      name: "Joos",
      fullName: "Joos de Vries",
      role: "Mat, Posture & Conditioning",
      lineage: "Balanced Body Master Track & Sports Osteopathy",
      languages: "Dutch, English",
      focus: "Floor control, runner & cyclist hip mechanics, and heavy-spring leg alignment.",
      philosophy: "Joos treats mat work as the purest test of the method. When you step back onto the reformer after his class, every footbar press feels quieter and more connected.",
    },
  ];

  const root = document.documentElement;
  const main = document.getElementById("main");
  const foot = document.getElementById("contact");
  const stage = document.getElementById("stage");
  const orbit = document.getElementById("orbit");
  const wordLayer = document.getElementById("word-layer");
  const wordSvg = document.getElementById("word");
  const wordText = document.getElementById("word-text");
  const label = document.getElementById("label");
  const cue = document.getElementById("cue");
  const siteHead = document.getElementById("site-head");
  const headSection = document.getElementById("head-section");
  const headProgress = document.getElementById("head-progress");
  const rail = document.getElementById("rail");
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  const menuLinks = menu ? Array.from(menu.querySelectorAll(".menu-link")) : [];
  const railLinks = rail ? Array.from(rail.querySelectorAll("a")) : [];
  const footSvg = document.getElementById("foot-word");
  const footText = document.getElementById("foot-word-text");
  const manifestoTrack = document.getElementById("manifesto-track");
  const manifestoLead = document.getElementById("manifesto-lead");
  const machineTrack = document.getElementById("machine-track");
  const machineBar = document.getElementById("machine-progress-bar");
  const annos = [1, 2, 3].map((i) => document.getElementById(`anno-${i}`)).filter(Boolean);
  const filmTrack = document.getElementById("film-track");
  const filmStrip = document.getElementById("film-strip");
  const filmBar = document.getElementById("film-bar");
  const filmCounter = document.getElementById("film-counter");
  const objectsSection = document.getElementById("objects");

  const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
  const wideFilm = matchMedia("(min-width: 861px)");
  const wideMachine = matchMedia("(min-width: 961px)");
  const narrowDays = matchMedia("(max-width: 640px)");

  const state = {
    base: 0,
    push: 0,
    introStart: 0,
    ready: false,
    heroVisible: !!stage,
    machineVisible: false,
    objectsVisible: false,
    labVisible: false,
    reduced: motionQuery.matches,
    menuOpen: false,
  };

  const lab = Object.assign({}, LAB_DEFAULTS);
  const tiles = [];
  const objects = [];
  const words = [];
  const tickers = new Map();

  let raf = 0;
  let lastFrame = 0;
  let scrollQueued = false;
  let resizeQueued = false;
  let navTimer = 0;
  let touchY = null;
  let filmSpan = 0;
  let activeDay = 0;
  let activeTeacherFilter = "";
  let selectedSession = null;
  let holds = [];
  let lastHoldId = null;
  let billing = "monthly";
  let attachedSetup = "";
  let labTiltY = -6;
  let labTargetTiltY = -6;
  let labDragging = false;
  let labDragStartX = 0;
  let labDragStartTilt = -6;
  let labGlidePhase = 0;

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const wrap = (v) => ((v % 100) + 100) % 100;

  function safeReadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* storage unavailable */
    }
  }

  function need(name, fn, on) {
    if (on) tickers.set(name, fn);
    else tickers.delete(name);
    if (tickers.size && !raf) {
      lastFrame = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }

  function frame(now) {
    const dt = Math.min(FRAME_CAP_MS, now - lastFrame);
    lastFrame = now;
    for (const fn of Array.from(tickers.values())) fn(dt, now);
    raf = tickers.size ? requestAnimationFrame(frame) : 0;
  }

  function tween(key, from, to, dur, apply) {
    const t0 = performance.now();
    need(`tween:${key}`, (dt, now) => {
      const k = clamp((now - t0) / dur, 0, 1);
      apply(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      if (k >= 1) need(`tween:${key}`, null, false);
    }, true);
  }

  /* Hero Spiral */
  function createTiles() {
    if (!orbit) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < TILE_COUNT; i++) {
      const el = document.createElement("div");
      el.className = "tile";
      const img = document.createElement("img");
      img.src = TILE_IMAGES[i % TILE_IMAGES.length];
      img.alt = "";
      img.decoding = "async";
      el.appendChild(img);
      frag.appendChild(el);
      tiles.push({ el, z: -1, scale: -1 });
    }
    orbit.appendChild(frag);
  }

  function computeLayout(w, h) {
    const isPortraitPhone = w < 820 && h > w;
    if (isPortraitPhone) {
      const radius = Math.min(w * 0.41, h * 0.28);
      const pad = Math.max(12, w * 0.04);
      return {
        w,
        h,
        cx: w * 0.5,
        cy: h * 0.37,
        rx: radius,
        ry: radius,
        tile: Math.round(clamp(w * 0.145, 48, 68)),
        padL: pad,
        padR: pad,
        labelSize: 11,
        labelLeft: pad,
        labelGap: 12,
      };
    }
    const minDim = Math.min(w / 1440, h / 900);
    const s = clamp(minDim, 0.48, 1.15);
    const radius = Math.min(390 * s, w * 0.34, h * 0.36);
    const k = Math.max(w / 1440, 0.6);
    return {
      w,
      h,
      cx: w * 0.5,
      cy: h * 0.38,
      rx: radius,
      ry: radius * 0.84,
      tile: Math.round(clamp(90 * s, 54, 104)),
      padL: 16 * k,
      padR: 26 * k,
      labelSize: clamp(18 * s, 11, 18),
      labelLeft: Math.max(18, (40 * w) / 1440),
      labelGap: Math.max(10, 12 * s),
    };
  }

  function spiralPoint(t, l) {
    const a = ANGLE * t;
    const f = 1 - SHRINK * t;
    return [l.cx + Math.cos(a) * l.rx * f, l.cy + Math.sin(a) * l.ry * f];
  }

  function spiralTangent(t, l) {
    const a = ANGLE * t;
    const f = 1 - SHRINK * t;
    return [
      l.rx * (-Math.sin(a) * ANGLE * f - Math.cos(a) * SHRINK),
      l.ry * (Math.cos(a) * ANGLE * f - Math.sin(a) * SHRINK),
    ];
  }

  function buildSpiralPath(l) {
    const h = 1 / SEGMENTS;
    const r2 = (n) => Math.round(n * 100) / 100;
    let [px, py] = spiralPoint(0, l);
    let d = `M ${r2(px)} ${r2(py)}`;
    for (let i = 0; i < SEGMENTS; i++) {
      const t0 = i * h;
      const t1 = t0 + h;
      const [qx, qy] = spiralPoint(t1, l);
      const [u0, v0] = spiralTangent(t0, l);
      const [u1, v1] = spiralTangent(t1, l);
      d += ` C ${r2(px + (u0 * h) / 3)} ${r2(py + (v0 * h) / 3)} ${r2(qx - (u1 * h) / 3)} ${r2(qy - (v1 * h) / 3)} ${r2(qx)} ${r2(qy)}`;
      px = qx;
      py = qy;
    }
    return `path("${d}")`;
  }

  function fitCropWord(svg, text, w, h, padL, padR, capRatio) {
    if (!svg || !text) return { top: 0, baseline: 0, size: 0 };
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    text.setAttribute("x", "0");
    text.setAttribute("y", "0");
    text.setAttribute("font-size", "100");
    const measured = text.getComputedTextLength();
    const target = Math.max(120, w - padL - padR);
    const natural = measured > 0 ? (100 * target) / measured : target / 3.1;
    const size = Math.min(natural, h * capRatio);
    text.setAttribute("font-size", String(size));
    const bbox = text.getBBox();
    const baseline = h - Math.max(30, 0.055 * h);
    text.setAttribute("x", String(padL - bbox.x));
    text.setAttribute("y", String(baseline));
    return { top: baseline + bbox.y, baseline, size };
  }

  function measureFilm() {
    if (!filmStrip) return;
    filmSpan = wideFilm.matches && !state.reduced ? Math.max(0, filmStrip.scrollWidth - window.innerWidth) : 0;
  }

  function applyLayout() {
    const first = !state.ready;
    const w = document.documentElement.clientWidth;

    if (stage && wordSvg && wordText && label) {
      const h = stage.clientHeight;
      const l = computeLayout(w, h);
      stage.style.setProperty("--path", buildSpiralPath(l));
      for (const t of tiles) {
        t.el.style.width = `${l.tile}px`;
        t.el.style.height = `${l.tile}px`;
      }
      const word = fitCropWord(wordSvg, wordText, l.w, l.h, l.padL, l.padR, 0.42);
      label.style.fontSize = `${l.labelSize}px`;
      label.style.left = `${l.labelLeft}px`;
      label.style.top = `${Math.max(24, word.top - l.labelGap - l.labelSize)}px`;
    }

    if (footSvg && footText) {
      const k = Math.max(w / 1440, 0.6);
      const padL = 16 * k;
      const padR = 26 * k;
      const footH = Math.round(clamp(w * 0.32, 88, 460));
      footSvg.style.height = `${footH}px`;
      fitCropWord(footSvg, footText, w, footH, padL, padR, 0.88);
    }

    measureFilm();
    if (first) {
      state.ready = true;
      state.introStart = performance.now();
      root.classList.add("ready");
    }
    if (stage && (state.reduced || (!first && !tickers.has("hero")))) paintTiles(-1);
  }

  function paintTiles(introElapsed) {
    for (let i = 0; i < tiles.length; i++) {
      const tile = tiles[i];
      const d = wrap(state.base + i * SPACING);
      let position = d;
      let alpha = Math.min(1, d / 10, (100 - d) / 10);
      let scale = 1 - 0.16 * (d / 100);
      if (introElapsed >= 0) {
        const k = clamp((introElapsed - (d / 100) * INTRO_STAGGER_MS) / INTRO_DURATION_MS, 0, 1);
        const e = Math.sin((k * Math.PI) / 2);
        position = Math.max(0, d - INTRO_GLIDE * (1 - e));
        alpha *= e;
        scale *= 0.85 + 0.15 * e;
      }
      tile.el.style.offsetDistance = `${position}%`;
      tile.el.style.opacity = String(Math.round(alpha * 1000) / 1000);
      const z = 1 + Math.floor(d / 10);
      if (tile.z !== z) {
        tile.el.style.zIndex = String(z);
        tile.z = z;
      }
      const s = Math.round(scale * 1000) / 1000;
      if (tile.scale !== s) {
        tile.el.style.scale = String(s);
        tile.scale = s;
      }
    }
  }

  function heroTick(dt, now) {
    if (!stage) return;
    state.base = wrap(state.base + DRIFT_PER_MS * dt);
    if (state.push !== 0) {
      const step = state.push * (1 - Math.exp(-dt / PUSH_TAU_MS));
      state.base = wrap(state.base + step);
      state.push -= step;
      if (Math.abs(state.push) < 0.0001) state.push = 0;
    }
    const elapsed = now - state.introStart;
    paintTiles(elapsed < INTRO_STAGGER_MS + INTRO_DURATION_MS ? elapsed : -1);
    const sy = Math.min(window.scrollY, stage.clientHeight);
    if (wordLayer) wordLayer.style.transform = `translate3d(0, ${(sy * 0.28).toFixed(1)}px, 0)`;
    if (orbit) orbit.style.transform = `translate3d(0, ${(sy * 0.12).toFixed(1)}px, 0)`;
  }

  function syncHero() {
    if (!stage) return;
    const on = !state.reduced && state.ready && state.heroVisible && !state.menuOpen;
    need("hero", heroTick, on);
    if (!on && state.ready) paintTiles(-1);
  }

  function addPush(px) {
    if (!state.reduced && state.heroVisible && !state.menuOpen && stage) state.push += px * PUSH_PER_PX;
  }

  function onWheel(e) {
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 16;
    else if (e.deltaMode === 2) dy *= window.innerHeight;
    addPush(clamp(dy, -400, 400));
  }

  function onTouchStart(e) { touchY = e.touches[0].clientY; }
  function onTouchMove(e) {
    if (touchY === null) return;
    const y = e.touches[0].clientY;
    addPush((touchY - y) * 1.6);
    touchY = y;
  }
  function onTouchEnd() { touchY = null; }

  function onKeyDown(e) {
    if (state.menuOpen) {
      if (e.key === "Escape") closeMenu();
      else if (e.key === "Tab") trapFocus(e);
      return;
    }
    const px = e.code === "Space" ? (e.shiftKey ? -600 : 600) : KEY_PIXELS.get(e.key);
    if (px !== undefined) addPush(px);
  }

  /* Manifesto Word Reveal */
  function splitWords() {
    if (!manifestoLead) return;
    const text = manifestoLead.textContent.trim().replace(/\s+/g, " ");
    manifestoLead.textContent = "";
    text.split(" ").forEach((w, i, arr) => {
      const span = document.createElement("span");
      span.className = "w";
      span.textContent = w;
      manifestoLead.appendChild(span);
      if (i < arr.length - 1) manifestoLead.appendChild(document.createTextNode(" "));
      words.push({ el: span, v: -1 });
    });
  }

  /* Machine Zone Focus */
  function setMachineZone(zone) {
    for (const a of annos) a.classList.toggle("on", a.dataset.zone === zone);
    for (const pin of document.querySelectorAll(".zone-pin")) {
      pin.classList.toggle("active", pin.dataset.zone === zone);
    }
  }

  function initMachine() {
    if (!annos.length) return;
    setMachineZone("carriage");
    for (const a of annos) {
      a.addEventListener("click", () => setMachineZone(a.dataset.zone));
      a.addEventListener("mouseenter", () => setMachineZone(a.dataset.zone));
    }
  }

  function updateScroll() {
    scrollQueued = false;
    const vh = window.innerHeight;
    const sy = window.scrollY;
    const docH = Math.max(1, document.documentElement.scrollHeight - vh);
    if (headProgress) headProgress.style.transform = `scaleX(${clamp(sy / docH, 0, 1).toFixed(4)})`;
    if (state.reduced) return;

    if (manifestoTrack && words.length) {
      const mr = manifestoTrack.getBoundingClientRect();
      if (mr.bottom > -vh && mr.top < vh * 2) {
        const total = mr.height - vh;
        const p = total > 0 ? clamp(-mr.top / total, 0, 1) : 1;
        const n = words.length;
        for (let i = 0; i < n; i++) {
          const v = clamp(p * (n + 6) - i, 0, 1);
          const o = Math.round((0.58 + 0.42 * v) * 100) / 100;
          if (words[i].v !== o) {
            words[i].el.style.opacity = String(o);
            words[i].v = o;
          }
        }
      }
    }

    if (machineTrack && state.machineVisible && wideMachine.matches) {
      const r = machineTrack.getBoundingClientRect();
      const total = r.height - vh;
      const p = total > 0 ? clamp(-r.top / total, 0, 1) : 1;
      if (machineBar) machineBar.style.transform = `scaleY(${p.toFixed(3)})`;
      const activeIdx = p >= ANNO_THRESHOLDS[2] ? 2 : p >= ANNO_THRESHOLDS[1] ? 1 : 0;
      const targetZone = annos[activeIdx]?.dataset.zone;
      if (targetZone) setMachineZone(targetZone);
    }

    if (filmTrack && filmStrip && filmSpan > 0) {
      const r = filmTrack.getBoundingClientRect();
      const total = r.height - vh;
      const p = total > 0 ? clamp(-r.top / total, 0, 1) : 1;
      filmStrip.style.transform = `translate3d(${(-p * filmSpan).toFixed(1)}px, 0, 0)`;
      if (filmBar) filmBar.style.transform = `scaleX(${p.toFixed(3)})`;
      const idx = Math.min(4, Math.floor(p * 4) + 1);
      const txt = `0${idx} / 04`;
      if (filmCounter && filmCounter.textContent !== txt) filmCounter.textContent = txt;
    }
  }

  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(updateScroll);
  }

  /* Interactive Machine Lab */
  function formatSetupSummary(cfg) {
    const chosen = SPRING_NAMES.filter((k) => cfg[k]);
    const names = chosen.map((k) => k[0].toUpperCase() + k.slice(1));
    const list = names.length > 1
      ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1].toLowerCase()}`
      : names[0];
    const labelStr = chosen.length === 4 ? "All four springs" : `${list} ${chosen.length === 1 ? "spring" : "springs"}`;
    const bars = ["low", "mid", "high"][cfg.foot];
    return {
      chosen,
      bars,
      kg: chosen.reduce((sum, k) => sum + SPRING_KG[k], 0),
      note: chosen.length === 0
        ? "No springs selected — add at least one before you begin."
        : `${labelStr}, ${bars} footbar, ${cfg.length} minutes.`,
    };
  }

  function labTick(dt) {
    const k = 1 - Math.exp(-dt / 120);
    labTiltY += (labTargetTiltY - labTiltY) * k;
    const rig = document.getElementById("lab-rig");
    if (rig) rig.style.transform = `rotateY(${labTiltY.toFixed(2)}deg) rotateX(${(Math.abs(labTiltY) * 0.14).toFixed(2)}deg)`;

    const angleEl = document.getElementById("lab-angle");
    if (angleEl) angleEl.textContent = `${Math.round(labTiltY)}°`;

    labGlidePhase += dt * 0.0011;
    const wave = (Math.sin(labGlidePhase) + 1) * 0.5;
    const carriageEl = document.getElementById("lab-glide-carriage");
    const cueEl = document.getElementById("lab-breath-cue");
    if (carriageEl) carriageEl.style.left = `${(wave * 78).toFixed(1)}%`;
    if (cueEl) cueEl.textContent = Math.cos(labGlidePhase) >= 0 ? "Inhale press" : "Exhale return";
  }

  function labSync() {
    const info = formatSetupSummary(lab);
    safeWriteStorage("pilates-lab-setup", lab);

    const springCount = document.getElementById("spring-count");
    if (springCount) springCount.textContent = `${info.chosen.length} of 4`;

    for (const b of document.querySelectorAll(".spring")) {
      b.setAttribute("aria-pressed", String(!!lab[b.dataset.spring]));
    }
    for (const b of document.querySelectorAll("#seg-footbar button")) {
      b.setAttribute("aria-pressed", String(Number(b.dataset.foot) === lab.foot));
    }
    for (const b of document.querySelectorAll("#seg-length button")) {
      b.setAttribute("aria-pressed", String(Number(b.dataset.len) === lab.length));
    }
    for (const h of document.querySelectorAll(".hud-spring")) {
      h.classList.toggle("on", !!lab[h.dataset.spring]);
    }
    const hudFoot = document.getElementById("hud-footbar");
    if (hudFoot) hudFoot.dataset.foot = String(lab.foot);

    const tensionReadout = document.getElementById("lab-tension-readout");
    if (tensionReadout) {
      const barNames = ["Low bar", "Mid bar", "High bar"];
      tensionReadout.textContent = `${info.kg} kg tension · ${barNames[lab.foot]}`;
    }

    const labNote = document.getElementById("lab-note");
    if (labNote) labNote.textContent = info.note;

    const labCta = document.getElementById("lab-cta");
    if (labCta) {
      const body = `Springs: ${info.chosen.join(", ") || "none"} (${info.kg} kg). Footbar: ${info.bars}. Session: ${lab.length} minutes.`;
      labCta.href = `mailto:hello@pilates.studio?subject=${encodeURIComponent("Reformer setup")}&body=${encodeURIComponent(body)}`;
    }
  }

  function initLab() {
    const labEl = document.getElementById("lab");
    if (!labEl) return;

    const saved = safeReadStorage("pilates-lab-setup", null);
    if (saved && typeof saved === "object") {
      for (const k of SPRING_NAMES) if (typeof saved[k] === "boolean") lab[k] = saved[k];
      if ([0, 1, 2].includes(saved.foot)) lab.foot = saved.foot;
      if ([25, 50, 75].includes(saved.length)) lab.length = saved.length;
    }

    for (const b of document.querySelectorAll(".spring")) {
      b.addEventListener("click", () => {
        lab[b.dataset.spring] = !lab[b.dataset.spring];
        labSync();
      });
    }
    for (const b of document.querySelectorAll("#seg-footbar button")) {
      b.addEventListener("click", () => {
        lab.foot = Number(b.dataset.foot);
        labSync();
      });
    }
    for (const b of document.querySelectorAll("#seg-length button")) {
      b.addEventListener("click", () => {
        lab.length = Number(b.dataset.len);
        labSync();
      });
    }

    const resetBtn = document.getElementById("lab-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        Object.assign(lab, LAB_DEFAULTS);
        labTargetTiltY = -6;
        labSync();
      });
    }

    const applyBtn = document.getElementById("lab-apply");
    if (applyBtn) {
      applyBtn.addEventListener("click", () => {
        const info = formatSetupSummary(lab);
        attachedSetup = info.note;
        renderSetupBadge();
      });
    }

    const labStage = document.getElementById("lab-stage");
    if (labStage) {
      labStage.addEventListener("pointerdown", (e) => {
        if (state.reduced) return;
        labDragging = true;
        labDragStartX = e.clientX;
        labDragStartTilt = labTargetTiltY;
        labStage.classList.add("dragging");
        labStage.setPointerCapture(e.pointerId);
      });
      labStage.addEventListener("pointermove", (e) => {
        if (!labDragging || state.reduced) return;
        labTargetTiltY = clamp(labDragStartTilt + (e.clientX - labDragStartX) * 0.14, -22, 22);
      });
      const stopDrag = () => {
        labDragging = false;
        labStage.classList.remove("dragging");
      };
      labStage.addEventListener("pointerup", stopDrag);
      labStage.addEventListener("pointercancel", stopDrag);
    }

    labSync();
  }

  /* Booking & Schedule */
  function cleanText(value, max) {
    if (typeof value !== "string") return "";
    return value.replace(/[<>\u0000-\u001F]/g, "").trim().slice(0, max);
  }

  function isHoldId(id) {
    return typeof id === "string" && /^[0-6]-\d{2}:\d{2}$/.test(id);
  }

  function node(tag, attrs, kids) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === "className") el.className = v;
        else if (k === "text") el.textContent = v;
        else if (k === "styleTone") el.style.setProperty("--tone", v);
        else el.setAttribute(k, v === true ? "" : String(v));
      }
    }
    if (kids) for (const child of kids) if (child) el.appendChild(child);
    return el;
  }

  function sessionId(dayIdx, time) { return `${dayIdx}-${time}`; }

  function baseSpots(dayIdx, time) {
    const s = WEEK[dayIdx].sessions.find((x) => x[0] === time);
    return s ? s[3] : 0;
  }

  function spotsLeft(dayIdx, time) {
    const id = sessionId(dayIdx, time);
    return Math.max(0, baseSpots(dayIdx, time) - holds.filter((h) => h.id === id && !h.waitlist).length);
  }

  function loadHolds() {
    const parsed = safeReadStorage("pilates-holds", []);
    if (!Array.isArray(parsed)) {
      holds = [];
      return;
    }
    holds = parsed.map((h) => {
      if (!h || typeof h !== "object" || !isHoldId(h.id)) return null;
      const person = cleanText(h.person, 80);
      const email = cleanText(h.email, 120);
      const day = cleanText(h.day, 16);
      const time = cleanText(h.time, 8);
      const name = cleanText(h.name, 32);
      const uid = cleanText(h.uid, 64);
      const setup = cleanText(h.setup || "", 120);
      if (!person || !uid) return null;
      return { uid, id: h.id, day, time, name, person, email, setup, waitlist: !!h.waitlist };
    }).filter(Boolean);
  }

  function saveHolds() {
    safeWriteStorage("pilates-holds", holds);
  }

  function renderSetupBadge() {
    const badge = document.getElementById("book-setup-badge");
    const text = document.getElementById("book-setup-text");
    if (!badge || !text) return;
    badge.hidden = !attachedSetup;
    if (attachedSetup) text.textContent = `Setup attached: ${attachedSetup}`;
  }

  function renderTeacherFilter() {
    const box = document.getElementById("teacher-filter");
    const lbl = document.getElementById("teacher-filter-label");
    if (!box || !lbl) return;
    box.hidden = !activeTeacherFilter;
    if (activeTeacherFilter) lbl.textContent = `Showing ${activeTeacherFilter}'s classes`;
  }

  function renderDays() {
    const wrapEl = document.getElementById("days");
    if (!wrapEl) return;
    wrapEl.textContent = "";
    const compact = narrowDays.matches;
    WEEK.forEach((d, i) => {
      const b = document.createElement("button");
      b.className = "day-tab";
      b.type = "button";
      b.role = "tab";
      b.id = `tab-${i}`;
      b.setAttribute("aria-selected", String(i === activeDay));
      b.setAttribute("aria-controls", "sessions");
      b.tabIndex = i === activeDay ? 0 : -1;
      b.textContent = compact ? d.short : d.day;
      b.setAttribute("aria-label", d.day);
      b.addEventListener("click", () => selectDay(i));
      b.addEventListener("keydown", (e) => {
        const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        selectDay((activeDay + dir + WEEK.length) % WEEK.length);
        const targetTab = document.getElementById(`tab-${activeDay}`);
        if (targetTab) targetTab.focus();
      });
      wrapEl.appendChild(b);
    });
  }

  function selectDay(i) {
    activeDay = i;
    for (const b of document.querySelectorAll(".day-tab")) {
      const on = Number(b.id.split("-")[1]) === i;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
    }
    renderSessions();
  }

  function renderSessions() {
    const host = document.getElementById("sessions");
    if (!host) return;
    host.setAttribute("aria-labelledby", `tab-${activeDay}`);
    host.textContent = "";
    const day = WEEK[activeDay];
    const items = activeTeacherFilter
      ? day.sessions.filter((s) => s[2].toLowerCase() === activeTeacherFilter.toLowerCase())
      : day.sessions;

    if (!items.length) {
      const p = document.createElement("p");
      p.className = "rest-line";
      p.textContent = activeTeacherFilter
        ? `No classes with ${activeTeacherFilter} on ${day.day}. Choose another day or show all teachers.`
        : "Sunday — the studio rests. Private sessions by arrangement.";
      host.appendChild(p);
      return;
    }

    items.forEach(([time, name, teacher]) => {
      const id = sessionId(activeDay, time);
      const left = spotsLeft(activeDay, time);
      const b = document.createElement("button");
      b.type = "button";
      b.className = "sess";
      b.setAttribute("aria-pressed", String(selectedSession === id));
      const tone = left === 0 ? "var(--danger)" : left === 1 ? "var(--warn)" : "var(--ok)";
      b.append(
        node("span", { className: "sess-time", text: time }),
        node("span", null, [
          node("span", { className: "sess-name", text: name }),
          node("span", { className: "sess-teacher", text: `with ${teacher}` }),
        ]),
        node("span", { className: "sess-spots", styleTone: tone }, [
          node("i", { "aria-hidden": "true" }),
          document.createTextNode(left === 0 ? "Waitlist" : `${left} spot${left > 1 ? "s" : ""}`),
        ]),
      );
      b.addEventListener("click", () => {
        selectedSession = id;
        renderSessions();
        renderBooking();
      });
      host.appendChild(b);
    });
  }

  function findSelected() {
    if (!selectedSession) return null;
    const [d, time] = selectedSession.split("-");
    const dayIdx = Number(d);
    const s = WEEK[dayIdx] && WEEK[dayIdx].sessions.find((x) => x[0] === time);
    if (!s) return null;
    return {
      id: selectedSession,
      dayIdx,
      time,
      name: s[1],
      teacher: s[2],
      day: WEEK[dayIdx].day,
      left: spotsLeft(dayIdx, time),
    };
  }

  function renderBooking() {
    const summary = document.getElementById("book-summary");
    const form = document.getElementById("book-form");
    const submitBtn = document.getElementById("book-submit");
    if (!summary || !form || !submitBtn) return;

    const sel = findSelected();
    if (!sel) {
      summary.textContent = "Select a session to hold a spot.";
      form.classList.remove("open");
      return;
    }
    const already = holds.some((h) => h.id === sel.id);
    summary.replaceChildren(
      node("b", { text: `${sel.day} ${sel.time} — ${sel.name}` }),
      document.createTextNode(`with ${sel.teacher} · ${sel.left === 0 ? "waitlist only" : `${sel.left} spot${sel.left > 1 ? "s" : ""} left`}${already ? " · already held by you" : ""}`),
    );
    form.classList.toggle("open", !already);
    submitBtn.firstChild.nodeValue = sel.left === 0 ? "Join the waitlist" : "Hold my spot";
  }

  function renderHolds() {
    const host = document.getElementById("holds");
    if (!host) return;
    host.textContent = "";
    host.hidden = holds.length === 0;
    if (!holds.length) return;
    const head = document.createElement("p");
    head.className = "micro";
    head.style.padding = "13px 0";
    head.textContent = `Your holds — ${holds.length}`;
    host.appendChild(head);
    holds.forEach((h) => {
      const row = document.createElement("div");
      row.className = "hold";
      const subText = `${h.waitlist ? "Waitlist" : "Held 20 min"} · ${h.person}${h.setup ? " · custom springs" : ""}`;
      row.appendChild(node("p", { text: `${h.day} ${h.time} — ${h.name}` }, [
        node("span", { text: subText }),
      ]));
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Release";
      btn.addEventListener("click", () => removeHold(h.uid));
      row.appendChild(btn);
      host.appendChild(row);
    });
  }

  function removeHold(uid) {
    holds = holds.filter((h) => h.uid !== uid);
    saveHolds();
    renderSessions();
    renderBooking();
    renderHolds();
  }

  function showStatus(text, warn) {
    const box = document.getElementById("book-status");
    const txt = document.getElementById("book-status-text");
    if (!box || !txt) return;
    box.hidden = false;
    box.classList.toggle("warn", !!warn);
    txt.textContent = text;
  }

  function initBooking() {
    const form = document.getElementById("book-form");
    if (!form) return;

    try {
      const params = new URLSearchParams(window.location.search);
      const tParam = cleanText(params.get("teacher") || "", 24);
      if (tParam && TEACHERS.some((t) => t.name.toLowerCase() === tParam.toLowerCase())) {
        activeTeacherFilter = tParam;
      }
    } catch (err) {
      /* ignore malformed query */
    }

    loadHolds();
    renderDays();
    renderTeacherFilter();
    renderSetupBadge();
    renderSessions();
    renderBooking();
    renderHolds();

    const clearTeacherBtn = document.getElementById("teacher-filter-clear");
    if (clearTeacherBtn) {
      clearTeacherBtn.addEventListener("click", () => {
        activeTeacherFilter = "";
        renderTeacherFilter();
        renderSessions();
      });
    }

    const clearSetupBtn = document.getElementById("book-setup-clear");
    if (clearSetupBtn) {
      clearSetupBtn.addEventListener("click", () => {
        attachedSetup = "";
        renderSetupBadge();
      });
    }

    const nameInput = document.getElementById("book-name");
    const emailInput = document.getElementById("book-email");
    const errName = document.getElementById("err-name");
    const errEmail = document.getElementById("err-email");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const sel = findSelected();
      if (!sel) return;
      const person = nameInput.value.trim();
      const email = emailInput.value.trim();
      let ok = true;
      if (person.length < 2) {
        errName.textContent = "Please enter your name.";
        nameInput.setAttribute("aria-invalid", "true");
        ok = false;
      } else {
        errName.textContent = "";
        nameInput.removeAttribute("aria-invalid");
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        errEmail.textContent = "Enter a valid email so we can confirm.";
        emailInput.setAttribute("aria-invalid", "true");
        ok = false;
      } else {
        errEmail.textContent = "";
        emailInput.removeAttribute("aria-invalid");
      }
      if (!ok) return;

      const uid = `${sel.id}-${Date.now()}`;
      const waitlist = sel.left === 0;
      holds.push({
        uid,
        id: sel.id,
        day: sel.day,
        time: sel.time,
        name: sel.name,
        person,
        email,
        setup: attachedSetup,
        waitlist,
      });
      lastHoldId = uid;
      saveHolds();
      nameInput.value = "";
      emailInput.value = "";
      renderSessions();
      renderBooking();
      renderHolds();
      showStatus(
        waitlist
          ? `You are on the waitlist for ${sel.day} ${sel.time}. We will write the moment a spot opens.`
          : `Held for 20 minutes: ${sel.day} ${sel.time}, ${sel.name}. Confirmation sent to ${email}.`,
        waitlist,
      );
    });

    const undoBtn = document.getElementById("book-undo");
    if (undoBtn) {
      undoBtn.addEventListener("click", () => {
        if (!lastHoldId) return;
        removeHold(lastHoldId);
        lastHoldId = null;
        const box = document.getElementById("book-status");
        if (box) box.hidden = true;
      });
    }
  }

  /* Billing Toggle */
  function initBilling() {
    const segs = document.querySelectorAll("#seg-billing button");
    if (!segs.length) return;
    for (const b of segs) {
      b.addEventListener("click", () => {
        billing = b.dataset.billing;
        for (const o of segs) o.setAttribute("aria-pressed", String(o.dataset.billing === billing));
        for (const el of document.querySelectorAll(".tier-price")) {
          const to = Number(el.dataset[billing]);
          const from = Number(el.textContent.replace(/[^\d]/g, "")) || to;
          if (state.reduced) {
            el.textContent = `€${to}`;
            continue;
          }
          tween(`price-${el.dataset.monthly}-${el.dataset.pack}`, from, to, 540, (v) => {
            el.textContent = `€${Math.round(v)}`;
          });
        }
        for (const el of document.querySelectorAll(".tier-unit")) {
          el.textContent = billing === "monthly" ? el.dataset.unitMonthly : el.dataset.unitPack;
        }
        for (const el of document.querySelectorAll(".tier-desc[data-desc-monthly]")) {
          el.textContent = billing === "monthly" ? el.dataset.descMonthly : el.dataset.descPack;
        }
      });
    }
  }

  /* Live Studio Clock */
  function initClock() {
    const stateEl = document.getElementById("studio-state");
    const stateText = document.getElementById("studio-state-text");
    const clock = document.getElementById("studio-clock");
    if (!stateEl || !stateText || !clock) return;

    const tick = () => {
      let parts;
      try {
        parts = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/Amsterdam",
          weekday: "short",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).formatToParts(new Date());
      } catch (err) {
        const d = new Date();
        parts = [
          { type: "weekday", value: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()] },
          { type: "hour", value: String(d.getHours()).padStart(2, "0") },
          { type: "minute", value: String(d.getMinutes()).padStart(2, "0") },
        ];
      }
      const get = (t) => (parts.find((p) => p.type === t) || {}).value || "";
      const wd = get("weekday");
      const hour = Number(get("hour"));
      const minute = Number(get("minute"));
      clock.textContent = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      const table = { Mon: [7, 21], Tue: [7, 21], Wed: [7, 21], Thu: [7, 21], Fri: [7, 21], Sat: [9, 14], Sun: null };
      const win = table[wd];
      const mins = hour * 60 + minute;
      const open = !!win && mins >= win[0] * 60 && mins < win[1] * 60;
      stateEl.classList.toggle("closed", !open);
      stateText.textContent = open ? `Open · closes ${String(win[1]).padStart(2, "0")}:00` : "Closed · by appointment";
    };
    tick();
    setInterval(tick, 30000);
  }

  /* Studio Objects Parallax & 3D Tilt */
  function initObjects() {
    for (const fig of document.querySelectorAll(".object")) {
      const o = {
        fig,
        par: fig.querySelector(".object-parallax"),
        tilt: fig.querySelector(".object-tilt"),
        speed: parseFloat(fig.dataset.speed) || 0.06,
        tx: 0,
        ty: 0,
        cx: 0,
        cy: 0,
      };
      fig.addEventListener("pointermove", (e) => {
        if (state.reduced || e.pointerType === "touch") return;
        const r = fig.getBoundingClientRect();
        o.tx = -(((e.clientY - r.top) / r.height) * 2 - 1) * 7;
        o.ty = (((e.clientX - r.left) / r.width) * 2 - 1) * 9;
      });
      fig.addEventListener("pointerleave", () => { o.tx = 0; o.ty = 0; });
      objects.push(o);
    }
  }

  function objectsTick(dt) {
    const vh = window.innerHeight;
    const k = 1 - Math.exp(-dt / 110);
    for (const o of objects) {
      const r = o.fig.getBoundingClientRect();
      const ty = clamp(-(r.top + r.height / 2 - vh / 2) * o.speed, -26, 26);
      o.par.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
      o.cx += (o.tx - o.cx) * k;
      o.cy += (o.ty - o.cy) * k;
      o.tilt.style.transform = `rotateX(${o.cx.toFixed(2)}deg) rotateY(${o.cy.toFixed(2)}deg)`;
    }
  }

  /* Nav Observers & Menu */
  function setActiveNav(id, text) {
    for (const link of menuLinks) link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    for (const link of railLinks) {
      const on = link.dataset.rail === id;
      link.classList.toggle("active", on);
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    if (!headSection || headSection.textContent === text) return;
    headSection.textContent = text;
    headSection.classList.remove("swap");
    void headSection.offsetWidth;
    headSection.classList.add("swap");
  }

  function initObservers() {
    if (stage) {
      const heroIO = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          state.heroVisible = entry.isIntersecting;
          const past = entry.intersectionRatio < 0.35;
          if (siteHead) siteHead.classList.toggle("show", past);
          if (rail) rail.classList.toggle("show", past);
          if (cue) cue.classList.toggle("gone", entry.intersectionRatio < 0.98);
          syncHero();
        }
      }, { threshold: [0, 0.35, 0.98] });
      heroIO.observe(stage);
    }

    if (machineTrack) {
      const machineIO = new IntersectionObserver((entries) => {
        state.machineVisible = entries[0].isIntersecting;
        onScroll();
      }, { rootMargin: "15% 0px" });
      machineIO.observe(machineTrack);
    }

    const labSection = document.getElementById("lab");
    if (labSection) {
      const labIO = new IntersectionObserver((entries) => {
        state.labVisible = entries[0].isIntersecting;
        need("lab", labTick, !state.reduced && state.labVisible);
      }, { rootMargin: "15% 0px" });
      labIO.observe(labSection);
    }

    if (objectsSection && objects.length) {
      const objectsIO = new IntersectionObserver((entries) => {
        state.objectsVisible = entries[0].isIntersecting;
        need("objects", objectsTick, !state.reduced && state.objectsVisible);
      }, { rootMargin: "12% 0px" });
      objectsIO.observe(objectsSection);
    }

    const navTargets = document.querySelectorAll("[data-nav]");
    if (navTargets.length) {
      const navIO = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          clearTimeout(navTimer);
          navTimer = setTimeout(() => setActiveNav(el.id, el.dataset.nav || ""), 60);
        }
      }, { rootMargin: "-45% 0px -50% 0px" });
      for (const el of navTargets) navIO.observe(el);
    }
  }

  function trapFocus(e) {
    if (!menu || !burger) return;
    const list = [burger, ...menu.querySelectorAll("a")];
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function setPageInert(on) {
    const targets = [main, foot, rail, document.querySelector(".skip"), document.querySelector(".brand")].filter(Boolean);
    for (const el of targets) {
      if (on) el.setAttribute("inert", "");
      else el.removeAttribute("inert");
    }
  }

  function openMenu() {
    if (!menu || !burger) return;
    state.menuOpen = true;
    root.classList.add("menu-open");
    burger.setAttribute("aria-expanded", "true");
    setPageInert(true);
    syncHero();
    const target = menu.querySelector(".menu-link.active") || menu.querySelector(".menu-link");
    if (target) target.focus({ preventScroll: true });
  }

  function closeMenu() {
    if (!state.menuOpen || !burger) return;
    state.menuOpen = false;
    root.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", "false");
    setPageInert(false);
    syncHero();
    burger.focus({ preventScroll: true });
  }

  function initMenu() {
    if (!burger || !menu) return;
    burger.addEventListener("click", () => (state.menuOpen ? closeMenu() : openMenu()));
    for (const link of menu.querySelectorAll("a")) {
      link.addEventListener("click", () => closeMenu());
    }
  }

  function initAccordion() {
    for (const head of document.querySelectorAll(".row-head")) {
      head.addEventListener("click", () => {
        const row = head.closest(".row");
        head.setAttribute("aria-expanded", String(row.classList.toggle("open")));
      });
    }
  }

  function initReveals() {
    for (const group of document.querySelectorAll("[data-stagger]")) {
      Array.from(group.children).forEach((child, i) => child.style.setProperty("--rd", `${Math.min(i * 0.06, 0.3)}s`));
    }
    for (const el of document.querySelectorAll('[data-reveal="lines"]')) {
      el.querySelectorAll(".line > span").forEach((span, i) => span.style.setProperty("--ld", `${i * 0.09}s`));
    }
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    for (const el of document.querySelectorAll("[data-reveal], .rule")) io.observe(el);
  }

  /* Subpages: Teachers */
  function initTeachersPage() {
    const roster = document.getElementById("teacher-roster");
    if (!roster) return;

    const selectTeacher = (idx) => {
      const t = TEACHERS[idx];
      if (!t) return;
      for (const btn of roster.querySelectorAll(".roster-btn")) {
        btn.setAttribute("aria-selected", String(Number(btn.dataset.idx) === idx));
      }
      document.getElementById("t-name").textContent = t.fullName;
      document.getElementById("t-role").textContent = t.role;
      document.getElementById("t-bio").textContent = t.philosophy;
      document.getElementById("t-lineage").textContent = t.lineage;
      document.getElementById("t-focus").textContent = t.focus;
      document.getElementById("t-lang").textContent = t.languages;
      const cta = document.getElementById("t-schedule-link");
      cta.href = `index.html?teacher=${encodeURIComponent(t.name)}#schedule`;
      cta.firstChild.nodeValue = `View ${t.name}'s weekly classes`;

      const slots = [];
      WEEK.forEach((d) => {
        d.sessions.forEach(([time, cls, teacher]) => {
          if (teacher === t.name) slots.push(`${d.short} ${time} · ${cls}`);
        });
      });
      document.getElementById("t-slots").textContent = slots.join(" / ");
    };

    roster.querySelectorAll(".roster-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectTeacher(Number(btn.dataset.idx)));
    });
    selectTeacher(0);
  }

  /* Subpages: First Visit */
  function initFirstVisitPage() {
    const tabs = document.querySelectorAll(".timeline-tab");
    const panels = document.querySelectorAll("[data-step-panel]");
    if (tabs.length && panels.length) {
      const pick = (step) => {
        tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.step === step)));
        panels.forEach((p) => { p.hidden = p.dataset.stepPanel !== step; });
      };
      tabs.forEach((t) => t.addEventListener("click", () => pick(t.dataset.step)));
      pick("0");
    }

    const checks = document.querySelectorAll(".checklist-item");
    if (checks.length) {
      const saved = safeReadStorage("pilates-visit-checks", {});
      checks.forEach((btn) => {
        const key = btn.dataset.check;
        const on = !!saved[key];
        btn.setAttribute("aria-checked", String(on));
        btn.addEventListener("click", () => {
          const next = btn.getAttribute("aria-checked") !== "true";
          btn.setAttribute("aria-checked", String(next));
          saved[key] = next;
          safeWriteStorage("pilates-visit-checks", saved);
        });
      });
    }
  }

  /* Subpages: Private 1:1 */
  function initPrivatePage() {
    const pills = document.querySelectorAll(".focus-pill");
    const form = document.getElementById("private-form");
    if (!pills.length && !form) return;

    const guide = {
      alignment: {
        title: "Post-rehab & spinal alignment",
        springs: "Yellow + Blue (23 kg) moving toward balanced Red + Blue",
        teacher: "Ilse Vermeer or Joos de Vries",
        note: "Focused on unilateral stability, pelvic neutrality, and rebuilding confidence after injury or long desk hours.",
      },
      sport: {
        title: "Athletic balance & rotation",
        springs: "Red + Blue + Green (55 kg) for lower-body work, light spring core",
        teacher: "Joos de Vries or Nina Bakker",
        note: "Targeted hip mobility, posterior chain resilience, and eccentric control for runners, cyclists, and swimmers.",
      },
      prenatal: {
        title: "Prenatal & postpartum recovery",
        springs: "Blue + Yellow (23 kg) with wedge & bolster support",
        teacher: "Ilse Vermeer",
        note: "Trimester-specific sequencing with gentle rib-cage breathing and pelvic floor coordination.",
      },
      technique: {
        title: "Foundational reformer craft",
        springs: "Red + Blue (43 kg) baseline",
        teacher: "Mara van Dijk or Nina Bakker",
        note: "An unhurried hour to refine carriage silence, footbar grounding, and breath pacing before joining group flow.",
      },
    };

    const setFocus = (key) => {
      const item = guide[key];
      if (!item) return;
      pills.forEach((p) => p.setAttribute("aria-pressed", String(p.dataset.focus === key)));
      document.getElementById("pf-title").textContent = item.title;
      document.getElementById("pf-springs").textContent = item.springs;
      document.getElementById("pf-teacher").textContent = item.teacher;
      document.getElementById("pf-note").textContent = item.note;
      const hiddenFocus = document.getElementById("priv-focus-input");
      if (hiddenFocus) hiddenFocus.value = item.title;
    };

    pills.forEach((p) => p.addEventListener("click", () => setFocus(p.dataset.focus)));
    setFocus("alignment");

    const saved = safeReadStorage("pilates-lab-setup", null);
    const setupNote = document.getElementById("priv-saved-setup");
    if (saved && setupNote) {
      const info = formatSetupSummary(saved);
      setupNote.hidden = false;
      setupNote.textContent = `Your saved studio setup will be attached: ${info.note}`;
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameEl = document.getElementById("priv-name");
        const emailEl = document.getElementById("priv-email");
        const errName = document.getElementById("priv-err-name");
        const errEmail = document.getElementById("priv-err-email");
        const person = nameEl.value.trim();
        const email = emailEl.value.trim();
        let ok = true;
        if (person.length < 2) {
          errName.textContent = "Please enter your name.";
          nameEl.setAttribute("aria-invalid", "true");
          ok = false;
        } else {
          errName.textContent = "";
          nameEl.removeAttribute("aria-invalid");
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
          errEmail.textContent = "Enter a valid email address.";
          emailEl.setAttribute("aria-invalid", "true");
          ok = false;
        } else {
          errEmail.textContent = "";
          emailEl.removeAttribute("aria-invalid");
        }
        if (!ok) return;
        const focusVal = document.getElementById("priv-focus-input")?.value || "Private 1:1";
        const status = document.getElementById("priv-status");
        const statusText = document.getElementById("priv-status-text");
        if (status && statusText) {
          status.hidden = false;
          statusText.textContent = `Request noted for ${person} (${focusVal}). We will reply to ${email} within the day with two open times.`;
        }
        form.reset();
      });
    }
  }

  function onResize() {
    if (resizeQueued || !state.ready) return;
    resizeQueued = true;
    requestAnimationFrame(() => {
      resizeQueued = false;
      applyLayout();
      renderDays();
      onScroll();
    });
  }

  function onMotionChange() {
    state.reduced = motionQuery.matches;
    if (state.ready) {
      if (!state.reduced) state.introStart = performance.now() - (INTRO_STAGGER_MS + INTRO_DURATION_MS);
      syncHero();
      need("objects", objectsTick, !state.reduced && state.objectsVisible);
      need("lab", labTick, !state.reduced && state.labVisible);
      if (state.reduced) {
        if (wordLayer) wordLayer.style.transform = "";
        if (orbit) orbit.style.transform = "";
        if (filmStrip) filmStrip.style.transform = "";
        for (const o of objects) {
          o.par.style.transform = "";
          o.tilt.style.transform = "";
          o.tx = o.ty = o.cx = o.cy = 0;
        }
        for (const w of words) {
          w.el.style.opacity = "1";
          w.v = 1;
        }
      }
      measureFilm();
      onScroll();
    }
  }

  function boot() {
    if (state.ready) return;
    applyLayout();
    syncHero();
    onScroll();
  }

  function init() {
    root.classList.add("js");
    createTiles();
    splitWords();
    initMachine();
    initObjects();
    initAccordion();
    initReveals();
    initMenu();
    initLab();
    initBooking();
    initBilling();
    initClock();
    initTeachersPage();
    initFirstVisitPage();
    initPrivatePage();
    initObservers();

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    if (stage) {
      stage.addEventListener("touchstart", onTouchStart, { passive: true });
      stage.addEventListener("touchmove", onTouchMove, { passive: true });
      stage.addEventListener("touchend", onTouchEnd, { passive: true });
      stage.addEventListener("touchcancel", onTouchEnd, { passive: true });
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", onMotionChange);
    wideFilm.addEventListener("change", () => { measureFilm(); onScroll(); });
    narrowDays.addEventListener("change", renderDays);

    const css = document.getElementById("font-css");
    const cssReady = new Promise((resolve) => {
      if (!css || css.sheet) resolve();
      else {
        css.addEventListener("load", resolve, { once: true });
        css.addEventListener("error", resolve, { once: true });
      }
    });
    const fonts = cssReady.then(() => Promise.all([
      document.fonts.load('600 100px "Hanken Grotesk"'),
      document.fonts.load('400 16px "Hanken Grotesk"'),
      document.fonts.load('500 12px "Hanken Grotesk"'),
    ]).catch(() => {}));
    Promise.race([fonts, new Promise((r) => setTimeout(r, 1400))]).then(boot);
    fonts.then(() => {
      if (state.ready) {
        applyLayout();
        onScroll();
      }
    });
  }

  init();
})();
