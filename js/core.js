// 精簡填充題中重複的展開答案（例如已有 "15/31" 時，移除重複的 "A[4] = 15"、"A[9] = 31"）
function compactFillAnswers(item) {
  const answers = Array.isArray(item?.answers) ? item.answers.map((a) => String(a).trim()).filter(Boolean) : [];
  if (item?.type !== "填充題" || answers.length <= 1) return answers;

  const slashCombined = answers.find((a) => /^[^=\s/]+(?:\s*\/\s*[^=\s/]+)+$/.test(a));
  if (!slashCombined) return answers;

  const parts = slashCombined.split("/").map((p) => p.trim().toLowerCase());
  const cleaned = answers.filter((a) => {
    if (a === slashCombined) return true;
    const m = a.match(/^A\[\d+\]\s*=\s*(.+)$/i);
    if (m && parts.includes(m[1].trim().toLowerCase())) return false;
    return true;
  });
  return cleaned.length > 0 ? cleaned : [slashCombined];
}

function normalizeCourseName(name) {
  return String(name || "").trim() || DEFAULT_COURSE_NAME;
}

function normalizeChapterName(name) {
  return String(name || "").trim() || DEFAULT_CHAPTER_NAME;
}

function getAllCourses() {
  const seen = new Set();
  const list = [];
  for (const c of BUILTIN_COURSES) {
    const name = normalizeCourseName(c);
    if (!seen.has(name)) {
      seen.add(name);
      list.push(name);
    }
  }
  for (const q of questions) {
    const name = normalizeCourseName(q.course);
    if (!seen.has(name)) {
      seen.add(name);
      list.push(name);
    }
  }
  return list;
}

const COURSE_ICON_SVGS = {
  algo: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g-algo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60a5fa"/><stop offset="48%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e40af"/></linearGradient><radialGradient id="gl-algo" cx="0.3" cy="0.15" r="0.75"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.28"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs><rect width="64" height="64" rx="16" fill="url(#g-algo)"/><rect width="64" height="64" rx="16" fill="url(#gl-algo)"/><rect x="1.5" y="1.5" width="61" height="61" rx="14.5" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="1.5"/><path d="M32 18 L18 44 M32 18 L46 44" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-opacity="0.94"/><circle cx="32" cy="18" r="9.5" fill="#ffffff" fill-opacity="0.22"/><circle cx="32" cy="18" r="6.2" fill="#ffffff"/><circle cx="18" cy="44" r="5.6" fill="#ffffff"/><circle cx="46" cy="44" r="5.6" fill="#bae6fd"/></svg>',
  os: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g-os" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2dd4bf"/><stop offset="50%" stop-color="#0d9488"/><stop offset="100%" stop-color="#115e59"/></linearGradient><radialGradient id="gl-os" cx="0.3" cy="0.15" r="0.75"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.28"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0"/></radialGradient><linearGradient id="gc-os" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#ccfbf1"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g-os)"/><rect width="64" height="64" rx="16" fill="url(#gl-os)"/><rect x="1.5" y="1.5" width="61" height="61" rx="14.5" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="1.5"/><g stroke="#ffffff" stroke-opacity="0.88" stroke-width="3.8" stroke-linecap="round"><line x1="25" y1="10" x2="25" y2="16"/><line x1="39" y1="10" x2="39" y2="16"/><line x1="25" y1="48" x2="25" y2="54"/><line x1="39" y1="48" x2="39" y2="54"/><line x1="10" y1="25" x2="16" y2="25"/><line x1="10" y1="39" x2="16" y2="39"/><line x1="48" y1="25" x2="54" y2="25"/><line x1="48" y1="39" x2="54" y2="39"/></g><rect x="18" y="18" width="28" height="28" rx="7" fill="#ffffff" fill-opacity="0.16" stroke="#ffffff" stroke-width="3.6"/><rect x="26" y="26" width="12" height="12" rx="3.2" fill="url(#gc-os)"/></svg>',
  custom: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g-custom" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#a78bfa"/><stop offset="50%" stop-color="#8b5cf6"/><stop offset="100%" stop-color="#6d28d9"/></linearGradient><radialGradient id="gl-custom" cx="0.3" cy="0.15" r="0.75"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.28"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs><rect width="64" height="64" rx="16" fill="url(#g-custom)"/><rect width="64" height="64" rx="16" fill="url(#gl-custom)"/><rect x="1.5" y="1.5" width="61" height="61" rx="14.5" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="1.5"/><rect x="16" y="14" width="32" height="36" rx="6" fill="#ffffff" fill-opacity="0.14" stroke="#ffffff" stroke-width="3.8"/><path d="M24 33 L30 39 L41 26" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

function getCourseThemeKey(course) {
  if (course === "作業系統") return "os";
  if (course === "演算法") return "algo";
  return "custom";
}

function applyCourseTheme(course) {
  const themeKey = getCourseThemeKey(course);
  document.body.dataset.courseTheme = themeKey;
  const svg = COURSE_ICON_SVGS[themeKey] || COURSE_ICON_SVGS.algo;
  if (headerBrandIcon && headerBrandIcon.dataset.iconKey !== themeKey) {
    headerBrandIcon.innerHTML = svg;
    headerBrandIcon.dataset.iconKey = themeKey;
  }
  if (appFavicon && appFavicon.dataset.iconKey !== themeKey) {
    appFavicon.href = "data:image/svg+xml," + encodeURIComponent(svg);
    appFavicon.dataset.iconKey = themeKey;
  }
}

function resolveCourseAlias(raw) {
  const text = String(raw || "").trim();
  if (!text) return "";
  const lower = text.toLowerCase();
  if (lower === "os" || text === "作業系統") return "作業系統";
  if (lower === "algo" || lower === "algorithm" || text === "演算法") return "演算法";
  return text;
}

function getCourseUrlSlug(course) {
  if (course === "作業系統") return "os";
  if (course === "演算法") return "algo";
  return course;
}

function syncCourseUrlParam(course) {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("course", getCourseUrlSlug(course));
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  } catch {}
}

function initCurrentCourse() {
  const courses = getAllCourses();
  let fromUrl = "";
  try {
    const urlParams = new URLSearchParams(window.location.search);
    fromUrl = resolveCourseAlias(urlParams.get("course"));
  } catch {}
  let saved = "";
  try {
    saved = localStorage.getItem(COURSE_KEY) || "";
  } catch {}
  if (fromUrl && courses.includes(fromUrl)) {
    currentCourse = fromUrl;
    try {
      localStorage.setItem(COURSE_KEY, currentCourse);
    } catch {}
  } else {
    currentCourse = courses.includes(saved) ? saved : courses[0];
  }
  syncCourseUrlParam(currentCourse);
}

function setCurrentCourse(course, options = {}) {
  const courses = getAllCourses();
  const target = courses.includes(course) ? course : courses[0];
  if (!target || target === currentCourse) return;
  currentCourse = target;
  selectedChapters.clear();
  selectedTypes.clear();
  selectedTags.clear();
  syncFilterPillsUI();
  resetQuizSessionState({ keepOverride: false, restartTimer: isQuizMode });
  searchInput.value = "";
  ocrScoreMap = null;
  ocrHighlightTerms = [];
  if (batchLookupResults.length > 0) {
    resetBatchLookupState();
  }
  try {
    localStorage.setItem(COURSE_KEY, currentCourse);
  } catch {}
  syncCourseUrlParam(currentCourse);
  bindCourseScopedSets();
  if (!options.skipRender) {
    render();
  }
}

// 依匯入題目的課程決定是否切換分頁，回傳 toast 用的後綴字串
function followImportedCourses(courseList) {
  const set = new Set(courseList.map((c) => normalizeCourseName(c)));
  if (set.size === 0 || set.has(currentCourse)) return "";
  if (set.size === 1) {
    const target = [...set][0];
    setCurrentCourse(target);
    return `（已切換至「${target}」分頁）`;
  }
  return `（已存入「${[...set].join("」、「")}」）`;
}

let lastCourseControlsSig = "";
let lastChapterControlsSig = "";

function renderCourseControls(precomputedCourses = null, precomputedCounts = null) {
  const courses = precomputedCourses || getAllCourses();
  if (!courses.includes(currentCourse)) {
    currentCourse = courses[0];
    try {
      localStorage.setItem(COURSE_KEY, currentCourse);
    } catch {}
    syncCourseUrlParam(currentCourse);
    bindCourseScopedSets();
  }

  let counts = precomputedCounts;
  if (!counts) {
    counts = new Map();
    for (const q of questions) {
      const c = normalizeCourseName(q.course);
      counts.set(c, (counts.get(c) || 0) + 1);
    }
  }

  const sig = `${currentCourse}|${courses.map((c) => `${c}:${counts.get(c) || 0}`).join(",")}`;
  if (sig === lastCourseControlsSig) return;
  lastCourseControlsSig = sig;

  courseTabs.innerHTML = courses
    .map(
      (c) =>
        `<button class="course-tab" role="tab" data-course="${escapeHtml(c)}" type="button" aria-selected="${currentCourse === c}">${escapeHtml(c)} <span class="course-tab-count">${counts.get(c) || 0}</span></button>`
    )
    .join("");

  courseSuggestions.innerHTML = courses
    .map((c) => `<option value="${escapeHtml(c)}"></option>`)
    .join("");
}

function getAllChapters(courseFilter = currentCourse) {
  const seen = new Set();
  const list = [];
  for (const q of questions) {
    if (courseFilter !== "all" && normalizeCourseName(q.course) !== courseFilter) {
      continue;
    }
    const ch = normalizeChapterName(q.chapter);
    if (!seen.has(ch)) {
      seen.add(ch);
      list.push(ch);
    }
  }
  return list;
}

function renderChapterControls(precomputedChapters = null, precomputedCounts = null, precomputedScopedTotal = null) {
  const chapters = precomputedChapters || getAllChapters(currentCourse);
  const validChapterSet = new Set(chapters);
  for (const ch of [...selectedChapters]) {
    if (!validChapterSet.has(ch)) selectedChapters.delete(ch);
  }

  let counts = precomputedCounts;
  let scopedTotal = precomputedScopedTotal;
  if (!counts || scopedTotal === null) {
    counts = new Map();
    scopedTotal = 0;
    for (const q of questions) {
      if (currentCourse !== "all" && normalizeCourseName(q.course) !== currentCourse) {
        continue;
      }
      scopedTotal++;
      const ch = normalizeChapterName(q.chapter);
      counts.set(ch, (counts.get(ch) || 0) + 1);
    }
  }

  const selectedKey = [...selectedChapters].sort().join("\u0001");
  const sig = `${currentCourse}|${selectedKey}|${scopedTotal}|${chapters.map((ch) => `${ch}:${counts.get(ch) || 0}`).join(",")}`;
  if (sig === lastChapterControlsSig) return;
  lastChapterControlsSig = sig;

  const isAllSelected = selectedChapters.size === 0;
  chapterPills.innerHTML = [
    `<button class="pill" data-chapter="all" type="button" aria-pressed="${isAllSelected}">全部章節 (${scopedTotal})</button>`,
    ...chapters.map(
      (ch) =>
        `<button class="pill" data-chapter="${escapeHtml(ch)}" type="button" aria-pressed="${selectedChapters.has(ch)}">${escapeHtml(ch)} (${counts.get(ch) || 0})</button>`
    )
  ].join("");

  chapterSuggestions.innerHTML = chapters
    .map((ch) => `<option value="${escapeHtml(ch)}"></option>`)
    .join("");
}

function getActiveFilterCount() {
  return selectedChapters.size + selectedTypes.size + selectedTags.size;
}

function syncFilterPillsUI() {
  const noTypeOrTag = selectedTypes.size === 0 && selectedTags.size === 0;
  filterPills?.querySelectorAll(".pill").forEach((pill) => {
    if (pill.dataset.filterReset === "all") {
      pill.setAttribute("aria-pressed", String(noTypeOrTag));
      return;
    }
    const val = pill.dataset.filter || "";
    const kind = pill.dataset.filterKind;
    const active =
      kind === "type"
        ? selectedTypes.has(val)
        : kind === "tag"
          ? selectedTags.has(val)
          : false;
    pill.setAttribute("aria-pressed", String(active));
  });
  const totalActive = getActiveFilterCount();
  if (filterActiveBadge) {
    filterActiveBadge.hidden = totalActive === 0;
    filterActiveBadge.textContent = String(totalActive);
  }
  if (resetFiltersBtn) {
    resetFiltersBtn.hidden = totalActive === 0;
  }
}

function resetAllFilters() {
  selectedChapters.clear();
  selectedTypes.clear();
  selectedTags.clear();
  quizState.overrideIds = null;
  syncFilterPillsUI();
  render();
}

// 讀取與儲存題庫至 localStorage（支援同版快速路徑與按需載入預設題庫）
function tryLoadCachedQuestionsSync() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return false;

    let changed = false;
    questions = parsed.map((q) => {
      let next = q;
      if (!q.course) {
        next = { ...next, course: DEFAULT_COURSE_NAME };
        changed = true;
      }
      if (!q.chapter) {
        next = { ...next, chapter: DEFAULT_CHAPTER_NAME };
        changed = true;
      }
      const compacted = compactFillAnswers(next);
      if (JSON.stringify(compacted) !== JSON.stringify(next.answers || [])) {
        changed = true;
        next = { ...next, answers: compacted };
      }
      return next;
    });

    if (localStorage.getItem(DEFAULT_SYNC_KEY) !== DEFAULT_SYNC_VERSION) {
      return false;
    }
    if (changed) saveQuestions();
    return true;
  } catch {
    return false;
  }
}

async function loadQuestions() {
  if (tryLoadCachedQuestionsSync()) return;

  await ensureDefaultQuestionsLoaded();
  if (Array.isArray(questions) && questions.length > 0) {
    let changed = false;
    if (localStorage.getItem(DEFAULT_SYNC_KEY) !== DEFAULT_SYNC_VERSION) {
      // 建立索引加速版本同步比對（99% 以上直接 O(1) 命中，僅極少數包含關係走線性掃描）
      const exactKeyIndex = new Map();
      const indexExistingQuestion = (item) => {
        const nk = normalizeQuestionKey(item);
        if (!nk) return;
        if (!exactKeyIndex.has(nk)) exactKeyIndex.set(nk, []);
        exactKeyIndex.get(nk).push(item);
      };
      for (const q of questions) indexExistingQuestion(q);

      for (const def of DEFAULT_QUESTIONS) {
        const defKey = normalizeQuestionKey(def);
        const exactCandidates = defKey ? exactKeyIndex.get(defKey) : null;
        let existing = exactCandidates
          ? exactCandidates.find((q) => isSameQuestion(q, def))
          : null;
        if (!existing) {
          existing = questions.find((q) => isSameQuestion(q, def)) || null;
        }
        if (existing) {
          if (!existing.course && def.course) {
            existing.course = def.course;
            changed = true;
          }
          if (!existing.chapter && def.chapter) {
            existing.chapter = def.chapter;
            changed = true;
          }
          if (def.options?.length > 0 && (!existing.options || existing.options.length === 0)) {
            existing.options = structuredClone(def.options);
            changed = true;
          }
          if (def.answers?.length > 0 && (!existing.answers || existing.answers.length === 0)) {
            existing.answers = structuredClone(def.answers);
            changed = true;
          }
        } else {
          const cloned = structuredClone(def);
          questions.push(cloned);
          indexExistingQuestion(cloned);
          changed = true;
        }
      }
      // 同課程同章節內依分桶安全去重，優先保留 isArrayProbe: true、空格標記、較完整題幹／圖表與答案較完整者
      const pickCompletenessScore = (item) => {
        const qText = String(item.question || "");
        const hasBlankToken = /\[__\d+__\]/.test(qText) || Boolean(item.blanks);
        const ansLen = (item.answers || []).join("|").length;
        const altNotePenalty = qText.includes("（另一版本選項順序）") ? -200 : 0;
        return (
          (item.isArrayProbe ? 10000 : 0) +
          (item.options?.length || 0) * 100 +
          (hasBlankToken ? 50 : 0) +
          Math.min(qText.length, 400) / 10 +
          Math.min(ansLen, 200) / 20 +
          altNotePenalty
        );
      };
      const chapterBuckets = new Map();
      questions.forEach((item, origIdx) => {
        const bucketKey = `${normalizeCourseName(item.course)}\u0000${normalizeChapterName(item.chapter)}`;
        if (!chapterBuckets.has(bucketKey)) chapterBuckets.set(bucketKey, []);
        chapterBuckets.get(bucketKey).push({ item, origIdx });
      });
      const mergedRecords = [];
      for (const bucket of chapterBuckets.values()) {
        let currentBucket = bucket;
        let passRemoved = 0;
        do {
          passRemoved = 0;
          const deduped = [];
          for (const entry of currentBucket) {
            const matchIdx = deduped.findIndex((u) => isSameQuestion(u.item, entry.item));
            if (matchIdx >= 0) {
              const existing = deduped[matchIdx].item;
              const keepNew = pickCompletenessScore(entry.item) > pickCompletenessScore(existing);
              const primary = keepNew ? entry.item : existing;
              const secondary = keepNew ? existing : entry.item;
              if ((!primary.options || primary.options.length === 0) && secondary.options?.length > 0) {
                primary.options = structuredClone(secondary.options);
              }
              if ((!primary.answers || primary.answers.length === 0) && secondary.answers?.length > 0) {
                primary.answers = structuredClone(secondary.answers);
              }
              deduped[matchIdx] = { item: primary, origIdx: deduped[matchIdx].origIdx };
              passRemoved++;
              changed = true;
            } else {
              deduped.push(entry);
            }
          }
          currentBucket = deduped;
        } while (passRemoved > 0);
        mergedRecords.push(...currentBucket);
      }
      mergedRecords.sort((a, b) => a.origIdx - b.origIdx);
      questions = mergedRecords.map((r) => r.item);
      reindexQuestions();
      try {
        localStorage.setItem(DEFAULT_SYNC_KEY, DEFAULT_SYNC_VERSION);
      } catch {}
    }
    if (changed) saveQuestions();
    return;
  }

  questions = structuredClone(DEFAULT_QUESTIONS);
  questionsRevision++;
  if (isQuizMode) {
    resetQuizSessionState({ keepOverride: false, restartTimer: false });
  }
  try {
    localStorage.setItem(DEFAULT_SYNC_KEY, DEFAULT_SYNC_VERSION);
  } catch {}
}

function saveQuestions(options = {}) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
  } catch {}
  if (!options.skipCloud && typeof window.__syncQuizToCloud === "function") {
    window.__syncQuizToCloud(questions, { manual: false });
  }
  if (typeof updateDefaultSyncBanner === "function") {
    updateDefaultSyncBanner();
  }
}

function reindexQuestions() {
  let idChanged = false;
  questions.forEach((q, i) => {
    const nextId = i + 1;
    if (q.id !== nextId) {
      q.id = nextId;
      idChanged = true;
      invalidateSearchTextCache(q);
    }
  });
  if (idChanged) {
    questionsRevision++;
    if (isQuizMode) {
      resetQuizSessionState({ keepOverride: false, restartTimer: false });
    }
  }
}

// Toast 提示
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

// 依 dark-mode-toggle 規範管理主題
const THEME_CYCLE = [null, "light", "dark"];

function getStoredScheme() {
  try {
    const v = localStorage.getItem("color-scheme");
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

function updateThemeUI(stored) {
  colorSchemeMeta.content = stored ?? "light dark";
  if (stored === "light") {
    toggleThemeBtn.textContent = "主題：淺色";
  } else if (stored === "dark") {
    toggleThemeBtn.textContent = "主題：深色";
  } else {
    const currentSys = systemDarkMedia.matches ? "深色" : "淺色";
    toggleThemeBtn.textContent = `主題：跟隨系統（目前${currentSys}）`;
  }
}

function setScheme(next) {
  try {
    if (next === null) localStorage.removeItem("color-scheme");
    else localStorage.setItem("color-scheme", next);
  } catch {}
  updateThemeUI(next);
}

systemDarkMedia.addEventListener("change", () => updateThemeUI(getStoredScheme()));
window.addEventListener("storage", (e) => {
  if (e.key === "color-scheme") updateThemeUI(getStoredScheme());
});

// 依 light-dismiss-a-dialog 規範：Safari 等不支援 closedby 瀏覽器的點擊背景關閉回退
function attachDialogLightDismissFallback(dialogEl) {
  if (!dialogEl || "closedBy" in HTMLDialogElement.prototype) return;
  dialogEl.addEventListener("click", (event) => {
    if (event.target !== dialogEl) return;
    const rect = dialogEl.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) dialogEl.close();
  });
}
[manageDialog, batchLookupDialog, quizSettingsDialog, quizSummaryDialog, quizHistoryDialog].forEach(
  attachDialogLightDismissFallback
);

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// 萃取陣列探測填空欄位簽章（例如 A[4]=、A[9]= -> "a[4],a[9]"），避免誤將同題幹但問不同欄位的題目判為重複
function extractBlankSignature(item) {
  const source = `${item.question || ""}\n${item.blanks || ""}`;
  const matches = [...source.matchAll(/A\[\d+\]\s*=/gi)].map((m) =>
    m[0].replace(/\s+/g, "").toLowerCase()
  );
  return [...new Set(matches)].sort().join(",");
}

function getQuestionStableKey(item) {
  const base = normalizeForSimilarity(item?.question || "");
  const sig = extractBlankSignature(item || {});
  return sig ? `${base}::${sig}` : base;
}

function getCourseSet(map, course) {
  const key = normalizeCourseName(course);
  if (!map.has(key)) {
    map.set(key, new Set());
  }
  return map.get(key);
}

function bindCourseScopedSets() {
  starredKeys = getCourseSet(starredByCourse, currentCourse);
  wrongKeys = getCourseSet(wrongByCourse, currentCourse);
}

function loadScopedKeyMap(v2Key, v1Key, targetMap) {
  targetMap.clear();
  try {
    const rawV2 = localStorage.getItem(v2Key);
    if (rawV2 !== null) {
      const obj = JSON.parse(rawV2);
      if (obj && typeof obj === "object" && !Array.isArray(obj)) {
        for (const [course, arr] of Object.entries(obj)) {
          if (Array.isArray(arr)) {
            targetMap.set(
              normalizeCourseName(course),
              new Set(arr.filter((k) => typeof k === "string" && k))
            );
          }
        }
      }
      return null;
    }
    const rawV1 = localStorage.getItem(v1Key);
    if (rawV1 !== null) {
      const arr = JSON.parse(rawV1);
      if (Array.isArray(arr)) {
        return arr.filter((k) => typeof k === "string" && k);
      }
    }
  } catch {}
  return null;
}

function saveScopedKeyMap(v2Key, sourceMap) {
  try {
    const obj = {};
    for (const [course, set] of sourceMap.entries()) {
      if (set.size > 0) {
        obj[course] = [...set];
      }
    }
    localStorage.setItem(v2Key, JSON.stringify(obj));
  } catch {}
}

function loadStarredKeys() {
  legacyStarred = loadScopedKeyMap(STARRED_KEY_V2, STARRED_KEY, starredByCourse);
}

function saveStarredKeys() {
  saveScopedKeyMap(STARRED_KEY_V2, starredByCourse);
}

function loadWrongKeys() {
  legacyWrong = loadScopedKeyMap(WRONG_KEY_V2, WRONG_KEY, wrongByCourse);
}

function saveWrongKeys() {
  saveScopedKeyMap(WRONG_KEY_V2, wrongByCourse);
}

function migrateLegacyCourseKeys() {
  if (Array.isArray(legacyStarred)) {
    for (const key of legacyStarred) {
      for (const q of questions) {
        if (getQuestionStableKey(q) === key) {
          getCourseSet(starredByCourse, q.course).add(key);
        }
      }
    }
    legacyStarred = null;
    saveStarredKeys();
  }
  if (Array.isArray(legacyWrong)) {
    for (const key of legacyWrong) {
      for (const q of questions) {
        if (getQuestionStableKey(q) === key) {
          getCourseSet(wrongByCourse, q.course).add(key);
        }
      }
    }
    legacyWrong = null;
    saveWrongKeys();
  }
}

function updateWrongPillUI(precomputedWrongCount = null) {
  let wrongCount = precomputedWrongCount;
  if (wrongCount === null) {
    wrongCount = 0;
    for (const q of questions) {
      if (normalizeCourseName(q.course) === currentCourse && wrongKeys.has(getQuestionStableKey(q))) {
        wrongCount++;
      }
    }
  }
  if (wrongFilterPill) {
    wrongFilterPill.textContent = wrongCount > 0 ? `❌ 錯題 (${wrongCount})` : "❌ 錯題";
  }
  if (clearWrongBankBtn) {
    clearWrongBankBtn.hidden = wrongCount === 0;
  }
}

function applyLayoutMode(mode) {
  layoutMode = mode === "single" ? "single" : "grid";
  document.body.classList.toggle("layout-single", layoutMode === "single");
  if (toggleLayoutBtn) {
    toggleLayoutBtn.textContent = layoutMode === "single" ? "☰ 單欄" : "▦ 雙欄";
    toggleLayoutBtn.setAttribute("aria-pressed", String(layoutMode === "single"));
  }
  try {
    localStorage.setItem(LAYOUT_KEY, layoutMode);
  } catch {}
}

function applyDensityMode(mode) {
  densityMode = DENSITY_CYCLE.includes(mode) ? mode : "normal";
  if (document.body.dataset) {
    document.body.dataset.density = densityMode;
  }
  const labelMap = {
    normal: "Aa 標準",
    large: "Aa 大字",
    compact: "Aa 精簡"
  };
  if (toggleDensityBtn) {
    toggleDensityBtn.textContent = labelMap[densityMode];
    toggleDensityBtn.setAttribute("aria-pressed", String(densityMode !== "normal"));
  }
  try {
    localStorage.setItem(DENSITY_KEY, densityMode);
  } catch {}
}

function syncFiltersCollapseUI() {
  const effectiveCollapsed = isFiltersCollapsed || (isScrollAutoCollapsed && !isScrollExpandOverride);
  if (filtersCollapse) filtersCollapse.hidden = effectiveCollapsed;
  if (searchPanel) {
    searchPanel.classList.toggle("is-compact", effectiveCollapsed);
    searchPanel.classList.toggle("is-scrolled", isScrollAutoCollapsed);
  }
  if (toggleFiltersBtn) {
    toggleFiltersBtn.setAttribute("aria-expanded", String(!effectiveCollapsed));
    const iconEl = toggleFiltersBtn.querySelector(".filter-toggle-icon");
    if (iconEl) iconEl.textContent = effectiveCollapsed ? "▶" : "🔽";
  }
}

function applyFiltersCollapsed(collapsed) {
  isFiltersCollapsed = Boolean(collapsed);
  isScrollExpandOverride = false;
  syncFiltersCollapseUI();
  try {
    localStorage.setItem(FILTERS_COLLAPSED_KEY, isFiltersCollapsed ? "1" : "0");
  } catch {}
}

function rebuildShuffleOrder() {
  const ids = questions.map((q) => q.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  shuffleSeedOrder = new Map(ids.map((id, idx) => [id, idx]));
}

const INLINE_CODE_REGEX = /(\*target\b|(?:wait|signal|pickup|putdown|test|eat|block|wakeup|acquire|release|test_and_set|compare_and_swap)\((?:[^()\n]|\([^()\n]*\)){0,40}\);?|[A-Za-z_][A-Za-z0-9_]*_[A-Za-z0-9_]+(?:\(\))?|\b(?:flag|chopstick|state)\[[^\]\n]{0,20}\]|\bS(?:\+\+|--);?)/g;
const BLANK_TOKEN_REGEX = /(?<![A-Za-z0-9])\[(?:__)?([1-9]\d*)(?:__)?\]/g;
const STRICT_BLANK_TOKEN_REGEX = /\[__([1-9]\d*)__\]/g;
function getBlankTokenRegex(text) {
  return /\[__[1-9]\d*__\]/.test(String(text || ""))
    ? new RegExp(STRICT_BLANK_TOKEN_REGEX.source, "g")
    : new RegExp(BLANK_TOKEN_REGEX.source, "g");
}

// 針對未經跳脫的純文字切分技術程式碼片段，各自 escapeHtml 後再包成等寬標籤
function formatInlineCodeHtml(rawText) {
  const text = String(rawText || "");
  if (!text) return "";
  let html = "";
  let lastIndex = 0;
  INLINE_CODE_REGEX.lastIndex = 0;
  let match = INLINE_CODE_REGEX.exec(text);
  while (match) {
    if (match.index > lastIndex) {
      html += escapeHtml(text.slice(lastIndex, match.index));
    }
    html += `<code class="inline-code">${escapeHtml(match[0])}</code>`;
    lastIndex = match.index + match[0].length;
    match = INLINE_CODE_REGEX.exec(text);
  }
  if (lastIndex < text.length) {
    html += escapeHtml(text.slice(lastIndex));
  }
  return html;
}

function getBlankAnswersList(item, blankCount) {
  const compact = compactFillAnswers(item);
  if (blankCount >= 2 && compact.length === 1 && compact[0].includes("/")) {
    return compact[0].split("/").map((p) => p.trim());
  }
  return compact;
}

function isAsciiGraphDiagramLine(line) {
  if (!line || !line.trim()) return false;
  if (/[\u4e00-\u9fff]/.test(line)) return false;
  if (/\([A-Za-z]\)\s*[-=]{3,}/.test(line)) return true;
  if (/^[\s()A-Za-z0-9/\\|\-=]+$/.test(line) && (/[/\\|]/.test(line) || (/\([A-Za-z]\)/.test(line) && /\s{2,}/.test(line)))) return true;
  return false;
}

// 偵測並保留連續多行的無向圖 ASCII 圖形為 <pre class="question-diagram">，避免被 pre-line 壓縮空白
function formatSegmentWithDiagrams(segment) {
  if (!segment || !segment.includes("\n")) {
    return formatInlineCodeHtml(segment);
  }
  const lines = segment.split("\n");
  let html = "";
  let i = 0;
  let textBuf = [];
  const flushText = () => {
    if (textBuf.length === 0) return;
    html += formatInlineCodeHtml(textBuf.join("\n"));
    textBuf = [];
  };

  while (i < lines.length) {
    if (isAsciiGraphDiagramLine(lines[i])) {
      let j = i;
      while (j < lines.length && isAsciiGraphDiagramLine(lines[j])) j++;
      const blockLines = lines.slice(i, j);
      const blockText = blockLines.join("\n");
      const vertices = blockText.match(/\([A-Za-z]\)/g) || [];
      const hasEdge = /[-=]{3,}/.test(blockText);
      if (blockLines.length >= 5 && hasEdge && vertices.length >= 2) {
        flushText();
        html += `<pre class="question-diagram">${escapeHtml(blockText)}</pre>`;
        i = j;
        if (i < lines.length && lines[i] === "") i++;
        continue;
      }
      textBuf.push(...blockLines);
      i = j;
    } else {
      textBuf.push(lines[i]);
      i++;
    }
  }
  flushText();
  return html;
}

// 將填充題答案直接嵌回 [1] / [__N__] 空格，並兼顧測驗模式隱藏與程式碼高亮
function formatQuestionHtml(item, hasAnswers) {
  const rawText = String(item?.question || "");
  if (item?.type !== "填充題" && Array.isArray(item?.options) && item.options.length > 0) {
    return formatSegmentWithDiagrams(rawText);
  }
  const blankRegex = getBlankTokenRegex(rawText);
  const matches = [...rawText.matchAll(blankRegex)];
  if (matches.length === 0) {
    return formatSegmentWithDiagrams(rawText);
  }

  const blankParts = getBlankAnswersList(item, matches.length);
  let html = "";
  let lastIndex = 0;
  matches.forEach((m, idx) => {
    if (m.index > lastIndex) {
      html += formatSegmentWithDiagrams(rawText.slice(lastIndex, m.index));
    }
    const blankNum = m[1] || String(idx + 1);
    const ansText = blankParts[idx] ?? (blankParts.length === 1 ? blankParts[0] : "");
    if (hasAnswers && ansText) {
      html += `<span class="fill-blank"><span class="fill-blank-answer">${escapeHtml(ansText)}</span><span class="fill-blank-mask" aria-hidden="true">＿${blankNum}＿</span></span>`;
    } else {
      html += `<span class="fill-blank is-pending-blank">＿${blankNum}＿</span>`;
    }
    lastIndex = m.index + m[0].length;
  });
  if (lastIndex < rawText.length) {
    html += formatSegmentWithDiagrams(rawText.slice(lastIndex));
  }
  return html;
}

// 題幹正規化金鑰：用來讓「格式 A（題目+選項）」與「格式 B（題目+答案）」精準配對合併
function normalizeQuestionKey(item) {
  const q = typeof item === "string" ? item : item.question || "";
  const base = String(q)
    .replace(/Plaintext[\s\S]*$/i, "")
    .replace(/\|[\s\d|]+\|/g, "")
    .replace(/A\[\d+\]\s*=\s*(?:\[__\d+__\]|_+)?/gi, "")
    .replace(/^(?:妖獸\s*)?\d+\s*[.、．)]\s*/, "")
    .replace(/^###\s*\d+\.\s*(?:（[^）]*）)?\s*/, "")
    .replace(/^(?:題目|Q)\s*[：:]\s*/i, "")
    .replace(/（請用小寫英文回答）|\(請用小寫英文回答\)/g, "")
    .replace(/\[__\d+__\]|\[\d+\]|_{2,}/g, "")
    .replace(/[\s\u3000？?。.,，：:()（）`_]/g, "")
        .toLowerCase();
      const blankSig = typeof item === "string" ? "" : extractBlankSignature(item);
      return blankSig ? `${base}::${blankSig}` : base;
    }

    // 清理複製 Gemini 網頁時常見的雜訊（截圖檔名、程式碼區塊語言標籤）
    function cleanNoiseLines(text) {
      return String(text || "")
        .replace(/\r\n/g, "\n")
        .replace(/Plaintext(?=\|)/gi, "\n")
        .split("\n")
        .filter((line) => {
          const t = line.trim();
          if (/^image_[a-z0-9]+\.(?:png|jpe?g|webp)(?:\s*·\s*\+\s*\d+)?$/i.test(t)) return false;
          if (/^(?:plaintext|text)$/i.test(t)) return false;
          return true;
        })
        .join("\n");
    }

    // 清理單一選項或答案開頭的 A. / B) / - C. 標記（不誤切 A[4] = ...）
    function stripOptionPrefix(line) {
      return String(line || "")
        .replace(/^\s*(?:[-*•]\s*)?(?:\(?[A-Ea-e]\)?\s*[.、．):：]\s*)/, "")
        .replace(/\s*✅\s*$/, "")
        .trim();
    }

    // 清理題幹開頭的「妖獸 N.」「1.」「（單選題）」等前綴
    function cleanQuestionTitle(q) {
      return String(q || "")
        .replace(/^(?:###\s*)?(?:妖獸\s*)?\d+\s*[.、．)]\s*(?:（[^）]*）)?\s*/m, "")
        .replace(/^(?:（(?:單選題|多選題|填充題)[^）]*）)\s*\n?/m, "")
        .replace(/^(?:題目|Q)\s*[：:]\s*/i, "")
        .replace(/^\*\*|\*\*$/g, "")
        .trim();
    }

    // 從題幹分離出陣列表格與 A[x] = ___ 填空欄位
    function extractBlanksAndCleanQuestion(qText) {
      const lines = String(qText || "").split("\n");
      const kept = [];
      const blankLines = [];
      for (const l of lines) {
        const t = l.trim();
        if (/^\|[\s\d|]+\|$/.test(t)) continue;
        if (/^A\[\d+\]\s*=\s*(?:\[__\d+__\]|_{2,})/.test(t)) {
          blankLines.push(t);
        } else {
          kept.push(l);
        }
      }
      return {
        question: kept.join("\n").replace(/\n{3,}/g, "\n\n").trim(),
        blanks: blankLines.join("　｜　")
      };
    }

    // 自動判斷題型
    function detectType(question, options, answers, hintType = "") {
      if (hintType) return hintType;
      if (/\[__\d+__\]|\[\d+\]|_{3,}|A\[\d+\]\s*=/.test(question) && options.length === 0) {
        return "填充題";
      }
      if (answers.length > 1) return "多選題";
      return "單選題";
    }

    // 格式 B 解析器：「題目：... (可含 A.~D. 選項) 正確答案／答案：...」（相容黏在同一行的題目與連結 1/2 格式）
    function parseAnswerFormat(raw) {
      const text = cleanNoiseLines(raw).trim();
      const normalized = text.replace(/(?:^|[\s\S])(?=(?:題目|Q)\s*[：:])/gi, (m) =>
        m.length ? m + "\n<<<SPLIT>>>" : "<<<SPLIT>>>"
      );
      const blocks = normalized.split("<<<SPLIT>>>").map((b) => b.trim()).filter(Boolean);
      const results = [];

      for (const block of blocks) {
        const ansMatch = block.match(/(?:正確答案|參考答案|標準答案|解答|答案|A)\s*[：:]/i);
        if (!ansMatch) continue;

        let qPart = block
          .slice(0, ansMatch.index)
          .replace(/^(?:題目|Q)\s*[：:]\s*/i, "")
          .trim();

        const aPart = block.slice(ansMatch.index + ansMatch[0].length).trim();
        if (!qPart || !aPart) continue;

        // 檢查題目區塊內是否同時夾帶選項（如連結 2 格式）
        const lines = qPart.split("\n");
        const qLines = [];
        const options = [];
        for (const line of lines) {
          if (/^\s*(?:[-*•]\s*)?\(?[A-Ea-e]\)?\s*[.、．):：]\s*\S/.test(line)) {
            options.push(stripOptionPrefix(line));
          } else {
            qLines.push(line);
          }
        }

        const cleaned = extractBlanksAndCleanQuestion(cleanQuestionTitle(qLines.join("\n")));
        const answers = aPart
          .split("\n")
          .map((s) => stripOptionPrefix(s))
          .filter(Boolean);

        results.push({
          type: detectType(cleaned.question + " " + cleaned.blanks, options, answers),
          isArrayProbe:
            /A\[0\]\s*-\s*A\[10\]|探測|雙重雜湊/.test(cleaned.question) &&
            /m\s*=\s*\d+/.test(cleaned.question),
          question: cleaned.question,
          blanks: cleaned.blanks,
          options,
          answers
        });
      }
      return results;
    }

    // 格式 A 解析器：「原始題目＋完整選項 A/B/C/D」（支援獨立行（單選題）、✅ 標記正確答案與填充題）
    function parseOptionsFormat(raw) {
      const lines = cleanNoiseLines(raw).split("\n");
      const results = [];
      let currentQ = [];
      let currentOpts = [];
      let currentAns = [];
      let hintType = "";
      let state = "q"; // q | opt | ans

      const flush = () => {
        const cleaned = extractBlanksAndCleanQuestion(cleanQuestionTitle(currentQ.join("\n")));
        if (
          cleaned.question &&
          (currentOpts.length > 0 ||
            currentAns.length > 0 ||
            cleaned.blanks ||
            /_{3,}|\[\d+\]/.test(cleaned.question))
        ) {
          results.push({
            type: detectType(cleaned.question + " " + cleaned.blanks, currentOpts, currentAns, hintType),
            isArrayProbe:
              /A\[0\]\s*-\s*A\[10\]|探測|雙重雜湊/.test(cleaned.question) &&
              /m\s*=\s*\d+/.test(cleaned.question),
            question: cleaned.question,
            blanks: cleaned.blanks,
            options: [...currentOpts],
            answers: [...currentAns]
          });
        }
        currentQ = [];
        currentOpts = [];
        currentAns = [];
        hintType = "";
        state = "q";
      };

      const isOptionLine = (l) => /^\s*(?:[-*•]\s*)?\(?[A-Ea-e]\)?\s*[.、．):：]\s*\S/.test(l);
      const isTypeHeaderLine = (l) =>
        /^\s*(?:###\s*)?(?:\d+\s*[.、．)]\s*)?（(單選題|多選題|填充題)[^）]*）\s*$/.test(l);
      const isNewQuestionHeader = (l) =>
        isTypeHeaderLine(l) ||
        /^\s*(?:###\s*)?(?:妖獸\s*)?\d+\s*[.、．)]/.test(l) ||
        /^\s*(?:題目|Q)\s*[：:]/i.test(l);
      const isAnswerHeader = (l) =>
        /^\s*(?:正確答案|參考答案|標準答案|解答|答案)\s*[：:]/i.test(l);

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || /^---+$/.test(line)) {
          if (state === "opt" || state === "ans") flush();
          continue;
        }

        if (isTypeHeaderLine(line)) {
          if (currentQ.length > 0 || currentOpts.length > 0) flush();
          const tm = line.match(/（(單選題|多選題|填充題)/);
          if (tm) hintType = tm[1];
          continue;
        }

        if (isAnswerHeader(line)) {
          state = "ans";
          const rest = line
            .replace(/^\s*(?:正確答案|參考答案|標準答案|解答|答案)\s*[：:]\s*/i, "")
            .trim();
          if (rest) currentAns.push(stripOptionPrefix(rest));
          continue;
        }

        if (isOptionLine(line)) {
          state = "opt";
          const hasCheck = /✅/.test(line);
          const optText = stripOptionPrefix(line);
          currentOpts.push(optText);
          if (hasCheck) currentAns.push(optText);
          continue;
        }

        if (isNewQuestionHeader(line) && (currentQ.length > 0 || currentOpts.length > 0)) {
          flush();
        } else if ((state === "opt" || state === "ans") && !isOptionLine(line)) {
          flush();
        }

        if (state === "ans") {
          currentAns.push(stripOptionPrefix(line));
        } else if (/^A\[\d+\]\s*=.*✅/.test(line)) {
          // 支援連結 1 Turn 3 的「A[4] = 15 ✅」格式
          const cleanAns = line.replace(/\s*✅\s*$/, "").trim();
          const blankKey = cleanAns.replace(/=\s*.+$/, "= ________");
          currentQ.push(blankKey);
          currentAns.push(cleanAns);
        } else {
          currentQ.push(line.replace(/\s*✅\s*$/, ""));
        }
      }
      flush();
      return results;
    }

    function normalizeExactCompareToken(s) {
      return String(s || "").normalize("NFKC").replace(/\s+/g, "").toLowerCase();
    }

    function normalizeOptionKeepCase(s) {
      return String(s || "").normalize("NFKC").replace(/\s+/g, "");
    }

    function hasCaseSensitiveOptionCollision(options = []) {
      const seen = new Map();
      for (const opt of options) {
        const lower = normalizeExactCompareToken(opt);
        const exact = normalizeOptionKeepCase(opt);
        if (!lower) continue;
        if (seen.has(lower) && seen.get(lower) !== exact) {
          return true;
        }
        seen.set(lower, exact);
      }
      return false;
    }

    function isOptionMatchedByAnswers(opt, answers = [], allOptions = []) {
      if (!answers || answers.length === 0) return false;
      if (hasCaseSensitiveOptionCollision(allOptions)) {
        const optKeep = normalizeOptionKeepCase(opt);
        return Boolean(optKeep) && answers.some((a) => normalizeOptionKeepCase(a) === optKeep);
      }
      const optNorm = normalizeExactCompareToken(opt);
      return Boolean(optNorm) && answers.some((a) => normalizeExactCompareToken(a) === optNorm);
    }

    function arraysEqual(a = [], b = []) {
      if (a.length !== b.length) return false;
      const norm = (arr) => arr.map((s) => normalizeExactCompareToken(s)).sort();
      const na = norm(a);
      const nb = norm(b);
      return na.every((v, i) => v === nb[i]);
    }

    function answersCompatible(ansA = [], ansB = []) {
      if (!ansA.length || !ansB.length) return true;
      if (arraysEqual(ansA, ansB)) return true;
      if (ansA.length === 1 && ansB.length === 1) {
        const splitNorm = (s) =>
          String(s || "")
            .split("|")
            .map((p) => normalizeExactCompareToken(p))
            .filter(Boolean);
        const partsA = splitNorm(ansA[0]);
        const partsB = splitNorm(ansB[0]);
        if (partsA.length > 0 && partsB.length > 0) {
          const setA = new Set(partsA);
          const setB = new Set(partsB);
          if (partsA.every((p) => setB.has(p)) || partsB.every((p) => setA.has(p))) {
            return true;
          }
        }
      }
      return false;
    }

    // 判斷兩題是否為同一題（同時考量題幹、陣列填空欄位、題型、答案相容性與選項集合）
    function isSameQuestion(a, b) {
      const aKey = normalizeQuestionKey(a);
      const bKey = normalizeQuestionKey(b);
      if (!aKey || !bKey) return false;

      // 1. 若陣列填空欄位簽章不同（如 A[4]= vs A[1]=），視為不同題
      const aBlankSig = extractBlankSignature(a);
      const bBlankSig = extractBlankSignature(b);
      if (aBlankSig !== bBlankSig) return false;

      // 1b. 若兩邊皆附題圖且圖片路徑不同，視為不同題
      if (a.image && b.image && a.image !== b.image) return false;

      // 2. 若兩邊皆已有解答且題型明確不同（如單選題 vs 填充題），視為不同題
      const ansA = a.answers || [];
      const ansB = b.answers || [];
      if (a.type && b.type && a.type !== b.type && ansA.length > 0 && ansB.length > 0) {
        return false;
      }

      // 3. 若兩邊皆已有解答且彼此不相容（排除單一答案 | 變體包含關係），視為不同題
      if (ansA.length > 0 && ansB.length > 0 && !answersCompatible(ansA, ansB)) {
        return false;
      }

      // 4. 比對題幹（精確相符，或長題幹互相包含）
      const aBase = aKey.split("::")[0];
      const bBase = bKey.split("::")[0];
      const textMatched =
        aKey === bKey ||
        (aBase.length > 14 && (aBase.includes(bBase) || bBase.includes(aBase)));
      if (!textMatched) return false;

      // 5. 比對選項集合
      const optsA = a.options || [];
      const optsB = b.options || [];

      // 兩邊都有選項時：選項集合必須相同（不計順序），選項不同則視為不同題目
      if (optsA.length > 0 && optsB.length > 0) {
        return arraysEqual(optsA, optsB);
      }

      // 若一邊有選項、另一邊只有答案：確認答案至少有一項屬於該選項集合，避免不同選項組的答案互相覆蓋
      const withOpts = optsA.length > 0 ? a : optsB.length > 0 ? b : null;
      const withoutOpts = optsA.length > 0 ? b : optsB.length > 0 ? a : null;
      if (withOpts && withoutOpts && withoutOpts.answers?.length > 0) {
        const optSet = new Set(
          withOpts.options.map((o) => normalizeExactCompareToken(o))
        );
        const anyAnswerInOptions = withoutOpts.answers.some((ans) =>
          optSet.has(normalizeExactCompareToken(ans))
        );
        if (!anyAnswerInOptions) return false;
      }

      return true;
    }

    // 智慧合併與查重：比對題幹、填空欄位與選項集合，自動補齊選項／答案或略過完全重複題目
    function mergeIncomingQuestions(incoming) {
      let added = 0;
      let merged = 0;
      let skipped = 0;

      for (const inc of incoming) {
        const existing = questions.find((q) => isSameQuestion(q, inc));

        if (existing) {
          let changed = false;
          // 原本缺選項、新匯入有選項 → 自動補齊
          if (inc.options && inc.options.length > 0 && (!existing.options || existing.options.length === 0)) {
            existing.options = inc.options;
            changed = true;
          }
          // 新匯入有正確答案且與現有答案不同 → 補齊或更新答案
          if (inc.answers && inc.answers.length > 0 && !arraysEqual(existing.answers, inc.answers)) {
            existing.answers = inc.answers;
            if (existing.options?.length > 0) {
              existing.type = inc.answers.length > 1 ? "多選題" : "單選題";
            }
            changed = true;
          }
          if (changed) {
            invalidateSearchTextCache(existing);
            merged++;
          } else {
            skipped++;
          }
        } else {
          questions.push({
            id: questions.length + 1,
            course: normalizeCourseName(inc.course),
            chapter: normalizeChapterName(inc.chapter),
            type: inc.type || detectType(inc.question, inc.options || [], inc.answers || []),
            isArrayProbe: Boolean(inc.isArrayProbe),
            question: inc.question,
            blanks: inc.blanks || "",
            options: inc.options || [],
            answers: inc.answers || []
          });
          added++;
        }
      }

      reindexQuestions();
      questionsRevision++;
      saveQuestions();
      render();
      return { added, merged, skipped };
    }

    // 掃描現有題庫並依同課程同章節分桶合併清理重複題目
    function deduplicateExistingBank() {
      const chapterBuckets = new Map();
      questions.forEach((item, origIdx) => {
        const bucketKey = `${normalizeCourseName(item.course)}\u0000${normalizeChapterName(item.chapter)}`;
        if (!chapterBuckets.has(bucketKey)) chapterBuckets.set(bucketKey, []);
        chapterBuckets.get(bucketKey).push({ item, origIdx });
      });

      const mergedRecords = [];
      let removed = 0;

      for (const bucket of chapterBuckets.values()) {
        let currentBucket = bucket;
        let passRemoved = 0;
        do {
          passRemoved = 0;
          const unique = [];
          for (const entry of currentBucket) {
            const match = unique.find((u) => isSameQuestion(u.item, entry.item));
            if (match) {
              const existing = match.item;
              let changed = false;
              if ((!existing.options || !existing.options.length) && entry.item.options?.length) {
                existing.options = entry.item.options;
                changed = true;
              }
              if ((!existing.answers || !existing.answers.length) && entry.item.answers?.length) {
                existing.answers = entry.item.answers;
                changed = true;
              }
              if (changed) invalidateSearchTextCache(existing);
              passRemoved++;
              removed++;
            } else {
              unique.push(entry);
            }
          }
          currentBucket = unique;
        } while (passRemoved > 0);
        mergedRecords.push(...currentBucket);
      }

      if (removed > 0) {
        mergedRecords.sort((a, b) => a.origIdx - b.origIdx);
        questions = mergedRecords.map((r) => r.item);
        reindexQuestions();
        questionsRevision++;
        saveQuestions();
        render();
      }
      return removed;
    }

function computeQuestionsFingerprint(list = []) {
  let h1 = 2166136261;
  let h2 = 0;
  for (let i = 0; i < list.length; i++) {
    const q = list[i];
    const sig = `${q.course || ""}|${q.chapter || ""}|${q.type || ""}|${q.isArrayProbe ? 1 : 0}|${q.question || ""}|${q.blanks || ""}|${q.image || ""}|${(q.options || []).join("\u0001")}|${(q.answers || []).join("\u0001")}`;
    h2 = (h2 + sig.length * (i + 1)) >>> 0;
    for (let j = 0; j < sig.length; j++) {
      h1 ^= sig.charCodeAt(j);
      h1 = Math.imul(h1, 16777619);
    }
  }
  return `${list.length}:${h1 >>> 0}:${h2 >>> 0}`;
}

let defaultBgCheckScheduled = false;
function getDefaultQuestionsFingerprint() {
  if (!defaultQuestionsLoaded) return null;
  if (!cachedDefaultQuestionsFingerprint) {
    cachedDefaultQuestionsFingerprint = computeQuestionsFingerprint(DEFAULT_QUESTIONS);
  }
  return cachedDefaultQuestionsFingerprint;
}

function scheduleDefaultQuestionsBackgroundCheck() {
  if (defaultQuestionsLoaded || defaultBgCheckScheduled) return;
  defaultBgCheckScheduled = true;
  const runBg = () => {
    ensureDefaultQuestionsLoaded()
      .then(() => updateDefaultSyncBanner())
      .catch(() => {
        defaultBgCheckScheduled = false;
      });
  };
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(runBg, { timeout: 2500 });
  } else {
    setTimeout(runBg, 1200);
  }
}

function updateDefaultSyncBanner() {
  if (!defaultSyncBanner) return;
  const isAdmin = document.body.classList.contains("is-admin-logged-in");
  const isCloudReady = Boolean(cloudSyncStatus.connected) && !cloudSyncStatus.error;
  let dismissedVersion = "";
  try {
    dismissedVersion = localStorage.getItem(DEFAULT_SYNC_DISMISSED_KEY) || "";
  } catch {}

  if (!isAdmin || !isCloudReady || dismissedVersion === DEFAULT_SYNC_VERSION) {
    defaultSyncBanner.hidden = true;
    return;
  }

  if (!defaultQuestionsLoaded) {
    defaultSyncBanner.hidden = true;
    scheduleDefaultQuestionsBackgroundCheck();
    return;
  }

  const hasDiff = computeQuestionsFingerprint(questions) !== getDefaultQuestionsFingerprint();
  defaultSyncBanner.hidden = !hasDiff;
  if (hasDiff && defaultSyncBannerText) {
    defaultSyncBannerText.textContent = `偵測到新版預設題庫（${DEFAULT_QUESTIONS.length} 題），與目前雲端／本機題庫（${questions.length} 題）內容不同`;
  }
}
