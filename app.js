// ==========================================================================
// 紙隙檔案室 (The Paper-Gap Archives) - 遊戲主邏輯 (app.js)
// 完整資料驅動支援 10+ 案件・Web Audio 擬真音效・Web Speech API (zh-TW) 語音朗讀
// ==========================================================================
(function () {
  "use strict";

  const CASES = window.CASE_DATA || [];
  const STORAGE_KEY = "paper_gap_archives_v1";

  const state = {
    playMode: "kid",        // "kid" | "adult"
    fontLarge: false,
    sfxOn: true,
    activeCategory: "all",  // "all" | "台灣歷史" | "科普觀察" | "日常推理"
    solvedCases: [],        // case IDs
    progressByCase: {},     // { [caseId]: { unlockedIdx, foundClues: [], stageDone: {} } }

    activeCaseId: null,
    activeStageIdx: 0,
    missCount: {},          // { [stageKey]: number }
    acrosticFoundLines: {}, // { [caseId]: number[] }
    clockByCase: {},        // { [caseId]: { hour, minute } }
    dispatchSelections: {}  // { [caseId]: { [key]: string } }
  };

  // ========================================================================
  // 本機存檔管理
  // ========================================================================
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved) return;
      state.playMode = saved.playMode === "adult" ? "adult" : "kid";
      state.fontLarge = Boolean(saved.fontLarge);
      state.sfxOn = saved.sfxOn !== false;
      state.solvedCases = Array.isArray(saved.solvedCases) ? saved.solvedCases : [];
      state.progressByCase = saved.progressByCase || {};
    } catch (e) {
      console.warn("讀取進度失敗：", e);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          playMode: state.playMode,
          fontLarge: state.fontLarge,
          sfxOn: state.sfxOn,
          solvedCases: state.solvedCases,
          progressByCase: state.progressByCase
        })
      );
    } catch (e) {
      console.warn("儲存進度失敗：", e);
    }
  }

  function ensureCaseProgress(caseId) {
    if (!state.progressByCase[caseId]) {
      state.progressByCase[caseId] = {
        unlockedIdx: 0,
        foundClues: [],
        stageDone: {}
      };
    }
    return state.progressByCase[caseId];
  }

  // ========================================================================
  // Web Audio API 擬真音效合成器
  // ========================================================================
  let audioCtx = null;

  function getAudioCtx() {
    if (!state.sfxOn) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playPaperRustle() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const len = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI) * 0.25;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;
    filter.Q.value = 0.8;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.28, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.14);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start();
  }

  function playHighlighter() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  function playSoftTap() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.08);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  function playBellChime(times) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const count = times || 2;
    for (let i = 0; i < count; i++) {
      const start = ctx.currentTime + i * 0.38;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(659.25, start);
      gain.gain.setValueAtTime(0.2, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.65);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.68);
    }
  }

  function playSealStamp() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const thud = ctx.createOscillator();
    const tGain = ctx.createGain();
    thud.type = "sine";
    thud.frequency.setValueAtTime(145, now);
    thud.frequency.exponentialRampToValueAtTime(48, now + 0.18);
    tGain.gain.setValueAtTime(0.32, now);
    tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    thud.connect(tGain).connect(ctx.destination);
    thud.start(now);
    thud.stop(now + 0.24);

    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = now + 0.16 + idx * 0.06;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.1, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  }

  // ========================================================================
  // Web Speech API (zh-TW 語音朗讀)
  // ========================================================================
  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    const btn = document.getElementById("btn-read-aloud");
    if (btn) {
      btn.classList.remove("speaking");
      btn.textContent = "🔊 朗讀此頁";
    }
  }

  function toggleSpeakCurrentDoc(stage) {
    if (!("speechSynthesis" in window)) {
      alert("你目前的瀏覽器不支援語音朗讀功能喔！");
      return;
    }
    const btn = document.getElementById("btn-read-aloud");
    if (window.speechSynthesis.speaking) {
      stopSpeaking();
      return;
    }

    const cleanParagraphs = (stage.paragraphs || []).map((p) =>
      p.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, "$1")
    );
    if (stage.poemLines) {
      cleanParagraphs.push(stage.poemLines.join(" "));
    }
    const fullText = `${stage.docType}。${stage.taskTitle}。${cleanParagraphs.join(" ")}`;

    const utter = new SpeechSynthesisUtterance(fullText);
    utter.lang = "zh-TW";
    utter.rate = 0.94;
    const voices = window.speechSynthesis.getVoices();
    const twVoice = voices.find((v) => v.lang === "zh-TW") || voices.find((v) => v.lang.startsWith("zh"));
    if (twVoice) utter.voice = twVoice;

    utter.onend = () => stopSpeaking();
    utter.onerror = () => stopSpeaking();

    btn.classList.add("speaking");
    btn.textContent = "⏹ 停止朗讀";
    window.speechSynthesis.speak(utter);
  }

  // ========================================================================
  // UI 工具與視圖切換
  // ========================================================================
  function switchView(viewName) {
    stopSpeaking();
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applyGlobalPreferences() {
    document.body.classList.toggle("mode-kid", state.playMode === "kid");
    document.body.classList.toggle("mode-adult", state.playMode === "adult");
    document.body.classList.toggle("font-large", state.fontLarge);

    document.getElementById("btn-mode-kid").classList.toggle("active", state.playMode === "kid");
    document.getElementById("btn-mode-adult").classList.toggle("active", state.playMode === "adult");
    document.getElementById("btn-font-toggle").classList.toggle("active", state.fontLarge);
    document.getElementById("btn-sfx-toggle").textContent = state.sfxOn ? "🔊" : "🔇";
    document.getElementById("solved-counter").textContent = `已結案 ${state.solvedCases.length} / ${CASES.length}`;
  }

  function getCaseById(id) {
    return CASES.find((c) => c.id === id);
  }

  function findClueMeta(caseObj, clueId) {
    for (let i = 0; i < caseObj.stages.length; i++) {
      const st = caseObj.stages[i];
      if (st.clues && st.clues[clueId]) {
        return { ...st.clues[clueId], stageIdx: i, stageLabel: st.tabLabel };
      }
      if (st.acrosticClue && st.acrosticClue.id === clueId) {
        return { ...st.acrosticClue, stageIdx: i, stageLabel: st.tabLabel };
      }
    }
    return null;
  }

  function getCategoryClass(cat) {
    if (cat === "台灣歷史") return "cat-history";
    if (cat === "科普觀察") return "cat-science";
    return "cat-daily";
  }

  function updateFilterButtons() {
    const bar = document.getElementById("category-filter-bar");
    if (!bar) return;
    const counts = {
      all: CASES.length,
      "台灣歷史": CASES.filter((c) => c.category === "台灣歷史").length,
      "科普觀察": CASES.filter((c) => c.category === "科普觀察").length,
      "日常推理": CASES.filter((c) => c.category === "日常推理").length
    };
    const labels = {
      all: `📂 全部案件 (${counts.all})`,
      "台灣歷史": `🏛️ 台灣歷史謎團 (${counts["台灣歷史"]})`,
      "科普觀察": `🔬 科普自然觀察 (${counts["科普觀察"]})`,
      "日常推理": `🔎 日常懸疑推理 (${counts["日常推理"]})`
    };
    bar.querySelectorAll(".filter-pill").forEach((btn) => {
      const cat = btn.dataset.cat;
      if (labels[cat]) btn.textContent = labels[cat];
      btn.classList.toggle("active", cat === state.activeCategory);
    });
  }

  // ========================================================================
  // 大廳渲染
  // ========================================================================
  function renderLobby() {
    applyGlobalPreferences();
    updateFilterButtons();
    const grid = document.getElementById("case-grid");
    grid.innerHTML = "";

    const visibleCases =
      state.activeCategory === "all"
        ? CASES
        : CASES.filter((c) => c.category === state.activeCategory);

    visibleCases.forEach((c) => {
      const isSolved = state.solvedCases.includes(c.id);
      const prog = state.progressByCase[c.id];
      const inProgress = !isSolved && prog && prog.unlockedIdx > 0;
      const btnText = isSolved ? "重溫此案卷" : inProgress ? "繼續調查 →" : "拆封閱讀 →";
      const catLabel = c.category || "日常推理";

      const card = document.createElement("article");
      card.className = "case-folder";
      card.setAttribute("data-code", c.code);
      card.innerHTML = `
        <div class="folder-top">
          <span class="folder-icon">${c.themeIcon}</span>
          <div>
            <span class="folder-cat-badge ${getCategoryClass(catLabel)}">${catLabel}</span>
            <span class="folder-difficulty">${c.difficulty}</span>
          </div>
        </div>
        <h4>${c.title}</h4>
        <p>${c.teaser}</p>
        <div class="folder-meta">
          <span>${c.curiosityTag}</span>
          <span>⏱ ${c.readTime}</span>
          <span>📄 ${c.stages.length} 份檔案</span>
        </div>
        <div class="folder-action-row">
          <button class="btn-open-case" type="button">${btnText}</button>
          ${isSolved ? `<span class="solved-stamp">已結案</span>` : ""}
        </div>
      `;
      card.addEventListener("click", () => openCase(c.id));
      grid.appendChild(card);
    });
  }

  // ========================================================================
  // 開啟案件與渲染當前檔案
  // ========================================================================
  function openCase(caseId, jumpStageIdx) {
    const c = getCaseById(caseId);
    if (!c) return;
    playPaperRustle();
    state.activeCaseId = caseId;
    const prog = ensureCaseProgress(caseId);
    state.activeStageIdx = typeof jumpStageIdx === "number" ? jumpStageIdx : prog.unlockedIdx;
    switchView("case");
    renderWorkspace();
  }

  function renderStageStrip(caseObj, prog) {
    const strip = document.getElementById("stage-strip");
    strip.innerHTML = "";
    caseObj.stages.forEach((st, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isUnlocked = idx <= prog.unlockedIdx;
      const isDone = Boolean(prog.stageDone[st.id]);
      btn.className = "stage-tab" + (idx === state.activeStageIdx ? " active" : "") + (isDone ? " done" : "");
      btn.disabled = !isUnlocked;
      btn.textContent = isUnlocked ? (isDone ? `✓ ${st.tabLabel}` : st.tabLabel) : `🔒 檔案${idx + 1}`;
      btn.addEventListener("click", () => {
        if (idx === state.activeStageIdx) return;
        playPaperRustle();
        state.activeStageIdx = idx;
        renderWorkspace();
      });
      strip.appendChild(btn);
    });
  }

  function renderClipboard(caseObj, prog) {
    const listEl = document.getElementById("evidence-list");
    const countEl = document.getElementById("clue-count-pill");
    const clues = prog.foundClues;
    countEl.textContent = `${clues.length} 件線索`;

    if (clues.length === 0) {
      listEl.innerHTML = `<div class="evidence-empty">在紙張裡找到關鍵句子，線索會自動夾在這裡。</div>`;
      return;
    }

    listEl.innerHTML = "";
    clues.forEach((cid) => {
      const meta = findClueMeta(caseObj, cid);
      if (!meta) return;
      const card = document.createElement("div");
      card.className = "evidence-card";
      card.title = "點擊翻回原本的檔案";
      card.innerHTML = `
        <div class="ev-src">來自：${meta.stageLabel}</div>
        <strong>📌 ${meta.label}</strong>
        <p>${meta.summary}</p>
      `;
      card.addEventListener("click", () => {
        playPaperRustle();
        state.activeStageIdx = meta.stageIdx;
        renderWorkspace();
      });
      listEl.appendChild(card);
    });
  }

  function setFeedback(kind, msg) {
    const fb = document.getElementById("doc-feedback");
    if (!msg) {
      fb.className = "feedback-bar hidden";
      fb.textContent = "";
      return;
    }
    fb.className = `feedback-bar ${kind}`;
    fb.textContent = msg;
  }

  function registerMiss(stageKey, stageObj) {
    state.missCount[stageKey] = (state.missCount[stageKey] || 0) + 1;
    playSoftTap();
    if (state.playMode === "kid" && state.missCount[stageKey] >= 2 && stageObj.hint) {
      const hintBox = document.getElementById("hint-box");
      hintBox.textContent = `💡 小幫手：${stageObj.hint}`;
      hintBox.classList.remove("hidden");
      document.querySelectorAll(".clue-span").forEach((el) => {
        const cid = el.dataset.clueId;
        if (stageObj.requiredClues.includes(cid) && !el.classList.contains("clue-found")) {
          el.classList.add("hint-glow");
        }
      });
    }
  }

  function addClueToProgress(prog, clueId) {
    if (!prog.foundClues.includes(clueId)) {
      prog.foundClues.push(clueId);
      saveState();
    }
  }

  function markStageComplete(caseObj, prog, stageObj, stageIdx) {
    prog.stageDone[stageObj.id] = true;
    const isLast = stageIdx >= caseObj.stages.length - 1;
    if (!isLast && prog.unlockedIdx < stageIdx + 1) {
      prog.unlockedIdx = stageIdx + 1;
    }
    if (isLast && !state.solvedCases.includes(caseObj.id)) {
      state.solvedCases.push(caseObj.id);
    }
    saveState();
    applyGlobalPreferences();
    renderStageStrip(caseObj, prog);
    renderClipboard(caseObj, prog);

    const nextBtn = document.getElementById("btn-next-stage");
    nextBtn.textContent = isLast ? "蓋上結案火漆章！" : "打開下一份檔案 →";
    nextBtn.classList.remove("hidden");
    nextBtn.onclick = () => {
      if (isLast) {
        playSealStamp();
        renderEpilogue(caseObj);
      } else {
        playPaperRustle();
        state.activeStageIdx = stageIdx + 1;
        renderWorkspace();
      }
    };
  }

  function renderProseWithClues(caseObj, prog, stageObj, stageKey) {
    const proseEl = document.getElementById("doc-prose");
    proseEl.innerHTML = "";

    stageObj.paragraphs.forEach((raw) => {
      const p = document.createElement("p");
      const tokenRegex = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
      let lastIndex = 0;
      let match;

      while ((match = tokenRegex.exec(raw)) !== null) {
        if (match.index > lastIndex) {
          p.appendChild(document.createTextNode(raw.slice(lastIndex, match.index)));
        }
        const clueId = match[1];
        const text = match[2];
        const meta = stageObj.clues && stageObj.clues[clueId];
        const span = document.createElement("span");
        span.className = "clue-span";
        span.dataset.clueId = clueId;
        span.textContent = text;

        if (prog.foundClues.includes(clueId)) {
          span.classList.add("clue-found");
        }

        span.addEventListener("click", () => {
          if (span.classList.contains("clue-found")) return;
          if (!meta) return;

          if (meta.isDecoy) {
            span.classList.add("clue-decoy-checked", "miss-shake");
            setTimeout(() => span.classList.remove("miss-shake"), 350);
            setFeedback("warn", `🤔 ${meta.decoyMsg}`);
            registerMiss(stageKey, stageObj);
            return;
          }

          if (stageObj.taskType === "contradiction") {
            if (clueId === stageObj.contradictTarget) {
              playHighlighter();
              span.classList.remove("hint-glow");
              span.classList.add("clue-found");
              addClueToProgress(prog, clueId);
              renderClipboard(caseObj, prog);
              setFeedback("ok", `✨ ${meta.feedback}`);
              renderContradictionTray(caseObj, prog, stageObj, stageKey);
            }
            return;
          }

          playHighlighter();
          span.classList.remove("hint-glow");
          span.classList.add("clue-found");
          addClueToProgress(prog, clueId);
          renderClipboard(caseObj, prog);

          const remaining = stageObj.requiredClues.filter((id) => !prog.foundClues.includes(id));
          if (remaining.length === 0) {
            setFeedback("ok", `✨ ${meta.feedback} 本頁線索已全部收齊！`);
            markStageComplete(caseObj, prog, stageObj, state.activeStageIdx);
          } else {
            setFeedback("ok", `✨ ${meta.feedback}（本頁還有 ${remaining.length} 個線索待找喔）`);
          }
        });

        p.appendChild(span);
        lastIndex = tokenRegex.lastIndex;
      }

      if (lastIndex < raw.length) {
        p.appendChild(document.createTextNode(raw.slice(lastIndex)));
      }
      proseEl.appendChild(p);
    });
  }

  // ========================================================================
  // 特殊機關渲染器（完全資料驅動）
  // ========================================================================
  function renderContradictionTray(caseObj, prog, stageObj, stageKey) {
    const box = document.getElementById("special-mechanic-container");
    const alreadyDone = Boolean(prog.stageDone[stageObj.id]);
    box.innerHTML = "";

    const wrap = document.createElement("div");
    wrap.className = "mechanic-box";
    wrap.innerHTML = `<strong>⚔️ ${stageObj.contradictPrompt}</strong>`;
    const grid = document.createElement("div");
    grid.className = "proof-card-grid";

    const okMsg =
      stageObj.contradictSuccessMsg ||
      "🎯 正中要害！你用夾板上的證據直接拆穿了矛盾之處！下一份檔案已解鎖。";
    const warnMsg =
      stageObj.contradictWrongMsg ||
      "這張線索跟剛才的破綻還沒有直接衝突喔，再挑一張最直接能戳破它的證據卡！";

    stageObj.contradictOptions.forEach((cid) => {
      const meta = findClueMeta(caseObj, cid);
      if (!meta) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "proof-pick-btn" + (alreadyDone && cid === stageObj.contradictProofId ? " correct" : "");
      btn.disabled = alreadyDone;
      btn.innerHTML = `<strong>📌 ${meta.label}</strong><span>${meta.summary}</span>`;
      btn.addEventListener("click", () => {
        if (cid === stageObj.contradictProofId) {
          playSealStamp();
          btn.classList.add("correct");
          grid.querySelectorAll("button").forEach((b) => (b.disabled = true));
          setFeedback("ok", okMsg);
          markStageComplete(caseObj, prog, stageObj, state.activeStageIdx);
        } else {
          btn.classList.add("miss-shake");
          setTimeout(() => btn.classList.remove("miss-shake"), 350);
          setFeedback("warn", warnMsg);
          registerMiss(stageKey, stageObj);
        }
      });
      grid.appendChild(btn);
    });

    wrap.appendChild(grid);
    box.appendChild(wrap);
  }

  function renderDeduceMechanic(caseObj, prog, stageObj, stageKey) {
    const box = document.getElementById("special-mechanic-container");
    const alreadyDone = Boolean(prog.stageDone[stageObj.id]);
    const wrap = document.createElement("div");
    wrap.className = "mechanic-box";
    wrap.innerHTML = `<strong>⚖️ ${stageObj.deduceQuestion}</strong>`;
    const list = document.createElement("div");
    list.className = "deduce-options";

    stageObj.deduceOptions.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "deduce-btn" + (alreadyDone && opt.correct ? " correct" : "");
      btn.disabled = alreadyDone;
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        if (opt.correct) {
          playSealStamp();
          btn.classList.add("correct");
          list.querySelectorAll("button").forEach((b) => (b.disabled = true));
          setFeedback("ok", `🎉 ${opt.explain}`);
          markStageComplete(caseObj, prog, stageObj, state.activeStageIdx);
        } else {
          btn.classList.add("wrong", "miss-shake");
          setTimeout(() => btn.classList.remove("miss-shake"), 350);
          setFeedback("err", `再想想看喔！${opt.explain}`);
          registerMiss(stageKey, stageObj);
        }
      });
      list.appendChild(btn);
    });

    wrap.appendChild(list);
    box.appendChild(wrap);
  }

  function renderAcrosticMechanic(caseObj, prog, stageObj, stageKey) {
    const box = document.getElementById("special-mechanic-container");
    const done = Boolean(prog.stageDone[stageObj.id]);
    if (!state.acrosticFoundLines[caseObj.id]) {
      state.acrosticFoundLines[caseObj.id] = done ? stageObj.poemLines.map((_, i) => i) : [];
    }
    const foundSet = new Set(state.acrosticFoundLines[caseObj.id]);

    const wrap = document.createElement("div");
    wrap.className = "mechanic-box";

    const bar = document.createElement("div");
    bar.className = "acrostic-decoder-bar";
    bar.innerHTML = `<span class="decoder-label">解碼暗號：</span>`;
    stageObj.poemLines.forEach((line, idx) => {
      const slot = document.createElement("div");
      slot.className = "decoder-slot" + (foundSet.has(idx) ? " filled" : "");
      slot.textContent = foundSet.has(idx) ? line[0] : "？";
      bar.appendChild(slot);
    });
    wrap.appendChild(bar);

    const linesWrap = document.createElement("div");
    linesWrap.className = "poem-lines-wrap";

    const decodedStr = stageObj.poemLines.map((l) => l[0]).join("・");
    const okMsg =
      stageObj.acrosticSuccessMsg || `✨ 藏頭暗號解開了！「${decodedStr}」——快把這張線索收進夾板！`;

    stageObj.poemLines.forEach((line, lineIdx) => {
      const row = document.createElement("div");
      row.className = "poem-line";
      Array.from(line).forEach((ch, chIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "poem-char" + (chIdx === 0 ? " is-first" : "") + (chIdx === 0 && foundSet.has(lineIdx) ? " found" : "");
        btn.textContent = ch;
        btn.addEventListener("click", () => {
          if (foundSet.has(lineIdx) && chIdx === 0) return;
          if (chIdx === 0) {
            playHighlighter();
            foundSet.add(lineIdx);
            state.acrosticFoundLines[caseObj.id] = Array.from(foundSet);
            renderAcrosticMechanic(caseObj, prog, stageObj, stageKey);
            if (foundSet.size === stageObj.poemLines.length) {
              addClueToProgress(prog, stageObj.acrosticClue.id);
              setFeedback("ok", okMsg);
              markStageComplete(caseObj, prog, stageObj, state.activeStageIdx);
            } else {
              setFeedback("ok", `找到第 ${lineIdx + 1} 行首字「${ch}」！還剩 ${stageObj.poemLines.length - foundSet.size} 行。`);
            }
          } else {
            btn.classList.add("miss-shake");
            setTimeout(() => btn.classList.remove("miss-shake"), 320);
            setFeedback("warn", "不是這個字喔！試著把每一行的「最左邊第一個字」連起來讀看看～");
            registerMiss(stageKey, stageObj);
          }
        });
        row.appendChild(btn);
      });
      linesWrap.appendChild(row);
    });

    wrap.appendChild(linesWrap);
    box.innerHTML = "";
    box.appendChild(wrap);
  }

  function buildAnalogClockSvg(hour, minute) {
    const hAngle = ((hour % 12) + minute / 60) * 30;
    const mAngle = minute * 6;
    const ticks = Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180;
      const x1 = Math.sin(a) * 68;
      const y1 = -Math.cos(a) * 68;
      const x2 = Math.sin(a) * 76;
      const y2 = -Math.cos(a) * 76;
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#5f5041" stroke-width="${i % 3 === 0 ? 3 : 1.5}"/>`;
    }).join("");

    return `
      <svg viewBox="0 0 180 180" width="180" height="180" aria-label="互動時鐘錶盤">
        <g transform="translate(90,90)">
          <circle cx="0" cy="0" r="84" fill="#fffaf0" stroke="#8a6230" stroke-width="6"/>
          ${ticks}
          <text x="0" y="-50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#2c241d">12</text>
          <text x="53" y="5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#2c241d">3</text>
          <text x="0" y="60" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#2c241d">6</text>
          <text x="-53" y="5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#2c241d">9</text>
          <line x1="0" y1="0" x2="0" y2="-40" transform="rotate(${hAngle})" stroke="#2c241d" stroke-width="5" stroke-linecap="round"/>
          <line x1="0" y1="0" x2="0" y2="-58" transform="rotate(${mAngle})" stroke="#9e2a2b" stroke-width="3" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="5" fill="#a67c37"/>
        </g>
      </svg>
    `;
  }

  function renderTimeLockMechanic(caseObj, prog, stageObj, stageKey) {
    const box = document.getElementById("special-mechanic-container");
    const done = Boolean(prog.stageDone[stageObj.id]);
    if (!state.clockByCase[caseObj.id]) {
      state.clockByCase[caseObj.id] = {
        hour: typeof stageObj.startHour === "number" ? stageObj.startHour : 3,
        minute: typeof stageObj.startMinute === "number" ? stageObj.startMinute : 15
      };
    }
    const clk = state.clockByCase[caseObj.id];
    if (done) {
      clk.hour = stageObj.targetHour;
      clk.minute = stageObj.targetMinute;
    }
    const hh = String(clk.hour).padStart(2, "0");
    const mm = String(clk.minute).padStart(2, "0");
    const submitLabel = stageObj.submitLabel || "🔔 確認撥定時間";
    const doneLabel = stageObj.doneLabel || "✓ 時間鎖已解開";

    box.innerHTML = `
      <div class="mechanic-box">
        <div class="clock-lock-wrap">
          <div id="clock-svg-holder">${buildAnalogClockSvg(clk.hour, clk.minute)}</div>
          <div class="clock-controls">
            <div class="digital-readout">${hh} : ${mm}</div>
            <div class="dial-steppers">
              <div class="dial-unit">
                <span>時（Hour）</span>
                <div class="dial-btn-row">
                  <button class="dial-btn" id="btn-h-minus" type="button" ${done ? "disabled" : ""}>−</button>
                  <button class="dial-btn" id="btn-h-plus" type="button" ${done ? "disabled" : ""}>＋</button>
                </div>
              </div>
              <div class="dial-unit">
                <span>分（Min）</span>
                <div class="dial-btn-row">
                  <button class="dial-btn" id="btn-m-minus" type="button" ${done ? "disabled" : ""}>−</button>
                  <button class="dial-btn" id="btn-m-plus" type="button" ${done ? "disabled" : ""}>＋</button>
                </div>
              </div>
            </div>
            <button class="btn-wax-primary" id="btn-unlock-clock" type="button" ${done ? "disabled" : ""}>
              ${done ? doneLabel : submitLabel}
            </button>
          </div>
        </div>
      </div>
    `;

    if (done) return;

    document.getElementById("btn-h-minus").onclick = () => {
      playSoftTap();
      clk.hour = (clk.hour + 11) % 12 || 12;
      renderTimeLockMechanic(caseObj, prog, stageObj, stageKey);
    };
    document.getElementById("btn-h-plus").onclick = () => {
      playSoftTap();
      clk.hour = (clk.hour % 12) + 1;
      renderTimeLockMechanic(caseObj, prog, stageObj, stageKey);
    };
    document.getElementById("btn-m-minus").onclick = () => {
      playSoftTap();
      clk.minute = (clk.minute + 55) % 60;
      renderTimeLockMechanic(caseObj, prog, stageObj, stageKey);
    };
    document.getElementById("btn-m-plus").onclick = () => {
      playSoftTap();
      clk.minute = (clk.minute + 5) % 60;
      renderTimeLockMechanic(caseObj, prog, stageObj, stageKey);
    };
    document.getElementById("btn-unlock-clock").onclick = () => {
      if (clk.hour === stageObj.targetHour && clk.minute === stageObj.targetMinute) {
        playBellChime(stageObj.bellCount || 2);
        const okMsg = stageObj.successMsg || `🔔 時刻 ${hh}:${mm} 完全吻合，時間鎖解開了！`;
        setFeedback("ok", okMsg);
        markStageComplete(caseObj, prog, stageObj, state.activeStageIdx);
        renderTimeLockMechanic(caseObj, prog, stageObj, stageKey);
      } else {
        const rawWarn = stageObj.wrongMsg || "目前撥在 {time}，時間鎖還沒有動靜，再核對一下線索喔！";
        setFeedback("warn", rawWarn.replace("{time}", `${hh}:${mm}`));
        registerMiss(stageKey, stageObj);
      }
    };
  }

  function renderDispatchMechanic(caseObj, prog, stageObj, stageKey) {
    const box = document.getElementById("special-mechanic-container");
    const done = Boolean(prog.stageDone[stageObj.id]);
    if (!state.dispatchSelections[caseObj.id]) {
      state.dispatchSelections[caseObj.id] = {};
    }
    const sel = state.dispatchSelections[caseObj.id];
    if (done) {
      stageObj.dispatchFields.forEach((f) => (sel[f.key] = f.answer));
    }

    const wrap = document.createElement("div");
    wrap.className = "mechanic-box";

    const grid = document.createElement("div");
    grid.className = "dispatch-grid";

    stageObj.dispatchFields.forEach((field) => {
      const col = document.createElement("div");
      col.className = "dispatch-col";
      col.innerHTML = `<h4>${field.label}</h4>`;
      field.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dispatch-opt" + (sel[field.key] === opt ? " selected" : "");
        btn.disabled = done;
        btn.textContent = opt;
        btn.addEventListener("click", () => {
          playSoftTap();
          sel[field.key] = opt;
          renderDispatchMechanic(caseObj, prog, stageObj, stageKey);
        });
        col.appendChild(btn);
      });
      grid.appendChild(col);
    });

    wrap.appendChild(grid);

    const submitRow = document.createElement("div");
    submitRow.style.textAlign = "center";
    const sendBtn = document.createElement("button");
    sendBtn.type = "button";
    sendBtn.className = "btn-wax-primary";
    sendBtn.disabled = done;
    sendBtn.textContent = done
      ? stageObj.doneLabel || "✓ 任務確認單已完成"
      : stageObj.submitLabel || "📋 蓋章送出任務單";
    sendBtn.addEventListener("click", () => {
      const missing = stageObj.dispatchFields.filter((f) => !sel[f.key]);
      if (missing.length > 0) {
        setFeedback("warn", "還有欄位沒選喔！請把三個欄位都蓋上選擇再送出。");
        return;
      }
      const wrong = stageObj.dispatchFields.find((f) => sel[f.key] !== f.answer);
      if (wrong) {
        setFeedback("err", `⚠️ ${wrong.wrongMsg}`);
        registerMiss(stageKey, stageObj);
        return;
      }
      playSealStamp();
      setFeedback("ok", stageObj.successMsg || "🎯 三個欄位全數核對正確！任務圓滿完成！");
      markStageComplete(caseObj, prog, stageObj, state.activeStageIdx);
      renderDispatchMechanic(caseObj, prog, stageObj, stageKey);
    });
    submitRow.appendChild(sendBtn);
    wrap.appendChild(submitRow);

    box.innerHTML = "";
    box.appendChild(wrap);
  }

  function renderWorkspace() {
    stopSpeaking();
    const caseObj = getCaseById(state.activeCaseId);
    if (!caseObj) return;
    const prog = ensureCaseProgress(caseObj.id);
    const stageObj = caseObj.stages[state.activeStageIdx];
    const stageKey = `${caseObj.id}:${stageObj.id}`;

    document.getElementById("ws-case-code").textContent = caseObj.code;
    document.getElementById("ws-case-title").textContent = caseObj.title;

    document.getElementById("doc-type-tag").textContent = stageObj.docType;
    document.getElementById("doc-date").textContent = stageObj.docDate;
    document.getElementById("doc-author").textContent = `署名：${stageObj.author}`;

    const iconMap = {
      highlight: "🖍️",
      contradiction: "⚔️",
      deduce: "⚖️",
      acrostic: "📜",
      time_lock: "🕰️",
      dispatch: "📋"
    };
    document.getElementById("task-icon").textContent = iconMap[stageObj.taskType] || "🔍";
    document.getElementById("task-title").textContent = stageObj.taskTitle;

    const hintBox = document.getElementById("hint-box");
    hintBox.classList.add("hidden");
    document.getElementById("doc-diagram-container").innerHTML = stageObj.diagram || "";
    document.getElementById("special-mechanic-container").innerHTML = "";
    setFeedback("", "");

    const readBtn = document.getElementById("btn-read-aloud");
    readBtn.onclick = () => toggleSpeakCurrentDoc(stageObj);

    renderStageStrip(caseObj, prog);
    renderClipboard(caseObj, prog);
    renderProseWithClues(caseObj, prog, stageObj, stageKey);

    if (stageObj.taskType === "contradiction" && prog.foundClues.includes(stageObj.contradictTarget)) {
      renderContradictionTray(caseObj, prog, stageObj, stageKey);
    } else if (stageObj.taskType === "deduce") {
      renderDeduceMechanic(caseObj, prog, stageObj, stageKey);
    } else if (stageObj.taskType === "acrostic") {
      renderAcrosticMechanic(caseObj, prog, stageObj, stageKey);
    } else if (stageObj.taskType === "time_lock") {
      renderTimeLockMechanic(caseObj, prog, stageObj, stageKey);
    } else if (stageObj.taskType === "dispatch") {
      renderDispatchMechanic(caseObj, prog, stageObj, stageKey);
    }

    const nextBtn = document.getElementById("btn-next-stage");
    if (prog.stageDone[stageObj.id]) {
      const isLast = state.activeStageIdx >= caseObj.stages.length - 1;
      nextBtn.textContent = isLast ? "觀看結案報告！" : "打開下一份檔案 →";
      nextBtn.classList.remove("hidden");
      nextBtn.onclick = () => {
        if (isLast) {
          playSealStamp();
          renderEpilogue(caseObj);
        } else {
          playPaperRustle();
          state.activeStageIdx += 1;
          renderWorkspace();
        }
      };
    } else {
      nextBtn.classList.add("hidden");
    }
  }

  // ========================================================================
  // 結案報告與親子共讀討論卡
  // ========================================================================
  function renderEpilogue(caseObj) {
    const ep = caseObj.epilogue;
    document.getElementById("epi-case-code").textContent = `${caseObj.code} · 結案報告`;
    document.getElementById("epi-title").textContent = ep.title;
    document.getElementById("epi-body").textContent = ep.body;

    const discEl = document.getElementById("epi-discussions");
    discEl.innerHTML = ep.discussionPrompts.map((q) => `<li>${q}</li>`).join("");

    document.getElementById("epi-science-title").textContent = ep.scienceNoteTitle;
    document.getElementById("epi-science-body").textContent = ep.scienceNote;

    const kwEl = document.getElementById("epi-keywords");
    kwEl.innerHTML = ep.keywords
      .split("·")
      .map((k) => `<span>🔎 ${k.trim()}</span>`)
      .join("");

    document.getElementById("btn-epi-review").onclick = () => openCase(caseObj.id, 0);
    document.getElementById("btn-epi-lobby").onclick = () => {
      playPaperRustle();
      renderLobby();
      switchView("lobby");
    };

    const stamp = document.getElementById("wax-stamp-anim");
    stamp.style.animation = "none";
    void stamp.offsetWidth;
    stamp.style.animation = "";

    switchView("epilogue");
  }

  // ========================================================================
  // 全域按鈕綁定
  // ========================================================================
  function bindEvents() {
    document.getElementById("btn-home").addEventListener("click", () => {
      playPaperRustle();
      renderLobby();
      switchView("lobby");
    });

    document.getElementById("btn-back-lobby").addEventListener("click", () => {
      playPaperRustle();
      renderLobby();
      switchView("lobby");
    });

    document.querySelectorAll("[data-playmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playSoftTap();
        state.playMode = btn.dataset.playmode;
        saveState();
        applyGlobalPreferences();
      });
    });

    document.querySelectorAll("#category-filter-bar .filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        playSoftTap();
        state.activeCategory = btn.dataset.cat;
        renderLobby();
      });
    });

    document.getElementById("btn-font-toggle").addEventListener("click", () => {
      playSoftTap();
      state.fontLarge = !state.fontLarge;
      saveState();
      applyGlobalPreferences();
    });

    document.getElementById("btn-sfx-toggle").addEventListener("click", () => {
      state.sfxOn = !state.sfxOn;
      saveState();
      applyGlobalPreferences();
      if (state.sfxOn) playSoftTap();
    });

    document.getElementById("btn-reset-progress").addEventListener("click", () => {
      if (!confirm("確定要清空所有案件的結案火漆章與已收集線索嗎？")) return;
      state.solvedCases = [];
      state.progressByCase = {};
      state.acrosticFoundLines = {};
      state.clockByCase = {};
      state.dispatchSelections = {};
      state.missCount = {};
      saveState();
      playPaperRustle();
      renderLobby();
    });
  }

  loadState();
  bindEvents();
  renderLobby();
})();
