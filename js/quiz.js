function loadQuizPrefs() {
  try {
    const raw = localStorage.getItem(QUIZ_PREFS_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return;
    quizPrefs = {
      mode: parsed.mode === "exam" ? "exam" : "instant",
      view: parsed.view === "focus" ? "focus" : "list",
      limit: Math.max(0, Math.min(5000, Math.floor(Number(parsed.limit) || 0))),
      shuffleOptions: parsed.shuffleOptions !== false,
      timerMinutes: Math.max(0, Math.min(240, Math.floor(Number(parsed.timerMinutes) || 0))),
      priority: parsed.priority === "wrong-first" ? "wrong-first" : "random",
      fillCaseInsensitive: Boolean(parsed.fillCaseInsensitive)
    };
  } catch {}
}

function saveQuizPrefs() {
  try {
    localStorage.setItem(QUIZ_PREFS_KEY, JSON.stringify(quizPrefs));
  } catch {}
}

function loadQuizHistory() {
  quizHistoryByCourse.clear();
  try {
    const raw = localStorage.getItem(QUIZ_HISTORY_KEY);
    if (!raw) return;
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return;
    for (const [course, arr] of Object.entries(obj)) {
      if (Array.isArray(arr)) {
        quizHistoryByCourse.set(normalizeCourseName(course), arr.slice(0, 20));
      }
    }
  } catch {}
}

function saveQuizHistory() {
  try {
    const obj = {};
    for (const [course, arr] of quizHistoryByCourse.entries()) {
      if (arr.length > 0) obj[course] = arr.slice(0, 20);
    }
    localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(obj));
  } catch {}
}

function recordQuizHistoryEntry(summary) {
  if (!summary || summary.total <= 0) return;
  const courseKey = normalizeCourseName(currentCourse);
  const list = quizHistoryByCourse.get(courseKey) || [];
  list.unshift({
    ts: Date.now(),
    mode: summary.mode,
    scopeLabel: summary.scopeLabel,
    total: summary.total,
    correct: summary.correct,
    wrong: summary.wrong,
    unanswered: summary.unanswered,
    score: summary.score,
    elapsedSec: summary.elapsedSec,
    chapterStats: summary.chapterStats
  });
  quizHistoryByCourse.set(courseKey, list.slice(0, 20));
  saveQuizHistory();
}

function shuffleArrayInPlace(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatDurationMmSs(totalSeconds) {
  const sec = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function stopQuizTimer() {
  if (quizState.timerIntervalId) {
    clearInterval(quizState.timerIntervalId);
    quizState.timerIntervalId = null;
  }
}

function startQuizTimer() {
  stopQuizTimer();
  if (
    !isQuizMode ||
    quizState.poolIds.length === 0 ||
    quizState.timerPaused ||
    quizState.timerExpired ||
    quizState.sessionRecorded ||
    quizState.examSubmitted
  ) {
    return;
  }
  quizState.timerIntervalId = setInterval(() => {
    if (
      !isQuizMode ||
      quizState.poolIds.length === 0 ||
      quizState.timerPaused ||
      quizState.timerExpired ||
      quizState.examSubmitted ||
      quizState.sessionRecorded
    ) {
      stopQuizTimer();
      return;
    }
    quizState.timerElapsedSec++;
    updateQuizTimerUI();
    if (quizPrefs.timerMinutes > 0) {
      const remaining = quizPrefs.timerMinutes * 60 - quizState.timerElapsedSec;
      if (remaining <= 0) {
        quizState.timerExpired = true;
        stopQuizTimer();
        updateQuizTimerUI();
        if (quizPrefs.mode === "exam") {
          showToast("⏰ 測驗時間已到，系統已自動交卷計分");
          submitExam({ auto: true });
        } else {
          showToast("⏰ 倒數時間已到（即時練習不中斷作答）");
        }
      }
    }
  }, 1000);
}

function updateQuizTimerUI() {
  if (!quizTimerBtn || !quizTimerText) return;
  const isCountdown = quizPrefs.timerMinutes > 0;
  if (isCountdown) {
    const remaining = Math.max(0, quizPrefs.timerMinutes * 60 - quizState.timerElapsedSec);
    quizTimerText.textContent = formatDurationMmSs(remaining);
    quizTimerBtn.classList.toggle("is-urgent", remaining <= 60 && !quizState.examSubmitted && !quizState.sessionRecorded);
  } else {
    quizTimerText.textContent = formatDurationMmSs(quizState.timerElapsedSec);
    quizTimerBtn.classList.remove("is-urgent");
  }
  quizTimerBtn.classList.toggle("is-paused", quizState.timerPaused || quizState.timerExpired);
  quizTimerBtn.title = quizState.timerExpired
    ? "倒數時間已結束"
    : quizState.timerPaused
      ? "已暫停，點擊繼續計時"
      : isCountdown
        ? "倒數計時中（點擊暫停／繼續）"
        : "正向計時中（點擊暫停／繼續）";
}

function resetQuizSessionState({ keepOverride = false, keepPool = false, restartTimer = false } = {}) {
  stopQuizTimer();
  if (!keepPool) {
    quizState.poolIds = [];
    quizState.scopeSig = "";
    quizState.optionOrderMap.clear();
    quizState.totalPoolBeforeLimit = 0;
  }
  if (!keepOverride) {
    quizState.overrideIds = null;
  }
  quizState.userAnswers.clear();
  quizState.revealedIds.clear();
  quizState.flaggedIds.clear();
  quizState.results.clear();
  quizState.examSubmitted = false;
  quizState.reviewFilter = "all";
  quizState.focusIndex = 0;
  quizState.timerElapsedSec = 0;
  quizState.timerPaused = false;
  quizState.timerExpired = false;
  quizState.sessionRecorded = false;
  updateQuizTimerUI();
  if (restartTimer && isQuizMode) startQuizTimer();
}

function getQuestionOptionOrder(item) {
  const options = Array.isArray(item?.options) ? item.options : [];
  const len = options.length;
  if (len === 0) return [];
  const base = Array.from({ length: len }, (_, idx) => idx);
  if (!isQuizMode || !quizPrefs.shuffleOptions) return base;
  const existing = quizState.optionOrderMap.get(item.id);
  if (Array.isArray(existing) && existing.length === len) return existing;
  const shuffled = shuffleArrayInPlace([...base]);
  quizState.optionOrderMap.set(item.id, shuffled);
  return shuffled;
}

function syncQuizModeClasses() {
  const examPending = isQuizMode && quizPrefs.mode === "exam" && !quizState.examSubmitted;
  const examSubmitted = isQuizMode && quizPrefs.mode === "exam" && quizState.examSubmitted;
  const focusMode = isQuizMode && quizPrefs.view === "focus";
  document.body.classList.toggle("quiz-mode", isQuizMode);
  document.body.classList.toggle("quiz-exam-pending", examPending);
  document.body.classList.toggle("quiz-exam-submitted", examSubmitted);
  document.body.classList.toggle("quiz-focus-mode", focusMode);
}

function syncQuizLimitSelectOptions() {
  if (!quizLimitSelect) return;
  const presets = [0, 10, 20, 30, 50];
  const cur = Number(quizPrefs.limit) || 0;
  const opts = presets.map((v) => ({
    value: String(v),
    label: v === 0 ? "全部題目" : `${v} 題`
  }));
  if (cur > 0 && !presets.includes(cur)) {
    opts.push({ value: String(cur), label: `自訂 ${cur} 題` });
  }
  quizLimitSelect.innerHTML = opts
    .map((o) => `<option value="${o.value}">${o.label}</option>`)
    .join("");
  quizLimitSelect.value = String(cur);
}

function buildQuizScopeSummary() {
  const parts = [normalizeCourseName(currentCourse)];
  if (selectedChapters.size > 0) {
    parts.push([...selectedChapters].join("、"));
  } else {
    parts.push("全部章節");
  }
  if (selectedTypes.size > 0) {
    parts.push([...selectedTypes].join("／"));
  }
  if (selectedTags.size > 0) {
    parts.push([...selectedTags].join("＋"));
  }
  if (quizState.overrideIds?.length) {
    parts.push(`重練錯題（${quizState.overrideIds.length} 題）`);
  }
  return parts.join(" · ");
}

function isQuizItemAnswered(item) {
  if (!item) return false;
  const ans = quizState.userAnswers.get(item.id);
  if (!ans) return false;
  if (Array.isArray(item.options) && item.options.length > 0) {
    return Array.isArray(ans.selectedIndices) && ans.selectedIndices.length > 0;
  }
  return Array.isArray(ans.fillValues) && ans.fillValues.some((v) => String(v || "").trim().length > 0);
}

function hasAnyQuizProgress() {
  if (quizState.results.size > 0 || quizState.revealedIds.size > 0) return true;
  if (quizState.userAnswers.size === 0) return false;
  const idMap = new Map(questions.map((q) => [q.id, q]));
  for (const id of quizState.userAnswers.keys()) {
    if (isQuizItemAnswered(idMap.get(id))) return true;
  }
  return false;
}

function normalizeFillValueForCompare(val) {
  const normalized = String(val || "").trim().replace(/\s+/g, " ");
  return quizPrefs.fillCaseInsensitive ? normalized.toLowerCase() : normalized;
}

function hasOfficialAnswer(item) {
  return Boolean(item && Array.isArray(item.answers) && item.answers.length > 0);
}

function evaluateQuizItem(item) {
  if (!item) return { result: "wrong", answered: false, fillStatuses: [] };
  if (!hasOfficialAnswer(item)) {
    return { result: "pending", answered: isQuizItemAnswered(item), fillStatuses: [] };
  }
  const hasOptions = Array.isArray(item.options) && item.options.length > 0;
  const ans = quizState.userAnswers.get(item.id) || {};
  if (hasOptions) {
    const selected = Array.isArray(ans.selectedIndices) ? ans.selectedIndices : [];
    if (selected.length === 0) return { result: "wrong", answered: false, fillStatuses: [] };
    const correctOrigSet = new Set();
    item.options.forEach((opt, origIdx) => {
      if (isOptionMatchedByAnswers(opt, item.answers, item.options)) {
        correctOrigSet.add(origIdx);
      }
    });
    const selectedSet = new Set(selected);
    const ok =
      correctOrigSet.size > 0 &&
      selectedSet.size === correctOrigSet.size &&
      [...selectedSet].every((idx) => correctOrigSet.has(idx));
    return { result: ok ? "correct" : "wrong", answered: true, fillStatuses: [] };
  }

  const expected = getExpectedFillAnswers(item);
  const userVals = Array.isArray(ans.fillValues) ? ans.fillValues : [];
  const answered = userVals.some((v) => String(v || "").trim().length > 0);
  let allCorrect = expected.length > 0;
  const fillStatuses = expected.map((rawExp, idx) => {
    const userNorm = normalizeFillValueForCompare(userVals[idx] ?? "");
    const candidates = String(rawExp ?? "").includes("|")
      ? String(rawExp).split("|").map(normalizeFillValueForCompare).filter(Boolean)
      : [normalizeFillValueForCompare(rawExp)];
    const ok = userNorm.length > 0 && candidates.includes(userNorm);
    if (!ok) allCorrect = false;
    return ok;
  });
  return { result: allCorrect ? "correct" : "wrong", answered, fillStatuses };
}

function buildQuizSummaryData() {
  const idMap = new Map(questions.map((q) => [q.id, q]));
  const poolItems = quizState.poolIds.map((id) => idMap.get(id)).filter(Boolean);
  let total = 0;
  let correct = 0;
  let wrong = 0;
  let unanswered = 0;
  const wrongIds = [];
  const chapterMap = new Map();

  for (const item of poolItems) {
    if (!hasOfficialAnswer(item)) continue;
    const saved = quizState.results.get(item.id);
    const res = saved || evaluateQuizItem(item).result;
    if (res === "pending") continue;
    total++;
    const answered = saved === "skipped" ? false : isQuizItemAnswered(item);
    const ch = normalizeChapterName(item.chapter);
    if (!chapterMap.has(ch)) {
      chapterMap.set(ch, { chapter: ch, total: 0, correct: 0, wrong: 0 });
    }
    const stat = chapterMap.get(ch);
    stat.total++;
    if (res === "correct") {
      correct++;
      stat.correct++;
    } else {
      wrong++;
      stat.wrong++;
      wrongIds.push(item.id);
      if (!answered) unanswered++;
    }
  }

  const chapterStats = [...chapterMap.values()]
    .map((st) => ({
      ...st,
      rate: st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0
    }))
    .sort((a, b) => a.rate - b.rate || b.wrong - a.wrong);

  return {
    mode: quizPrefs.mode,
    scopeLabel: quizState.activeScopeLabel || buildQuizScopeSummary(),
    total,
    correct,
    wrong,
    unanswered,
    score: total > 0 ? Math.round((correct / total) * 100) : 0,
    elapsedSec: quizState.timerElapsedSec,
    wrongIds,
    chapterStats
  };
}

function syncQuizControlsUI() {
  syncQuizModeClasses();
  syncQuizLimitSelectOptions();
  const isExam = quizPrefs.mode === "exam";
  const isFocus = quizPrefs.view === "focus";
  const examPending = isExam && !quizState.examSubmitted;

  quizModeInstantBtn?.setAttribute("aria-pressed", String(!isExam));
  quizModeExamBtn?.setAttribute("aria-pressed", String(isExam));
  quizViewListBtn?.setAttribute("aria-pressed", String(!isFocus));
  quizViewFocusBtn?.setAttribute("aria-pressed", String(isFocus));

  if (quizSubmitExamBtn) {
    quizSubmitExamBtn.hidden = !isQuizMode || !examPending || quizState.poolIds.length === 0;
  }
  const canShowSummary =
    isQuizMode &&
    quizState.poolIds.length > 0 &&
    (quizState.examSubmitted ||
      quizState.sessionRecorded ||
      (!isExam &&
        (quizState.results.size === quizState.poolIds.length ||
          quizState.revealedIds.size === quizState.poolIds.length)));
  if (quizOpenSummaryBtn) {
    quizOpenSummaryBtn.hidden = !canShowSummary;
  }
  if (quizReviewFilterSelect) {
    const hasReviewable =
      quizState.examSubmitted ||
      quizState.flaggedIds.size > 0 ||
      [...quizState.results.values()].includes("wrong") ||
      quizState.revealedIds.size > quizState.results.size ||
      quizState.reviewFilter !== "all";
    quizReviewFilterSelect.hidden = !isQuizMode || !hasReviewable;
    quizReviewFilterSelect.value = quizState.reviewFilter;
  }
  updateQuizTimerUI();
}

function updateQuizStatsUI(options = {}) {
  if (!quizStatsBar) return;
  quizStatsBar.hidden = !isQuizMode;
  if (!options.skipWrongPill) {
    updateWrongPillUI();
  }
  if (!isQuizMode) {
    syncQuizModeClasses();
    return;
  }

  const isExam = quizPrefs.mode === "exam";
  const examPending = isExam && !quizState.examSubmitted;
  const total = lastRenderedQuizTotal;
  const poolSet = new Set(quizState.poolIds);

  let correctCount = 0;
  let wrongCount = 0;
  let skippedCount = 0;
  for (const [qid, res] of quizState.results.entries()) {
    if (!poolSet.has(qid)) continue;
    if (res === "correct") correctCount++;
    else if (res === "wrong") wrongCount++;
    else if (res === "skipped") skippedCount++;
  }

  let answeredCount = correctCount + wrongCount + skippedCount;
  if (examPending) {
    const idMap = new Map(questions.map((q) => [q.id, q]));
    answeredCount = 0;
    for (const id of quizState.poolIds) {
      if (isQuizItemAnswered(idMap.get(id))) answeredCount++;
    }
  } else if (!isExam) {
    let revealedInPool = 0;
    for (const id of quizState.revealedIds) {
      if (poolSet.has(id)) revealedInPool++;
    }
    answeredCount = Math.max(answeredCount, revealedInPool);
  }
  const pct = total > 0 ? Math.min(100, Math.round((answeredCount / total) * 100)) : 0;

  if (quizProgressLabel) quizProgressLabel.textContent = examPending ? "已作答" : "進度";
  if (quizProgressText) quizProgressText.textContent = `${answeredCount} / ${total}`;
  if (quizCorrectWrap) quizCorrectWrap.hidden = examPending;
  if (quizWrongWrap) quizWrongWrap.hidden = examPending;
  if (quizRateWrap) quizRateWrap.hidden = examPending;
  if (quizCorrectText) quizCorrectText.textContent = String(correctCount);
  if (quizWrongText) quizWrongText.textContent = String(wrongCount + skippedCount);
  if (quizRateLabel) quizRateLabel.textContent = quizState.examSubmitted ? "得分" : "正確率";
  if (quizRateText) {
    const gradedTotal = correctCount + wrongCount + skippedCount;
    const denom = quizState.examSubmitted ? Math.max(gradedTotal, 0) : gradedTotal;
    quizRateText.textContent =
      denom > 0 ? `${Math.round((correctCount / denom) * 100)}${quizState.examSubmitted ? " 分" : "%"}` : "—";
  }
  if (quizFlagStatWrap) quizFlagStatWrap.hidden = quizState.flaggedIds.size === 0 && !examPending;
  if (quizFlagText) quizFlagText.textContent = String(quizState.flaggedIds.size);
  if (quizProgressFill) quizProgressFill.style.width = `${pct}%`;

  syncQuizControlsUI();
}

function recordQuizOutcome(item, result) {
  if (!item || (result !== "correct" && result !== "wrong")) return;
  quizState.results.set(item.id, result);
  quizState.revealedIds.add(item.id);
  const key = getQuestionStableKey(item);
  if (result === "wrong") {
    if (!wrongKeys.has(key)) {
      wrongKeys.add(key);
      saveWrongKeys();
    }
  } else if (result === "correct") {
    if (wrongKeys.has(key)) {
      wrongKeys.delete(key);
      saveWrongKeys();
      if (quizPrefs.mode === "instant") showToast("答對！已自動移出錯題本 ✓");
    }
  }
  updateQuizStatsUI();
  if (quizPrefs.view === "focus") renderQuizFocusUI(activeRenderedList);
  if (quizPrefs.mode === "instant") maybeFinishInstantQuiz();
}

function maybeFinishInstantQuiz() {
  if (quizPrefs.mode !== "instant" || quizState.sessionRecorded) return;
  if (quizState.poolIds.length === 0) return;
  if (quizState.revealedIds.size < quizState.poolIds.length) return;
  quizState.sessionRecorded = true;
  stopQuizTimer();
  const summary = buildQuizSummaryData();
  recordQuizHistoryEntry(summary);
  syncQuizControlsUI();
  openQuizSummaryDialog(summary);
}

function submitExam({ auto = false } = {}) {
  if (!isQuizMode || quizPrefs.mode !== "exam" || quizState.examSubmitted) return;
  const idMap = new Map(questions.map((q) => [q.id, q]));
  const poolItems = quizState.poolIds.map((id) => idMap.get(id)).filter(Boolean);
  if (poolItems.length === 0) return;

  if (!auto) {
    const gradableItems = poolItems.filter((item) => hasOfficialAnswer(item));
    const unansweredCount = gradableItems.filter((item) => !isQuizItemAnswered(item)).length;
    const msg =
      unansweredCount > 0
        ? `尚有 ${unansweredCount} 題未作答（未作答將計為答錯）。確定要現在交卷計分嗎？`
        : `確定要交卷並結算本次 ${gradableItems.length} 題的成績嗎？`;
    if (!window.confirm(msg)) return;
  }

  stopQuizTimer();
  let wrongBookChanged = false;
  for (const item of poolItems) {
    quizState.revealedIds.add(item.id);
    if (!hasOfficialAnswer(item)) continue;
    const evalRes = evaluateQuizItem(item);
    if (evalRes.result === "pending") continue;
    quizState.results.set(item.id, evalRes.result);
    const sk = getQuestionStableKey(item);
    if (evalRes.result === "wrong") {
      if (!wrongKeys.has(sk)) {
        wrongKeys.add(sk);
        wrongBookChanged = true;
      }
    } else if (wrongKeys.has(sk)) {
      wrongKeys.delete(sk);
      wrongBookChanged = true;
    }
  }
  if (wrongBookChanged) saveWrongKeys();

  quizState.examSubmitted = true;
  quizState.sessionRecorded = true;
  quizState.reviewFilter = "all";
  quizState.focusIndex = 0;
  const summary = buildQuizSummaryData();
  if (summary.total > 0) recordQuizHistoryEntry(summary);
  render();
  openQuizSummaryDialog(summary);
}

function renderQuizFocusUI(displayList = []) {
  const showFocus = isQuizMode && quizPrefs.view === "focus" && displayList.length > 0;
  if (quizFocusNav) quizFocusNav.hidden = !showFocus;
  if (quizFocusFooter) quizFocusFooter.hidden = !showFocus;
  if (!showFocus) return;

  if (quizState.focusIndex >= displayList.length) quizState.focusIndex = displayList.length - 1;
  if (quizState.focusIndex < 0) quizState.focusIndex = 0;

  const curItem = displayList[quizState.focusIndex];
  const curFlagged = curItem ? quizState.flaggedIds.has(curItem.id) : false;
  const idMap = new Map(questions.map((q) => [q.id, q]));

  if (quizFocusCounter) {
    quizFocusCounter.textContent = `第 ${quizState.focusIndex + 1} / ${displayList.length} 題`;
  }
  [quizFocusFlagBtn, quizFocusFooterFlagBtn].forEach((btn) => {
    if (!btn) return;
    btn.setAttribute("aria-pressed", String(curFlagged));
    btn.textContent = curFlagged ? "🚩 已標記" : "🚩 標記待檢查";
    btn.classList.toggle("is-flagged", curFlagged);
  });
  if (quizToggleNavGridBtn) {
    quizToggleNavGridBtn.setAttribute("aria-expanded", String(!quizNavGridCollapsed));
    quizToggleNavGridBtn.textContent = quizNavGridCollapsed ? "展開題號格" : "收合題號格";
  }
  if (quizNavGrid) {
    quizNavGrid.hidden = quizNavGridCollapsed;
    const examPending = quizPrefs.mode === "exam" && !quizState.examSubmitted;
    const poolSig = displayList.map((item) => item.id).join(",");
    const existingBtns = quizNavGrid.querySelectorAll(".quiz-nav-btn");
    const canReuse =
      quizNavGrid.dataset?.poolSig === poolSig &&
      existingBtns.length === displayList.length;

    const computeNavMeta = (item, idx) => {
      const res = quizState.results.get(item.id);
      const answered = isQuizItemAnswered(idMap.get(item.id) || item);
      const revealedOnly = !res && quizState.revealedIds.has(item.id);
      const flagged = quizState.flaggedIds.has(item.id);
      const cls = ["quiz-nav-btn"];
      if (idx === quizState.focusIndex) cls.push("is-current");
      if (res === "correct") cls.push("is-correct");
      else if (res === "wrong") cls.push("is-wrong");
      else if (revealedOnly) cls.push("is-revealed");
      else if (answered && examPending) cls.push("is-answered");
      if (flagged) cls.push("is-flagged");
      return {
        className: cls.join(" "),
        ariaLabel: `前往第 ${idx + 1} 題${revealedOnly ? "（已查看答案）" : ""}${flagged ? "（已標記）" : ""}`,
        ariaCurrent: idx === quizState.focusIndex ? "true" : "false"
      };
    };

    if (canReuse) {
      displayList.forEach((item, idx) => {
        const btn = existingBtns[idx];
        const meta = computeNavMeta(item, idx);
        if (btn.className !== meta.className) btn.className = meta.className;
        btn.setAttribute("aria-label", meta.ariaLabel);
        btn.setAttribute("aria-current", meta.ariaCurrent);
      });
    } else {
      if (quizNavGrid.dataset) quizNavGrid.dataset.poolSig = poolSig;
      quizNavGrid.innerHTML = displayList
        .map((item, idx) => {
          const meta = computeNavMeta(item, idx);
          return `<button class="${meta.className}" type="button" data-nav-idx="${idx}" aria-label="${meta.ariaLabel}" aria-current="${meta.ariaCurrent}">${idx + 1}</button>`;
        })
        .join("");
    }
  }

  if (quizPrevBtn) quizPrevBtn.disabled = quizState.focusIndex <= 0;
  const isLast = quizState.focusIndex >= displayList.length - 1;
  if (quizNextBtn) {
    quizNextBtn.disabled = isLast;
    quizNextBtn.hidden = isLast && quizPrefs.mode === "exam" && !quizState.examSubmitted;
  }
  if (quizFooterSubmitBtn) {
    quizFooterSubmitBtn.hidden = !(isLast && quizPrefs.mode === "exam" && !quizState.examSubmitted);
  }
}

function renderCurrentFocusCard() {
  if (!activeRenderContext || activeRenderedList.length === 0) return;
  if (quizState.focusIndex >= activeRenderedList.length) quizState.focusIndex = activeRenderedList.length - 1;
  if (quizState.focusIndex < 0) quizState.focusIndex = 0;
  const focusItem = activeRenderedList[quizState.focusIndex];
  questionList.innerHTML = buildQuestionCardHtml(focusItem, activeRenderContext);
  activeRenderedCount = 1;
  if (loadMoreBar) loadMoreBar.hidden = true;
  const terms = activeRenderContext.activeHighlightTerms || [];
  if (terms.length > 0) {
    applySearchHighlights(questionList, terms);
  } else if (CSS.highlights) {
    CSS.highlights.clear();
  }
  renderQuizFocusUI(activeRenderedList);
}

function jumpToFocusQuestion(nextIdx) {
  if (!isQuizMode || quizPrefs.view !== "focus") return;
  if (activeRenderedList.length === 0) return;
  const clamped = Math.max(0, Math.min(activeRenderedList.length - 1, nextIdx));
  if (clamped === quizState.focusIndex) return;
  quizState.focusIndex = clamped;
  renderCurrentFocusCard();
  if (!quizNavGridCollapsed) {
    quizNavGrid?.querySelector(".quiz-nav-btn.is-current")?.scrollIntoView?.({
      block: "nearest",
      inline: "nearest"
    });
  }
  const firstCardTop = quizFocusNav?.getBoundingClientRect().top ?? 0;
  if (firstCardTop < 0 || window.scrollY > 260) {
    quizFocusNav?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function toggleFlagQuestion(itemId) {
  if (!itemId) return;
  const flagged = !quizState.flaggedIds.has(itemId);
  if (flagged) quizState.flaggedIds.add(itemId);
  else quizState.flaggedIds.delete(itemId);
  if (quizState.reviewFilter === "flagged") {
    render();
    return;
  }
  const cardBtn = questionList.querySelector(`.card[data-id="${itemId}"] [data-action="flag"]`);
  if (cardBtn) {
    cardBtn.classList.toggle("is-flagged", flagged);
    cardBtn.setAttribute("aria-pressed", String(flagged));
    cardBtn.title = flagged ? "取消待檢查標記" : "標記待檢查";
  }
  updateQuizStatsUI();
  if (quizPrefs.view === "focus") renderQuizFocusUI(activeRenderedList);
}

function openQuizSettingsDialog() {
  if (!quizSettingsDialog) return;
  qsModeSelect.value = quizPrefs.mode;
  qsViewSelect.value = quizPrefs.view;
  qsLimitInput.value = String(quizPrefs.limit || 0);
  qsPrioritySelect.value = quizPrefs.priority;
  qsTimerMinutesInput.value = String(quizPrefs.timerMinutes || 0);
  qsShuffleOptionsCheck.checked = Boolean(quizPrefs.shuffleOptions);
  qsFillCaseInsensitiveCheck.checked = Boolean(quizPrefs.fillCaseInsensitive);
  if (!quizSettingsDialog.open) quizSettingsDialog.showModal();
}

function openQuizSummaryDialog(summary = null) {
  if (!quizSummaryDialog || !quizSummaryBody) return;
  const data = summary || buildQuizSummaryData();
  const chRows = data.chapterStats
    .map((st) => {
      const level = st.rate >= 80 ? "is-good" : st.rate >= 60 ? "is-mid" : "is-low";
      return `
            <div class="quiz-summary-ch-row">
              <div class="quiz-summary-ch-head">
                <span class="quiz-summary-ch-name">${escapeHtml(st.chapter)}</span>
                <span class="quiz-summary-ch-stat ${level}">${st.correct}/${st.total}（${st.rate}%）</span>
              </div>
              <div class="quiz-progress-track">
                <div class="quiz-progress-fill ${level}" style="width: ${st.rate}%"></div>
              </div>
            </div>
          `;
    })
    .join("");

  quizSummaryBody.innerHTML = `
        <div class="quiz-summary-hero">
          <div class="quiz-summary-score">${data.score}<span>分</span></div>
          <div class="quiz-summary-meta">
            <div><strong>${data.mode === "exam" ? "模擬考結算" : "即時練習完成"}</strong> · ${escapeHtml(data.scopeLabel)}</div>
            <div class="quiz-summary-chips">
              <span class="html-stat-chip is-new">✓ 答對 ${data.correct} 題</span>
              <span class="html-stat-chip is-warn">✕ 答錯 ${data.wrong} 題</span>
              ${data.unanswered > 0 ? `<span class="html-stat-chip is-dup">未作答 ${data.unanswered} 題</span>` : ""}
              <span class="html-stat-chip is-merge">⏱ 耗時 ${formatDurationMmSs(data.elapsedSec)}</span>
            </div>
          </div>
        </div>
        <div class="quiz-summary-chapters">
          <h3>各章節正確率分布（由低到高）</h3>
          ${chRows || '<p class="chapter-manager-hint">無章節資料</p>'}
        </div>
      `;

  const hasWrong = data.wrongIds.length > 0;
  if (summaryReviewWrongBtn) summaryReviewWrongBtn.disabled = !hasWrong;
  if (summaryRetryWrongBtn) summaryRetryWrongBtn.disabled = !hasWrong;
  quizSummaryDialog.dataset.wrongIds = data.wrongIds.join(",");
  if (!quizSummaryDialog.open) quizSummaryDialog.showModal();
}

function openQuizHistoryDialog() {
  if (!quizHistoryDialog || !quizHistoryList) return;
  const courseKey = normalizeCourseName(currentCourse);
  const list = quizHistoryByCourse.get(courseKey) || [];
  if (quizHistorySubtitle) {
    quizHistorySubtitle.textContent = `「${courseKey}」最近保存 ${list.length} / 20 筆本機測驗紀錄`;
  }
  if (clearQuizHistoryBtn) clearQuizHistoryBtn.hidden = list.length === 0;
  if (list.length === 0) {
    quizHistoryList.innerHTML = `<div class="chapter-manager-empty">目前「${escapeHtml(courseKey)}」尚無測驗紀錄，完成一輪即時練習或模擬考後將自動保存！</div>`;
  } else {
    quizHistoryList.innerHTML = list
      .map((rec) => {
        const dt = new Date(rec.ts);
        const dateStr = `${dt.getFullYear()}/${String(dt.getMonth() + 1).padStart(2, "0")}/${String(dt.getDate()).padStart(2, "0")} ${String(dt.getHours()).padStart(2, "0")}:${String(dt.getMinutes()).padStart(2, "0")}`;
        const scoreCls = rec.score >= 80 ? "is-good" : rec.score >= 60 ? "is-mid" : "is-low";
        return `
              <div class="quiz-history-item">
                <div class="quiz-history-main">
                  <div class="quiz-history-top">
                    <span class="badge ${rec.mode === "exam" ? "badge-type-multi" : "badge-type-single"}">${rec.mode === "exam" ? "模擬考" : "即時練習"}</span>
                    <span class="quiz-history-date">${dateStr}</span>
                  </div>
                  <div class="quiz-history-scope">${escapeHtml(rec.scopeLabel || courseKey)}</div>
                </div>
                <div class="quiz-history-stats">
                  <strong class="quiz-history-score ${scoreCls}">${rec.score} 分</strong>
                  <span>${rec.correct}/${rec.total} 題 · ${formatDurationMmSs(rec.elapsedSec)}</span>
                </div>
              </div>
            `;
      })
      .join("");
  }
  if (!quizHistoryDialog.open) quizHistoryDialog.showModal();
}

// 依空格數量解析填充題各格對應的官方解答（僅多格且拆分後數目吻合時才依 / 拆分）
function getExpectedFillAnswers(item) {
  const compacted = compactFillAnswers(item);
  if (compacted.length === 0) return [];
  const source = `${item?.question || ""}\n${item?.blanks || ""}`;
  const blankMatches = [...source.matchAll(getBlankTokenRegex(source))];
  if (compacted.length === 1 && compacted[0].includes("/") && blankMatches.length >= 2) {
    const parts = compacted[0].split("/").map((s) => s.trim()).filter(Boolean);
    if (parts.length === blankMatches.length) {
      return parts;
    }
  }
  return compacted;
}

function getFillPlaceholderLabels(item, count) {
  const blanksText = String(item?.blanks || "");
  const arrLabels = [...blanksText.matchAll(/A\[(\d+)\]\s*=/gi)].map((m) => `A[${m[1]}]`);
  if (arrLabels.length === count && count > 0) return arrLabels;
  if (count <= 1) {
    return [quizPrefs.fillCaseInsensitive ? "輸入答案（忽略大小寫）" : "輸入答案（區分大小寫）"];
  }
  return Array.from({ length: count }, (_, idx) => `第 ${idx + 1} 格`);
}
