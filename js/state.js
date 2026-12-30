const STORAGE_KEY = "hash-table-quiz-bank-items-v1";
const DEFAULT_SYNC_KEY = "hash-table-quiz-bank-sync-v1";
const DEFAULT_SYNC_DISMISSED_KEY = "hash-table-quiz-bank-sync-banner-dismissed-v1";
const DEFAULT_SYNC_VERSION = "2026-12-30-fix-algo-ch10-q498-v1";
const CHAPTER_ASSET_VERSION = "20261230-2";
const DEFAULT_EXPECTED_COUNT = 2632;
const BUILTIN_CHAPTER_REGISTRY = [
  { id: "algo-ch02", course: "演算法", name: "第 2 章：基礎與漸進分析", src: "chapters/algo-ch02-fundamentals.js" },
  { id: "algo-ch03", course: "演算法", name: "第 3 章：遞迴關係式與分治分析", src: "chapters/algo-ch03-recurrences.js" },
  { id: "algo-ch04", course: "演算法", name: "第 4 章：堆積與優先佇列", src: "chapters/algo-ch04-heap.js" },
  { id: "algo-ch05", course: "演算法", name: "第 5 章：快速排序", src: "chapters/algo-ch05-quicksort.js" },
  { id: "algo-ch06", course: "演算法", name: "第 6 章：排序演算法", src: "chapters/algo-ch06-sorting.js" },
  { id: "algo-ch07", course: "演算法", name: "第 7 章：中位數與順序統計量", src: "chapters/algo-ch07-medians.js" },
  { id: "algo-ch08", course: "演算法", name: "第 8 章：基礎資料結構", src: "chapters/algo-ch08-data-structures.js" },
  { id: "algo-ch09", course: "演算法", name: "第 9 章：雜湊表", src: "chapters/algo-ch09-hash-table.js" },
  { id: "algo-ch10", course: "演算法", name: "第 10 章：動態規劃", src: "chapters/algo-ch10-dynamic-programming.js" },
  { id: "algo-ch11", course: "演算法", name: "第 11 章：貪婪演算法", src: "chapters/algo-ch11-greedy.js" },
  { id: "algo-ch12", course: "演算法", name: "第 12 章：最小生成樹", src: "chapters/algo-ch12-mst.js" },
  { id: "algo-ch13", course: "演算法", name: "第 13 章：單源最短路徑", src: "chapters/algo-ch13-shortest-paths.js" },
  { id: "algo-ch14", course: "演算法", name: "第 14 章：全點對最短路徑", src: "chapters/algo-ch14-all-pairs.js" },
  { id: "os-ch02", course: "作業系統", name: "第 2 章：作業系統基礎", src: "chapters/os-ch02-basics.js" },
  { id: "os-ch03", course: "作業系統", name: "第 3 章：作業系統架構", src: "chapters/os-ch03-architecture.js" },
  { id: "os-ch04", course: "作業系統", name: "第 4 章：程序與 IPC", src: "chapters/os-ch04-process.js" },
  { id: "os-ch05", course: "作業系統", name: "第 5 章：執行緒與多執行緒", src: "chapters/os-ch05-threads.js" },
  { id: "os-ch06", course: "作業系統", name: "第 6 章：CPU 排程", src: "chapters/os-ch06-scheduling.js" },
  { id: "os-ch07", course: "作業系統", name: "第 7 章：程序同步", src: "chapters/os-ch07-synchronization.js" },
  { id: "os-ch08", course: "作業系統", name: "第 8 章：死結", src: "chapters/os-ch08-deadlocks.js" },
  { id: "os-ch09", course: "作業系統", name: "第 9 章：記憶體管理", src: "chapters/os-ch09-memory-management.js" },
  { id: "os-ch10", course: "作業系統", name: "第 10 章：虛擬記憶體", src: "chapters/os-ch10-virtual-memory.js" },
  { id: "os-treasure", course: "作業系統", name: "特別單元：挖寶單元", src: "chapters/os-treasure-hunt.js" }
];
const COURSE_KEY = "hash-table-quiz-bank-course-v1";
const STARRED_KEY = "hash-table-quiz-bank-starred-v1";
const WRONG_KEY = "hash-table-quiz-bank-wrong-v1";
const STARRED_KEY_V2 = "hash-table-quiz-bank-starred-v2";
const WRONG_KEY_V2 = "hash-table-quiz-bank-wrong-v2";
const LAYOUT_KEY = "hash-table-quiz-bank-layout-v1";
const DENSITY_KEY = "hash-table-quiz-bank-density-v1";
const DENSITY_CYCLE = ["normal", "large", "compact"];
const FILTERS_COLLAPSED_KEY = "hash-table-quiz-bank-filters-collapsed-v1";
const DEFAULT_COURSE_NAME = "演算法";
const BUILTIN_COURSES = ["演算法", "作業系統"];
const DEFAULT_CHAPTER_NAME = "第 9 章：雜湊表";

let DEFAULT_QUESTIONS = [];
let defaultQuestionsLoaded = false;
let defaultQuestionsLoadPromise = null;
let cachedDefaultQuestionsFingerprint = null;

function buildDefaultQuestionsFromLoadedChapters() {
  const loadedMap = new Map(
    (window.QUIZ_CHAPTERS || []).map((ch) => [ch.id, ch])
  );
  const orderedChapters = BUILTIN_CHAPTER_REGISTRY.map((meta) => loadedMap.get(meta.id)).filter(Boolean);
  for (const ch of window.QUIZ_CHAPTERS || []) {
    if (!BUILTIN_CHAPTER_REGISTRY.some((meta) => meta.id === ch.id)) {
      orderedChapters.push(ch);
    }
  }
  return orderedChapters.flatMap((ch) =>
    (ch.questions || []).map((q) => ({
      course: q.course || ch.course || DEFAULT_COURSE_NAME,
      chapter: q.chapter || ch.name || DEFAULT_CHAPTER_NAME,
      ...q
    }))
  ).map((q, idx) => ({ id: idx + 1, ...q }));
}

function loadScriptAsync(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`無法載入 ${src}`));
    document.head.appendChild(script);
  });
}

async function ensureDefaultQuestionsLoaded() {
  if (defaultQuestionsLoaded) return DEFAULT_QUESTIONS;
  if (defaultQuestionsLoadPromise) return defaultQuestionsLoadPromise;

  defaultQuestionsLoadPromise = (async () => {
    window.QUIZ_CHAPTERS = [];
    await Promise.all(
      BUILTIN_CHAPTER_REGISTRY.map((ch) => loadScriptAsync(`${ch.src}?v=${CHAPTER_ASSET_VERSION}`))
    );
    DEFAULT_QUESTIONS = buildDefaultQuestionsFromLoadedChapters();
    defaultQuestionsLoaded = true;
    cachedDefaultQuestionsFingerprint = null;
    if (restoreDefaultBtn) {
      restoreDefaultBtn.textContent = `還原預設 ${DEFAULT_QUESTIONS.length} 題`;
    }
    return DEFAULT_QUESTIONS;
  })();

  try {
    return await defaultQuestionsLoadPromise;
  } catch (err) {
    defaultQuestionsLoadPromise = null;
    throw err;
  }
}

const appFavicon = document.getElementById("appFavicon");
const headerBrandIcon = document.getElementById("headerBrandIcon");
const headerTitle = document.getElementById("headerTitle");
const headerSubtitle = document.getElementById("headerSubtitle");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const toggleFiltersBtn = document.getElementById("toggleFiltersBtn");
const filtersCollapse = document.getElementById("filtersCollapse");
const toggleOcrBtn = document.getElementById("toggleOcrBtn");
const ocrFileInput = document.getElementById("ocrFileInput");
const ocrPanel = document.getElementById("ocrPanel");
const ocrServerStatus = document.getElementById("ocrServerStatus");
const ocrModeSelect = document.getElementById("ocrModeSelect");
const ocrServerUrlInput = document.getElementById("ocrServerUrlInput");
const saveOcrSettingsBtn = document.getElementById("saveOcrSettingsBtn");
const recheckOcrBtn = document.getElementById("recheckOcrBtn");
const closeOcrPanelBtn = document.getElementById("closeOcrPanelBtn");
const ocrDropzone = document.getElementById("ocrDropzone");
const ocrResultWrap = document.getElementById("ocrResultWrap");
const ocrThumb = document.getElementById("ocrThumb");
const ocrTextPreview = document.getElementById("ocrTextPreview");
const ocrKeywords = document.getElementById("ocrKeywords");
const ocrFeedback = document.getElementById("ocrFeedback");
const ocrRematchBtn = document.getElementById("ocrRematchBtn");
const ocrClearResultBtn = document.getElementById("ocrClearResultBtn");
const ocrActiveBanner = document.getElementById("ocrActiveBanner");
const ocrActiveBannerText = document.getElementById("ocrActiveBannerText");
const ocrShowAllScopeBtn = document.getElementById("ocrShowAllScopeBtn");
const ocrEditTextBtn = document.getElementById("ocrEditTextBtn");
const clearOcrMatchBtn = document.getElementById("clearOcrMatchBtn");
const defaultSyncBanner = document.getElementById("defaultSyncBanner");
const defaultSyncBannerText = document.getElementById("defaultSyncBannerText");
const openBackupFromBannerBtn = document.getElementById("openBackupFromBannerBtn");
const applyDefaultFromBannerBtn = document.getElementById("applyDefaultFromBannerBtn");
const dismissDefaultSyncBtn = document.getElementById("dismissDefaultSyncBtn");
const courseTabs = document.getElementById("courseTabs");
const chapterPills = document.getElementById("chapterPills");
const filterPills = document.getElementById("filterPills");
const filterActiveBadge = document.getElementById("filterActiveBadge");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const arrayProbeFilterPill = filterPills.querySelector('[data-filter="陣列探測"]');
const starredFilterPill = document.getElementById("starredFilterPill");
const wrongFilterPill = document.getElementById("wrongFilterPill");
const quizStatsBar = document.getElementById("quizStatsBar");
const quizProgressLabel = document.getElementById("quizProgressLabel");
const quizProgressText = document.getElementById("quizProgressText");
const quizCorrectWrap = document.getElementById("quizCorrectWrap");
const quizCorrectText = document.getElementById("quizCorrectText");
const quizWrongWrap = document.getElementById("quizWrongWrap");
const quizWrongText = document.getElementById("quizWrongText");
const quizRateWrap = document.getElementById("quizRateWrap");
const quizRateLabel = document.getElementById("quizRateLabel");
const quizRateText = document.getElementById("quizRateText");
const quizFlagStatWrap = document.getElementById("quizFlagStatWrap");
const quizFlagText = document.getElementById("quizFlagText");
const quizTimerBtn = document.getElementById("quizTimerBtn");
const quizTimerText = document.getElementById("quizTimerText");
const quizProgressFill = document.getElementById("quizProgressFill");
const quizModeInstantBtn = document.getElementById("quizModeInstantBtn");
const quizModeExamBtn = document.getElementById("quizModeExamBtn");
const quizViewListBtn = document.getElementById("quizViewListBtn");
const quizViewFocusBtn = document.getElementById("quizViewFocusBtn");
const quizLimitSelect = document.getElementById("quizLimitSelect");
const quizReviewFilterSelect = document.getElementById("quizReviewFilterSelect");
const quizSubmitExamBtn = document.getElementById("quizSubmitExamBtn");
const quizOpenSummaryBtn = document.getElementById("quizOpenSummaryBtn");
const quizOpenSettingsBtn = document.getElementById("quizOpenSettingsBtn");
const quizOpenHistoryBtn = document.getElementById("quizOpenHistoryBtn");
const quizResampleBtn = document.getElementById("quizResampleBtn");
const quizResetSessionBtn = document.getElementById("quizResetSessionBtn");
const clearWrongBankBtn = document.getElementById("clearWrongBankBtn");
const quizFocusNav = document.getElementById("quizFocusNav");
const quizFocusCounter = document.getElementById("quizFocusCounter");
const quizFocusFlagBtn = document.getElementById("quizFocusFlagBtn");
const quizToggleNavGridBtn = document.getElementById("quizToggleNavGridBtn");
const quizNavGrid = document.getElementById("quizNavGrid");
const quizFocusFooter = document.getElementById("quizFocusFooter");
const quizPrevBtn = document.getElementById("quizPrevBtn");
const quizFocusFooterFlagBtn = document.getElementById("quizFocusFooterFlagBtn");
const quizNextBtn = document.getElementById("quizNextBtn");
const quizFooterSubmitBtn = document.getElementById("quizFooterSubmitBtn");
const quizSettingsDialog = document.getElementById("quizSettingsDialog");
const closeQuizSettingsBtn = document.getElementById("closeQuizSettingsBtn");
const quizSettingsForm = document.getElementById("quizSettingsForm");
const qsModeSelect = document.getElementById("qsModeSelect");
const qsViewSelect = document.getElementById("qsViewSelect");
const qsLimitInput = document.getElementById("qsLimitInput");
const qsPrioritySelect = document.getElementById("qsPrioritySelect");
const qsTimerMinutesInput = document.getElementById("qsTimerMinutesInput");
const qsShuffleOptionsCheck = document.getElementById("qsShuffleOptionsCheck");
const qsFillCaseInsensitiveCheck = document.getElementById("qsFillCaseInsensitiveCheck");
const resetQuizPrefsBtn = document.getElementById("resetQuizPrefsBtn");
const quizSummaryDialog = document.getElementById("quizSummaryDialog");
const closeQuizSummaryBtn = document.getElementById("closeQuizSummaryBtn");
const quizSummaryBody = document.getElementById("quizSummaryBody");
const summaryReviewWrongBtn = document.getElementById("summaryReviewWrongBtn");
const summaryRetryWrongBtn = document.getElementById("summaryRetryWrongBtn");
const summaryViewAllBtn = document.getElementById("summaryViewAllBtn");
const summaryNewRoundBtn = document.getElementById("summaryNewRoundBtn");
const quizHistoryDialog = document.getElementById("quizHistoryDialog");
const closeQuizHistoryBtn = document.getElementById("closeQuizHistoryBtn");
const quizHistorySubtitle = document.getElementById("quizHistorySubtitle");
const quizHistoryList = document.getElementById("quizHistoryList");
const clearQuizHistoryBtn = document.getElementById("clearQuizHistoryBtn");
const doneQuizHistoryBtn = document.getElementById("doneQuizHistoryBtn");
const toggleShuffleBtn = document.getElementById("toggleShuffleBtn");
const toggleLayoutBtn = document.getElementById("toggleLayoutBtn");
const toggleDensityBtn = document.getElementById("toggleDensityBtn");
const questionList = document.getElementById("questionList");
const loadMoreBar = document.getElementById("loadMoreBar");
const loadMoreInfo = document.getElementById("loadMoreInfo");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const loadAllBtn = document.getElementById("loadAllBtn");
const backToTopBtn = document.getElementById("backToTopBtn");
const resultCount = document.getElementById("resultCount");
const toggleQuizBtn = document.getElementById("toggleQuizBtn");
const toggleThemeBtn = document.getElementById("toggleThemeBtn");
const openManageBtn = document.getElementById("openManageBtn");
const manageDialog = document.getElementById("manageDialog");
const manageDialogTitle = document.getElementById("manageDialogTitle");
const closeManageBtn = document.getElementById("closeManageBtn");
const batchCourse = document.getElementById("batchCourse");
const batchChapter = document.getElementById("batchChapter");
const batchMode = document.getElementById("batchMode");
const batchText = document.getElementById("batchText");
const clearBatchBtn = document.getElementById("clearBatchBtn");
const runBatchImportBtn = document.getElementById("runBatchImportBtn");
const htmlCourse = document.getElementById("htmlCourse");
const htmlChapter = document.getElementById("htmlChapter");
const htmlDropZone = document.getElementById("htmlDropZone");
const selectHtmlFilesBtn = document.getElementById("selectHtmlFilesBtn");
const selectHtmlFolderBtn = document.getElementById("selectHtmlFolderBtn");
const htmlFilesInput = document.getElementById("htmlFilesInput");
const htmlFolderInput = document.getElementById("htmlFolderInput");
const htmlPreviewSection = document.getElementById("htmlPreviewSection");
const htmlFileSummary = document.getElementById("htmlFileSummary");
const htmlDiffSummary = document.getElementById("htmlDiffSummary");
const htmlPreviewFilter = document.getElementById("htmlPreviewFilter");
const htmlSelectImportableBtn = document.getElementById("htmlSelectImportableBtn");
const htmlDeselectAllBtn = document.getElementById("htmlDeselectAllBtn");
const htmlPreviewList = document.getElementById("htmlPreviewList");
const clearHtmlImportBtn = document.getElementById("clearHtmlImportBtn");
const confirmHtmlImportBtn = document.getElementById("confirmHtmlImportBtn");
const singleForm = document.getElementById("singleForm");
const singleCourse = document.getElementById("singleCourse");
const singleChapter = document.getElementById("singleChapter");
const singleType = document.getElementById("singleType");
const singleQuestion = document.getElementById("singleQuestion");
const singleOptions = document.getElementById("singleOptions");
const singleAnswers = document.getElementById("singleAnswers");
const resetSingleBtn = document.getElementById("resetSingleBtn");
const dedupeBankBtn = document.getElementById("dedupeBankBtn");
const exportJsonBtn = document.getElementById("exportJsonBtn");
const importJsonBtn = document.getElementById("importJsonBtn");
const importJsonFile = document.getElementById("importJsonFile");
const restoreDefaultBtn = document.getElementById("restoreDefaultBtn");
const backupStatusCard = document.getElementById("backupStatusCard");
const chapterManagerList = document.getElementById("chapterManagerList");
const openBatchLookupBtn = document.getElementById("openBatchLookupBtn");
const batchLookupDialog = document.getElementById("batchLookupDialog");
const batchLookupTitle = document.getElementById("batchLookupTitle");
const closeBatchLookupBtn = document.getElementById("closeBatchLookupBtn");
const batchLookupInputPanel = document.getElementById("batchLookupInputPanel");
const batchLookupDropZone = document.getElementById("batchLookupDropZone");
const batchLookupFileBtn = document.getElementById("batchLookupFileBtn");
const batchLookupFileInput = document.getElementById("batchLookupFileInput");
const batchLookupTextarea = document.getElementById("batchLookupTextarea");
const runTextBatchLookupBtn = document.getElementById("runTextBatchLookupBtn");
const batchLookupResultSection = document.getElementById("batchLookupResultSection");
const batchLookupStats = document.getElementById("batchLookupStats");
const batchLookupFilter = document.getElementById("batchLookupFilter");
const batchLookupSearchInput = document.getElementById("batchLookupSearchInput");
const toggleBatchExpandAllBtn = document.getElementById("toggleBatchExpandAllBtn");
const toggleBatchInputBtn = document.getElementById("toggleBatchInputBtn");
const copyAllLookupCodesBtn = document.getElementById("copyAllLookupCodesBtn");
const copyAllLookupAnsBtn = document.getElementById("copyAllLookupAnsBtn");
const importMissingLookupBtn = document.getElementById("importMissingLookupBtn");
const clearBatchLookupBtn = document.getElementById("clearBatchLookupBtn");
const batchLookupList = document.getElementById("batchLookupList");
const courseSuggestions = document.getElementById("courseSuggestions");
const chapterSuggestions = document.getElementById("chapterSuggestions");
const toastEl = document.getElementById("toast");

const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
const systemDarkMedia = window.matchMedia("(prefers-color-scheme: dark)");

const OCR_SETTINGS_KEY = "hash_table_ocr_settings_v1";
const DEFAULT_LOCAL_OCR_BASE = "http://127.0.0.1:8765";
const TESSERACT_CDN_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";

const QUIZ_PREFS_KEY = "hash-table-quiz-bank-quiz-prefs-v1";
const QUIZ_HISTORY_KEY = "hash-table-quiz-bank-history-v1";
const QUIZ_TYPE_VALUES = new Set(["單選題", "多選題", "填充題"]);
const QUIZ_TAG_VALUES = new Set(["陣列探測", "待補答案", "星號收藏", "錯題本"]);
const DEFAULT_QUIZ_PREFS = {
  mode: "instant",
  view: "list",
  limit: 0,
  shuffleOptions: true,
  timerMinutes: 0,
  priority: "random",
  fillCaseInsensitive: false
};

let questions = [];
let questionsRevision = 0;
let currentCourse = "all";
let selectedChapters = new Set();
let selectedTypes = new Set();
let selectedTags = new Set();
let isQuizMode = false;
let editingId = null;
let editingItemKey = null;
let initialQuestionsReady = false;
let pendingCloudQuestions = null;
let ocrScoreMap = null; // Map<questionId, matchScorePercent> | null
let ocrScoreSeq = 0;
let ocrHighlightTerms = [];
let isOcrBusy = false;
let ocrRunSeq = 0;
let ocrHealthCheckSeq = 0;
let ocrActiveAbortController = null;
let ocrHealthAbortController = null;
let wrongKeysVersion = 0;
let ocrSettings = { mode: "auto", serverUrl: "" };
let activeOcrServerBase = null;
let tesseractLoadPromise = null;
let tesseractWorkerPromise = null;
let starredByCourse = new Map();
let wrongByCourse = new Map();
let starredKeys = new Set();
let wrongKeys = new Set();
let legacyStarred = null;
let legacyWrong = null;
let isShuffled = false;
let shuffleSeedOrder = new Map();
let quizPrefs = { ...DEFAULT_QUIZ_PREFS };
let quizHistoryByCourse = new Map();
let quizNavGridCollapsed = false;
let quizState = {
  poolIds: [],
  scopeSig: "",
  overrideIds: null,
  optionOrderMap: new Map(),
  userAnswers: new Map(),
  revealedIds: new Set(),
  flaggedIds: new Set(),
  results: new Map(),
  examSubmitted: false,
  reviewFilter: "all",
  focusIndex: 0,
  timerElapsedSec: 0,
  timerPaused: false,
  timerExpired: false,
  timerIntervalId: null,
  sessionRecorded: false,
  totalPoolBeforeLimit: 0,
  activeScopeLabel: ""
};
let lastRenderedQuizTotal = 0;
let cloudSyncStatus = {
  connected: false,
  error: false,
  loggedIn: false,
  userEmail: "",
  cloudEmpty: true,
  cloudQuestionCount: 0,
  cloudChapterCount: 0,
  lastSyncedAt: null
};
let layoutMode = "grid";
let densityMode = "normal";
let isFiltersCollapsed = false;
let isScrollAutoCollapsed = false;
let isScrollExpandOverride = false;
