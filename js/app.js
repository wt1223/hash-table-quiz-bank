function setCardQuizResult(card, result) {
  if (!card) return;
  if (result === "correct" || result === "wrong" || result === "skipped") {
    card.dataset.quizResult = result;
  } else {
    delete card.dataset.quizResult;
  }
  const badge = card.querySelector(".quiz-result-badge");
  if (badge) {
    badge.textContent =
      result === "correct" ? "✓ 答對" : result === "wrong" ? "✕ 答錯" : result === "skipped" ? "已檢視解答" : "";
  }
}

// 題目卡片事件委派
questionList.addEventListener("input", (e) => {
  const inp = e.target.closest(".fill-quiz-input");
  if (!inp || !isQuizMode) return;
  const card = inp.closest(".card");
  if (!card || card.classList.contains("revealed")) return;
  const id = Number(card.dataset.id);
  const item = questions.find((q) => q.id === id);
  const wasAnswered = isQuizItemAnswered(item);
  const values = [...card.querySelectorAll(".fill-quiz-input")].map((el) => el.value);
  const prev = quizState.userAnswers.get(id) || {};
  quizState.userAnswers.set(id, { ...prev, fillValues: values });
  const nowAnswered = isQuizItemAnswered(item);
  if (quizPrefs.mode === "exam" && !quizState.examSubmitted && wasAnswered !== nowAnswered) {
    updateQuizStatsUI({ skipWrongPill: true });
    if (quizPrefs.view === "focus") renderQuizFocusUI(activeRenderedList);
  }
});

questionList.addEventListener("click", (e) => {
  const flagBtn = e.target.closest('[data-action="flag"]');
  if (flagBtn) {
    toggleFlagQuestion(Number(flagBtn.dataset.id));
    return;
  }

  const revealBtn = e.target.closest('[data-action="reveal"]');
  if (revealBtn) {
    const card = revealBtn.closest(".card");
    if (!card) return;
    const id = Number(card.dataset.id);
    const item = questions.find((q) => q.id === id);
    // 清除尚未核對的暫存選取與輸入，避免結算與錯題篩選對同一題產生矛盾判定
    card.querySelectorAll(".option-item.is-selected, .option-item.is-wrong").forEach((li) => {
      li.classList.remove("is-selected", "is-wrong");
    });
    card.querySelectorAll(".fill-quiz-input").forEach((inp) => {
      inp.value = "";
      inp.classList.remove("is-input-correct", "is-input-wrong");
      inp.setAttribute("readonly", "");
    });
    quizState.userAnswers.delete(id);
    card.classList.add("revealed");
    quizState.revealedIds.add(id);
    if (hasOfficialAnswer(item)) {
      quizState.results.set(id, "skipped");
      setCardQuizResult(card, "skipped");
    } else {
      setCardQuizResult(card, "");
    }
    if (
      quizPrefs.mode === "instant" &&
      quizState.poolIds.length > 0 &&
      quizState.revealedIds.size === quizState.poolIds.length
    ) {
      stopQuizTimer();
    }
    updateQuizStatsUI();
    if (quizPrefs.view === "focus") renderQuizFocusUI(activeRenderedList);
    if (quizPrefs.mode === "instant") maybeFinishInstantQuiz();
    return;
  }

  const retryBtn = e.target.closest('[data-action="retry-card"]');
  if (retryBtn) {
    if (quizPrefs.mode === "exam" && quizState.examSubmitted) return;
    const card = retryBtn.closest(".card");
    if (!card) return;
    const id = Number(card.dataset.id);
    card.classList.remove("revealed");
    setCardQuizResult(card, "");
    card.querySelectorAll(".option-item.is-selected, .option-item.is-wrong").forEach((li) => {
      li.classList.remove("is-selected", "is-wrong");
    });
    const fillInputs = [...card.querySelectorAll(".fill-quiz-input")];
    fillInputs.forEach((inp) => {
      inp.value = "";
      inp.removeAttribute("readonly");
      inp.classList.remove("is-input-correct", "is-input-wrong");
    });
    if (fillInputs[0]) fillInputs[0].focus();
    quizState.revealedIds.delete(id);
    quizState.userAnswers.delete(id);
    quizState.results.delete(id);
    if (quizPrefs.mode === "instant" && quizState.sessionRecorded) {
      quizState.sessionRecorded = false;
      if (!quizState.timerExpired && !quizState.timerPaused) {
        startQuizTimer();
      }
    }
    updateQuizStatsUI();
    if (quizPrefs.view === "focus") renderQuizFocusUI(activeRenderedList);
    return;
  }

  const checkFillBtn = e.target.closest('[data-action="check-fill"]');
  if (checkFillBtn) {
    const card = checkFillBtn.closest(".card");
    if (!card || card.classList.contains("revealed")) return;
    const id = Number(card.dataset.id);
    const item = questions.find((q) => q.id === id);
    if (!item) return;
    const inputs = [...card.querySelectorAll(".fill-quiz-input")];
    const values = inputs.map((el) => el.value);
    if (!values.some((v) => String(v || "").trim().length > 0)) {
      showToast("請先輸入答案，或點擊「顯示答案」");
      inputs[0]?.focus();
      return;
    }
    quizState.userAnswers.set(id, { fillValues: values });
    const evalRes = evaluateQuizItem(item);
    inputs.forEach((inp, idx) => {
      const ok = Boolean(evalRes.fillStatuses[idx]);
      inp.classList.toggle("is-input-correct", ok);
      inp.classList.toggle("is-input-wrong", !ok);
      inp.setAttribute("readonly", "");
    });
    setCardQuizResult(card, evalRes.result);
    card.classList.add("revealed");
    recordQuizOutcome(item, evalRes.result);
    return;
  }

  const checkMultiBtn = e.target.closest('[data-action="check-multi"]');
  if (checkMultiBtn) {
    const card = checkMultiBtn.closest(".card");
    if (!card || card.classList.contains("revealed")) return;
    const id = Number(card.dataset.id);
    const item = questions.find((q) => q.id === id);
    const selected = [...card.querySelectorAll(".option-item.is-selected")];
    if (selected.length === 0) {
      showToast("請先點選至少一個選項，或點擊「顯示答案」");
      return;
    }
    const selectedOrigIndices = selected
      .map((li) => Number(li.dataset.origIdx))
      .filter((n) => !Number.isNaN(n));
    quizState.userAnswers.set(id, { selectedIndices: selectedOrigIndices });
    const correctItems = [...card.querySelectorAll('.option-item[data-correct="1"]')];
    selected.forEach((li) => {
      if (li.dataset.correct !== "1") li.classList.add("is-wrong");
    });
    const isAllCorrect =
      selected.length > 0 &&
      selected.length === correctItems.length &&
      selected.every((li) => li.dataset.correct === "1");
    const result = isAllCorrect ? "correct" : "wrong";
    setCardQuizResult(card, result);
    card.classList.add("revealed");
    if (item) recordQuizOutcome(item, result);
    return;
  }

  const starBtn = e.target.closest('[data-action="star"]');
  if (starBtn) {
    const id = Number(starBtn.dataset.id);
    const item = questions.find((q) => q.id === id);
    if (!item) return;
    const key = getQuestionStableKey(item);
    const nextStarred = !starredKeys.has(key);
    if (nextStarred) starredKeys.add(key);
    else starredKeys.delete(key);
    saveStarredKeys();
    starBtn.classList.toggle("is-starred", nextStarred);
    starBtn.setAttribute("aria-pressed", String(nextStarred));
    starBtn.textContent = nextStarred ? "★" : "☆";
    starBtn.title = nextStarred ? "取消星號收藏" : "加入星號收藏";
    const starredCount = questions.filter(
      (q) => normalizeCourseName(q.course) === currentCourse && starredKeys.has(getQuestionStableKey(q))
    ).length;
    if (starredFilterPill) {
      starredFilterPill.textContent = starredCount > 0 ? `⭐ 收藏 (${starredCount})` : "⭐ 收藏";
    }
    if (!isQuizMode && selectedTags.has("星號收藏")) render();
    return;
  }

  const optItem = e.target.closest(".option-item");
  if (optItem && isQuizMode) {
    const card = optItem.closest(".card");
    if (!card || card.classList.contains("revealed")) return;
    const id = Number(card.dataset.id);
    const item = questions.find((q) => q.id === id);
    if (!hasOfficialAnswer(item)) {
      showToast("此題尚未設定官方解答，測驗模式不列入計分");
      return;
    }
    const origIdx = Number(optItem.dataset.origIdx);
    const examPending = quizPrefs.mode === "exam" && !quizState.examSubmitted;

    if (card.dataset.type === "多選題") {
      optItem.classList.toggle("is-selected");
      const selectedOrigIndices = [...card.querySelectorAll(".option-item.is-selected")]
        .map((li) => Number(li.dataset.origIdx))
        .filter((n) => !Number.isNaN(n));
      quizState.userAnswers.set(id, { selectedIndices: selectedOrigIndices });
      if (examPending) {
        updateQuizStatsUI({ skipWrongPill: true });
        if (quizPrefs.view === "focus") renderQuizFocusUI(activeRenderedList);
      }
    } else {
      card.querySelectorAll(".option-item.is-selected, .option-item.is-wrong").forEach((li) => {
        li.classList.remove("is-selected", "is-wrong");
      });
      optItem.classList.add("is-selected");
      quizState.userAnswers.set(id, { selectedIndices: [origIdx] });
      if (examPending) {
        updateQuizStatsUI({ skipWrongPill: true });
        if (quizPrefs.view === "focus") renderQuizFocusUI(activeRenderedList);
        return;
      }
      const isCorrect = optItem.dataset.correct === "1";
      if (!isCorrect) {
        optItem.classList.add("is-wrong");
      }
      const result = isCorrect ? "correct" : "wrong";
      setCardQuizResult(card, result);
      card.classList.add("revealed");
      if (item) recordQuizOutcome(item, result);
    }
    return;
  }

  const copyBtn = e.target.closest('[data-action="copy"]');
  if (copyBtn) {
    const id = Number(copyBtn.dataset.id);
    const item = questions.find((q) => q.id === id);
    if (!item) return;
    navigator.clipboard?.writeText(compactFillAnswers(item).join(" / "))
      .then(() => {
        if (!copyBtn.dataset.origLabel) {
          copyBtn.dataset.origLabel = copyBtn.textContent;
        }
        if (copyBtn._copyTimer) {
          clearTimeout(copyBtn._copyTimer);
        }
        copyBtn.textContent = "已複製 ✓";
        copyBtn._copyTimer = setTimeout(() => {
          copyBtn.textContent = copyBtn.dataset.origLabel || "複製答案";
          copyBtn._copyTimer = null;
        }, 1200);
      })
      .catch(() => {
        showToast("無法寫入剪貼簿");
      });
    return;
  }

  const editBtn = e.target.closest('[data-action="edit"]');
  if (editBtn) {
    if (!document.body.classList.contains("is-admin-logged-in")) {
      showToast("請先登入管理權限後再編輯題目");
      return;
    }
    openSingleEditModal(Number(editBtn.dataset.id));
    return;
  }

  const delBtn = e.target.closest('[data-action="delete"]');
  if (delBtn) {
    if (!document.body.classList.contains("is-admin-logged-in")) {
      showToast("請先登入管理權限後再刪除題目");
      return;
    }
    const id = Number(delBtn.dataset.id);
    const target = questions.find((q) => q.id === id);
    if (!target) return;
    const preview = String(target.question || "").replace(/\s+/g, " ").trim().slice(0, 40);
    const suffix = String(target.question || "").trim().length > 40 ? "..." : "";
    const confirmed = window.confirm(
      `確定要刪除第 ${id} 題嗎？\n「${preview}${suffix}」\n\n（若已登入雲端同步，刪除後也會同步自雲端移除）`
    );
    if (!confirmed) return;
    questions = questions.filter((q) => q.id !== id);
    questionsRevision++;
    reindexQuestions();
    saveQuestions();
    render();
    showToast(`已刪除第 ${id} 題`);
  }
});

let searchInputTimer = null;
let isSearchComposing = false;

function triggerSearchRender(immediate = false) {
  if (searchInputTimer) {
    clearTimeout(searchInputTimer);
    searchInputTimer = null;
  }
  if (searchInput.value.trim()) {
    cancelActiveOcrRun();
    ocrScoreMap = null;
    ocrHighlightTerms = [];
    ocrScoreSeq++;
    quizState.overrideIds = null;
  }
  if (immediate || !searchInput.value.trim()) {
    render();
    return;
  }
  searchInputTimer = setTimeout(() => {
    searchInputTimer = null;
    render();
  }, 120);
}

searchInput.addEventListener("compositionstart", () => {
  isSearchComposing = true;
});
searchInput.addEventListener("compositionend", () => {
  isSearchComposing = false;
  triggerSearchRender(false);
});
searchInput.addEventListener("input", () => {
  if (isSearchComposing) return;
  triggerSearchRender(false);
});

clearBtn.addEventListener("click", () => {
  if (searchInputTimer) {
    clearTimeout(searchInputTimer);
    searchInputTimer = null;
  }
  searchInput.value = "";
  ocrScoreMap = null;
  ocrHighlightTerms = [];
  searchInput.focus();
  render();
});

courseTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".course-tab");
  if (!btn) return;
  setCurrentCourse(btn.dataset.course);
});

chapterPills.addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  const ch = btn.dataset.chapter || "all";
  if (ch === "all") {
    selectedChapters.clear();
  } else if (selectedChapters.has(ch)) {
    selectedChapters.delete(ch);
  } else {
    selectedChapters.add(ch);
  }
  quizState.overrideIds = null;
  syncFilterPillsUI();
  render();
});

filterPills.addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  if (btn.dataset.filterReset === "all") {
    selectedTypes.clear();
    selectedTags.clear();
  } else {
    const val = btn.dataset.filter || "";
    const kind = btn.dataset.filterKind;
    const targetSet = kind === "type" ? selectedTypes : kind === "tag" ? selectedTags : null;
    if (targetSet && val) {
      if (targetSet.has(val)) targetSet.delete(val);
      else targetSet.add(val);
    }
  }
  quizState.overrideIds = null;
  syncFilterPillsUI();
  render();
});

resetFiltersBtn?.addEventListener("click", () => {
  quizState.overrideIds = null;
  resetAllFilters();
  showToast("已重設所有篩選條件");
});

toggleQuizBtn.addEventListener("click", () => {
  isQuizMode = !isQuizMode;
  toggleQuizBtn.setAttribute("aria-pressed", String(isQuizMode));
  toggleQuizBtn.textContent = isQuizMode ? "顯示全部答案" : "隱藏答案（測驗模式）";
  resetQuizSessionState({ keepOverride: false, restartTimer: isQuizMode });
  render();
});

questionList.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || e.isComposing || e.keyCode === 229) return;
  const inp = e.target.closest(".fill-quiz-input");
  if (!inp) return;
  e.preventDefault();
  const card = inp.closest(".card");
  if (!card) return;
  const inputs = [...card.querySelectorAll(".fill-quiz-input")];
  const idx = inputs.indexOf(inp);
  const nextEmpty = inputs.slice(idx + 1).find((el) => !el.value.trim());
  if (nextEmpty) {
    nextEmpty.focus();
  } else if (card.classList.contains("revealed") || inp.hasAttribute("readonly")) {
    if (quizPrefs.view === "focus" && quizState.focusIndex < activeRenderedList.length - 1) {
      jumpToFocusQuestion(quizState.focusIndex + 1);
    }
    return;
  } else if (quizPrefs.mode === "exam" && !quizState.examSubmitted) {
    if (quizPrefs.view === "focus" && quizState.focusIndex < activeRenderedList.length - 1) {
      jumpToFocusQuestion(quizState.focusIndex + 1);
    }
  } else {
    card.querySelector('[data-action="check-fill"]')?.click();
  }
});

quizTimerBtn?.addEventListener("click", () => {
  if (!isQuizMode || quizState.examSubmitted || quizState.sessionRecorded) return;
  if (quizState.timerExpired) {
    showToast("本輪倒數計時已結束");
    return;
  }
  quizState.timerPaused = !quizState.timerPaused;
  if (quizState.timerPaused) stopQuizTimer();
  else startQuizTimer();
  updateQuizTimerUI();
  showToast(quizState.timerPaused ? "計時已暫停" : "計時已繼續");
});

quizModeInstantBtn?.addEventListener("click", () => {
  if (quizPrefs.mode === "instant") return;
  if (isQuizMode && !quizState.examSubmitted && hasAnyQuizProgress()) {
    if (!window.confirm("切換為「即時練習」將重置本輪作答進度，確定要切換嗎？")) return;
  }
  quizPrefs.mode = "instant";
  saveQuizPrefs();
  resetQuizSessionState({ keepOverride: true, restartTimer: isQuizMode });
  render();
});

quizModeExamBtn?.addEventListener("click", () => {
  if (quizPrefs.mode === "exam") return;
  if (isQuizMode && hasAnyQuizProgress()) {
    if (!window.confirm("切換為「模擬考」將重置本輪作答進度，確定要切換嗎？")) return;
  }
  quizPrefs.mode = "exam";
  saveQuizPrefs();
  resetQuizSessionState({ keepOverride: true, restartTimer: isQuizMode });
  render();
});

quizViewListBtn?.addEventListener("click", () => {
  if (quizPrefs.view === "list") return;
  quizPrefs.view = "list";
  saveQuizPrefs();
  render();
});

quizViewFocusBtn?.addEventListener("click", () => {
  if (quizPrefs.view === "focus") return;
  quizPrefs.view = "focus";
  saveQuizPrefs();
  render();
});

quizLimitSelect?.addEventListener("change", () => {
  quizPrefs.limit = Math.max(0, Math.floor(Number(quizLimitSelect.value) || 0));
  saveQuizPrefs();
  resetQuizSessionState({ keepOverride: false, restartTimer: isQuizMode });
  render();
});

quizReviewFilterSelect?.addEventListener("change", () => {
  quizState.reviewFilter = quizReviewFilterSelect.value || "all";
  quizState.focusIndex = 0;
  render();
});

quizSubmitExamBtn?.addEventListener("click", () => submitExam({ auto: false }));
quizFooterSubmitBtn?.addEventListener("click", () => submitExam({ auto: false }));
quizOpenSummaryBtn?.addEventListener("click", () => openQuizSummaryDialog());
quizOpenSettingsBtn?.addEventListener("click", () => openQuizSettingsDialog());
quizOpenHistoryBtn?.addEventListener("click", () => openQuizHistoryDialog());

quizResampleBtn?.addEventListener("click", () => {
  quizState.overrideIds = null;
  resetQuizSessionState({ keepOverride: false, restartTimer: isQuizMode });
  if (quizPrefs.limit === 0) {
    isShuffled = true;
    rebuildShuffleOrder();
    if (toggleShuffleBtn) {
      toggleShuffleBtn.setAttribute("aria-pressed", "true");
      toggleShuffleBtn.textContent = "🔀 已隨機";
    }
  }
  render();
  showToast("已重新隨機抽題");
});

quizResetSessionBtn?.addEventListener("click", () => {
  resetQuizSessionState({ keepOverride: true, keepPool: true, restartTimer: isQuizMode });
  render();
  showToast("已重設本輪作答紀錄");
});

quizNavGrid?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-nav-idx]");
  if (!btn) return;
  jumpToFocusQuestion(Number(btn.dataset.navIdx));
});

quizToggleNavGridBtn?.addEventListener("click", () => {
  quizNavGridCollapsed = !quizNavGridCollapsed;
  renderQuizFocusUI(activeRenderedList);
});

[quizFocusFlagBtn, quizFocusFooterFlagBtn].forEach((btn) => {
  btn?.addEventListener("click", () => {
    const cur = activeRenderedList[quizState.focusIndex];
    if (cur) toggleFlagQuestion(cur.id);
  });
});

quizPrevBtn?.addEventListener("click", () => jumpToFocusQuestion(quizState.focusIndex - 1));
quizNextBtn?.addEventListener("click", () => jumpToFocusQuestion(quizState.focusIndex + 1));

// 測驗設定彈窗事件
closeQuizSettingsBtn?.addEventListener("click", () => quizSettingsDialog?.close());
quizSettingsDialog?.querySelectorAll("[data-timer-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (qsTimerMinutesInput) qsTimerMinutesInput.value = btn.dataset.timerPreset || "0";
  });
});
resetQuizPrefsBtn?.addEventListener("click", () => {
  qsModeSelect.value = DEFAULT_QUIZ_PREFS.mode;
  qsViewSelect.value = DEFAULT_QUIZ_PREFS.view;
  qsLimitInput.value = String(DEFAULT_QUIZ_PREFS.limit);
  qsPrioritySelect.value = DEFAULT_QUIZ_PREFS.priority;
  qsTimerMinutesInput.value = String(DEFAULT_QUIZ_PREFS.timerMinutes);
  qsShuffleOptionsCheck.checked = DEFAULT_QUIZ_PREFS.shuffleOptions;
  qsFillCaseInsensitiveCheck.checked = DEFAULT_QUIZ_PREFS.fillCaseInsensitive;
});
quizSettingsForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const next = {
    mode: qsModeSelect.value === "exam" ? "exam" : "instant",
    view: qsViewSelect.value === "focus" ? "focus" : "list",
    limit: Math.max(0, Math.min(5000, Math.floor(Number(qsLimitInput.value) || 0))),
    priority: qsPrioritySelect.value === "wrong-first" ? "wrong-first" : "random",
    timerMinutes: Math.max(0, Math.min(240, Math.floor(Number(qsTimerMinutesInput.value) || 0))),
    shuffleOptions: Boolean(qsShuffleOptionsCheck.checked),
    fillCaseInsensitive: Boolean(qsFillCaseInsensitiveCheck.checked)
  };
  const needReset =
    next.mode !== quizPrefs.mode ||
    next.limit !== quizPrefs.limit ||
    next.priority !== quizPrefs.priority ||
    next.shuffleOptions !== quizPrefs.shuffleOptions ||
    next.timerMinutes !== quizPrefs.timerMinutes;
  const fillCaseChanged = next.fillCaseInsensitive !== quizPrefs.fillCaseInsensitive;
  quizPrefs = next;
  saveQuizPrefs();
  quizSettingsDialog?.close();
  if (needReset) {
    quizState.overrideIds = null;
    resetQuizSessionState({ keepOverride: false, restartTimer: isQuizMode });
  } else if (fillCaseChanged && isQuizMode) {
    // 切換忽略大小寫時重評已作答並揭曉的填充題，避免輸入框與卡片紅綠結果自相矛盾
    const idMap = new Map(questions.map((q) => [q.id, q]));
    let wrongChanged = false;
    for (const qid of quizState.revealedIds) {
      const prevRes = quizState.results.get(qid);
      if (prevRes !== "correct" && prevRes !== "wrong") continue;
      const item = idMap.get(qid);
      if (!item || (Array.isArray(item.options) && item.options.length > 0)) continue;
      const nextRes = evaluateQuizItem(item).result;
      if (nextRes === "correct" || nextRes === "wrong") {
        quizState.results.set(qid, nextRes);
        const sk = getQuestionStableKey(item);
        if (nextRes === "wrong" && !wrongKeys.has(sk)) {
          wrongKeys.add(sk);
          wrongChanged = true;
        } else if (nextRes === "correct" && wrongKeys.has(sk)) {
          wrongKeys.delete(sk);
          wrongChanged = true;
        }
      }
    }
    if (wrongChanged) saveWrongKeys();
  }
  render();
  showToast("已套用測驗設定");
});

// 測驗結算總覽彈窗事件
closeQuizSummaryBtn?.addEventListener("click", () => quizSummaryDialog?.close());
summaryReviewWrongBtn?.addEventListener("click", () => {
  quizSummaryDialog?.close();
  quizState.reviewFilter = "wrong";
  quizState.focusIndex = 0;
  render();
});
summaryRetryWrongBtn?.addEventListener("click", () => {
  const wrongIds = String(quizSummaryDialog?.dataset.wrongIds || "")
    .split(",")
    .map(Number)
    .filter((n) => !Number.isNaN(n) && n > 0);
  quizSummaryDialog?.close();
  if (wrongIds.length === 0) return;
  quizState.overrideIds = wrongIds;
  resetQuizSessionState({ keepOverride: true, restartTimer: isQuizMode });
  render();
  showToast(`已開啟錯題重練（共 ${wrongIds.length} 題）`);
});
summaryViewAllBtn?.addEventListener("click", () => {
  quizSummaryDialog?.close();
  quizState.reviewFilter = "all";
  quizState.focusIndex = 0;
  render();
});
summaryNewRoundBtn?.addEventListener("click", () => {
  quizSummaryDialog?.close();
  quizState.overrideIds = null;
  resetQuizSessionState({ keepOverride: false, restartTimer: isQuizMode });
  render();
  showToast("已開始新一輪測驗");
});

// 測驗歷史紀錄彈窗事件
closeQuizHistoryBtn?.addEventListener("click", () => quizHistoryDialog?.close());
doneQuizHistoryBtn?.addEventListener("click", () => quizHistoryDialog?.close());
clearQuizHistoryBtn?.addEventListener("click", () => {
  const courseKey = normalizeCourseName(currentCourse);
  if (!window.confirm(`確定要清空「${courseKey}」的所有測驗歷史紀錄嗎？`)) return;
  quizHistoryByCourse.delete(courseKey);
  saveQuizHistory();
  openQuizHistoryDialog();
  showToast("已清空本課程測驗紀錄");
});

clearWrongBankBtn?.addEventListener("click", () => {
  if (wrongKeys.size === 0) return;
  if (!window.confirm("確定要清空錯題本中的所有紀錄嗎？")) return;
  wrongKeys.clear();
  saveWrongKeys();
  updateWrongPillUI();
  if (selectedTags.has("錯題本")) render();
  showToast("已清空錯題本");
});

toggleFiltersBtn?.addEventListener("click", () => {
  if (isScrollAutoCollapsed && !isFiltersCollapsed) {
    isScrollExpandOverride = !isScrollExpandOverride;
    syncFiltersCollapseUI();
  } else {
    applyFiltersCollapsed(!isFiltersCollapsed);
  }
});

toggleShuffleBtn?.addEventListener("click", () => {
  isShuffled = !isShuffled;
  if (isShuffled) rebuildShuffleOrder();
  toggleShuffleBtn.setAttribute("aria-pressed", String(isShuffled));
  toggleShuffleBtn.textContent = isShuffled ? "🔀 已隨機" : "🔀 隨機";
  render();
});

toggleLayoutBtn?.addEventListener("click", () => {
  applyLayoutMode(layoutMode === "grid" ? "single" : "grid");
});

toggleDensityBtn?.addEventListener("click", () => {
  const nextIdx = (DENSITY_CYCLE.indexOf(densityMode) + 1) % DENSITY_CYCLE.length;
  applyDensityMode(DENSITY_CYCLE[nextIdx]);
});

backToTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

let scrollRafId = 0;
let scrollCollapseLockUntil = 0;
let scrollCollapseTrailingTimer = null;

function handleWindowScrollUpdate() {
  scrollRafId = 0;
  const y = window.scrollY || 0;
  if (backToTopBtn) {
    backToTopBtn.hidden = y <= 360;
  }
  if (isQuizMode && quizPrefs.view === "focus") {
    if (isScrollAutoCollapsed && y < 40) {
      isScrollAutoCollapsed = false;
      isScrollExpandOverride = false;
      syncFiltersCollapseUI();
    }
    return;
  }
  const now = typeof performance !== "undefined" ? performance.now() : Date.now();
  if (now < scrollCollapseLockUntil) {
    if (!scrollCollapseTrailingTimer) {
      const waitMs = Math.max(16, Math.ceil(scrollCollapseLockUntil - now) + 16);
      scrollCollapseTrailingTimer = setTimeout(() => {
        scrollCollapseTrailingTimer = null;
        handleWindowScrollUpdate();
      }, waitMs);
    }
    return;
  }
  if (scrollCollapseTrailingTimer) {
    clearTimeout(scrollCollapseTrailingTimer);
    scrollCollapseTrailingTimer = null;
  }

  if (!isScrollAutoCollapsed && y > 180) {
    const collapseH = filtersCollapse && !filtersCollapse.hidden ? (filtersCollapse.offsetHeight || 0) : 0;
    const maxScroll = Math.max(0, (document.documentElement?.scrollHeight || 0) - (window.innerHeight || 0));
    // 若收合篩選列後頁面可捲動高度不足，避免觸發收合後 scrollY 被夾回 <40 造成上下震盪抖動
    if (maxScroll - collapseH < 220) return;
    isScrollAutoCollapsed = true;
    isScrollExpandOverride = false;
    scrollCollapseLockUntil = now + 240;
    syncFiltersCollapseUI();
  } else if (isScrollAutoCollapsed && y < 40) {
    isScrollAutoCollapsed = false;
    isScrollExpandOverride = false;
    scrollCollapseLockUntil = now + 240;
    syncFiltersCollapseUI();
  }
}

window.addEventListener(
  "scroll",
  () => {
    if (scrollRafId) return;
    if (typeof window.requestAnimationFrame === "function") {
      scrollRafId = window.requestAnimationFrame(handleWindowScrollUpdate);
    } else {
      handleWindowScrollUpdate();
    }
  },
  { passive: true }
);

toggleThemeBtn.addEventListener("click", () => {
  const current = getStoredScheme();
  const nextIdx = (THEME_CYCLE.indexOf(current) + 1) % THEME_CYCLE.length;
  setScheme(THEME_CYCLE[nextIdx]);
});

openBatchLookupBtn?.addEventListener("click", () => {
  if (batchLookupTitle) {
    batchLookupTitle.textContent = `📋 HTML 批次查題（${currentCourse}）`;
  }
  syncBatchLookupLayout();
  batchLookupDialog.showModal();
});
closeBatchLookupBtn?.addEventListener("click", () => batchLookupDialog.close());
batchLookupFileBtn?.addEventListener("click", () => batchLookupFileInput.click());
batchLookupFileInput?.addEventListener("change", (e) => {
  if (e.target.files?.length) runHtmlBatchLookup(e.target.files);
  batchLookupFileInput.value = "";
});
batchLookupDialog?.addEventListener("dragover", (e) => {
  if (!e.dataTransfer?.types?.includes("Files")) return;
  e.preventDefault();
  batchLookupDialog.classList.add("is-dialog-dragover");
  batchLookupDropZone?.classList.add("is-dragover");
});
batchLookupDialog?.addEventListener("dragleave", (e) => {
  if (!batchLookupDialog.contains(e.relatedTarget)) {
    batchLookupDialog.classList.remove("is-dialog-dragover");
    batchLookupDropZone?.classList.remove("is-dragover");
  }
});
batchLookupDialog?.addEventListener("drop", async (e) => {
  if (!e.dataTransfer?.types?.includes("Files")) return;
  e.preventDefault();
  batchLookupDialog.classList.remove("is-dialog-dragover");
  batchLookupDropZone?.classList.remove("is-dragover");
  const files = await collectHtmlFilesFromDrop(e.dataTransfer);
  runHtmlBatchLookup(files);
});
toggleBatchInputBtn?.addEventListener("click", () => {
  batchLookupInputExpanded = !batchLookupInputExpanded;
  syncBatchLookupLayout();
});
toggleBatchExpandAllBtn?.addEventListener("click", () => {
  const visible = getVisibleBatchLookupResults();
  if (visible.length === 0) return;
  const allExpanded = visible.every((r) => batchLookupExpandedIndices.has(r.index));
  if (allExpanded) {
    visible.forEach((r) => batchLookupExpandedIndices.delete(r.index));
  } else {
    visible.forEach((r) => batchLookupExpandedIndices.add(r.index));
  }
  renderBatchLookupResults();
});
runTextBatchLookupBtn?.addEventListener("click", () => {
  const raw = batchLookupTextarea.value.trim();
  if (!raw) {
    showToast("請先貼上題目文字");
    return;
  }
  const items = parseFallbackTextLookupItems(raw);
  if (items.length === 0) {
    showToast("無法解析純文字題目，請檢查格式");
    return;
  }
  executeBatchLookupOnItems(items, "純文字貼上");
  showToast(`已解析 ${items.length} 題並完成對照`);
});
batchLookupFilter?.addEventListener("change", renderBatchLookupResults);
batchLookupSearchInput?.addEventListener("input", renderBatchLookupResults);
batchLookupSearchInput?.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && batchLookupSearchInput.value) {
    e.preventDefault();
    e.stopPropagation();
    batchLookupSearchInput.value = "";
    renderBatchLookupResults();
  }
});
clearBatchLookupBtn?.addEventListener("click", () => {
  resetBatchLookupState();
  showToast("已清空批次查題結果");
});
copyAllLookupCodesBtn?.addEventListener("click", async () => {
  if (batchLookupResults.length === 0) return;
  const lines = batchLookupResults.map(
    (r) => `${r.index + 1}. ${formatSingleLookupCodeOnly(r)}`
  );
  try {
    await navigator.clipboard?.writeText(lines.join("\n"));
    showToast(`已複製全部 ${lines.length} 題純代號`);
  } catch {
    showToast("無法寫入剪貼簿，請手動複製");
  }
});
copyAllLookupAnsBtn?.addEventListener("click", async () => {
  if (batchLookupResults.length === 0) return;
  const lines = batchLookupResults.map(
    (r) => `${r.index + 1}. ${formatSingleLookupCopyText(r)}`
  );
  try {
    await navigator.clipboard?.writeText(lines.join("\n"));
    showToast(`已複製全部 ${lines.length} 題答案摘要`);
  } catch {
    showToast("無法寫入剪貼簿，請手動複製");
  }
});
importMissingLookupBtn?.addEventListener("click", () => {
  const missingEntries = batchLookupResults.filter((r) => r.status === "missing");
  if (missingEntries.length === 0) return;
  const defaultCourse = currentCourse !== "all" ? currentCourse : DEFAULT_COURSE_NAME;
  const courseChapters = getAllChapters(defaultCourse);
  const defaultChapter =
    selectedChapters.size === 1
      ? [...selectedChapters][0]
      : courseChapters[0] || DEFAULT_CHAPTER_NAME;
  const inputCourse = window.prompt(
    `即將收錄 ${missingEntries.length} 題未命中新題（answers 欄位將一律留空 []）。\n請輸入所屬課程名稱：`,
    defaultCourse
  );
  if (inputCourse === null) return;
  const inputChapter = window.prompt("請輸入所屬章節名稱：", defaultChapter);
  if (inputChapter === null) return;

  const targetCourse = normalizeCourseName(inputCourse);
  const targetChapter = normalizeChapterName(inputChapter);
  const toImport = missingEntries.map((r) => ({
    course: targetCourse,
    chapter: targetChapter,
    type: r.examItem.type || detectType(r.examItem.question, r.examItem.options || [], []),
    isArrayProbe: Boolean(r.examItem.isArrayProbe),
    question: r.examItem.question,
    blanks: r.examItem.blanks || "",
    options: r.examItem.options || [],
    answers: []
  }));
  const { added, skipped } = mergeIncomingQuestions(toImport);
  executeBatchLookupOnItems(batchLookupSourceItems, batchLookupSourceLabel);
  const courseNote =
    targetCourse !== currentCourse ? `（已存入「${targetCourse}」，切換分頁後可見）` : "";
  const guestNote = !document.body.classList.contains("is-admin-logged-in")
    ? "（目前未登入管理權限，僅暫存於本機，重整後將還原雲端資料）"
    : "";
  showToast(`已收錄 ${added} 題新題至「${targetCourse} › ${targetChapter}」（答案留空${skipped > 0 ? `，略過 ${skipped} 題重複` : ""}）${courseNote}${guestNote}`);
});
function toggleBatchLookupRow(rowMainEl) {
  const rowEl = rowMainEl?.closest(".batch-lookup-row");
  if (!rowEl) return;
  const idx = Number(rowEl.dataset.idx);
  if (Number.isNaN(idx)) return;
  const willExpand = !batchLookupExpandedIndices.has(idx);
  if (willExpand) {
    batchLookupExpandedIndices.add(idx);
  } else {
    batchLookupExpandedIndices.delete(idx);
  }
  rowEl.classList.toggle("is-expanded", willExpand);
  rowMainEl.setAttribute("aria-expanded", String(willExpand));
  const detailEl = rowEl.querySelector(".batch-lookup-row-detail");
  if (detailEl) detailEl.hidden = !willExpand;
  syncBatchExpandAllButton(getVisibleBatchLookupResults());
}

batchLookupList?.addEventListener("click", async (e) => {
  const actionBtn = e.target.closest("[data-action]");
  if (actionBtn) {
    const action = actionBtn.dataset.action;
    if (action === "copy-lookup-one") {
      const idx = Number(actionBtn.dataset.idx);
      const entry = batchLookupResults.find((r) => r.index === idx);
      if (!entry) return;
      try {
        await navigator.clipboard?.writeText(formatSingleLookupCopyText(entry));
        if (!actionBtn.dataset.origLabel) {
          actionBtn.dataset.origLabel = actionBtn.textContent;
        }
        if (actionBtn._copyTimer) {
          clearTimeout(actionBtn._copyTimer);
        }
        actionBtn.textContent = "已複製 ✓";
        actionBtn._copyTimer = setTimeout(() => {
          actionBtn.textContent = actionBtn.dataset.origLabel || "複製";
          actionBtn._copyTimer = null;
        }, 1200);
      } catch {
        showToast("無法寫入剪貼簿");
      }
      return;
    }

    if (action === "locate-lookup-one") {
      const id = Number(actionBtn.dataset.id);
      const target = questions.find((q) => q.id === id);
      if (!target) {
        showToast("找不到對應題目");
        return;
      }
      if (isQuizMode) {
        if (hasAnyQuizProgress() && !quizState.examSubmitted) {
          if (!window.confirm("定位題目將退出目前的測驗模式並重置本輪作答進度，確定要前往嗎？")) {
            return;
          }
        }
        isQuizMode = false;
        stopQuizTimer();
        resetQuizSessionState({ keepOverride: false, restartTimer: false });
        if (toggleQuizBtn) {
          toggleQuizBtn.textContent = "隱藏答案（測驗模式）";
          toggleQuizBtn.setAttribute("aria-pressed", "false");
        }
        syncQuizModeClasses();
      }
      batchLookupDialog.close();
      const targetCourse = normalizeCourseName(target.course);
      if (currentCourse !== targetCourse) {
        setCurrentCourse(targetCourse, { skipRender: true });
      }
      selectedChapters.clear();
      selectedTypes.clear();
      selectedTags.clear();
      quizState.overrideIds = null;
      quizState.reviewFilter = "all";
      syncFilterPillsUI();
      cancelActiveOcrRun();
      ocrScoreMap = null;
      ocrHighlightTerms = [];
      ocrScoreSeq++;
      if (searchInputTimer) {
        clearTimeout(searchInputTimer);
        searchInputTimer = null;
      }
      searchInput.value = `#${target.id}`;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast(`已定位至題庫 #${target.id}`);
      return;
    }

    if (action === "edit-lookup-one") {
      if (!document.body.classList.contains("is-admin-logged-in")) {
        showToast("請先登入管理權限後再編輯題庫");
        return;
      }
      openSingleEditModal(Number(actionBtn.dataset.id));
      return;
    }

    if (action === "apply-lookup-stem") {
      if (!document.body.classList.contains("is-admin-logged-in")) {
        showToast("請先登入管理權限後再修改題庫");
        return;
      }
      const idx = Number(actionBtn.dataset.idx);
      const entry = batchLookupResults.find((r) => r.index === idx);
      const target = entry?.matched ? questions.find((q) => q.id === entry.matched.id) : null;
      if (!entry || !target) return;
      const ok = window.confirm(
        `確定要將題庫 #${target.id} 的題幹覆寫為本卷原題嗎？（將同步更新 Firebase 雲端資料庫）\n\n【原題庫題幹】\n${target.question}\n\n【本卷新題幹】\n${entry.examItem.question}`
      );
      if (!ok) return;
      const targetCourse = normalizeCourseName(target.course);
      const oldKey = getQuestionStableKey(target);
      target.question = entry.examItem.question;
      invalidateSearchTextCache(target);
      migrateQuestionUserMarks(targetCourse, oldKey, targetCourse, getQuestionStableKey(target));
      questionsRevision++;
      saveQuestions();
      render();
      refreshBatchLookupPreservingExpanded();
      showToast(`已更新題庫 #${target.id} 題幹並重新比對`);
      return;
    }
  }

  if (window.getSelection()?.toString().trim()) return;
  const rowMain = e.target.closest(".batch-lookup-row-main");
  if (rowMain) {
    toggleBatchLookupRow(rowMain);
  }
});

openBackupFromBannerBtn?.addEventListener("click", () => {
  openManageModal("backup");
});

applyDefaultFromBannerBtn?.addEventListener("click", () => {
  performRestoreDefaultQuestions();
});

dismissDefaultSyncBtn?.addEventListener("click", () => {
  try {
    localStorage.setItem(DEFAULT_SYNC_DISMISSED_KEY, DEFAULT_SYNC_VERSION);
  } catch {}
  updateDefaultSyncBanner();
});

batchLookupList?.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const rowMain = e.target.closest(".batch-lookup-row-main");
  if (!rowMain || e.target.closest("button")) return;
  e.preventDefault();
  toggleBatchLookupRow(rowMain);
});

document.addEventListener("keydown", (e) => {
  if (
    manageDialog.open ||
    batchLookupDialog.open ||
    quizSettingsDialog?.open ||
    quizSummaryDialog?.open ||
    quizHistoryDialog?.open ||
    document.getElementById("cloudAuthDialog")?.open
  ) {
    return;
  }
  const tag = document.activeElement?.tagName;
  const isEditingField = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
  if (e.key === "/" && !isEditingField && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
    return;
  }
  if (e.key === "Escape" && (searchInput.value.trim() || ocrScoreMap || isOcrBusy)) {
    if (searchInputTimer) {
      clearTimeout(searchInputTimer);
      searchInputTimer = null;
    }
    cancelActiveOcrRun();
    searchInput.value = "";
    ocrScoreMap = null;
    ocrHighlightTerms = [];
    ocrScoreSeq++;
    render();
    return;
  }

  // 單題專注視圖快捷鍵（←/→ 切題、A–F / 1–6 作答、Enter 核對／下一題、M 標記）
  if (isQuizMode && quizPrefs.view === "focus" && !isEditingField && activeRenderedList.length > 0 && !e.ctrlKey && !e.metaKey && !e.altKey) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      jumpToFocusQuestion(quizState.focusIndex - 1);
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      jumpToFocusQuestion(quizState.focusIndex + 1);
      return;
    }
    if (e.key === "m" || e.key === "M") {
      e.preventDefault();
      const cur = activeRenderedList[quizState.focusIndex];
      if (cur) toggleFlagQuestion(cur.id);
      return;
    }
    const curCard = questionList.querySelector(".card");
    if (!curCard) return;
    const optKeys = ["a", "b", "c", "d", "e", "f"];
    const lowerKey = e.key.toLowerCase();
    let optDispIdx = -1;
    if (/^[1-6]$/.test(e.key)) {
      optDispIdx = Number(e.key) - 1;
    } else if (optKeys.includes(lowerKey)) {
      optDispIdx = optKeys.indexOf(lowerKey);
    }
    if (optDispIdx >= 0) {
      const targetOpt = curCard.querySelector(`.option-item[data-option-idx="${optDispIdx}"]`);
      if (targetOpt) {
        e.preventDefault();
        // 若焦點停留在導覽或標記按鈕，選取選項時主動移開焦點讓後續 Enter 正確觸發核對
        if (tag === "BUTTON" && typeof document.activeElement?.blur === "function") {
          document.activeElement.blur();
        }
        targetOpt.click();
      }
      return;
    }
    if (e.key === "Enter" && tag !== "BUTTON" && tag !== "A") {
      const isRevealed = curCard.classList.contains("revealed");
      const examPending = quizPrefs.mode === "exam" && !quizState.examSubmitted;
      const checkMulti = curCard.querySelector('[data-action="check-multi"]');
      if (!isRevealed && !examPending && checkMulti && curCard.querySelector(".option-item.is-selected")) {
        e.preventDefault();
        checkMulti.click();
      } else if (quizState.focusIndex < activeRenderedList.length - 1 && (isRevealed || examPending)) {
        e.preventDefault();
        jumpToFocusQuestion(quizState.focusIndex + 1);
      }
    }
  }
});

loadMoreBtn?.addEventListener("click", () => appendNextRenderBatch(RENDER_BATCH_SIZE));
loadAllBtn?.addEventListener("click", () => {
  const remaining = activeRenderedList.length - activeRenderedCount;
  if (remaining > 0) appendNextRenderBatch(remaining);
});
if (loadMoreBar && "IntersectionObserver" in window) {
  const loadMoreObserver = new IntersectionObserver(
    (entries) => {
      if (isQuizMode && quizPrefs.view === "focus") {
        if (loadMoreBar) loadMoreBar.hidden = true;
        return;
      }
      if (entries.some((entry) => entry.isIntersecting) && activeRenderedCount < activeRenderedList.length) {
        appendNextRenderBatch(RENDER_BATCH_SIZE);
      }
    },
    { rootMargin: "600px 0px" }
  );
  loadMoreObserver.observe(loadMoreBar);
}

function remapQuizStateByStableKey(prevQuestions, nextQuestions) {
  if (!isQuizMode || !Array.isArray(prevQuestions) || prevQuestions.length === 0) return false;
  const oldIdToKey = new Map();
  for (const q of prevQuestions) {
    oldIdToKey.set(q.id, `${normalizeCourseName(q.course)}\u0000${getQuestionStableKey(q)}`);
  }
  const newKeyToId = new Map();
  for (const q of nextQuestions) {
    const k = `${normalizeCourseName(q.course)}\u0000${getQuestionStableKey(q)}`;
    if (!newKeyToId.has(k)) newKeyToId.set(k, q.id);
  }
  const mapId = (oldId) => {
    const k = oldIdToKey.get(oldId);
    return k ? newKeyToId.get(k) ?? null : null;
  };
  const nextPoolIds = (quizState.poolIds || []).map(mapId).filter((id) => id !== null);
  if (nextPoolIds.length === 0 && (quizState.poolIds || []).length > 0) {
    return false;
  }
  const nextOverrideIds = Array.isArray(quizState.overrideIds)
    ? quizState.overrideIds.map(mapId).filter((id) => id !== null)
    : null;
  const remapMap = (srcMap) => {
    const dst = new Map();
    for (const [oldId, val] of srcMap.entries()) {
      const nid = mapId(oldId);
      if (nid !== null) dst.set(nid, val);
    }
    return dst;
  };
  const remapSet = (srcSet) => {
    const dst = new Set();
    for (const oldId of srcSet) {
      const nid = mapId(oldId);
      if (nid !== null) dst.add(nid);
    }
    return dst;
  };

  quizState.poolIds = nextPoolIds;
  quizState.overrideIds = nextOverrideIds && nextOverrideIds.length > 0 ? nextOverrideIds : null;
  quizState.optionOrderMap = remapMap(quizState.optionOrderMap);
  quizState.userAnswers = remapMap(quizState.userAnswers);
  quizState.results = remapMap(quizState.results);
  quizState.revealedIds = remapSet(quizState.revealedIds);
  quizState.flaggedIds = remapSet(quizState.flaggedIds);
  if (quizState.focusIndex >= nextPoolIds.length) {
    quizState.focusIndex = Math.max(0, nextPoolIds.length - 1);
  }
  return true;
}

function applyCloudQuestionsNow(cloudList, { skipRender = false } = {}) {
  if (!Array.isArray(cloudList) || cloudList.length === 0) return;
  const nextQuestions = cloudList.map((q) => ({
    ...q,
    course: normalizeCourseName(q.course),
    chapter: normalizeChapterName(q.chapter),
    answers: compactFillAnswers(q)
  }));
  if (computeQuestionsFingerprint(nextQuestions) === computeQuestionsFingerprint(questions)) {
    updateDefaultSyncBanner();
    return;
  }
  const prevQuestions = questions;
  const hadOcr = Boolean(ocrScoreMap);
  const ocrTextSnapshot = ocrTextPreview?.value?.trim() || "";

  questions = nextQuestions;
  questionsRevision++;
  // 先賦予新 ID（不立即清空測驗與 OCR），再依穩定鍵重映射進行中的測驗、編輯焦點與 OCR 分數
  reindexQuestions({ preserveQuiz: true, preserveOcr: true });

  if (isQuizMode) {
    const remapped = remapQuizStateByStableKey(prevQuestions, questions);
    if (!remapped) {
      resetQuizSessionState({ keepOverride: false, restartTimer: false });
    }
  }

  // 若單題編輯視窗正開啟，同步校正 editingId 防止遠端增刪造成 ID 位移覆寫錯題
  if (editingId !== null && editingItemKey) {
    const relocated = questions.find(
      (q) => `${normalizeCourseName(q.course)}\u0000${getQuestionStableKey(q)}` === editingItemKey
    );
    editingId = relocated ? relocated.id : null;
  }

  if (hadOcr) {
    if (ocrTextSnapshot) {
      const { scoreMap } = computeSmartMatchScores(ocrTextSnapshot);
      ocrScoreMap = scoreMap;
      ocrScoreSeq++;
    } else {
      ocrScoreMap = null;
      ocrHighlightTerms = [];
      ocrScoreSeq++;
    }
  }

  saveQuestions({ skipCloud: true });
  if (!skipRender) {
    render();
    renderBackupStatusCard();
    renderChapterManagerList();
    updateDefaultSyncBanner();
  }
}

window.__QUIZ_CLOUD_BRIDGE__ = {
  getQuestions: () => questions,
  getBuiltinChapterId: (course, chapter) => {
    const cName = normalizeCourseName(course);
    const chName = normalizeChapterName(chapter);
    const regMatch = BUILTIN_CHAPTER_REGISTRY.find(
      (item) => normalizeCourseName(item.course) === cName && normalizeChapterName(item.name) === chName
    );
    if (regMatch?.id) return regMatch.id;
    const match = (window.QUIZ_CHAPTERS || []).find(
      (item) => normalizeCourseName(item.course) === cName && normalizeChapterName(item.name) === chName
    );
    return match?.id || null;
  },
  applyCloudQuestions: (cloudList) => {
    if (!Array.isArray(cloudList) || cloudList.length === 0) return;
    if (!initialQuestionsReady) {
      pendingCloudQuestions = cloudList;
      return;
    }
    applyCloudQuestionsNow(cloudList);
  },
  onCloudStatusChange: (status) => {
    if (status && typeof status === "object") {
      cloudSyncStatus = { ...cloudSyncStatus, ...status };
      if (initialQuestionsReady) {
        renderBackupStatusCard();
        renderChapterManagerList();
        updateDefaultSyncBanner();
      }
    }
  },
  showToast
};

function applyStartupUrlParams() {
  // 支援 URL 參數（?ocr=... 或 ?q=...）直接啟動查題或搜尋（方便瀏覽器擴充功能連動或分享題目）
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const ocrParam = urlParams.get("ocr");
    const qParam = urlParams.get("q");
    if (ocrParam && ocrParam.trim()) {
      setOcrPanelOpen(true);
      ocrResultWrap.hidden = false;
      ocrThumb.hidden = true;
      ocrTextPreview.value = ocrParam.trim();
      applyOcrSearch(ocrParam.trim());
      urlParams.delete("ocr");
      const remaining = urlParams.toString();
      const cleanUrl = window.location.pathname + (remaining ? `?${remaining}` : "") + window.location.hash;
      window.history.replaceState(null, "", cleanUrl);
    } else if (qParam && qParam.trim()) {
      searchInput.value = qParam.trim();
      render();
      urlParams.delete("q");
      const remaining = urlParams.toString();
      const cleanUrl = window.location.pathname + (remaining ? `?${remaining}` : "") + window.location.hash;
      window.history.replaceState(null, "", cleanUrl);
    }
  } catch {}
}

async function initApp() {
  loadStarredKeys();
  loadWrongKeys();
  loadQuizPrefs();
  loadQuizHistory();
  try {
    applyLayoutMode(localStorage.getItem(LAYOUT_KEY) || "grid");
    applyDensityMode(localStorage.getItem(DENSITY_KEY) || "normal");
    applyFiltersCollapsed(localStorage.getItem(FILTERS_COLLAPSED_KEY) === "1");
  } catch {
    applyLayoutMode("grid");
    applyDensityMode("normal");
    applyFiltersCollapsed(false);
  }
  loadOcrSettings();
  updateThemeUI(getStoredScheme());

  const fastLoaded = tryLoadCachedQuestionsSync();
  if (!fastLoaded) {
    if (questionList) {
      questionList.innerHTML = `<div class="empty-state"><p>正在載入預設題庫中，請稍候...</p></div>`;
    }
    try {
      await loadQuestions();
    } catch {
      if (questionList) {
        questionList.innerHTML = `<div class="empty-state"><p>載入預設題庫失敗，請確認網路連線後重新整理頁面。</p></div>`;
      }
      return;
    }
  }

  if (pendingCloudQuestions) {
    const queued = pendingCloudQuestions;
    pendingCloudQuestions = null;
    applyCloudQuestionsNow(queued, { skipRender: true });
  }

  initialQuestionsReady = true;
  initCurrentCourse();
  migrateLegacyCourseKeys();
  bindCourseScopedSets();
  render();
  applyStartupUrlParams();

  renderBackupStatusCard();
  renderChapterManagerList();
  updateDefaultSyncBanner();
}

initApp();
