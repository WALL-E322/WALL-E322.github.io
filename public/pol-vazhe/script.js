/* ══════════════════════════════════════
   MOBILE NAV
══════════════════════════════════════ */
function setupMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const nav    = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "باز کردن منو");
    document.body.classList.remove("nav-open");
  };
  const open = () => {
    nav.classList.add("is-open");
    toggle.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "بستن منو");
    document.body.classList.add("nav-open");
  };

  toggle.addEventListener("click", () =>
    nav.classList.contains("is-open") ? close() : open()
  );
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      close(); toggle.focus();
    }
  });
  document.addEventListener("click", e => {
    if (!nav.classList.contains("is-open")) return;
    if (!nav.contains(e.target) && !toggle.contains(e.target)) close();
  });
  window.matchMedia("(min-width: 921px)").addEventListener("change", e => {
    if (e.matches) close();
  });
}

/* ══════════════════════════════════════
   FLOATING HERO TILES
══════════════════════════════════════ */
function setupHeroTiles() {
  const container = document.querySelector(".hero");
  if (!container) return;

  const chars = "پلواژهرستمخانشیردیوبرفکوه".split("");
  const count = window.innerWidth < 640 ? 0 : 14;

  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "htile";
    el.textContent = chars[i % chars.length];

    const size  = 42 + Math.random() * 30;
    const x     = 4  + Math.random() * 92;
    const y     = 4  + Math.random() * 88;
    const dur   = 5  + Math.random() * 7;
    const delay = -(Math.random() * dur);          // start mid-cycle
    const tilt  = (Math.random() * 30 - 15) + "deg";

    el.style.cssText = `
      width: ${size}px;
      left: ${x}%;
      top:  ${y}%;
      font-size: ${size * 0.44}px;
      --dur:   ${dur}s;
      --delay: ${delay}s;
      --tilt:  ${tilt};
    `;
    container.appendChild(el);
  }
}

/* ══════════════════════════════════════
   SCROLL-REVEAL
══════════════════════════════════════ */
function setupReveal() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    // Make everything visible immediately
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("is-visible"));
    return;
  }

  const targets = document.querySelectorAll(
    ".hero-stats div, .proof-grid article, .demo-levels, .demo-play, .feature-phone, .feature-copy, " +
    ".step-list li, .wide-shot, .khaan-strip figure, .mode-panel, " +
    ".tag-list span, .screenshot-card, .about-maker-card, .contact-card, .download-card, " +
    ".bridge-word, .bridge-step"
  );

  // Stagger siblings within the same parent
  const seen = new Map();
  targets.forEach(el => {
    if (el.classList.contains("no-reveal")) return;
    el.classList.add("reveal");
    const key = el.parentElement;
    const idx = (seen.get(key) ?? -1) + 1;
    seen.set(key, idx);
    el.style.setProperty("--reveal-delay", `${idx * 80}ms`);
  });

  // Section-level reveals
  document.querySelectorAll(
    ".section-copy, .section-heading, .journey-copy, .contact-inner > div:first-child, .download-inner > div:first-child, " +
    ".bridge-signature-label, .bridge-signature-caption"
  ).forEach(el => {
    if (!el.classList.contains("no-reveal")) el.classList.add("reveal");
  });

  const io = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    }),
    { threshold: 0.12, rootMargin: "0px 0px -44px 0px" }
  );

  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

/* ══════════════════════════════════════
   HERO PARALLAX
══════════════════════════════════════ */
function setupHeroParallax() {
  const bg = document.querySelector(".hero-bg");
  const hero = document.querySelector(".hero");
  if (!bg || !hero) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let ticking = false;
  const update = () => {
    const rect = hero.getBoundingClientRect();
    const progress = Math.min(Math.max(1 - rect.bottom / (rect.height + window.innerHeight), 0), 1);
    const shift = progress * 46;
    bg.style.transform = `scale(1.12) translateY(${shift}px)`;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}

/* ══════════════════════════════════════
   ACTIVE NAV HIGHLIGHT
══════════════════════════════════════ */
function setupActiveNav() {
  const sections = ["demo", "gameplay", "journey", "daily", "screenshots", "contact", "download"]
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const links = document.querySelectorAll(".nav-links a[href^='#']");

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const id = e.target.id;
        links.forEach(a => {
          const active = a.getAttribute("href") === `#${id}`;
          a.style.color  = active ? "var(--gold)"  : "";
          a.setAttribute("aria-current", active ? "true" : "false");
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach(s => io.observe(s));
}

/* ══════════════════════════════════════
   PLAYABLE WORD DEMO
══════════════════════════════════════ */
function setupWordDemo() {
  const board = document.querySelector("[data-demo-board]");
  if (!board) return;

  const els = {
    levelList: board.querySelector("[data-demo-levels]"),
    progress: board.querySelector("[data-demo-progress]"),
    number: board.querySelector("[data-demo-number]"),
    par: board.querySelector("[data-demo-par]"),
    moves: board.querySelector("[data-demo-moves]"),
    start: board.querySelector("[data-demo-start]"),
    currentText: board.querySelector("[data-demo-current-text]"),
    routeCurrent: board.querySelector("[data-demo-route-current]"),
    current: board.querySelector("[data-demo-current]"),
    target: board.querySelector("[data-demo-target]"),
    keyboard: board.querySelector("[data-demo-keyboard]"),
    deleteZone: board.querySelector("[data-demo-delete-zone]"),
    feedback: board.querySelector("[data-demo-feedback]"),
    win: board.querySelector("[data-demo-win]"),
    winTitle: board.querySelector("[data-demo-win-title]"),
    winCopy: board.querySelector("[data-demo-win-copy]"),
    winPath: board.querySelector("[data-demo-win-path]"),
    message: board.querySelector("[data-demo-message]"),
    history: board.querySelector("[data-demo-history]"),
    solution: board.querySelector("[data-demo-solution]"),
    answer: board.querySelector("[data-demo-answer]"),
    answerToggle: board.querySelector("[data-demo-solution-toggle]"),
    answerClose: board.querySelector("[data-demo-answer-close]"),
    undo: board.querySelector("[data-demo-undo]"),
    reset: board.querySelector("[data-demo-reset]")
  };

  let levels = [];
  let vocabulary = new Set();
  let activeIndex = 0;
  let history = [];
  let selectedPosition = null;
  let advanceTimer = 0;
  let feedbackTimer = 0;
  let winTimer = 0;
  let audioContext = null;
  const pointerDrag = {
    pending: null,
    active: null,
    target: null,
    ghost: null,
    suppressClick: false
  };
  const completed = new Set();
  const keyboardRows = [
    ["ج", "ح", "خ", "ه", "ع", "غ", "ف", "ق", "ث", "ص", "ض"],
    ["گ", "ک", "م", "ن", "ت", "ا", "ل", "ب", "ی", "س", "ش"],
    ["چ", "و", "پ", "د", "ذ", "ر", "ز", "ژ", "ط", "ظ"]
  ];

  const toPersianNumber = value =>
    String(value).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

  const normalizeWord = value =>
    value
      .trim()
      .replace(/\s+/g, "")
      .replace(/ي/g, "ی")
      .replace(/ك/g, "ک");

  const setMessage = (text, kind = "") => {
    els.message.textContent = text;
    els.message.classList.toggle("is-error", kind === "error");
    els.message.classList.toggle("is-success", kind === "success");
  };

  const replayAnimation = (element, className) => {
    if (!element) return;
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
  };

  const playSuccessSound = () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    try {
      audioContext ||= new AudioContext();
      if (audioContext.state === "suspended") audioContext.resume();
      const startedAt = audioContext.currentTime;

      [523.25, 659.25].forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, startedAt + index * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.025, startedAt + 0.025 + index * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.0001, startedAt + 0.22 + index * 0.055);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start(startedAt + index * 0.055);
        oscillator.stop(startedAt + 0.24 + index * 0.055);
      });
    } catch {
      // Audio feedback is optional; visual feedback remains available.
    }
  };

  const showInvalidMove = () => {
    replayAnimation(els.current, "is-invalid");
    board.querySelector(".demo-play")?.classList.remove("is-valid-move");
  };

  const showValidMove = action => {
    els.current.classList.remove("is-invalid");
    replayAnimation(els.current, "is-valid");
    replayAnimation(els.routeCurrent, "is-updated");
    replayAnimation(els.moves, "is-updated");

    const tiles = [...els.current.querySelectorAll("[data-letter-index]")];
    const changedIndex = action.type === "remove"
      ? Math.min(action.position, tiles.length - 1)
      : action.position;
    replayAnimation(tiles[Math.max(0, changedIndex)], "is-new");
    replayAnimation(els.history.lastElementChild, "is-new");
    playSuccessSound();
  };

  const showFeedbackPopup = (text, kind = "success") => {
    window.clearTimeout(feedbackTimer);
    els.feedback.textContent = text;
    els.feedback.classList.remove("is-visible", "is-error");
    void els.feedback.offsetWidth;
    els.feedback.classList.toggle("is-error", kind === "error");
    els.feedback.classList.add("is-visible");
    feedbackTimer = window.setTimeout(() => {
      els.feedback.classList.remove("is-visible", "is-error");
    }, 1350);
  };

  const hideWinModal = () => {
    els.win.classList.remove("is-visible");
    els.win.setAttribute("aria-hidden", "true");
  };

  const hideAnswerModal = () => {
    if (!els.answer) return;
    els.answer.classList.remove("is-visible");
    els.answer.setAttribute("aria-hidden", "true");
  };

  const showAnswerModal = () => {
    if (!els.answer) return;
    els.answer.classList.add("is-visible");
    els.answer.setAttribute("aria-hidden", "false");
    els.answerClose?.focus();
  };

  const showWinModal = (isFinal = false) => {
    window.clearTimeout(winTimer);
    const moveCount = Math.max(0, history.length - 1);
    const displayDuration = Math.min(5200, 2800 + history.length * 180);

    els.winTitle.textContent = isFinal ? "همه پل‌ها را ساختی!" : "پل واژه را ساختی!";
    els.winCopy.textContent = `توانستی این پل را با ${toPersianNumber(moveCount)} حرکت بسازی.`;
    els.winPath.innerHTML = history.map((word, index) => (
      `${index > 0 ? '<i aria-hidden="true">←</i>' : ""}<span>${word}</span>`
    )).join("");
    els.win.classList.add("is-visible");
    els.win.setAttribute("aria-hidden", "false");
    winTimer = window.setTimeout(hideWinModal, displayDuration);
    return displayDuration;
  };

  const renderLevelList = () => {
    els.levelList.innerHTML = levels.map((level, index) => {
      const complete = completed.has(index);
      const active = index === activeIndex;
      return `
        <button type="button" class="demo-level-button${active ? " is-active" : ""}${complete ? " is-complete" : ""}" data-demo-level="${index}">
          <span class="demo-level-index">${complete ? "✓" : toPersianNumber(index + 1)}</span>
          <span class="demo-level-title">${level.start} ← ${level.end}</span>
          <span class="demo-level-par">${toPersianNumber(level.par)} حرکت</span>
        </button>
      `;
    }).join("");

    els.levelList.querySelectorAll("[data-demo-level]").forEach(button => {
      button.addEventListener("click", () => {
        loadLevel(Number(button.dataset.demoLevel));
      });
    });

    els.progress.textContent = `${toPersianNumber(completed.size)} از ${toPersianNumber(levels.length)}`;
  };

  const renderHistory = () => {
    const target = levels[activeIndex]?.end;
    els.history.innerHTML = history.map(word => (
      `<span class="demo-chip${word === target ? " is-target" : ""}">${word}</span>`
    )).join("");
  };

  const renderSolution = () => {
    const path = levels[activeIndex]?.path || [];
    els.solution.innerHTML = path.map((word, index) => (
      `<span class="demo-solution-chip${index === 0 ? " is-start" : ""}${index === path.length - 1 ? " is-end" : ""}">${word}</span>`
    )).join("");
  };

  const dragPayload = event => {
    try {
      return JSON.parse(event.dataTransfer.getData("application/json"));
    } catch {
      return null;
    }
  };

  const allowDrop = event => {
    event.preventDefault();
    event.currentTarget.classList.add("is-drag-over");
  };

  const clearDropState = event => {
    event.currentTarget.classList.remove("is-drag-over");
  };

  const setGapHint = active => {
    els.current.classList.toggle("is-insert-ready", active);
  };

  const clearPointerTarget = () => {
    if (pointerDrag.target) {
      pointerDrag.target.classList.remove("is-drag-over");
      pointerDrag.target = null;
    }
  };

  const removeDragGhost = () => {
    pointerDrag.ghost?.remove();
    pointerDrag.ghost = null;
  };

  const moveDragGhost = (x, y) => {
    if (!pointerDrag.ghost) return;
    pointerDrag.ghost.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  };

  const createDragGhost = (label, x, y) => {
    removeDragGhost();
    const ghost = document.createElement("div");
    ghost.className = "demo-drag-ghost";
    ghost.textContent = label;
    document.body.appendChild(ghost);
    pointerDrag.ghost = ghost;
    moveDragGhost(x, y);
  };

  const pointerTargetFor = (payload, x, y) => {
    const element = document.elementFromPoint(x, y);
    if (!element) return null;

    if (payload.type === "key") {
      const gap = element.closest("[data-gap]");
      if (gap && els.current.contains(gap)) {
        return { element: gap, action: { type: "add", position: Number(gap.dataset.gap), letter: payload.letter } };
      }

      const letterTile = element.closest("[data-letter-index]");
      if (letterTile && els.current.contains(letterTile)) {
        return { element: letterTile, action: { type: "replace", position: Number(letterTile.dataset.letterIndex), letter: payload.letter } };
      }
    }

    if (payload.type === "word") {
      const deleteTarget = element.closest("[data-demo-delete-zone], [data-demo-keyboard]");
      if (deleteTarget && board.contains(deleteTarget)) {
        return { element: deleteTarget, action: { type: "remove", position: payload.position } };
      }
    }

    return null;
  };

  const updatePointerDrag = event => {
    const pending = pointerDrag.pending;
    if (!pending || event.pointerId !== pending.pointerId) return;

    const moved = Math.hypot(event.clientX - pending.startX, event.clientY - pending.startY);
    if (!pointerDrag.active && moved < 7) return;

    event.preventDefault();

    if (!pointerDrag.active) {
      pointerDrag.active = pending.payload;
      createDragGhost(pending.label, event.clientX, event.clientY);
      if (pending.payload.type === "key") setGapHint(true);
    }

    moveDragGhost(event.clientX, event.clientY);
    clearPointerTarget();
    const target = pointerTargetFor(pointerDrag.active, event.clientX, event.clientY);
    if (target) {
      target.element.classList.add("is-drag-over");
      pointerDrag.target = target.element;
    }
  };

  const endPointerDrag = event => {
    const pending = pointerDrag.pending;
    if (!pending || event.pointerId !== pending.pointerId) return;

    document.removeEventListener("pointermove", updatePointerDrag);
    document.removeEventListener("pointerup", endPointerDrag);
    document.removeEventListener("pointercancel", cancelPointerDrag);

    if (pointerDrag.active) {
      event.preventDefault();
      pointerDrag.suppressClick = true;
      window.setTimeout(() => {
        pointerDrag.suppressClick = false;
      }, 80);
      const target = pointerTargetFor(pointerDrag.active, event.clientX, event.clientY);
      if (target) applyAction(target.action);
    }

    pointerDrag.pending = null;
    pointerDrag.active = null;
    clearPointerTarget();
    setGapHint(false);
    removeDragGhost();
  };

  function cancelPointerDrag() {
    document.removeEventListener("pointermove", updatePointerDrag);
    document.removeEventListener("pointerup", endPointerDrag);
    document.removeEventListener("pointercancel", cancelPointerDrag);
    pointerDrag.pending = null;
    pointerDrag.active = null;
    clearPointerTarget();
    setGapHint(false);
    removeDragGhost();
  }

  const beginPointerDrag = (event, payload, label) => {
    if (event.pointerType === "mouse") return;
    pointerDrag.pending = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      payload,
      label
    };
    document.addEventListener("pointermove", updatePointerDrag, { passive: false });
    document.addEventListener("pointerup", endPointerDrag);
    document.addEventListener("pointercancel", cancelPointerDrag);
  };

  const candidateFor = action => {
    const current = history[history.length - 1];
    const letters = [...current];

    if (action.type === "replace") {
      if (action.position < 0 || action.position >= letters.length) return current;
      letters[action.position] = action.letter;
      return letters.join("");
    }

    if (action.type === "add") {
      letters.splice(action.position, 0, action.letter);
      return letters.join("");
    }

    if (action.type === "remove") {
      if (action.position < 0 || action.position >= letters.length) return current;
      letters.splice(action.position, 1);
      return letters.join("");
    }

    return current;
  };

  const applyAction = action => {
    const current = history[history.length - 1];
    const candidate = normalizeWord(candidateFor(action));

    if (candidate === current) {
      setMessage("این حرکت تغییری در واژه ایجاد نکرد.", "error");
      showFeedbackPopup("حرکت بی‌اثر", "error");
      showInvalidMove();
      return;
    }
    if (!vocabulary.has(candidate)) {
      setMessage("واژه ساخته‌شده در فرهنگ آزمایشی پذیرفته نشده است.", "error");
      showFeedbackPopup(`واژه نامعتبر: ${candidate}`, "error");
      showInvalidMove();
      return;
    }

    history.push(candidate);
    selectedPosition = null;
    renderBoard();
    showValidMove(action);
    showFeedbackPopup(`واژه درست: ${candidate}`);

    if (candidate === levels[activeIndex].end) {
      completeLevel();
    } else {
      setMessage("حرکت پذیرفته شد.");
    }
  };

  const selectPosition = position => {
    selectedPosition = selectedPosition === position ? null : position;
    renderCurrentWord();
    if (selectedPosition === null) {
      setMessage("برای جایگزینی، روی یک حرف واژه بزن و سپس یک حرف صفحه کلید را انتخاب کن.");
    } else {
      setMessage("حالا یک حرف از صفحه کلید را بزن تا جایگزین شود.");
    }
  };

  const renderCurrentWord = () => {
    const current = history[history.length - 1] || "";
    const letters = [...current];
    const isWin = current === levels[activeIndex]?.end;
    const parts = [];

    for (let index = 0; index <= letters.length; index++) {
      parts.push(`<button type="button" class="demo-gap" data-gap="${index}" aria-label="افزودن حرف در جایگاه ${toPersianNumber(index + 1)}"></button>`);
      if (index < letters.length) {
        const selected = selectedPosition === index ? " is-selected" : "";
        parts.push(`
          <button type="button" class="demo-letter${selected}" draggable="${!isWin}" data-letter-index="${index}" aria-label="حرف ${letters[index]}">
            ${letters[index]}
          </button>
        `);
      }
    }

    els.current.innerHTML = parts.join("");

    els.current.addEventListener("dragenter", event => {
      const payload = dragPayload(event);
      if (payload?.type === "key") setGapHint(true);
    });
    els.current.addEventListener("dragover", event => {
      const payload = dragPayload(event);
      if (payload?.type === "key") {
        event.preventDefault();
        setGapHint(true);
      }
    });
    els.current.addEventListener("dragleave", event => {
      if (!els.current.contains(event.relatedTarget)) setGapHint(false);
    });
    els.current.addEventListener("drop", () => setGapHint(false));

    els.current.querySelectorAll("[data-letter-index]").forEach(tile => {
      const position = Number(tile.dataset.letterIndex);
      tile.addEventListener("click", () => {
        if (pointerDrag.suppressClick) return;
        if (!isWin) selectPosition(position);
      });
      tile.addEventListener("dragstart", event => {
        event.dataTransfer.setData("application/json", JSON.stringify({ type: "word", position }));
      });
      tile.addEventListener("pointerdown", event => {
        beginPointerDrag(event, { type: "word", position }, tile.textContent.trim());
      });
      tile.addEventListener("dragover", allowDrop);
      tile.addEventListener("dragleave", clearDropState);
      tile.addEventListener("drop", event => {
        event.preventDefault();
        clearDropState(event);
        const payload = dragPayload(event);
        if (payload?.type === "key") {
          setGapHint(false);
          applyAction({ type: "replace", position, letter: payload.letter });
        }
      });
    });

    els.current.querySelectorAll("[data-gap]").forEach(gap => {
      const position = Number(gap.dataset.gap);
      gap.addEventListener("dragover", allowDrop);
      gap.addEventListener("dragleave", clearDropState);
      gap.addEventListener("drop", event => {
        event.preventDefault();
        clearDropState(event);
        const payload = dragPayload(event);
        if (payload?.type === "key") {
          setGapHint(false);
          applyAction({ type: "add", position, letter: payload.letter });
        }
      });
      gap.addEventListener("click", () => {
        setMessage("برای افزودن، یک حرف صفحه کلید را بگیر و در این جایگاه رها کن.");
      });
    });
  };

  const renderKeyboard = () => {
    els.keyboard.innerHTML = keyboardRows.map(row => (
      `<div class="demo-keyboard-row">${row.map(letter => (
        `<button type="button" class="demo-key" draggable="true" data-key="${letter}" aria-label="حرف ${letter}">${letter}</button>`
      )).join("")}</div>`
    )).join("");

    els.keyboard.querySelectorAll("[data-key]").forEach(key => {
      const letter = key.dataset.key;
      key.addEventListener("click", () => {
        if (pointerDrag.suppressClick) return;
        if (selectedPosition === null) {
          setMessage("برای جایگزینی، اول روی یکی از حرف‌های واژه بزن.");
          return;
        }
        applyAction({ type: "replace", position: selectedPosition, letter });
      });
      key.addEventListener("dragstart", event => {
        event.dataTransfer.setData("application/json", JSON.stringify({ type: "key", letter }));
      });
      key.addEventListener("pointerdown", event => {
        beginPointerDrag(event, { type: "key", letter }, letter);
      });
    });
  };

  const renderBoard = () => {
    const level = levels[activeIndex];
    const current = history[history.length - 1] || level.start;
    const isWin = current === level.end;

    els.number.textContent = `مرحله ${toPersianNumber(activeIndex + 1)}`;
    els.par.textContent = `بهترین مسیر: ${toPersianNumber(level.par)} حرکت`;
    els.moves.textContent = toPersianNumber(Math.max(0, history.length - 1));
    els.start.textContent = level.start;
    els.currentText.textContent = current;
    els.target.textContent = level.end;
    els.undo.disabled = history.length <= 1 || isWin;
    els.deleteZone.classList.toggle("is-disabled", isWin);
    renderCurrentWord();
    renderHistory();
    renderSolution();
    renderLevelList();
  };

  const loadLevel = index => {
    window.clearTimeout(advanceTimer);
    window.clearTimeout(winTimer);
    hideWinModal();
    hideAnswerModal();
    activeIndex = index;
    history = [levels[activeIndex].start];
    selectedPosition = null;
    els.current.classList.remove("is-valid", "is-invalid");
    renderBoard();
    setMessage("حرف صفحه کلید را بکش و روی واژه رها کن؛ یا برای جایگزینی روی حرف واژه و سپس حرف صفحه کلید بزن.");
  };

  const completeLevel = () => {
    completed.add(activeIndex);
    renderBoard();

    if (completed.size === levels.length) {
      setMessage("همه مرحله‌های آزمایشی تمام شد. نسخه کامل در بازار و مایکت آماده نصب است.", "success");
      showWinModal(true);
      return;
    }

    const nextIndex = levels.findIndex((_, index) => !completed.has(index));
    setMessage("مرحله کامل شد. مرحله بعدی آماده است.", "success");
    const winDisplayDuration = showWinModal();
    window.clearTimeout(advanceTimer);
    advanceTimer = window.setTimeout(() => loadLevel(nextIndex), winDisplayDuration + 100);
  };

  const resetLevel = () => {
    loadLevel(activeIndex);
  };

  const undoMove = () => {
    if (history.length <= 1) return;
    history.pop();
    selectedPosition = null;
    renderBoard();
    setMessage("یک حرکت برگشت.");
  };

  const directionalFocus = event => {
    const directions = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1]
    };
    const direction = directions[event.key];
    const active = document.activeElement;
    if (!direction || !active || !board.contains(active)) return false;

    const group = active.closest(".demo-keyboard, .demo-current-word, .demo-level-list, .demo-controls") || board;
    const candidates = [...group.querySelectorAll("button:not(:disabled)")]
      .filter(element => element !== active && element.offsetParent !== null);
    const origin = active.getBoundingClientRect();
    const originX = origin.left + origin.width / 2;
    const originY = origin.top + origin.height / 2;

    const closest = candidates.map(element => {
      const rect = element.getBoundingClientRect();
      const deltaX = rect.left + rect.width / 2 - originX;
      const deltaY = rect.top + rect.height / 2 - originY;
      const primary = direction[0] ? deltaX * direction[0] : deltaY * direction[1];
      const secondary = direction[0] ? Math.abs(deltaY) : Math.abs(deltaX);
      return { element, primary, score: primary + secondary * 2.2 };
    }).filter(candidate => candidate.primary > 2)
      .sort((a, b) => a.score - b.score)[0];

    if (!closest) return false;
    event.preventDefault();
    closest.element.focus();
    return true;
  };

  const handleGameKeyboard = event => {
    if (event.key === "Escape") {
      hideAnswerModal();
      if (selectedPosition !== null) {
        selectedPosition = null;
        renderCurrentWord();
      }
      return;
    }

    if (els.answer?.classList.contains("is-visible")) return;
    if (directionalFocus(event)) return;

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z") {
      event.preventDefault();
      undoMove();
      return;
    }

    if ((event.key === "Backspace" || event.key === "Delete") && selectedPosition !== null) {
      event.preventDefault();
      applyAction({ type: "remove", position: selectedPosition });
      return;
    }

    if (event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
    const letter = normalizeWord(event.key);
    const matchingKey = [...els.keyboard.querySelectorAll("[data-key]")]
      .find(key => key.dataset.key === letter);
    if (!matchingKey) return;

    event.preventDefault();
    replayAnimation(matchingKey, "is-pressed");
    if (selectedPosition === null) {
      matchingKey.focus();
      setMessage("برای جایگزینی، اول یکی از حرف‌های واژه را انتخاب کن.");
      return;
    }
    applyAction({ type: "replace", position: selectedPosition, letter });
  };

  const activateDemo = (loadedLevels, loadedWords) => {
    levels = loadedLevels;
    vocabulary = new Set(loadedWords.map(normalizeWord));
    els.reset.addEventListener("click", resetLevel);
    els.undo.addEventListener("click", undoMove);
    els.answerToggle?.addEventListener("click", showAnswerModal);
    els.answerClose?.addEventListener("click", hideAnswerModal);
    els.answer?.addEventListener("click", event => {
      if (event.target === els.answer) hideAnswerModal();
    });
    document.addEventListener("keydown", handleGameKeyboard);
    els.deleteZone.addEventListener("dragover", allowDrop);
    els.deleteZone.addEventListener("dragleave", clearDropState);
    els.deleteZone.addEventListener("drop", event => {
      event.preventDefault();
      clearDropState(event);
      const payload = dragPayload(event);
      if (payload?.type === "word") {
        applyAction({ type: "remove", position: payload.position });
      }
    });
    els.keyboard.addEventListener("dragover", allowDrop);
    els.keyboard.addEventListener("dragleave", clearDropState);
    els.keyboard.addEventListener("drop", event => {
      const payload = dragPayload(event);
      if (payload?.type !== "word") return;
      event.preventDefault();
      clearDropState(event);
      applyAction({ type: "remove", position: payload.position });
    });
    renderKeyboard();
    loadLevel(0);
  };

  if (window.POLVAZHE_DEMO_DATA?.levels?.length && window.POLVAZHE_DEMO_DATA?.words?.length) {
    activateDemo(window.POLVAZHE_DEMO_DATA.levels, window.POLVAZHE_DEMO_DATA.words);
    return;
  }

  const scriptSource = document.querySelector('script[src$="script.js"]')?.src || document.baseURI;
  const localAsset = path => new URL(path, scriptSource);

  Promise.all([
    fetch(localAsset("assets/words/demo_levels.json")).then(response => {
      if (!response.ok) throw new Error("levels");
      return response.json();
    }),
    fetch(localAsset("assets/words/persian_words.json")).then(response => {
      if (!response.ok) throw new Error("words");
      return response.json();
    })
  ])
    .then(([loadedLevels, loadedWords]) => activateDemo(loadedLevels, loadedWords))
    .catch(() => {
      setMessage("بارگذاری مرحله‌های آزمایشی ممکن نشد. پوشه assets/words را کنار فایل‌های سایت منتشر کنید.", "error");
    });
}

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
setupMobileNav();
setupHeroTiles();
setupHeroParallax();
setupReveal();
setupActiveNav();
setupWordDemo();
