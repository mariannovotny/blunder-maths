// Inspector Blunder's Maths Lab — Interactive Game Controller
(function () {
  const STORAGE_KEY = "blunder_maths_uk_v1";
  const DATA = window.BLUNDER_DATA;
  const GEN = window.BlunderGenerators;
  const SFX = window.BlunderSound;

  let profile = loadProfile();

  // Case State
  let currentCase = null;
  let culprit = null;
  let eliminationPlan = [];
  let eliminatedIds = new Set();
  let missions = [];
  let missionIndex = 0;
  let missionOutcomes = []; // null | "won" | "missed"
  let triesLeft = 2;
  let missionFinished = false;
  let selectedCoord = null;
  let blunderStepCaught = false;

  // Optional 8-Minute SATs Sprint Timer
  let sprintEnabled = false;
  let sprintSecondsLeft = 8 * 60;
  let sprintTimerId = null;

  const els = {
    tierSelect: document.getElementById("tierSelect"),
    topicSelect: document.getElementById("topicSelect"),
    sprintBtn: document.getElementById("sprintBtn"),
    newCaseBtn: document.getElementById("newCaseBtn"),
    badgesBtn: document.getElementById("badgesBtn"),
    badgeCount: document.getElementById("badgeCount"),
    muteBtn: document.getElementById("muteBtn"),
    caseTitle: document.getElementById("caseTitle"),
    missionDots: document.getElementById("missionDots"),
    timerPill: document.getElementById("timerPill"),
    missionTitle: document.getElementById("missionTitle"),
    missionTierPill: document.getElementById("missionTierPill"),
    triesPill: document.getElementById("triesPill"),
    missionPrompt: document.getElementById("missionPrompt"),
    visualStage: document.getElementById("visualStage"),
    answerArea: document.getElementById("answerArea"),
    feedbackBox: document.getElementById("feedbackBox"),
    blunderAvatar: document.getElementById("blunderAvatar"),
    blunderBubble: document.getElementById("blunderBubble"),
    mobileBlunderAvatar: document.getElementById("mobileBlunderAvatar"),
    mobileBlunderBubble: document.getElementById("mobileBlunderBubble"),
    mobileScorePill: document.getElementById("mobileScorePill"),
    forensicText: document.getElementById("forensicText"),
    suspectsRemaining: document.getElementById("suspectsRemaining"),
    suspectGrid: document.getElementById("suspectGrid"),
    toggleScratchBtn: document.getElementById("toggleScratchBtn"),
    scratchControls: document.getElementById("scratchControls"),
    clearScratchBtn: document.getElementById("clearScratchBtn"),
    scratchBody: document.getElementById("scratchBody"),
    scratchCanvas: document.getElementById("scratchCanvas"),
    victoryModal: document.getElementById("victoryModal"),
    culpritReveal: document.getElementById("culpritReveal"),
    victoryStats: document.getElementById("victoryStats"),
    newBadgesWrap: document.getElementById("newBadgesWrap"),
    nextCaseBtn: document.getElementById("nextCaseBtn"),
    badgesModal: document.getElementById("badgesModal"),
    badgesSub: document.getElementById("badgesSub"),
    badgeGrid: document.getElementById("badgeGrid"),
    confettiLayer: document.getElementById("confettiLayer")
  };

  // =========================================================
  // PERSISTENCE & BADGES
  // =========================================================

  function loadProfile() {
    const defaults = {
      tier: "gd",
      topic: "all",
      badges: [],
      casesSolved: 0,
      muted: false
    };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      return saved ? { ...defaults, ...saved } : defaults;
    } catch {
      return defaults;
    }
  }

  function saveProfile() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {}
  }

  function unlockBadge(id) {
    if (!id || profile.badges.includes(id)) return null;
    const def = DATA.BADGES.find((b) => b.id === id);
    if (!def) return null;
    profile.badges.push(id);
    saveProfile();
    updateBadgeCount();
    return def;
  }

  function updateBadgeCount() {
    els.badgeCount.textContent = `${profile.badges.length}/${DATA.BADGES.length}`;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // =========================================================
  // INSPECTOR BLUNDER & SPEECH
  // =========================================================

  function sayBlunder(kind, customText) {
    const text = customText || pick(DATA.QUIPS[kind] || DATA.QUIPS.welcome);
    els.blunderBubble.textContent = text;
    if (els.mobileBlunderBubble) els.mobileBlunderBubble.textContent = text;
    const anim = kind === "nudge" || kind === "miss" || kind === "blunderWrongStep" ? "anim-shake" : "anim-bounce";
    [els.blunderAvatar, els.mobileBlunderAvatar].forEach((av) => {
      if (!av) return;
      av.classList.remove("anim-bounce", "anim-shake");
      void av.offsetWidth;
      av.classList.add(anim);
    });
  }

  // =========================================================
  // CASE LIFECYCLE & TIMER
  // =========================================================

  function startNewCase() {
    currentCase = pick(DATA.CASES);
    culprit = pick(DATA.SUSPECTS);
    eliminationPlan = DATA.buildCaseEliminationPlan(culprit);
    eliminatedIds = new Set();
    missions = GEN.generateCaseMissions(profile.topic, profile.tier);
    missionIndex = 0;
    missionOutcomes = [null, null, null, null, null];

    els.caseTitle.textContent = currentCase.title;
    els.forensicText.textContent = currentCase.brief;

    resetSprintTimer();
    renderSuspectBoard();
    loadMission(0);
    sayBlunder("welcome");
  }

  function resetSprintTimer() {
    clearInterval(sprintTimerId);
    sprintTimerId = null;
    if (!sprintEnabled) {
      els.timerPill.style.display = "none";
      return;
    }
    sprintSecondsLeft = 8 * 60;
    els.timerPill.style.display = "inline-block";
    renderTimer();
    sprintTimerId = setInterval(() => {
      sprintSecondsLeft = Math.max(0, sprintSecondsLeft - 1);
      renderTimer();
      if (sprintSecondsLeft === 0) {
        clearInterval(sprintTimerId);
        sayBlunder("nudge", "⏱️ Sprint bell rang! No stress — finish the mystery at your own pace!");
      }
    }, 1000);
  }

  function renderTimer() {
    const m = Math.floor(sprintSecondsLeft / 60);
    const s = sprintSecondsLeft % 60;
    els.timerPill.textContent = `⏱️ ${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderMissionDots() {
    els.missionDots.innerHTML = "";
    const wonCount = missionOutcomes.filter((x) => x === "won").length;
    if (els.mobileScorePill) {
      els.mobileScorePill.textContent = `${missionIndex + 1}/5 • ⭐${wonCount}`;
    }
    for (let i = 0; i < 5; i++) {
      const dot = document.createElement("span");
      dot.className = "m-dot";
      if (missionOutcomes[i] === "won") {
        dot.classList.add("won");
        dot.textContent = "✓";
      } else if (missionOutcomes[i] === "missed") {
        dot.classList.add("missed");
        dot.textContent = "✕";
      } else {
        dot.textContent = String(i + 1);
        if (i === missionIndex) dot.classList.add("current");
      }
      els.missionDots.appendChild(dot);
    }
  }

  // =========================================================
  // SUSPECT BOARD
  // =========================================================

  function renderSuspectBoard() {
    const remaining = DATA.SUSPECTS.length - eliminatedIds.size;
    els.suspectsRemaining.textContent =
      remaining === 1 ? "1 CULPRIT LEFT! 🚨" : `${remaining} suspects left`;

    els.suspectGrid.innerHTML = "";
    for (const s of DATA.SUSPECTS) {
      const isElim = eliminatedIds.has(s.id);
      const card = document.createElement("div");
      card.className = "suspect-card" + (isElim ? " eliminated" : "");
      card.innerHTML = `
        <div class="suspect-portrait">${DATA.SUSPECT_SVGS[s.id]}</div>
        <div class="suspect-name">${s.name}</div>
        <div class="suspect-meta">#${s.badgeNum} • ${s.hatColour} Hat • ${s.pet}</div>
        ${isElim ? '<div class="innocent-stamp">INNOCENT ✓</div>' : ""}
      `;
      els.suspectGrid.appendChild(card);
    }
  }

  function eliminateNextSuspect() {
    const step = eliminationPlan[missionIndex];
    if (!step || eliminatedIds.has(step.eliminatedId)) return;
    eliminatedIds.add(step.eliminatedId);
    els.forensicText.textContent = step.clueText;
    SFX.playStamp();
    renderSuspectBoard();
  }

  // =========================================================
  // MISSION RENDERING (Number, Interactive Grid, & Blunder Notebook)
  // =========================================================

  function loadMission(idx) {
    missionIndex = idx;
    triesLeft = 2;
    missionFinished = false;
    selectedCoord = null;
    blunderStepCaught = false;
    clearScratchpad();

    const m = missions[missionIndex];
    const tierNames = { core: "KS2 Core", gd: "Greater Depth", pmc: "Brain-Twister" };
    els.missionTitle.textContent = m.title;
    els.missionTierPill.textContent = tierNames[m.tier] || "Greater Depth";
    els.missionPrompt.textContent = m.prompt;
    updateTriesPill();
    renderMissionDots();

    els.feedbackBox.className = "feedback-box";
    els.feedbackBox.innerHTML = "";

    if (m.inputType === "coordinate") {
      renderCoordinateMission(m);
    } else if (m.inputType === "blunder") {
      renderBlunderMission(m);
    } else {
      renderNumberMission(m);
    }
  }

  function updateTriesPill() {
    els.triesPill.textContent = `Tries: ${"❤️".repeat(triesLeft)}${"🖤".repeat(2 - triesLeft)}`;
  }

  function renderNumberMission(m) {
    els.visualStage.innerHTML = m.visualHtml || "";
    els.answerArea.innerHTML = `
      <div class="num-input-wrap">
        ${m.prefix ? `<span class="num-prefix">${m.prefix}</span>` : ""}
        <input type="number" step="any" inputmode="decimal" id="numAnswerInput" class="num-input" placeholder="?" autocomplete="off" />
        ${m.unit && m.unit !== m.prefix ? `<span class="num-unit">${m.unit}</span>` : ""}
      </div>
      <button type="button" class="btn btn-good" id="submitNumBtn">✓ Check Answer</button>
    `;

    const input = document.getElementById("numAnswerInput");
    const submitBtn = document.getElementById("submitNumBtn");
    submitBtn.addEventListener("click", () => handleNumericSubmit(m));
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleNumericSubmit(m);
      }
    });
    setTimeout(() => input.focus(), 60);
  }

  function renderCoordinateMission(m) {
    const size = 320;
    const pad = 28;
    const step = (size - 2 * pad) / 10; // -5 to +5 => 10 intervals
    const toPxX = (x) => pad + (x + 5) * step;
    const toPxY = (y) => pad + (5 - y) * step;

    let lines = "";
    for (let v = -5; v <= 5; v++) {
      const px = toPxX(v);
      const py = toPxY(v);
      const isAxisX = v === 0;
      const strokeX = isAxisX ? (m.highlightAxis === "y" ? "#dc2626" : "#1e293b") : "#cbd5e1";
      const strokeY = isAxisX ? (m.highlightAxis === "x" ? "#dc2626" : "#1e293b") : "#cbd5e1";
      const wX = isAxisX ? (m.highlightAxis === "y" ? 4 : 2.5) : 1;
      const wY = isAxisX ? (m.highlightAxis === "x" ? 4 : 2.5) : 1;
      lines += `<line x1="${px}" y1="${pad}" x2="${px}" y2="${size - pad}" stroke="${strokeX}" stroke-width="${wX}"/>`;
      lines += `<line x1="${pad}" y1="${py}" x2="${size - pad}" y2="${py}" stroke="${strokeY}" stroke-width="${wY}"/>`;
      if (v !== 0) {
        lines += `<text x="${px}" y="${toPxY(0) + 14}" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">${v}</text>`;
        lines += `<text x="${toPxX(0) - 10}" y="${py + 3.5}" text-anchor="end" font-size="10" font-weight="800" fill="#475569">${v}</text>`;
      }
    }

    // Optional edges (parallelogram)
    let edgesSvg = "";
    if (m.gridEdges) {
      for (const [x1, y1, x2, y2] of m.gridEdges) {
        edgesSvg += `<line x1="${toPxX(x1)}" y1="${toPxY(y1)}" x2="${toPxX(x2)}" y2="${toPxY(y2)}" stroke="#2563eb" stroke-width="3" stroke-dasharray="5 3"/>`;
      }
    }

    // Given points
    let ptsSvg = "";
    for (const p of m.gridPoints || []) {
      const cx = toPxX(p.x);
      const cy = toPxY(p.y);
      ptsSvg += `
        <circle cx="${cx}" cy="${cy}" r="6.5" fill="${p.color}" stroke="#ffffff" stroke-width="2"/>
        <text x="${cx + 8}" y="${cy - 7}" font-size="11.5" font-weight="900" fill="${p.color}">${p.label}</text>
      `;
    }

    // Clickable hit targets on all 121 integer intersections!
    let hits = "";
    for (let x = -5; x <= 5; x++) {
      for (let y = -5; y <= 5; y++) {
        hits += `<circle class="coord-hit" data-x="${x}" data-y="${y}" cx="${toPxX(x)}" cy="${toPxY(y)}" r="11" fill="transparent"/>`;
      }
    }

    els.visualStage.innerHTML = `
      <svg viewBox="0 0 ${size} ${size}" class="coord-svg" id="coordSvg" aria-label="4-quadrant coordinate grid">
        <rect x="${pad}" y="${pad}" width="${size - 2 * pad}" height="${size - 2 * pad}" fill="#ffffff"/>
        ${lines}
        <text x="${size - 12}" y="${toPxY(0) + 4}" font-size="12" font-weight="900" fill="#1e293b">x</text>
        <text x="${toPxX(0) + 6}" y="16" font-size="12" font-weight="900" fill="#1e293b">y</text>
        ${edgesSvg}
        ${ptsSvg}
        <g id="userPinGroup"></g>
        ${hits}
      </svg>
      <div class="coord-readout" id="coordReadout">Tap any grid intersection to place your pin!</div>
    `;

    els.answerArea.innerHTML = `
      <button type="button" class="btn btn-good" id="lockPlotBtn" disabled>📍 Lock Plot!</button>
    `;

    const svg = document.getElementById("coordSvg");
    const pinGroup = document.getElementById("userPinGroup");
    const readout = document.getElementById("coordReadout");
    const lockBtn = document.getElementById("lockPlotBtn");

    svg.querySelectorAll(".coord-hit").forEach((dot) => {
      dot.addEventListener("click", () => {
        if (missionFinished) return;
        const x = parseInt(dot.dataset.x, 10);
        const y = parseInt(dot.dataset.y, 10);
        selectedCoord = { x, y };
        SFX.playClick();
        const cx = toPxX(x);
        const cy = toPxY(y);
        pinGroup.innerHTML = `
          <circle cx="${cx}" cy="${cy}" r="10" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="2.5"/>
          <circle cx="${cx}" cy="${cy}" r="4.5" fill="#dc2626"/>
        `;
        readout.textContent = `Selected point: (${x}, ${y})`;
        lockBtn.disabled = false;
      });
    });

    lockBtn.addEventListener("click", () => handleCoordinateSubmit(m, toPxX, toPxY));
  }

  function renderBlunderMission(m) {
    const nb = document.createElement("div");
    nb.className = "notebook";
    const head = document.createElement("div");
    head.className = "notebook-head";
    head.textContent = "📓 Inspector Blunder's Working Out (Tap the BROKEN step!)";
    nb.appendChild(head);

    m.notebookSteps.forEach((txt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "notebook-step";
      btn.dataset.stepIdx = String(idx);
      const span = document.createElement("span");
      span.textContent = txt;
      btn.appendChild(span);
      btn.addEventListener("click", () => handleBlunderStepClick(m, idx, btn));
      nb.appendChild(btn);
    });

    els.visualStage.innerHTML = "";
    els.visualStage.appendChild(nb);
    els.answerArea.innerHTML = `<div style="font-weight:800; color:var(--muted);">👆 Step 1: Tap the line in Blunder's notebook where his maths goes wrong!</div>`;
  }

  function handleBlunderStepClick(m, idx, btn) {
    if (missionFinished || blunderStepCaught) return;
    if (idx === m.wrongStepIndex) {
      blunderStepCaught = true;
      SFX.playBlunderCatch();
      btn.classList.add("caught");
      const tag = document.createElement("span");
      tag.className = "busted-tag";
      tag.textContent = "BUSTED! 💥";
      btn.appendChild(tag);
      els.visualStage.querySelectorAll(".notebook-step").forEach((b, i) => {
        b.disabled = true;
        if (i !== idx) b.classList.add("ok-step");
      });
      sayBlunder("blunderCaught");

      // Unlock Step 2: Enter the TRUE answer!
      els.answerArea.innerHTML = `
        <div class="num-input-wrap">
          ${m.prefix ? `<span class="num-prefix">${m.prefix}</span>` : ""}
          <input type="number" step="any" inputmode="decimal" id="numAnswerInput" class="num-input" placeholder="?" autocomplete="off" />
          ${m.unit && m.unit !== m.prefix ? `<span class="num-unit">${m.unit}</span>` : ""}
        </div>
        <button type="button" class="btn btn-good" id="submitNumBtn">✓ Fix Blunder's Answer!</button>
      `;
      const input = document.getElementById("numAnswerInput");
      document.getElementById("submitNumBtn").addEventListener("click", () => handleNumericSubmit(m));
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handleNumericSubmit(m);
        }
      });
      setTimeout(() => input.focus(), 60);
    } else {
      SFX.playNudge();
      btn.classList.add("ok-step");
      btn.disabled = true;
      sayBlunder("blunderWrongStep");
    }
  }

  // =========================================================
  // ANSWER VERIFICATION (ANTI-HACK 2-TRY LOOP)
  // =========================================================

  function handleNumericSubmit(m) {
    if (missionFinished) return;
    const input = document.getElementById("numAnswerInput");
    if (!input) return;
    const raw = input.value.trim();
    if (raw === "") return;
    const val = parseFloat(raw);
    if (!Number.isFinite(val)) return;

    const isRight = Math.abs(val - m.answer) < 1e-6;
    if (isRight) {
      finishMissionSuccess(m);
    } else {
      handleMissionMiss(m);
      input.select();
    }
  }

  function handleCoordinateSubmit(m, toPxX, toPxY) {
    if (missionFinished || !selectedCoord) return;
    const isRight = selectedCoord.x === m.answerCoord.x && selectedCoord.y === m.answerCoord.y;
    if (isRight) {
      finishMissionSuccess(m);
    } else {
      handleMissionMiss(m, () => {
        // On final miss, show the true green target on the grid!
        const pinGroup = document.getElementById("userPinGroup");
        if (pinGroup) {
          const cx = toPxX(m.answerCoord.x);
          const cy = toPxY(m.answerCoord.y);
          pinGroup.innerHTML += `
            <circle cx="${cx}" cy="${cy}" r="10" fill="rgba(22,163,74,0.28)" stroke="#16a34a" stroke-width="3"/>
            <circle cx="${cx}" cy="${cy}" r="4.5" fill="#16a34a"/>
          `;
        }
      });
    }
  }

  function finishMissionSuccess(m) {
    missionFinished = true;
    missionOutcomes[missionIndex] = "won";

    if (m.topic === "angles") SFX.playLaser();
    else SFX.playCorrect();
    spawnConfetti(14);
    sayBlunder("right");
    eliminateNextSuspect();

    // Unlock topic mastery badge if solved on Try #1!
    if (triesLeft === 2) {
      const topicMeta = GEN.TOPICS.find((t) => t.id === m.topic);
      if (topicMeta && topicMeta.badgeId) unlockBadge(topicMeta.badgeId);
    }

    disableAnswerInputs();
    renderMissionDots();
    showWorkedFeedback(m, true);
  }

  function handleMissionMiss(m, onRevealExtra) {
    triesLeft--;
    updateTriesPill();

    if (triesLeft > 0) {
      SFX.playNudge();
      sayBlunder("nudge");
      els.feedbackBox.className = "feedback-box fb-nudge visible";
      els.feedbackBox.innerHTML = `<strong>🔍 Trap Radar Nudge (1 try left!):</strong> ${m.trapNudge}`;
      return;
    }

    // 2nd miss -> show clear worked solution so she learns the method cleanly
    missionFinished = true;
    missionOutcomes[missionIndex] = "missed";
    SFX.playNudge();
    sayBlunder("miss");
    eliminateNextSuspect();
    if (onRevealExtra) onRevealExtra();
    disableAnswerInputs();
    renderMissionDots();
    showWorkedFeedback(m, false);
  }

  function disableAnswerInputs() {
    els.answerArea.querySelectorAll("input, button").forEach((el) => {
      el.disabled = true;
    });
  }

  function showWorkedFeedback(m, won) {
    const isLast = missionIndex === 4;
    const ansLabel =
      m.inputType === "coordinate"
        ? `(${m.answerCoord.x}, ${m.answerCoord.y})`
        : `${m.prefix || ""}${m.answer}${m.unit && m.unit !== m.prefix ? " " + m.unit : ""}`;

    els.feedbackBox.className = `feedback-box ${won ? "fb-good" : "fb-solution"} visible`;
    const head = won
      ? `✅ <strong>SPOT ON! Answer: ${ansLabel}</strong>`
      : `📘 <strong>Lab Solution — Answer: ${ansLabel}</strong>`;

    const stepsHtml = m.steps.map((s) => `<li>${s}</li>`).join("");
    els.feedbackBox.innerHTML = `
      <div>${head}</div>
      <ol class="steps-list">${stepsHtml}</ol>
      <div class="fb-next-row">
        <button type="button" class="btn btn-primary" id="nextMissionBtn">
          ${isLast ? "🚨 Unmask the Culprit! →" : `Next Mission (${missionIndex + 2}/5) →`}
        </button>
      </div>
    `;
    document.getElementById("nextMissionBtn").addEventListener("click", () => {
      SFX.playClick();
      if (isLast) finishCase();
      else loadMission(missionIndex + 1);
    });
  }

  function finishCase() {
    clearInterval(sprintTimerId);
    SFX.playCaseSolved();
    spawnConfetti(48);

    const wonCount = missionOutcomes.filter((x) => x === "won").length;
    profile.casesSolved++;
    saveProfile();

    const newBadges = [];
    const b1 = unlockBadge("case-1");
    if (b1) newBadges.push(b1);
    if (profile.casesSolved >= 3) {
      const b3 = unlockBadge("case-3");
      if (b3) newBadges.push(b3);
    }
    if (wonCount === 5) {
      const bp = unlockBadge("perfect-case");
      if (bp) newBadges.push(bp);
    }

    els.culpritReveal.innerHTML = `
      <div class="culprit-tag">GUILTY CULPRIT UNMASKED!</div>
      <div class="culprit-portrait">${DATA.SUSPECT_SVGS[culprit.id]}</div>
      <div style="font-family:var(--font-display); font-size:1.35rem; font-weight:900;">${culprit.name}</div>
      <div style="font-size:0.82rem; color:var(--muted); font-weight:700;">${culprit.role} • Badge #${culprit.badgeNum}</div>
      <p class="culprit-confession">${culprit.confession}</p>
    `;

    const sprintMsg = sprintEnabled ? ` • Time remaining: ${els.timerPill.textContent}` : "";
    els.victoryStats.textContent = `You solved ${wonCount}/5 missions in "${currentCase.title}"!${sprintMsg}`;

    els.newBadgesWrap.innerHTML = newBadges
      .map(
        (b) => `
      <div class="new-badge-box">
        <div style="font-size:2rem;">${b.emoji}</div>
        <div>
          <div style="font-size:0.72rem; font-weight:900; color:var(--good); text-transform:uppercase;">New Badge Unlocked!</div>
          <div style="font-family:var(--font-display); font-weight:900;">${b.title}</div>
          <div style="font-size:0.8rem; opacity:0.85;">${b.desc}</div>
        </div>
      </div>`
      )
      .join("");

    openModal("victoryModal");
  }

  // =========================================================
  // WORKING-OUT SCRATCHPAD (Finger, Pencil & Mouse!)
  // =========================================================

  function initScratchpad() {
    const canvas = els.scratchCanvas;
    const ctx = canvas.getContext("2d");
    let drawing = false;

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
      };
    }

    canvas.addEventListener("pointerdown", (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.strokeStyle = "#1d4ed8";
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      const p = getPos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    const stop = () => {
      drawing = false;
    };
    canvas.addEventListener("pointerup", stop);
    canvas.addEventListener("pointercancel", stop);
  }

  function clearScratchpad() {
    const c = els.scratchCanvas;
    if (!c) return;
    c.getContext("2d").clearRect(0, 0, c.width, c.height);
  }

  // =========================================================
  // MODALS, CONFETTI & EVENTS
  // =========================================================

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("open");
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("open");
  }

  function renderBadgesModal() {
    els.badgesSub.textContent = `You've unlocked ${profile.badges.length} of ${DATA.BADGES.length} Detective Badges!`;
    els.badgeGrid.innerHTML = DATA.BADGES.map((b) => {
      const has = profile.badges.includes(b.id);
      return `
        <div class="badge-card ${has ? "" : "locked"}">
          <div class="badge-emoji">${has ? b.emoji : "❓"}</div>
          <div class="badge-title">${has ? b.title : "Mystery Badge"}</div>
          <div class="badge-desc">${b.desc}</div>
        </div>
      `;
    }).join("");
  }

  function spawnConfetti(count) {
    const items = ["🔎", "⭐", "🍪", "📐", "🎉", "🧠"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      el.textContent = items[i % items.length];
      el.style.left = `${Math.random() * 94 + 3}vw`;
      el.style.setProperty("--dur", `${(1.4 + Math.random() * 1.2).toFixed(2)}s`);
      el.style.setProperty("--drift", `${Math.round((Math.random() - 0.5) * 160)}px`);
      el.style.animationDelay = `${(Math.random() * 0.3).toFixed(2)}s`;
      els.confettiLayer.appendChild(el);
      setTimeout(() => el.remove(), 3000);
    }
  }

  function bindEvents() {
    els.tierSelect.value = profile.tier;
    els.topicSelect.value = profile.topic;

    els.tierSelect.addEventListener("change", () => {
      profile.tier = els.tierSelect.value;
      saveProfile();
      startNewCase();
    });

    els.topicSelect.addEventListener("change", () => {
      profile.topic = els.topicSelect.value;
      saveProfile();
      startNewCase();
    });

    els.sprintBtn.addEventListener("click", () => {
      sprintEnabled = !sprintEnabled;
      els.sprintBtn.textContent = sprintEnabled ? "⏱️ 8m Sprint ON" : "⏱️ Relaxed";
      els.sprintBtn.classList.toggle("btn-secondary", sprintEnabled);
      resetSprintTimer();
    });

    els.newCaseBtn.addEventListener("click", () => {
      SFX.playClick();
      startNewCase();
    });

    els.badgesBtn.addEventListener("click", () => {
      SFX.playClick();
      renderBadgesModal();
      openModal("badgesModal");
    });

    els.muteBtn.addEventListener("click", () => {
      profile.muted = !profile.muted;
      SFX.setMuted(profile.muted);
      saveProfile();
      els.muteBtn.textContent = profile.muted ? "🔇 Off" : "🔊 On";
    });

    els.toggleScratchBtn.addEventListener("click", () => {
      const open = els.scratchBody.style.display === "none";
      els.scratchBody.style.display = open ? "block" : "none";
      els.scratchControls.style.display = open ? "flex" : "none";
      els.toggleScratchBtn.textContent = open
        ? "✏️ Hide Working-Out Scratchpad"
        : "✏️ Show Working-Out Scratchpad";
    });

    els.clearScratchBtn.addEventListener("click", () => {
      SFX.playClick();
      clearScratchpad();
    });

    [els.blunderAvatar, els.mobileBlunderAvatar].forEach((av) => {
      if (!av) return;
      av.addEventListener("click", () => {
        SFX.playClick();
        sayBlunder("welcome");
      });
    });

    els.nextCaseBtn.addEventListener("click", () => {
      closeModal("victoryModal");
      startNewCase();
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.classList.remove("open");
      });
    });
  }

  function init() {
    SFX.setMuted(profile.muted);
    els.muteBtn.textContent = profile.muted ? "🔇 Off" : "🔊 On";
    els.blunderAvatar.innerHTML = DATA.BLUNDER_SVG;
    if (els.mobileBlunderAvatar) els.mobileBlunderAvatar.innerHTML = DATA.BLUNDER_SVG;
    updateBadgeCount();
    initScratchpad();
    bindEvents();
    startNewCase();
  }

  init();
})();
