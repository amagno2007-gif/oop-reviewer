/* ============================================================
   OOP Final Reviewer — application
   No dependencies. Progress is stored in localStorage only.
   ============================================================ */

(() => {
  "use strict";

  const STORAGE_KEY = "oopReviewer.v1";
  const PASS_DEFAULT = 75;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
  const moduleById = (id) => MODULES.find((m) => m.id === id) || MODULES[0];
  const modeById = (id) => MODE_LIST.find((m) => m.id === id) || null;
  const letter = (i) => String.fromCharCode(65 + i);
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const defaultProgress = () => ({
    reviewed: {},
    best: {},
    attempts: [],
    cards: {},
    drills: {},
    theme: null,
    lastModule: "m5",
    lastPage: "home"
  });

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      const base = defaultProgress();
      return {
        ...base,
        ...parsed,
        reviewed: parsed.reviewed && typeof parsed.reviewed === "object" ? parsed.reviewed : {},
        best: parsed.best && typeof parsed.best === "object" ? parsed.best : {},
        cards: parsed.cards && typeof parsed.cards === "object" ? parsed.cards : {},
        drills: parsed.drills && typeof parsed.drills === "object" ? parsed.drills : {},
        attempts: Array.isArray(parsed.attempts) ? parsed.attempts : []
      };
    } catch (err) {
      return defaultProgress();
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (err) {
      /* Private mode or storage full — the app still works for this session. */
    }
  }

  /* ---------- Theme ---------- */

  function setTheme(theme, persist = true) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    const use = $("#theme-toggle use");
    if (use) use.setAttribute("href", next === "dark" ? "#i-sun" : "#i-moon");
    const btn = $("#theme-toggle");
    if (btn) btn.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
    if (persist) {
      progress.theme = next;
      saveProgress();
    }
  }

  function initTheme() {
    if (progress.theme) {
      setTheme(progress.theme, false);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark", false);
    } else {
      setTheme("light", false);
    }
  }

  /* ---------- Toasts & modal ---------- */

  let toastTimer = null;
  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  let modalAction = null;

  function openModal({ title, copy, ok = "Confirm", cancel = "Cancel", danger = false, onOk = null }) {
    const overlay = $("#overlay");
    const modal = $("#modal");
    if (!overlay || !modal) return;
    closeSidebar();
    $("#modal-title").textContent = title;
    $("#modal-copy").innerHTML = copy;
    const okBtn = $("#modal-ok");
    okBtn.textContent = ok;
    okBtn.className = `btn btn-sm ${danger ? "btn-danger" : "btn-primary"}`;
    $("#modal-cancel").textContent = cancel;
    modalAction = onOk;
    overlay.classList.add("show");
    modal.classList.add("show");
    setTimeout(() => okBtn.focus(), 40);
  }

  function closeModal() {
    const overlay = $("#overlay");
    const modal = $("#modal");
    if (overlay) overlay.classList.remove("show");
    if (modal) modal.classList.remove("show");
    modalAction = null;
  }

  function runModalAction() {
    const fn = modalAction;
    closeModal();
    if (typeof fn === "function") fn();
  }

  /* ---------- Sidebar ---------- */

  function openSidebar() {
    const sidebar = $("#sidebar");
    const btn = $("#menu-btn");
    if (!sidebar) return;
    sidebar.classList.add("open");
    if (btn) btn.setAttribute("aria-expanded", "true");
    const overlay = $("#overlay");
    if (overlay) overlay.classList.add("show");
  }

  function closeSidebar() {
    const sidebar = $("#sidebar");
    const btn = $("#menu-btn");
    if (!sidebar) return;
    sidebar.classList.remove("open");
    if (btn) btn.setAttribute("aria-expanded", "false");
    const overlay = $("#overlay");
    const modal = $("#modal");
    if (overlay && !(modal && modal.classList.contains("show"))) overlay.classList.remove("show");
  }

  function toggleSidebar() {
    const sidebar = $("#sidebar");
    if (!sidebar) return;
    if (sidebar.classList.contains("open")) closeSidebar();
    else openSidebar();
  }

  /* ---------- Page routing ---------- */

  const PAGE_META = {
    home: { title: "Dashboard", sub: "OOP final · Modules 5–10" },
    study: { title: "Study notes", sub: "Reviewer for Modules 5–10" },
    practice: { title: "Quizzes", sub: "6 module quizzes + mixed practice" },
    mock: { title: "Mock exams", sub: "3 timed papers · target 75%" },
    cards: { title: "Flashcards", sub: "48 terms · active recall" },
    drills: { title: "Code drills", sub: "24 output predictions" },
    cram: { title: "Cram sheet", sub: "Your last 20 minutes" },
    progress: { title: "My progress", sub: "Saved in this browser only" }
  };

  let currentPage = "home";

  function updateTopbar(page, opts = {}) {
    let title = (PAGE_META[page] || PAGE_META.home).title;
    let sub = (PAGE_META[page] || PAGE_META.home).sub;

    if (page === "study") {
      const m = moduleById(progress.lastModule);
      title = `Module ${m.num} · ${m.short}`;
      sub = "Study notes";
    }
    if (page === "quiz" && quiz) {
      title = quiz.mode.title;
      sub = quiz.mode.type === "mock" ? "Timed mock exam" : "Practice quiz";
    }

    const titleEl = $("#topbar-title");
    const subEl = $("#topbar-sub");
    if (titleEl) titleEl.textContent = title;
    if (subEl) subEl.textContent = sub;
  }

  function go(page, opts = {}) {
    if (!document.getElementById(`page-${page}`)) page = "home";
    currentPage = page;

    if (page !== "quiz") progress.lastPage = page;
    saveProgress();

    $$(".page").forEach((p) => p.classList.toggle("active", p.id === `page-${page}`));

    const activeNav = page === "quiz" ? (quiz && quiz.mode.type === "mock" ? "mock" : "practice") : page;
    $$(".nav-btn[data-page]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.page === activeNav);
    });

    const moduleNav = $("#module-nav");
    if (moduleNav) moduleNav.classList.toggle("show", page === "study");

    updateTopbar(page, opts);

    if (page === "study") {
      selectModule(opts.module || progress.lastModule || "m5", { noScroll: true });
    }
    if (page === "home" || page === "progress") renderReadiness();
    if (page === "home") renderHomeBars();
    if (page === "practice") renderPracticeHub();
    if (page === "mock") renderMockHub();
    if (page === "cards") renderFlashcard();
    if (page === "drills") renderDrills();
    if (page === "progress") renderProgress();

    closeSidebar();
    window.scrollTo(0, 0);
  }

  function requestPage(page, moduleId) {
    if (currentPage === "quiz" && quiz) {
      if (quiz.started && !quiz.submitted) {
        openModal({
          title: "Leave this quiz?",
          copy: `Your progress on <b>${esc(quiz.mode.title)}</b> will be lost. The timer is still running.`,
          ok: "Leave quiz",
          cancel: "Keep working",
          danger: true,
          onOk: () => {
            destroyQuiz();
            go(page, { module: moduleId });
          }
        });
        return;
      }
      destroyQuiz();
    }
    go(page, { module: moduleId });
  }

  /* ---------- Readiness ---------- */

  function calcReadiness() {
    const reviewed = MODULES.filter((m) => progress.reviewed[m.id]).length;
    const notes = Math.round((reviewed / MODULES.length) * 100);

    const quizModes = MODE_LIST.filter((m) => m.id.startsWith("quiz-"));
    const quizAvg = Math.round(
      quizModes.reduce((sum, m) => sum + (progress.best[m.id]?.pct || 0), 0) / quizModes.length
    );

    const cards = FLASHCARDS.filter((f) => progress.cards[f.id]).length;
    const cardPct = Math.round((cards / FLASHCARDS.length) * 100);

    const mockModes = MODE_LIST.filter((m) => m.type === "mock");
    const mockBest = Math.round(Math.max(0, ...mockModes.map((m) => progress.best[m.id]?.pct || 0)));

    const overall = Math.round(notes * 0.25 + quizAvg * 0.3 + cardPct * 0.2 + mockBest * 0.25);

    return { overall, notes, quizAvg, cardPct, mockBest, reviewed, cards };
  }

  function renderReadiness() {
    const r = calcReadiness();

    const chip = $("#readiness-chip");
    if (chip) {
      chip.textContent = `Readiness ${r.overall}%`;
      chip.className = `chip ${r.overall >= 75 ? "green" : "accent"}`;
      chip.title = `Notes ${r.notes}% · Quizzes ${r.quizAvg}% · Cards ${r.cardPct}% · Mocks ${r.mockBest}%`;
    }

    const homeRing = $("#home-ring");
    const homeNum = $("#home-ring-num");
    if (homeRing) {
      homeRing.style.setProperty("--pct", r.overall);
      homeRing.style.setProperty("--ring-color", r.overall >= 75 ? "var(--green)" : "var(--accent)");
    }
    if (homeNum) homeNum.textContent = `${r.overall}%`;

    const progressRing = $("#progress-ring");
    const progressNum = $("#progress-ring-num");
    if (progressRing) {
      progressRing.style.setProperty("--pct", r.overall);
      progressRing.style.setProperty("--ring-color", r.overall >= 75 ? "var(--green)" : "var(--accent)");
    }
    if (progressNum) progressNum.textContent = `${r.overall}%`;

    renderHomeBars();

    const title = $("#readiness-title");
    const copy = $("#readiness-copy");
    if (title && copy) {
      if (r.overall < 20) {
        title.textContent = "Let's build your readiness.";
        copy.textContent = "Review a module or take a quiz to start. Readiness blends notes, quizzes, flashcards, and mock exams.";
      } else if (r.overall < 50) {
        title.textContent = "You're warming up.";
        copy.textContent = "Keep going. Every module reviewed and every quiz attempt moves the needle.";
      } else if (r.overall < 75) {
        title.textContent = "Almost exam-ready.";
        copy.textContent = "You have the basics. Focus on your weakest module and take a timed mock next.";
      } else if (r.overall < 90) {
        title.textContent = "You're in strong shape.";
        copy.textContent = "A mock exam and a quick review of missed questions will make the difference now.";
      } else {
        title.textContent = "You're ready.";
        copy.textContent = "Stay sharp: take one timed paper, review every miss, and get some sleep.";
      }
    }

    const breakdown = $("#progress-breakdown");
    if (breakdown) {
      const rows = [
        ["Notes reviewed", r.notes],
        ["Module quiz average", r.quizAvg],
        ["Flashcards mastered", r.cardPct],
        ["Best mock score", r.mockBest]
      ];
      breakdown.innerHTML = rows.map(([label, pct]) => `
        <div class="rb-row">
          <span>${label}</span><b>${pct}%</b>
          <div class="bar"><i style="width:${pct}%"></i></div>
        </div>`).join("");
    }
  }

  function renderHomeBars() {
    const wrap = $("#home-bars");
    if (!wrap) return;
    const r = calcReadiness();
    const rows = [
      ["Notes", r.notes],
      ["Module quizzes", r.quizAvg],
      ["Flashcards", r.cardPct],
      ["Mock exams", r.mockBest]
    ];
    wrap.innerHTML = rows.map(([label, pct]) => `
      <div class="bar-row">
        <span>${label}</span><b>${pct}%</b>
        <div class="bar"><i style="width:${pct}%"></i></div>
      </div>`).join("");
  }

  /* ---------- Study modules ---------- */

  function selectModule(mid, opts = {}) {
    const m = MODULES.find((x) => x.id === mid) || MODULES[0];
    progress.lastModule = m.id;
    saveProgress();

    $$(".module-view").forEach((v) => v.classList.toggle("active", v.dataset.module === m.id));
    $$(".module-tab").forEach((t) => t.classList.toggle("active", t.dataset.module === m.id));
    $$("#module-nav .nav-btn").forEach((t) => t.classList.toggle("active", t.dataset.module === m.id));

    updateReviewedButtons();
    updateModuleNavButtons();

    if (currentPage === "study") updateTopbar("study");
    if (!opts.noScroll) window.scrollTo(0, 0);
  }

  function updateModuleNavButtons() {
    $$(".module-view").forEach((view) => {
      const i = MODULES.findIndex((m) => m.id === view.dataset.module);
      $$('[data-module-nav="prev"]', view).forEach((b) => { b.disabled = i <= 0; });
      $$('[data-module-nav="next"]', view).forEach((b) => { b.disabled = i >= MODULES.length - 1; });
    });
  }

  function updateReviewedButtons() {
    $$("[data-reviewed]").forEach((btn) => {
      const done = !!progress.reviewed[btn.dataset.reviewed];
      btn.classList.toggle("done", done);
      btn.innerHTML = `${icon(done ? "i-check" : "i-bookmark")} ${done ? "Reviewed" : "Mark module reviewed"}`;
    });
  }

  function toggleReviewed(mid) {
    if (progress.reviewed[mid]) {
      delete progress.reviewed[mid];
      toast(`Module ${moduleById(mid).num} marked as not reviewed.`);
    } else {
      progress.reviewed[mid] = true;
      toast(`Module ${moduleById(mid).num} reviewed. Nice.`);
    }
    saveProgress();
    updateReviewedButtons();
    renderReadiness();
    if (currentPage === "progress") renderProgress();
  }

  function stepModule(dir) {
    const i = MODULES.findIndex((m) => m.id === progress.lastModule);
    const next = MODULES[clamp(i + dir, 0, MODULES.length - 1)];
    if (next && next.id !== progress.lastModule) selectModule(next.id);
  }

  /* ---------- Quiz hub cards ---------- */

  function bestFor(modeId) {
    return progress.best[modeId] || null;
  }

  function attemptsFor(modeId) {
    return progress.attempts.filter((a) => a.modeId === modeId).length;
  }

  function bestBadge(modeId) {
    const best = bestFor(modeId);
    if (!best) return `<span class="tiny muted">Not attempted yet</span>`;
    const cls = best.pct >= (modeById(modeId)?.pass || PASS_DEFAULT) ? "best-badge" : "best-badge low";
    return `<span class="${cls}">${best.pct}%</span><span class="tiny muted">best · ${attemptsFor(modeId)} attempt${attemptsFor(modeId) === 1 ? "" : "s"}</span>`;
  }

  function toneClass(tone) {
    return ["blue", "violet", "rose", "green", "amber", "cyan", "orange", "accent", "red"].includes(tone) ? tone : "accent";
  }

  function modeCard(mode) {
    const m = mode.module ? moduleById(mode.module) : null;
    const style = m ? `style="--mod-color:${m.color};--mod-soft:${m.soft}"` : "";
    const timeChip = mode.time > 0 ? `${Math.round(mode.time / 60)} min` : "Untimed";
    const feedbackChip = mode.type === "mock"
      ? "No feedback until submit"
      : "Instant feedback";
    const mockClass = mode.type === "mock" ? "mock" : "";
    return `
      <div class="card quiz-card card-hover ${mockClass}" ${style}>
        <div class="q-top">
          <div class="card-ico">${icon(mode.icon)}</div>
          <div>
            <h3>${esc(mode.title)}</h3>
            <p>${esc(mode.subtitle)}</p>
          </div>
        </div>
        <div class="q-meta">
          <span class="chip ${toneClass(mode.tone)}">${mode.count} item${mode.count === 1 ? "" : "s"}</span>
          <span class="chip">${timeChip}</span>
          <span class="chip ${mode.type === "mock" ? "amber" : "green"}">${feedbackChip}</span>
        </div>
        <div class="q-best">
          <span>${bestBadge(mode.id)}</span>
          <button class="btn btn-sm btn-primary" data-start="${mode.id}">${mode.type === "mock" ? "Start exam" : "Start quiz"} ${icon("i-arrow-right")}</button>
        </div>
      </div>`;
  }

  function renderPracticeHub() {
    const wrap = $("#practice-hub");
    if (!wrap) return;
    const modules = MODE_LIST.filter((m) => m.type === "quiz" && m.module);
    const mixed = MODE_LIST.filter((m) => m.id === "mixed" || m.id === "quick");
    wrap.innerHTML = `
      <div class="quiz-hub-head">
        <div><h2>Module quizzes</h2><p class="small muted" style="margin:.2rem 0 0">10 items each. Aim for 8/10 before moving to the next module.</p></div>
        <span class="chip green">${icon("i-check")} Every answer explained</span>
      </div>
      <div class="grid grid-3">${modules.map(modeCard).join("")}</div>

      <div class="quiz-hub-head mt-4">
        <div><h2>Mixed practice</h2><p class="small muted" style="margin:.2rem 0 0">Questions pulled from all six modules. Great before a mock.</p></div>
        <span class="chip accent">${icon("i-shuffle")} Fresh mix</span>
      </div>
      <div class="grid grid-2">${mixed.map(modeCard).join("")}</div>`;
  }

  function renderMockHub() {
    const wrap = $("#mock-hub");
    if (!wrap) return;
    const mocks = MODE_LIST.filter((m) => m.type === "mock");
    const best = Math.max(0, ...mocks.map((m) => bestFor(m.id)?.pct || 0));
    wrap.innerHTML = `
      <div class="card card-pad mb-2">
        <div class="split">
          <div>
            <h3 style="margin:0">${best > 0 ? `Your best mock score: <span style="color:${best >= 75 ? "var(--green)" : "var(--orange)"}">${best}%</span>` : "No mock exam attempted yet"}</h3>
            <p class="small muted" style="margin:.2rem 0 0">Each attempt draws a fresh, balanced set. The timer starts only after you press Start.</p>
          </div>
          <span class="chip ${best >= 75 ? "green" : "amber"}">${icon("i-clock")} Auto-submit at 0:00</span>
        </div>
      </div>
      <div class="grid grid-3">${mocks.map(modeCard).join("")}</div>`;
  }

  /* ---------- Quiz engine ---------- */

  let quiz = null;

  function formatClock(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function formatDuration(seconds) {
    const s = Math.max(0, Math.round(seconds));
    const m = Math.floor(s / 60);
    const r = s % 60;
    if (m === 0) return `${r}s`;
    return `${m}m ${r}s`;
  }

  function moduleLabel(id) {
    const m = moduleById(id);
    return `M${m.num} · ${m.short}`;
  }

  function balancedSample(count) {
    const groups = MODULES.map((m) => shuffle(QUESTIONS.filter((q) => q.module === m.id)));
    const base = Math.floor(count / MODULES.length);
    const extra = count % MODULES.length;
    const picked = [];
    groups.forEach((group, i) => {
      picked.push(...group.slice(0, base + (i < extra ? 1 : 0)));
    });
    return shuffle(picked);
  }

  function selectQuestionsForMode(mode) {
    if (mode.module) {
      return shuffle(QUESTIONS.filter((q) => q.module === mode.module && q.core)).slice(0, mode.count);
    }
    return balancedSample(mode.count);
  }

  function openMode(modeId) {
    const mode = modeById(modeId);
    if (!mode) {
      toast("That quiz could not be found.");
      return;
    }
    const questions = selectQuestionsForMode(mode);
    if (!questions.length) {
      toast("No questions are available for that mode.");
      return;
    }
    startCustomQuiz(mode, questions, mode.type === "mock" ? "mock" : "practice", false);
  }

  function requestStartMode(modeId) {
    if (currentPage === "quiz" && quiz) {
      if (quiz.started && !quiz.submitted) {
        openModal({
          title: "Start a different quiz?",
          copy: `You are still working on <b>${esc(quiz.mode.title)}</b>. Starting another quiz will discard it.`,
          ok: "Discard and start",
          cancel: "Keep working",
          danger: true,
          onOk: () => {
            destroyQuiz();
            openMode(modeId);
          }
        });
        return;
      }
      destroyQuiz();
    }
    openMode(modeId);
  }

  function startCustomQuiz(mode, questions, returnPage, reviewMode) {
    destroyQuiz();
    quiz = {
      mode: { ...mode, pass: mode.pass || PASS_DEFAULT },
      questions,
      index: 0,
      answers: new Array(questions.length).fill(null),
      flags: new Array(questions.length).fill(false),
      started: false,
      submitted: false,
      reviewFilter: "all",
      returnPage: returnPage || "practice",
      reviewMode: !!reviewMode,
      startedAt: 0,
      endedAt: 0,
      endAt: 0,
      timerId: null,
      score: 0,
      pct: 0
    };
    go("quiz");
    renderQuizIntro();
  }

  function renderQuizIntro() {
    if (!quiz) return;
    const stage = $("#quiz-stage");
    if (!stage) return;
    const m = quiz.mode;
    const isMock = m.type === "mock";
    const rules = isMock
      ? [
          "The timer starts when you press Start.",
          "There is no feedback until you submit.",
          "Use Flag to mark questions you want to revisit.",
          "When the timer reaches 0:00, the exam submits automatically."
        ]
      : [
          "Choose an answer to see instant feedback and an explanation.",
          "You can move back and forward through the questions.",
          "Your best score is saved in this browser.",
          "There is no timer — take your time and read the explanations."
        ];

    stage.innerHTML = `
      <div class="card card-pad quiz-intro">
        <div class="split">
          <div>
            <div class="eyebrow">${isMock ? "Timed mock exam" : quiz.reviewMode ? "Review set" : "Practice quiz"}</div>
            <h2>${esc(m.title)}</h2>
            <p class="lead" style="font-size:.98rem;margin-bottom:0">${esc(m.subtitle)}</p>
          </div>
          <div class="card-ico lg">${icon(m.icon)}</div>
        </div>
        <div class="intro-meta">
          <div><b>${quiz.questions.length}</b><span>items</span></div>
          <div><b>${isMock ? Math.round(m.time / 60) + " min" : "None"}</b><span>time limit</span></div>
          <div><b>${m.pass}%</b><span>study target</span></div>
        </div>
        <h3>How this works</h3>
        <ul class="rules">
          ${rules.map((rule, i) => `<li><span class="num">${i + 1}</span><span>${rule}</span></li>`).join("")}
        </ul>
        ${isMock ? `<div class="callout trap"><svg class="icon"><use href="#i-alert"/></svg><div><b>Exam conditions</b><p>Do not leave the page and come back expecting the timer to pause. Leaving this quiz discards it.</p></div></div>` : ""}
        ${quiz.reviewMode ? `<div class="callout tip"><svg class="icon"><use href="#i-check"/></svg><div><b>Targeted review</b><p>This set contains questions you missed. Use the explanations to fix the reasoning, not just the answer.</p></div></div>` : ""}
        <div class="row mt-2">
          <button class="btn btn-primary btn-lg" data-start-quiz>${icon("i-play")} Start ${isMock ? "exam" : "quiz"}</button>
          <button class="btn btn-ghost" data-exit-quiz>${icon("i-arrow-left")} Back</button>
        </div>
      </div>`;
  }

  function startQuiz() {
    if (!quiz || quiz.started || quiz.submitted) return;
    quiz.started = true;
    quiz.startedAt = Date.now();
    if (quiz.mode.time > 0) {
      quiz.endAt = Date.now() + quiz.mode.time * 1000;
      startTimer();
    }
    renderQuestion();
    window.scrollTo(0, 0);
  }

  function startTimer() {
    if (!quiz || !quiz.endAt) return;
    clearInterval(quiz.timerId);
    quiz.timerId = setInterval(tickTimer, 400);
    tickTimer();
  }

  function tickTimer() {
    if (!quiz || quiz.submitted) return;
    const remaining = Math.max(0, Math.ceil((quiz.endAt - Date.now()) / 1000));
    const timerEl = $("#quiz-timer");
    if (timerEl) {
      const value = $("span", timerEl);
      if (value) value.textContent = formatClock(remaining);
      timerEl.classList.toggle("warn", remaining <= 300 && remaining > 60);
      timerEl.classList.toggle("danger", remaining <= 60);
    }
    if (remaining <= 0) {
      clearInterval(quiz.timerId);
      quiz.timerId = null;
      closeModal();
      finalizeQuiz(true);
    }
  }

  function answerButtonHTML(q, i, selected, answered, practice) {
    let cls = "answer-btn";
    let mark = "";
    if (practice && answered) {
      if (i === q.answer) {
        cls += " correct";
        mark = icon("i-check");
      } else if (i === selected) {
        cls += " wrong";
        mark = icon("i-close");
      } else {
        cls += " dimmed";
      }
    } else if (i === selected) {
      cls += " selected";
    }
    return `<button class="${cls}" data-answer="${i}" aria-pressed="${i === selected}" ${practice && answered ? "disabled" : ""}>
      <span class="letter">${letter(i)}</span>
      <span>${q.options[i]}</span>
      <span class="mark">${mark}</span>
    </button>`;
  }

  function renderQuestion() {
    if (!quiz) return;
    const stage = $("#quiz-stage");
    if (!stage) return;
    const q = quiz.questions[quiz.index];
    const total = quiz.questions.length;
    const practice = quiz.mode.type !== "mock";
    const selected = quiz.answers[quiz.index];
    const answered = selected !== null;
    const correct = practice && answered && selected === q.answer;
    const answeredCount = quiz.answers.filter((a) => a !== null).length;
    const flaggedCount = quiz.flags.filter(Boolean).length;
    const remaining = quiz.endAt ? Math.max(0, Math.ceil((quiz.endAt - Date.now()) / 1000)) : 0;
    const timerClass = remaining <= 60 ? "danger" : remaining <= 300 ? "warn" : "";

    stage.innerHTML = `
      <div class="quiz-runner-head">
        <button class="btn btn-sm btn-ghost" data-exit-quiz>${icon("i-arrow-left")} Exit</button>
        <div class="q-title">
          <h2>${esc(quiz.mode.title)}</h2>
          <p>Question ${quiz.index + 1} of ${total} · ${esc(q.topic)}</p>
        </div>
        <div class="quiz-tools">
          ${quiz.mode.time > 0
            ? `<span class="timer ${timerClass}" id="quiz-timer">${icon("i-clock")}<span>${formatClock(remaining)}</span></span>`
            : `<span class="chip green">${icon("i-bolt")} Instant feedback</span>`}
          <button class="btn btn-sm" data-submit-quiz>Submit</button>
        </div>
      </div>
      <div class="quiz-progress"><i style="width:${((quiz.index + 1) / total) * 100}%"></i></div>

      <div class="card question-card">
        <div class="question-top">
          <span class="question-num">QUESTION ${quiz.index + 1} / ${total}</span>
          <span class="chip ${toneClass(moduleById(q.module).id === "m5" ? "blue" : moduleById(q.module).id === "m6" ? "violet" : moduleById(q.module).id === "m7" ? "rose" : moduleById(q.module).id === "m8" ? "green" : moduleById(q.module).id === "m9" ? "amber" : "cyan")}">${esc(moduleLabel(q.module))}</span>
          <span class="chip">${q.difficulty}</span>
          ${quiz.flags[quiz.index] ? `<span class="chip amber">${icon("i-flag")} Flagged</span>` : ""}
        </div>
        <div class="question-text">${q.q}</div>
        <div class="answer-list">
          ${q.options.map((opt, i) => answerButtonHTML(q, i, selected, answered, practice)).join("")}
        </div>
        ${practice && answered ? `<div class="feedback ${correct ? "good" : "bad"}"><b>${correct ? "Correct." : "Not quite."}</b><p>${q.why}</p></div>` : ""}
        <div class="quiz-footer">
          <button class="btn btn-sm" data-prev-q ${quiz.index === 0 ? "disabled" : ""}>${icon("i-arrow-left")} Previous</button>
          <button class="btn btn-sm flag-btn ${quiz.flags[quiz.index] ? "active" : ""}" data-flag-q>${icon("i-flag")} ${quiz.flags[quiz.index] ? "Flagged" : "Flag"}</button>
          <span class="spacer"></span>
          ${quiz.index < total - 1
            ? `<button class="btn btn-sm btn-primary" data-next-q>Next ${icon("i-arrow-right")}</button>`
            : `<button class="btn btn-sm btn-primary" data-submit-quiz>Finish &amp; submit ${icon("i-check")}</button>`}
        </div>
      </div>

      <div class="card question-palette">
        <div class="palette-head"><span>Question map</span><span>${answeredCount} answered · ${flaggedCount} flagged</span></div>
        <div class="palette-grid">
          ${quiz.questions.map((_, i) => `<button class="palette-btn ${quiz.answers[i] !== null ? "answered" : ""} ${quiz.flags[i] ? "flagged" : ""} ${i === quiz.index ? "current" : ""}" data-palette="${i}" aria-label="Go to question ${i + 1}">${i + 1}</button>`).join("")}
        </div>
      </div>`;

    const timer = $("#quiz-timer");
    if (timer) {
      timer.classList.toggle("warn", remaining <= 300 && remaining > 60);
      timer.classList.toggle("danger", remaining <= 60);
    }
  }

  function answerQuestion(index) {
    if (!quiz || quiz.submitted) return;
    const practice = quiz.mode.type !== "mock";
    if (practice && quiz.answers[quiz.index] !== null) return;
    if (index < 0 || index >= quiz.questions[quiz.index].options.length) return;
    quiz.answers[quiz.index] = index;
    renderQuestion();
  }

  function goQuestion(index) {
    if (!quiz || quiz.submitted) return;
    if (index < 0 || index >= quiz.questions.length) return;
    quiz.index = index;
    renderQuestion();
    window.scrollTo(0, 0);
  }

  function toggleFlag() {
    if (!quiz || quiz.submitted) return;
    quiz.flags[quiz.index] = !quiz.flags[quiz.index];
    renderQuestion();
  }

  function submitQuizFlow(auto = false) {
    if (!quiz || quiz.submitted) return;
    if (auto) {
      finalizeQuiz(true);
      return;
    }
    const unanswered = quiz.answers.filter((a) => a === null).length;
    const isMock = quiz.mode.type === "mock";
    if (isMock) {
      openModal({
        title: "Submit exam?",
        copy: `${unanswered ? `<b>${unanswered}</b> question${unanswered === 1 ? " is" : "s are"} still unanswered.` : "All questions are answered."} You cannot change your answers after submitting.`,
        ok: "Submit exam",
        cancel: "Keep working",
        onOk: () => finalizeQuiz(false)
      });
      return;
    }
    if (unanswered > 0) {
      openModal({
        title: "Submit quiz?",
        copy: `<b>${unanswered}</b> question${unanswered === 1 ? " is" : "s are"} still unanswered. You can keep working or submit now.`,
        ok: "Submit quiz",
        cancel: "Keep working",
        onOk: () => finalizeQuiz(false)
      });
      return;
    }
    finalizeQuiz(false);
  }

  function finalizeQuiz(auto = false) {
    if (!quiz || quiz.submitted) return;
    clearInterval(quiz.timerId);
    quiz.timerId = null;
    quiz.submitted = true;
    quiz.endedAt = Date.now();

    const total = quiz.questions.length;
    const score = quiz.questions.reduce((sum, q, i) => sum + (quiz.answers[i] === q.answer ? 1 : 0), 0);
    const pct = Math.round((score / total) * 100);
    quiz.score = score;
    quiz.pct = pct;

    let isNewBest = false;
    if (!quiz.reviewMode) {
      const prev = progress.best[quiz.mode.id];
      if (!prev || pct > prev.pct) {
        isNewBest = true;
        progress.best[quiz.mode.id] = {
          score,
          total,
          pct,
          date: new Date().toISOString()
        };
      }
    }

    progress.attempts.unshift({
      modeId: quiz.mode.id,
      modeTitle: quiz.mode.title,
      type: quiz.mode.type,
      score,
      total,
      pct,
      date: new Date().toISOString()
    });
    progress.attempts = progress.attempts.slice(0, 50);
    saveProgress();
    renderReadiness();

    const titleEl = $("#topbar-title");
    const subEl = $("#topbar-sub");
    if (titleEl) titleEl.textContent = `Results · ${quiz.mode.title}`;
    if (subEl) subEl.textContent = quiz.mode.type === "mock" ? "Mock exam results" : "Quiz results";

    renderResults();

    if (auto) toast("Time's up — your exam was submitted automatically.");
    else if (isNewBest) toast(`New best: ${pct}%!`);
  }

  function resultEncouragement(pct, pass) {
    if (pct === 100) return "Perfect score. You own this material.";
    if (pct >= 90) return "Excellent work. Keep the streak going.";
    if (pass) return "You passed the study target. Review the misses before moving on.";
    if (pct >= 50) return "You have the foundation. Target the missed topics and retry.";
    return "Do not panic. Read the explanations, review the module, then retry.";
  }

  function renderResults() {
    if (!quiz) return;
    const stage = $("#quiz-stage");
    if (!stage) return;

    const total = quiz.questions.length;
    const score = quiz.score;
    const pct = quiz.pct;
    const pass = pct >= quiz.mode.pass;
    const missed = quiz.questions.filter((q, i) => quiz.answers[i] !== q.answer);
    const timeUsed = quiz.startedAt ? Math.round((quiz.endedAt - quiz.startedAt) / 1000) : 0;
    const isMock = quiz.mode.type === "mock";

    const byModule = MODULES.map((m) => {
      const items = quiz.questions.map((q, i) => ({ q, i })).filter(({ q }) => q.module === m.id);
      if (!items.length) return null;
      const correct = items.filter(({ q, i }) => quiz.answers[i] === q.answer).length;
      return { m, correct, total: items.length };
    }).filter(Boolean);

    const wrongModules = byModule
      .map((x) => ({ ...x, pct: Math.round((x.correct / x.total) * 100) }))
      .sort((a, b) => a.pct - b.pct);

    const filterMissed = quiz.reviewFilter === "missed";
    const reviewItems = quiz.questions.map((q, i) => ({ q, i })).filter(({ q, i }) => !filterMissed || quiz.answers[i] !== q.answer);

    const weakest = wrongModules[0];
    const canRetryMissed = missed.length > 0;

    stage.innerHTML = `
      <div class="card result-hero">
        <div class="ring" style="--pct:${pct};--ring-color:${pass ? "var(--green)" : "var(--orange)"}">
          <div class="ring-inner"><b>${pct}%</b><span>${pass ? "passed" : "keep going"}</span></div>
        </div>
        <div class="eyebrow" style="justify-content:center">${isMock ? "Mock exam result" : "Quiz result"}</div>
        <h2>${pass ? (pct === 100 ? "Perfect score." : "You passed.") : "Not yet — review and retry."}</h2>
        <p>${resultEncouragement(pct, pass)} Target: <b>${quiz.mode.pass}%</b>.</p>
        <div class="result-stats">
          <div><b>${score}/${total}</b><span>Score</span></div>
          <div><b>${pct}%</b><span>Accuracy</span></div>
          <div><b>${formatDuration(timeUsed)}</b><span>Time</span></div>
        </div>
        <div class="row mt-2" style="justify-content:center">
          <button class="btn btn-primary" data-back-origin>${icon("i-arrow-left")} Back to ${quiz.returnPage === "mock" ? "mock exams" : "quizzes"}</button>
          <button class="btn" data-retry-quiz>${icon("i-shuffle")} Retry ${isMock ? "exam" : "quiz"}</button>
          ${canRetryMissed ? `<button class="btn btn-accent" data-retry-missed>${icon("i-target")} Retry missed (${missed.length})</button>` : ""}
          ${weakest ? `<button class="btn btn-ghost" data-page="study" data-module="${weakest.m.id}">${icon("i-book")} Review ${weakest.m.short}</button>` : ""}
        </div>
      </div>

      <div class="grid grid-2 mt-2">
        <div class="card card-pad">
          <h3>By module</h3>
          <p class="small muted">Where the points came from.</p>
          <div class="topic-breakdown">
            ${byModule.map(({ m, correct, total: count }) => {
              const p = Math.round((correct / count) * 100);
              return `<div class="topic-row">
                <span>${esc(m.short)}</span>
                <div class="bar"><i style="width:${p}%;background:${m.color}"></i></div>
                <b>${correct}/${count}</b>
              </div>`;
            }).join("")}
          </div>
        </div>
        <div class="card card-pad">
          <h3>What to do now</h3>
          <p class="small muted">Do the smallest useful next action.</p>
          <div class="grid" style="gap:.55rem">
            ${pass
              ? `<button class="btn btn-block" data-back-origin>${icon("i-arrow-left")} Return and pick the next quiz</button>
                 <button class="btn btn-block" data-start="${isMock ? "mock-b" : "mock-a"}">${icon("i-exam")} ${isMock ? "Take another mock" : "Take a timed mock"}</button>
                 <button class="btn btn-block" data-page="cards">${icon("i-cards")} Review flashcards</button>`
              : `${weakest ? `<button class="btn btn-block btn-primary" data-page="study" data-module="${weakest.m.id}">${icon("i-book")} Review Module ${weakest.m.num}</button>` : ""}
                 <button class="btn btn-block" data-quiz="${weakest ? weakest.m.quizId : "mixed"}">${icon("i-quiz")} Retake a module quiz</button>
                 ${canRetryMissed ? `<button class="btn btn-block" data-retry-missed>${icon("i-target")} Retry missed questions</button>` : ""}
                 <button class="btn btn-block" data-page="cram">${icon("i-bolt")} Open the cram sheet</button>`}
          </div>
        </div>
      </div>

      <div class="split mt-3 mb-1">
        <div><h3 style="margin:0">Answer review</h3><p class="small muted" style="margin:.15rem 0 0">Every question, your answer, the correct answer, and why.</p></div>
        <button class="btn btn-sm" data-result-filter="${filterMissed ? "all" : "missed"}">${filterMissed ? `Show all ${total}` : `Show missed only (${missed.length})`}</button>
      </div>
      <div class="review-list">
        ${reviewItems.length ? reviewItems.map(({ q, i }) => {
          const yours = quiz.answers[i];
          const isCorrect = yours === q.answer;
          return `<div class="review-item ${isCorrect ? "correct-item" : "wrong-item"}">
            <div class="rq"><b>Q${i + 1}.</b> ${q.q}</div>
            <div class="ra">Your answer: ${yours === null ? "<b>Not answered</b>" : `${letter(yours)}) ${q.options[yours]}`} · Correct answer: <b>${letter(q.answer)}) ${q.options[q.answer]}</b></div>
            <div class="why">${q.why}</div>
          </div>`;
        }).join("") : `<div class="card card-pad center muted">No missed questions in this set. Excellent.</div>`}
      </div>`;
  }

  function retryQuiz() {
    if (!quiz) return;
    const current = quiz;
    if (current.mode.id === "retry") {
      startCustomQuiz({ ...current.mode, count: current.questions.length }, current.questions.slice(), current.returnPage, true);
    } else {
      openMode(current.mode.id);
    }
  }

  function retryMissed() {
    if (!quiz) return;
    const wrong = quiz.questions.filter((q, i) => quiz.answers[i] !== q.answer);
    if (!wrong.length) {
      toast("No missed questions to retry — nice work.");
      return;
    }
    const mode = {
      id: "retry",
      title: "Missed Questions",
      subtitle: `${wrong.length} item${wrong.length === 1 ? "" : "s"} from ${quiz.mode.title}`,
      type: "quiz",
      module: null,
      count: wrong.length,
      time: 0,
      pass: quiz.mode.pass || PASS_DEFAULT,
      icon: "i-target",
      tone: "accent"
    };
    const returnPage = quiz.returnPage;
    startCustomQuiz(mode, shuffle(wrong), returnPage, true);
  }

  function destroyQuiz() {
    if (quiz && quiz.timerId) clearInterval(quiz.timerId);
    quiz = null;
  }

  function exitQuiz() {
    if (!quiz) {
      go("practice");
      return;
    }
    const page = quiz.returnPage || "practice";
    if (quiz.started && !quiz.submitted) {
      openModal({
        title: "Leave this quiz?",
        copy: `Your progress on <b>${esc(quiz.mode.title)}</b> will be lost.${quiz.mode.type === "mock" ? " The timer will keep running if you stay." : ""}`,
        ok: "Leave quiz",
        cancel: "Keep working",
        danger: true,
        onOk: () => {
          destroyQuiz();
          go(page);
        }
      });
      return;
    }
    destroyQuiz();
    go(page);
  }

  function backToOrigin() {
    if (!quiz) {
      go("practice");
      return;
    }
    const page = quiz.returnPage || "practice";
    destroyQuiz();
    go(page);
  }

  /* ---------- Flashcards ---------- */

  let flashDeck = "all";
  let flashOrder = [];
  let flashIndex = 0;
  let flashComplete = false;

  function deckName(id) {
    if (id === "all") return "All modules";
    if (id === "weak") return "Still learning";
    const m = moduleById(id);
    return `M${m.num} · ${m.short}`;
  }

  function deckCards() {
    if (flashDeck === "weak") return FLASHCARDS.filter((f) => !progress.cards[f.id]);
    if (flashDeck === "all") return FLASHCARDS.slice();
    return FLASHCARDS.filter((f) => f.module === flashDeck);
  }

  function renderDeckFilters() {
    const wrap = $("#deck-filters");
    if (!wrap) return;
    const options = [
      { id: "all", label: "All modules" },
      ...MODULES.map((m) => ({ id: m.id, label: `M${m.num}` })),
      { id: "weak", label: "Still learning" }
    ];
    wrap.innerHTML = options.map((o) => `<button class="deck-chip ${flashDeck === o.id ? "active" : ""}" data-deck="${o.id}">${esc(o.label)}</button>`).join("");
  }

  function buildDeck() {
    const cards = deckCards();
    flashOrder = shuffle(cards).map((c) => c.id);
    flashIndex = 0;
    flashComplete = false;
    const card = $("#flash-card");
    if (card) card.classList.remove("flipped");
    renderFlashcard();
  }

  function currentFlashcard() {
    if (!flashOrder.length) return null;
    const id = flashOrder[clamp(flashIndex, 0, flashOrder.length - 1)];
    return FLASHCARDS.find((f) => f.id === id) || null;
  }

  function renderFlashcard() {
    const front = $("#flash-front");
    const back = $("#flash-back");
    const card = $("#flash-card");
    if (!front || !back || !card) return;

    const cards = flashOrder.map((id) => FLASHCARDS.find((f) => f.id === id)).filter(Boolean);
    const total = cards.length;
    const knownGlobal = FLASHCARDS.filter((f) => progress.cards[f.id]).length;
    const knownInDeck = cards.filter((c) => progress.cards[c.id]).length;
    flashComplete = total > 0 && knownInDeck === total;

    const doneText = flashDeck === "weak" && total === 0
      ? "You have no cards left in this deck."
      : "You have mastered every card in this deck.";

    const cardEl = card;
    cardEl.classList.remove("flipped");
    cardEl.classList.toggle("complete", flashComplete || total === 0);
    cardEl.setAttribute("aria-pressed", "false");

    if (!total || flashComplete) {
      const empty = total === 0;
      front.innerHTML = `
        <div class="flash-kicker">${esc(deckName(flashDeck))}</div>
        <h2>${empty ? "All caught up." : "Deck mastered."}</h2>
        <div class="flash-def"><p>${empty ? "There are no cards in this filter right now. Switch decks or reset your mastery if you want to review again." : doneText}</p></div>
        <div class="flash-hint">Choose another deck above</div>`;
      back.innerHTML = front.innerHTML;
      setFlashButtons(true);
      updateFlashStats(total, knownInDeck, knownGlobal);
      return;
    }

    const current = currentFlashcard();
    if (!current) return;
    const m = moduleById(current.module);
    front.innerHTML = `
      <div class="flash-kicker" style="color:${m.color}">${esc(deckName(current.module))} · ${flashIndex + 1}</div>
      <h2>${current.term}</h2>
      <div class="flash-hint">Click the card or press Space to reveal</div>`;
    back.innerHTML = `
      <div class="flash-kicker" style="color:${m.color}">Definition</div>
      <div class="flash-def">${current.def}</div>
      <div class="flash-example"><b>Example:</b> ${current.example}</div>
      <div class="flash-hint">Click to flip back</div>`;

    setFlashButtons(false);
    updateFlashStats(total, knownInDeck, knownGlobal);
  }

  function setFlashButtons(disabled) {
    ["#flash-again", "#flash-got", "#flash-shuffle"].forEach((sel) => {
      const btn = $(sel);
      if (btn) btn.disabled = disabled;
    });
  }

  function updateFlashStats(total, knownInDeck, knownGlobal) {
    const label = $("#deck-label");
    const bar = $("#deck-bar");
    const counter = $("#flash-counter");
    const known = $("#flash-known");
    const learning = $("#flash-learning");
    const deck = $("#flash-deck-name");

    if (label) {
      label.textContent = flashDeck === "weak" && total > 0
        ? `${total} still learning`
        : `${knownInDeck} / ${total} mastered`;
    }
    if (bar) bar.style.width = total ? `${Math.round((knownInDeck / total) * 100)}%` : "0";
    if (counter) counter.textContent = total ? `Card ${Math.min(flashIndex + 1, total)} of ${total}` : "No cards in this deck";
    if (known) known.textContent = knownGlobal;
    if (learning) learning.textContent = FLASHCARDS.length - knownGlobal;
    if (deck) deck.textContent = deckName(flashDeck);
  }

  function flipCard() {
    const card = $("#flash-card");
    if (!card || card.classList.contains("complete")) return;
    if (!flashOrder.length) return;
    card.classList.toggle("flipped");
    card.setAttribute("aria-pressed", card.classList.contains("flipped") ? "true" : "false");
  }

  function advanceCard(gotIt) {
    if (flashComplete || !flashOrder.length) return;
    const current = currentFlashcard();
    if (!current) return;

    if (gotIt) {
      progress.cards[current.id] = true;
      if (flashDeck === "weak") {
        flashOrder.splice(flashIndex, 1);
        if (!flashOrder.length) flashIndex = 0;
        else flashIndex = flashIndex % flashOrder.length;
      } else {
        flashIndex = (flashIndex + 1) % flashOrder.length;
      }
    } else {
      delete progress.cards[current.id];
      const atEnd = flashIndex >= flashOrder.length - 1;
      flashOrder.splice(flashIndex, 1);
      flashOrder.push(current.id);
      flashIndex = atEnd ? 0 : flashIndex;
    }

    saveProgress();
    renderFlashcard();
    renderReadiness();
    if (currentPage === "progress") renderProgress();
  }

  function shuffleDeck() {
    flashOrder = shuffle(flashOrder);
    flashIndex = 0;
    const card = $("#flash-card");
    if (card) card.classList.remove("flipped");
    renderFlashcard();
    toast("Deck shuffled.");
  }

  function resetCards() {
    openModal({
      title: "Reset flashcard mastery?",
      copy: "This clears which cards you marked as “Got it.” Your quiz scores and notes progress are not affected.",
      ok: "Reset cards",
      cancel: "Cancel",
      danger: true,
      onOk: () => {
        progress.cards = {};
        saveProgress();
        buildDeck();
        renderDeckFilters();
        renderReadiness();
        if (currentPage === "progress") renderProgress();
        toast("Flashcard mastery reset.");
      }
    });
  }

  /* ---------- Code drills ---------- */

  let drillFilter = "all";

  function renderDrillFilters() {
    const wrap = $("#drill-filters");
    if (!wrap) return;
    const options = [
      { id: "all", label: "All modules" },
      ...MODULES.map((m) => ({ id: m.id, label: `M${m.num}` }))
    ];
    wrap.innerHTML = options.map((o) => `<button class="deck-chip ${drillFilter === o.id ? "active" : ""}" data-drill-filter="${o.id}">${esc(o.label)}</button>`).join("");
  }

  function renderDrills() {
    const wrap = $("#drill-grid");
    if (!wrap) return;
    const drills = DRILLS.filter((d) => drillFilter === "all" || d.module === drillFilter);
    if (!drills.length) {
      wrap.innerHTML = `<div class="card card-pad center muted">No drills in this filter.</div>`;
      return;
    }
    wrap.innerHTML = drills.map((d) => {
      const m = moduleById(d.module);
      const revealed = !!progress.drills[d.id];
      return `<div class="card drill-card ${revealed ? "revealed" : ""}" data-drill-card="${d.id}" style="--mod-color:${m.color};--mod-soft:${m.soft}">
        <div class="drill-head">
          <div class="card-ico" style="width:30px;height:30px;border-radius:8px">${icon("i-terminal")}</div>
          <div><b>${esc(d.title)}</b><div class="tiny muted">Predict the output before revealing</div></div>
          <span class="chip ${toneClass(d.module === "m5" ? "blue" : d.module === "m6" ? "violet" : d.module === "m7" ? "rose" : d.module === "m8" ? "green" : d.module === "m9" ? "amber" : "cyan")}">M${m.num}</span>
        </div>
        <div class="drill-body">
          <pre class="code">${esc(d.code)}</pre>
          <div class="drill-actions"><button class="btn btn-sm reveal-btn" data-drill-reveal="${d.id}">${icon("i-play")} Reveal output</button></div>
          <div class="drill-reveal">
            <pre class="output">${esc(d.output)}</pre>
            <div class="drill-why"><b>Why:</b> ${d.why}</div>
          </div>
        </div>
      </div>`;
    }).join("");
  }

  function revealDrill(id) {
    const card = document.querySelector(`[data-drill-card="${id}"]`);
    if (!card) return;
    card.classList.add("revealed");
    if (!progress.drills[id]) {
      progress.drills[id] = true;
      saveProgress();
      if (currentPage === "progress") renderProgress();
      renderReadiness();
    }
  }

  /* ---------- Progress dashboard ---------- */

  function fmtDate(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString(undefined, { month: "short", day: "numeric" }) + " · " +
        d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
    } catch (err) {
      return "—";
    }
  }

  function progressChecklist() {
    const items = [];
    MODULES.forEach((m) => {
      items.push({
        id: `review-${m.id}`,
        label: `Review Module ${m.num}: ${m.short}`,
        detail: "Study notes",
        done: !!progress.reviewed[m.id],
        manual: true,
        module: m.id
      });
    });
    MODE_LIST.filter((m) => m.id.startsWith("quiz-")).forEach((m) => {
      const best = progress.best[m.id]?.pct || 0;
      items.push({
        id: `pass-${m.id}`,
        label: `Pass ${m.title} (${m.pass}%+)`,
        detail: best ? `Best ${best}%` : "Not attempted",
        done: best >= m.pass
      });
    });
    const mixed = progress.best["mixed"]?.pct || 0;
    items.push({ id: "pass-mixed", label: "Pass Mixed Practice (75%+)", detail: mixed ? `Best ${mixed}%` : "Not attempted", done: mixed >= 75 });

    const mockBest = Math.max(0, ...MODE_LIST.filter((m) => m.type === "mock").map((m) => progress.best[m.id]?.pct || 0));
    items.push({ id: "pass-mock", label: "Pass any mock exam (75%+)", detail: mockBest ? `Best ${mockBest}%` : "Not attempted", done: mockBest >= 75 });

    const cards = FLASHCARDS.filter((f) => progress.cards[f.id]).length;
    items.push({ id: "cards-40", label: "Master 40 flashcards", detail: `${cards} / ${FLASHCARDS.length}`, done: cards >= 40 });

    const drills = DRILLS.filter((d) => progress.drills[d.id]).length;
    items.push({ id: "drills-20", label: "Reveal 20 code-output drills", detail: `${drills} / ${DRILLS.length}`, done: drills >= 20 });
    return items;
  }

  function renderChecklist() {
    const wrap = $("#checklist");
    if (!wrap) return;
    const items = progressChecklist();
    wrap.innerHTML = items.map((item) => {
      const chip = item.done ? `<span class="chip green">Done</span>` : `<span class="chip">To do</span>`;
      if (item.manual) {
        return `<label class="check-item ${item.done ? "done" : ""}">
          <input type="checkbox" data-check-module="${item.module}" ${item.done ? "checked" : ""}>
          <span>${esc(item.label)}<small>${esc(item.detail)}</small></span>
          ${chip}
        </label>`;
      }
      return `<div class="check-item ${item.done ? "done" : ""}" style="cursor:default">
        <input type="checkbox" ${item.done ? "checked" : ""} disabled>
        <span>${esc(item.label)}<small>${esc(item.detail)}</small></span>
        ${chip}
      </div>`;
    }).join("");
    const count = items.filter((i) => i.done).length;
    const countEl = $("#check-count");
    if (countEl) countEl.textContent = `${count} / ${items.length}`;
  }

  function renderHistory() {
    const wrap = $("#history-wrap");
    if (!wrap) return;
    const attempts = progress.attempts.slice(0, 20);
    const countEl = $("#history-count");
    if (countEl) countEl.textContent = `${progress.attempts.length} attempt${progress.attempts.length === 1 ? "" : "s"}`;
    if (!attempts.length) {
      wrap.innerHTML = `<div class="history-empty">No attempts yet. Start with a module quiz.</div>`;
      return;
    }
    wrap.innerHTML = `<div class="table-wrap" style="margin:0"><table class="history-table">
      <thead><tr><th>Mode</th><th>Score</th><th>When</th></tr></thead>
      <tbody>${attempts.map((a) => `<tr>
        <td>${esc(a.modeTitle || a.modeId)}</td>
        <td><b style="color:${a.pct >= 75 ? "var(--green)" : "var(--orange)"}">${a.pct}%</b> <span class="tiny muted">${a.score}/${a.total}</span></td>
        <td class="tiny muted">${esc(fmtDate(a.date))}</td>
      </tr>`).join("")}</tbody>
    </table></div>`;
  }

  function renderNextSteps() {
    const wrap = $("#next-steps");
    if (!wrap) return;
    const quizModes = MODE_LIST.filter((m) => m.id.startsWith("quiz-"));
    const ranked = quizModes.map((m) => ({ mode: m, pct: progress.best[m.id]?.pct || 0 })).sort((a, b) => a.pct - b.pct);
    const weakest = ranked[0];
    const cards = FLASHCARDS.filter((f) => progress.cards[f.id]).length;
    const mockBest = Math.max(0, ...MODE_LIST.filter((m) => m.type === "mock").map((m) => progress.best[m.id]?.pct || 0));
    const r = calcReadiness();

    let first;
    if (weakest && weakest.pct < 75) {
      const m = moduleById(weakest.mode.module);
      first = `<div class="card card-pad">
        <div class="chip ${toneClass("blue")}">Priority</div>
        <h3 class="mt-1">Review Module ${m.num}</h3>
        <p class="small muted">${weakest.pct ? `Your best is ${weakest.pct}%.` : "You have not taken this quiz yet."} Start with the notes, then the quiz.</p>
        <div class="row"><button class="btn btn-sm" data-page="study" data-module="${m.id}">Read notes</button><button class="btn btn-sm btn-primary" data-start="${weakest.mode.id}">Take quiz</button></div>
      </div>`;
    } else {
      first = `<div class="card card-pad">
        <div class="chip green">Maintain</div>
        <h3 class="mt-1">Keep every module warm</h3>
        <p class="small muted">All module quizzes are at 75% or better. Take a fresh mixed set to catch forgotten details.</p>
        <button class="btn btn-sm btn-primary" data-start="mixed">Mixed practice</button>
      </div>`;
    }

    const second = `<div class="card card-pad">
      <div class="chip ${cards >= 40 ? "green" : "accent"}">${cards >= 40 ? "On track" : "Next"}</div>
      <h3 class="mt-1">Flashcards: ${cards} / ${FLASHCARDS.length}</h3>
      <p class="small muted">Active recall beats rereading. Mark “Got it” only when you can answer without flipping.</p>
      <button class="btn btn-sm ${cards < 40 ? "btn-primary" : ""}" data-page="cards">Open flashcards</button>
    </div>`;

    const third = `<div class="card card-pad">
      <div class="chip ${mockBest >= 75 ? "green" : "amber"}">${mockBest >= 75 ? "Exam-ready" : "Exam practice"}</div>
      <h3 class="mt-1">${mockBest >= 75 ? "Stay sharp under time" : "Take a timed mock"}</h3>
      <p class="small muted">${mockBest ? `Best mock score: ${mockBest}%.` : "No mock yet."} ${r.overall >= 75 ? "A rapid set keeps your speed up." : "A full paper exposes weak spots before the real thing."}</p>
      <div class="row"><button class="btn btn-sm" data-start="${mockBest >= 75 ? "rapid" : "mock-a"}">${mockBest >= 75 ? "Rapid Fire" : "Mock Exam A"}</button><button class="btn btn-sm btn-ghost" data-page="mock">All mocks</button></div>
    </div>`;

    wrap.innerHTML = first + second + third;
  }

  function renderProgress() {
    renderReadiness();
    renderChecklist();
    renderHistory();
    renderNextSteps();
  }

  function exportProgress() {
    const data = {
      app: "OOP Final Reviewer",
      exportedAt: new Date().toISOString(),
      progress
    };
    try {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "oop-reviewer-progress.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast("Progress exported as JSON.");
    } catch (err) {
      toast("Export failed in this browser.");
    }
  }

  function resetProgress() {
    openModal({
      title: "Reset all progress?",
      copy: "This clears reviewed modules, quiz scores, mock results, flashcard mastery, and drill history in this browser. It cannot be undone.",
      ok: "Reset everything",
      cancel: "Cancel",
      danger: true,
      onOk: () => {
        const theme = document.documentElement.dataset.theme;
        progress = defaultProgress();
        progress.theme = theme;
        progress.lastPage = "progress";
        saveProgress();
        buildDeck();
        renderDeckFilters();
        renderDrills();
        renderDrillFilters();
        renderPracticeHub();
        renderMockHub();
        renderProgress();
        updateReviewedButtons();
        toast("All progress reset.");
      }
    });
  }

  /* ---------- Sharing & printing ---------- */

  async function shareReviewer() {
    const url = location.href;
    if (location.protocol !== "file:" && navigator.share) {
      try {
        await navigator.share({
          title: "OOP Final Exam Reviewer",
          text: "Python OOP reviewer with notes, 84 practice questions, flashcards, and mock exams.",
          url
        });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    if (location.protocol !== "file:" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(url);
        toast("Link copied. Send it to a friend!");
        return;
      } catch (err) {
        /* fall through to the modal */
      }
    }
    openModal({
      title: "Share this reviewer",
      copy: "Send the standalone <b>OOP-Final-Reviewer.html</b> file to your friends. It opens in any browser and works completely offline. If this site is hosted, use the share/copy-link option instead.",
      ok: "Got it",
      cancel: "Close"
    });
  }

  function printCram() {
    go("cram");
    setTimeout(() => window.print(), 180);
  }

  /* ---------- Events ---------- */

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const target = event.target;

      const brand = target.closest("[data-page-link]");
      if (brand) {
        event.preventDefault();
        requestPage("home");
        return;
      }

      const start = target.closest("[data-start]");
      if (start) {
        event.preventDefault();
        requestStartMode(start.dataset.start);
        return;
      }

      const pageBtn = target.closest("[data-page]");
      if (pageBtn) {
        event.preventDefault();
        requestPage(pageBtn.dataset.page, pageBtn.dataset.module);
        return;
      }

      const moduleBtn = target.closest("#module-nav [data-module], .module-tab");
      if (moduleBtn) {
        event.preventDefault();
        requestPage("study", moduleBtn.dataset.module);
        return;
      }

      const quizBtn = target.closest("[data-quiz]");
      if (quizBtn) {
        event.preventDefault();
        requestStartMode(quizBtn.dataset.quiz);
        return;
      }

      const reviewedBtn = target.closest("[data-reviewed]");
      if (reviewedBtn) {
        event.preventDefault();
        toggleReviewed(reviewedBtn.dataset.reviewed);
        return;
      }

      const moduleStep = target.closest("[data-module-nav]");
      if (moduleStep) {
        event.preventDefault();
        stepModule(moduleStep.dataset.moduleNav === "next" ? 1 : -1);
        return;
      }

      const deckBtn = target.closest("[data-deck]");
      if (deckBtn) {
        flashDeck = deckBtn.dataset.deck;
        renderDeckFilters();
        buildDeck();
        return;
      }

      const drillFilterBtn = target.closest("[data-drill-filter]");
      if (drillFilterBtn) {
        drillFilter = drillFilterBtn.dataset.drillFilter;
        renderDrillFilters();
        renderDrills();
        return;
      }

      const reveal = target.closest("[data-drill-reveal]");
      if (reveal) {
        event.preventDefault();
        revealDrill(reveal.dataset.drillReveal);
        return;
      }

      const answer = target.closest("[data-answer]");
      if (answer) {
        event.preventDefault();
        answerQuestion(Number(answer.dataset.answer));
        return;
      }

      const prevQ = target.closest("[data-prev-q]");
      if (prevQ) {
        event.preventDefault();
        goQuestion(quiz ? quiz.index - 1 : 0);
        return;
      }

      const nextQ = target.closest("[data-next-q]");
      if (nextQ) {
        event.preventDefault();
        goQuestion(quiz ? quiz.index + 1 : 0);
        return;
      }

      const palette = target.closest("[data-palette]");
      if (palette) {
        event.preventDefault();
        goQuestion(Number(palette.dataset.palette));
        return;
      }

      const flag = target.closest("[data-flag-q]");
      if (flag) {
        event.preventDefault();
        toggleFlag();
        return;
      }

      const startQuizBtn = target.closest("[data-start-quiz]");
      if (startQuizBtn) {
        event.preventDefault();
        startQuiz();
        return;
      }

      const submitBtn = target.closest("[data-submit-quiz]");
      if (submitBtn) {
        event.preventDefault();
        submitQuizFlow(false);
        return;
      }

      const exit = target.closest("[data-exit-quiz]");
      if (exit) {
        event.preventDefault();
        exitQuiz();
        return;
      }

      const backOrigin = target.closest("[data-back-origin]");
      if (backOrigin) {
        event.preventDefault();
        backToOrigin();
        return;
      }

      const retry = target.closest("[data-retry-quiz]");
      if (retry) {
        event.preventDefault();
        retryQuiz();
        return;
      }

      const retryMiss = target.closest("[data-retry-missed]");
      if (retryMiss) {
        event.preventDefault();
        retryMissed();
        return;
      }

      const filter = target.closest("[data-result-filter]");
      if (filter) {
        event.preventDefault();
        if (quiz) {
          quiz.reviewFilter = filter.dataset.resultFilter;
          renderResults();
        }
        return;
      }
    });

    document.addEventListener("change", (event) => {
      const cb = event.target.closest("[data-check-module]");
      if (!cb) return;
      const mid = cb.dataset.checkModule;
      if (cb.checked) progress.reviewed[mid] = true;
      else delete progress.reviewed[mid];
      saveProgress();
      updateReviewedButtons();
      renderReadiness();
      renderProgress();
    });

    document.addEventListener("keydown", (event) => {
      const modal = $("#modal");
      if (event.key === "Escape") {
        if (modal && modal.classList.contains("show")) closeModal();
        else closeSidebar();
        return;
      }
      if (modal && modal.classList.contains("show")) return;

      if (currentPage === "cards") {
        const tag = (event.target.tagName || "").toLowerCase();
        const interactive = event.target.closest("button, a, input, select, textarea");
        if (interactive) return;
        if (event.key === " " || event.key === "Spacebar") {
          event.preventDefault();
          flipCard();
          return;
        }
        if (event.key === "1") {
          event.preventDefault();
          advanceCard(false);
          return;
        }
        if (event.key === "2") {
          event.preventDefault();
          advanceCard(true);
          return;
        }
      }

      if (currentPage === "quiz" && quiz && quiz.started && !quiz.submitted) {
        if (["1", "2", "3", "4"].includes(event.key)) {
          event.preventDefault();
          answerQuestion(Number(event.key) - 1);
          return;
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goQuestion(quiz.index - 1);
          return;
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          goQuestion(quiz.index + 1);
          return;
        }
        if (event.key.toLowerCase() === "f") {
          event.preventDefault();
          toggleFlag();
          return;
        }
      }
    });

    $("#theme-toggle")?.addEventListener("click", () => {
      setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });
    $("#print-btn")?.addEventListener("click", () => window.print());
    $("#footer-print")?.addEventListener("click", () => window.print());
    $("#cram-print")?.addEventListener("click", printCram);
    $("#share-btn")?.addEventListener("click", shareReviewer);
    $("#menu-btn")?.addEventListener("click", toggleSidebar);
    $("#quick-quiz")?.addEventListener("click", () => requestStartMode("quick"));
    $("#home-quick")?.addEventListener("click", () => requestStartMode("quick"));
    $("#cards-reset")?.addEventListener("click", resetCards);
    $("#reset-progress")?.addEventListener("click", resetProgress);
    $("#export-progress")?.addEventListener("click", exportProgress);
    $("#flash-again")?.addEventListener("click", () => advanceCard(false));
    $("#flash-got")?.addEventListener("click", () => advanceCard(true));
    $("#flash-shuffle")?.addEventListener("click", shuffleDeck);
    $("#flash-card")?.addEventListener("click", flipCard);
    $("#flash-card")?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        flipCard();
      }
    });

    $("#modal-cancel")?.addEventListener("click", closeModal);
    $("#modal-ok")?.addEventListener("click", runModalAction);
    $("#overlay")?.addEventListener("click", () => {
      const sidebar = $("#sidebar");
      if (sidebar && sidebar.classList.contains("open")) closeSidebar();
      else closeModal();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) closeSidebar();
    });
  }

  /* ---------- Init ---------- */

  function init() {
    initTheme();
    renderPracticeHub();
    renderMockHub();
    renderDeckFilters();
    buildDeck();
    renderDrillFilters();
    renderDrills();
    renderProgress();
    renderReadiness();
    updateReviewedButtons();
    updateModuleNavButtons();
    bindEvents();

    const validPages = ["home", "study", "practice", "mock", "cards", "drills", "cram", "progress"];
    const startPage = validPages.includes(progress.lastPage) ? progress.lastPage : "home";
    go(startPage);
  }

  init();
})();


