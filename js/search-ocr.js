let activeCssHighlight = null;

// 使用 CSS Custom Highlight API 高亮搜尋文字（逐筆 add 避開展開運算子堆疊上限，並支援分批增量加入）
function applySearchHighlights(container, terms, { append = false } = {}) {
  if (typeof CSS !== "undefined" && CSS.highlights) {
    if (!append) {
      CSS.highlights.clear();
      activeCssHighlight = null;
    }
    if (!terms.length) return;

    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const lowerTerms = terms.map((t) => t.toLowerCase()).filter(Boolean);
    if (!lowerTerms.length) return;

    let hl = append && activeCssHighlight ? activeCssHighlight : new Highlight();
    let addedAny = false;
    let node = walker.nextNode();

    while (node) {
      const lowerText = node.textContent.toLowerCase();
      for (const term of lowerTerms) {
        let start = lowerText.indexOf(term);
        while (start !== -1) {
          const range = new Range();
          range.setStart(node, start);
          range.setEnd(node, start + term.length);
          hl.add(range);
          addedAny = true;
          start = lowerText.indexOf(term, start + term.length);
        }
      }
      node = walker.nextNode();
    }

    if (addedAny && !activeCssHighlight) {
      activeCssHighlight = hl;
      CSS.highlights.set("search-results", hl);
    }
    return;
  }

  if (!terms.length) return;
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  const nodes = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push(n);

  const regex = new RegExp(
    terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"),
    "gi"
  );

  for (const textNode of nodes) {
    const text = textNode.textContent;
    regex.lastIndex = 0;
    let match = regex.exec(text);
    if (!match) continue;

    const frag = document.createDocumentFragment();
    let last = 0;
    while (match) {
      if (match.index > last) frag.append(text.slice(last, match.index));
      const mark = document.createElement("mark");
      mark.textContent = match[0];
      frag.append(mark);
      last = match.index + match[0].length;
      match = regex.exec(text);
    }
    if (last < text.length) frag.append(text.slice(last));
    textNode.replaceWith(frag);
  }
}

// 全半形、上下標（NFKC）與繁體異體字正規化
function normalizeSearchText(str) {
  return String(str || "")
    .normalize("NFKC")
    .replace(/羣/g, "群")
    .replace(/佈/g, "布")
    .replace(/爲/g, "為")
    .replace(/裏/g, "裡")
    .replace(/臺/g, "台")
    .toLowerCase();
}

function toCompactSearchText(str) {
  return normalizeSearchText(str).replace(/[\s\u3000_]+/g, "");
}

const SEARCH_SYNONYM_GROUPS = [
  ["cas", "compare_and_swap", "compare and swap", "比較並交換"],
  ["tas", "test_and_set", "test and set", "測試並設定"],
  ["cs", "critical section", "臨界區間"],
  ["rag", "resource allocation graph", "資源配置圖"],
  ["deadlock", "死結"],
  ["starvation", "飢餓"],
  ["livelock", "活結"],
  ["mutex", "互斥鎖", "互斥"],
  ["semaphore", "號誌"],
  ["monitor", "管程"],
  ["hash", "雜湊"],
  ["chaining", "鏈結法"],
  ["open addressing", "開放定址法", "開放定址"],
  ["probing", "探測"],
  ["linear", "線性"],
  ["quadratic", "二次"],
  ["double hashing", "雙重雜湊", "雙重探測"],
  ["banker", "banker's", "銀行家"],
  ["busy wait", "busy waiting", "忙碌等待"],
  ["race condition", "競爭條件"],
  ["priority inversion", "優先權反轉"],
  ["dining", "philosopher", "philosophers", "哲學家"],
  ["safe state", "安全狀態"],
  ["unsafe state", "不安全狀態"],
  ["preemption", "搶佔", "搶占"],
  ["circular wait", "循環等待"],
  ["hold and wait", "持有並等待"],
  ["mutual exclusion", "互斥"]
];

const SEARCH_SYNONYM_MAP = (() => {
  const map = new Map();
  for (const group of SEARCH_SYNONYM_GROUPS) {
    const normGroup = [...new Set(group.map((g) => normalizeSearchText(g)))];
    for (const term of normGroup) {
      const prev = map.get(term) || [];
      map.set(term, [...new Set([...prev, ...normGroup])]);
    }
  }
  return map;
})();

function expandSearchSynonyms(normTerm) {
  return SEARCH_SYNONYM_MAP.get(normTerm) || [normTerm];
}

const searchTextCache = new WeakMap();
const ocrItemFeatureCache = new WeakMap();

function invalidateSearchTextCache(item) {
  if (item && typeof item === "object") {
    searchTextCache.delete(item);
    ocrItemFeatureCache.delete(item);
  }
}

function buildSearchText(item) {
  if (item && typeof item === "object") {
    const cached = searchTextCache.get(item);
    if (cached) return cached;
  }
  const raw = [
    `第${item.id}題`,
    `#${item.id}`,
    normalizeCourseName(item.course),
    item.chapter || DEFAULT_CHAPTER_NAME,
    item.type,
    item.probeTag || "",
    item.keysTag || "",
    item.question,
    item.blanks || "",
    ...(item.options || []),
    ...(item.answers || [])
  ].join(" ");
  const built = {
    text: normalizeSearchText(raw),
    compact: toCompactSearchText(raw)
  };
  if (item && typeof item === "object") {
    searchTextCache.set(item, built);
  }
  return built;
}

function hasEditDistanceOne(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      edits++;
      if (edits > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        i++;
        j++;
      }
    }
  }
  if (i < a.length || j < b.length) edits++;
  return edits <= 1;
}

function fuzzyTermMatchesText(term, text) {
  if (!term || !text) return false;
  if (text.includes(term)) return true;
  if (/^[a-z0-9_]{4,}$/.test(term)) {
    const words = text.match(/[a-z0-9_]{3,}/g) || [];
    return words.some((w) => hasEditDistanceOne(term, w));
  }
  const normTerm = normalizeForSimilarity(term);
  const normText = normalizeForSimilarity(text);
  if (normTerm.length < 2) return false;
  return bigramRecall(normTerm, normText) >= 0.5;
}

// 解析進階搜尋語法：支援大寫 OR / |、全域 -排除詞、"精準片語" 與多詞英文同義片語合併
function parseSearchQuery(rawQuery) {
  const raw = String(rawQuery || "").trim();
  if (!raw) {
    return { orBranches: [], globalExclude: [], hasAdvancedSyntax: false, highlightTerms: [] };
  }

  const rawTokens = [];
  const tokenRe = /-?"([^"]+)"|\||[^\s|]+/g;
  let m;
  while ((m = tokenRe.exec(raw))) {
    if (m[1] !== undefined) {
      const isExclude = m[0].startsWith("-");
      const phrase = normalizeSearchText(m[1]).trim();
      if (phrase) rawTokens.push({ kind: "phrase", exclude: isExclude, norm: phrase });
    } else if (m[0] === "|" || m[0] === "OR") {
      rawTokens.push({ kind: "or" });
    } else {
      const val = m[0];
      if (val.startsWith("-") && val.length >= 2) {
        const norm = normalizeSearchText(val.slice(1));
        if (norm) rawTokens.push({ kind: "term", exclude: true, norm });
      } else {
        const norm = normalizeSearchText(val);
        if (norm) rawTokens.push({ kind: "term", exclude: false, norm });
      }
    }
  }

  // 合併相鄰未加引號的多詞英文同義片語（如 race condition、resource allocation graph）
  const tokens = [];
  for (let i = 0; i < rawTokens.length; ) {
    const cur = rawTokens[i];
    if (cur.kind === "term" && !cur.exclude) {
      let mergedLen = 1;
      for (const span of [3, 2]) {
        if (i + span <= rawTokens.length) {
          const slice = rawTokens.slice(i, i + span);
          if (slice.every((t) => t.kind === "term" && !t.exclude)) {
            const combined = slice.map((t) => t.norm).join(" ");
            if (SEARCH_SYNONYM_MAP.has(combined)) {
              tokens.push({ kind: "term", exclude: false, norm: combined });
              mergedLen = span;
              break;
            }
          }
        }
      }
      if (mergedLen > 1) {
        i += mergedLen;
        continue;
      }
    }
    tokens.push(cur);
    i++;
  }

  const orBranches = [];
  const globalExclude = [];
  let curInclude = [];
  let hasOr = false;
  let hasExclude = false;
  let hasPhrase = false;

  for (const tok of tokens) {
    if (tok.kind === "or") {
      hasOr = true;
      if (curInclude.length > 0) {
        orBranches.push({ include: curInclude });
        curInclude = [];
      }
      continue;
    }
    if (tok.kind === "phrase") hasPhrase = true;
    if (tok.exclude) {
      hasExclude = true;
      globalExclude.push(tok);
    } else {
      curInclude.push(tok);
    }
  }
  if (curInclude.length > 0) {
    orBranches.push({ include: curInclude });
  }
  // 若整條查詢僅含排除詞（如 `-陣列`），建立單一無正向詞的分支以便篩除符合者
  if (orBranches.length === 0 && globalExclude.length > 0) {
    orBranches.push({ include: [] });
  }

  const highlightSet = new Set();
  for (const branch of orBranches) {
    for (const tok of branch.include) {
      for (const syn of expandSearchSynonyms(tok.norm)) {
        if (/^[a-z0-9]{1,3}$/.test(syn) && syn !== tok.norm) continue;
        highlightSet.add(syn);
      }
    }
  }

  return {
    orBranches,
    globalExclude,
    hasAdvancedSyntax: hasOr || hasExclude || hasPhrase,
    highlightTerms: [...highlightSet]
  };
}

const shortWordBoundaryRegexCache = new Map();
function getShortWordBoundaryRegex(word) {
  let re = shortWordBoundaryRegexCache.get(word);
  if (!re) {
    const esc = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    re = new RegExp(`(?<![a-z0-9])${esc}(?![a-z0-9])`);
    shortWordBoundaryRegexCache.set(word, re);
  }
  return re;
}

function candidateMatchesSearchDoc(cand, searchDoc, useFuzzy = false) {
  if (!cand) return false;
  // 純英數短縮寫（如 cas / tas / rag / cs）限定單字邊界，避免誤命中 lowercase / datastructures / storage
  if (/^[a-z0-9]{1,4}$/.test(cand)) {
    if (getShortWordBoundaryRegex(cand).test(searchDoc.text)) return true;
    if (useFuzzy && cand.length >= 4 && fuzzyTermMatchesText(cand, searchDoc.text)) return true;
    return false;
  }
  if (searchDoc.text.includes(cand)) return true;
  const compactCand = toCompactSearchText(cand);
  if (compactCand.length >= 4 && searchDoc.compact.includes(compactCand)) return true;
  if (useFuzzy && fuzzyTermMatchesText(cand, searchDoc.text)) return true;
  return false;
}

function termMatchesSearchDoc(token, searchDoc, useFuzzy = false) {
  if (token.kind === "phrase") {
    const candidates = SEARCH_SYNONYM_MAP.has(token.norm)
      ? expandSearchSynonyms(token.norm)
      : [token.norm];
    return candidates.some((cand) => candidateMatchesSearchDoc(cand, searchDoc, false));
  }
  const candidates = expandSearchSynonyms(token.norm);
  for (const cand of candidates) {
    if (candidateMatchesSearchDoc(cand, searchDoc, useFuzzy)) return true;
  }
  return false;
}

function matchesParsedQuery(parsed, searchDoc, useFuzzy = false) {
  if (!parsed.orBranches.length && !(parsed.globalExclude?.length > 0)) return true;
  if (parsed.globalExclude?.length > 0) {
    const excluded = parsed.globalExclude.some((tok) => termMatchesSearchDoc(tok, searchDoc, false));
    if (excluded) return false;
  }
  if (!parsed.orBranches.length) return true;
  return parsed.orBranches.some((branch) =>
    branch.include.every((tok) => termMatchesSearchDoc(tok, searchDoc, useFuzzy))
  );
}

function matchesBaseFilters(item) {
  if (currentCourse !== "all" && normalizeCourseName(item.course) !== currentCourse) {
    return false;
  }
  if (selectedChapters.size > 0 && !selectedChapters.has(normalizeChapterName(item.chapter))) {
    return false;
  }
  if (selectedTypes.size > 0 && !selectedTypes.has(item.type)) {
    return false;
  }
  if (selectedTags.has("星號收藏") && !starredKeys.has(getQuestionStableKey(item))) return false;
  if (selectedTags.has("錯題本") && !wrongKeys.has(getQuestionStableKey(item))) return false;
  if (selectedTags.has("陣列探測") && !item.isArrayProbe) return false;
  if (selectedTags.has("待補答案") && item.answers && item.answers.length > 0) return false;
  // 測驗模式自動略過「待補答案」題目（除非使用者明確勾選「待補答案」）
  if (isQuizMode && !selectedTags.has("待補答案") && (!item.answers || item.answers.length === 0)) {
    return false;
  }
  return true;
}

const RENDER_BATCH_SIZE = 60;
let activeRenderedList = [];
let activeRenderedCount = 0;
let activeRenderContext = null;

function buildQuestionCardHtml(item, ctx) {
  const { letters, isMatchMode, useOcrMode, activeScoreMap } = ctx;
  const hasAnswers = item.answers && item.answers.length > 0;
  const hasOptions = Boolean(item.options && item.options.length > 0);
  const hasInlineBlanks = !hasOptions && getBlankTokenRegex(item.question || "").test(item.question || "");
  const isStarred = starredKeys.has(getQuestionStableKey(item));
  const isFlagged = quizState.flaggedIds.has(item.id);
  const isRevealed = isQuizMode && quizState.revealedIds.has(item.id);
  const savedQuizResult = isQuizMode ? quizState.results.get(item.id) || "" : "";
  const savedUserAns = isQuizMode ? quizState.userAnswers.get(item.id) || {} : {};
  const selectedOrigSet = new Set(Array.isArray(savedUserAns.selectedIndices) ? savedUserAns.selectedIndices : []);
  const fillEval = isRevealed && !hasOptions ? evaluateQuizItem(item) : null;
  const typeBadgeClass =
    item.type === "多選題"
      ? "badge-type-multi"
      : item.type === "填充題"
        ? "badge-type-fill"
        : "badge-type-single";

  const matchBadge =
    isMatchMode && activeScoreMap?.has(item.id)
      ? `<span class="badge badge-match">${useOcrMode ? "OCR 匹配" : "智慧匹配"} ${activeScoreMap.get(item.id)}%</span>`
      : "";
  const probeBadge = item.probeTag
    ? `<span class="badge badge-probe">${escapeHtml(item.probeTag)}</span>`
    : "";
  const keysBadge = item.keysTag
    ? `<span class="badge badge-keys">鍵值：${escapeHtml(item.keysTag)}</span>`
    : "";
  const pendingBadge = !hasAnswers
    ? `<span class="badge badge-pending">待補答案</span>`
    : "";

  const arrayMetaHtml = item.isArrayProbe
    ? `
      <div class="array-meta">
        <div>| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |</div>
        ${item.blanks ? `<div class="blanks">填空欄位：${escapeHtml(item.blanks)}</div>` : ""}
      </div>
    `
    : "";

  const correctLetters = [];
  const optionOrder = hasOptions ? getQuestionOptionOrder(item) : [];
  const optionsHtml = hasOptions
    ? `
      <ul class="options-list">
        ${optionOrder
          .map((origIdx, dispIdx) => {
            const opt = item.options[origIdx];
            const isCorrect =
              hasAnswers &&
              isOptionMatchedByAnswers(opt, item.answers, item.options);
            const isSelected = selectedOrigSet.has(origIdx);
            const isWrongSelected = isRevealed && isSelected && !isCorrect;
            const tag = letters[dispIdx] || String(dispIdx + 1);
            if (isCorrect) correctLetters.push(tag);
            const liCls = ["option-item"];
            if (isCorrect) liCls.push("is-correct");
            if (isSelected) liCls.push("is-selected");
            if (isWrongSelected) liCls.push("is-wrong");
            return `
              <li class="${liCls.join(" ")}" data-option-idx="${dispIdx}" data-orig-idx="${origIdx}" data-correct="${isCorrect ? "1" : "0"}">
                <span class="option-tag">${tag}</span>
                <span class="option-text">${formatInlineCodeHtml(opt)}</span>
                ${isCorrect ? '<span class="option-check" aria-hidden="true">✓</span>' : ""}
              </li>
            `;
          })
          .join("")}
      </ul>
    `
    : "";

  const fillControlsHtml = (revealLabel) => {
    const expected = getExpectedFillAnswers(item);
    const labels = getFillPlaceholderLabels(item, expected.length);
    const savedVals = Array.isArray(savedUserAns.fillValues) ? savedUserAns.fillValues : [];
    const inputsHtml = labels
      .map((label, idx) => {
        const val = savedVals[idx] ?? "";
        const cls = ["fill-quiz-input"];
        if (fillEval && Array.isArray(fillEval.fillStatuses) && idx < fillEval.fillStatuses.length) {
          cls.push(fillEval.fillStatuses[idx] ? "is-input-correct" : "is-input-wrong");
        }
        return `<input type="text" class="${cls.join(" ")}" data-blank-idx="${idx}" value="${escapeHtml(val)}" placeholder="${escapeHtml(label)}" autocomplete="off" spellcheck="false" aria-label="${escapeHtml(label)}"${isRevealed ? " readonly" : ""} />`;
      })
      .join("");
    return `
      <div class="quiz-actions-row is-fill-quiz">
        <div class="fill-quiz-inputs">${inputsHtml}</div>
        <div class="fill-quiz-btns">
          <button class="btn btn-sm btn-primary" type="button" data-action="check-fill">核對答案</button>
          <button class="reveal-btn" type="button" data-action="reveal">${revealLabel}</button>
        </div>
      </div>
    `;
  };

  const quizResultBadgeText =
    savedQuizResult === "correct"
      ? "✓ 答對"
      : savedQuizResult === "wrong"
        ? "✕ 答錯"
        : savedQuizResult === "skipped"
          ? "已檢視解答"
          : "";

  let answerSectionHtml = "";
  if (!hasAnswers) {
    answerSectionHtml = `
      <div class="answer-box is-pending">
        <div class="answer-content">
          <span class="answer-label">尚未設定正確答案（測驗模式不列入計分與錯題本；請登入管理權限後點「編輯」或批次貼上補齊）</span>
        </div>
      </div>
    `;
  } else if (hasOptions) {
    const summaryText = correctLetters.length
      ? correctLetters.join("、")
      : compactFillAnswers(item).join(" / ");
    answerSectionHtml = `
      <div class="quiz-actions-row">
        ${item.type === "多選題" ? '<button class="btn btn-sm btn-primary check-multi-btn" type="button" data-action="check-multi">核對已選</button>' : ""}
        <button class="reveal-btn" type="button" data-action="reveal">
          ${item.type === "多選題" ? "顯示答案" : "點選上方選項作答，或點此顯示答案"}
        </button>
      </div>
      <div class="card-footer-bar">
        <div class="footer-answer-main">
          <span class="quiz-result-badge" aria-live="polite">${quizResultBadgeText}</span>
          <span class="footer-answer-summary">✓ 正解：<strong>${escapeHtml(summaryText)}</strong></span>
        </div>
        <div class="card-footer-actions">
          <button class="btn btn-sm quiz-retry-btn" type="button" data-action="retry-card" title="清空作答並重新練習此題">↻ 重作</button>
          <button class="copy-btn copy-btn-sm" type="button" data-action="copy" data-id="${item.id}">複製答案</button>
        </div>
      </div>
    `;
  } else if (hasInlineBlanks) {
    answerSectionHtml = `
      ${fillControlsHtml(`顯示第 ${item.id} 題填充答案`)}
      <div class="card-footer-bar">
        <div class="footer-answer-main">
          <span class="quiz-result-badge" aria-live="polite">${quizResultBadgeText}</span>
          <span class="footer-answer-summary">✓ 填空：<strong>${escapeHtml(compactFillAnswers(item).join(" / "))}</strong></span>
        </div>
        <div class="card-footer-actions">
          <button class="btn btn-sm quiz-retry-btn" type="button" data-action="retry-card" title="清空作答並重新練習此題">↻ 重作</button>
          <button class="copy-btn copy-btn-sm" type="button" data-action="copy" data-id="${item.id}">複製答案</button>
        </div>
      </div>
    `;
  } else {
    answerSectionHtml = `
      ${fillControlsHtml(`顯示第 ${item.id} 題正確答案`)}
      <div class="answer-box">
        <div class="answer-content">
          <div class="answer-label-row">
            <span class="quiz-result-badge" aria-live="polite">${quizResultBadgeText}</span>
            <span class="answer-label">正確答案</span>
          </div>
          <div class="answer-values">
            ${compactFillAnswers(item)
              .map((ans) => `<span class="answer-chip">${escapeHtml(ans)}</span>`)
              .join("")}
          </div>
        </div>
        <div class="card-footer-actions">
          <button class="btn btn-sm quiz-retry-btn" type="button" data-action="retry-card" title="清空作答並重新練習此題">↻ 重作</button>
          <button class="copy-btn" type="button" data-action="copy" data-id="${item.id}">複製答案</button>
        </div>
      </div>
    `;
  }

  const imageHtml = item.image
    ? `<figure class="question-figure"><img class="question-image" src="${escapeHtml(item.image)}" alt="題目附圖" loading="lazy" /></figure>`
    : "";

  const cardClasses = ["card"];
  if (isRevealed) cardClasses.push("revealed");
  const quizResultAttr = savedQuizResult ? ` data-quiz-result="${savedQuizResult}"` : "";
  const pendingAttr = !hasAnswers ? ' data-pending="1"' : "";

  return `
    <article class="${cardClasses.join(" ")}" data-id="${item.id}" data-type="${escapeHtml(item.type)}"${quizResultAttr}${pendingAttr}>
      <div class="card-header">
        <div class="badges">
          <span class="badge badge-id">#${item.id}</span>
          <span class="badge ${typeBadgeClass}">${escapeHtml(item.type)}</span>
          <span class="card-breadcrumb">${escapeHtml(normalizeCourseName(item.course))} › ${escapeHtml(normalizeChapterName(item.chapter))}</span>
          ${matchBadge}
          ${probeBadge}
          ${keysBadge}
          ${pendingBadge}
        </div>
        <div class="card-tools">
          <button
            class="icon-btn flag-btn ${isFlagged ? "is-flagged" : ""}"
            type="button"
            data-action="flag"
            data-id="${item.id}"
            aria-pressed="${isFlagged}"
            title="${isFlagged ? "取消待檢查標記" : "標記待檢查"}"
          >🚩</button>
          <button
            class="icon-btn star-btn ${isStarred ? "is-starred" : ""}"
            type="button"
            data-action="star"
            data-id="${item.id}"
            aria-pressed="${isStarred}"
            title="${isStarred ? "取消星號收藏" : "加入星號收藏"}"
          >${isStarred ? "★" : "☆"}</button>
          <button class="btn btn-sm card-admin-btn" type="button" data-action="edit" data-id="${item.id}">編輯</button>
          <button class="btn btn-sm btn-danger card-admin-btn" type="button" data-action="delete" data-id="${item.id}">刪除</button>
        </div>
      </div>
      ${imageHtml}
      <div class="question-text">${formatQuestionHtml(item, hasAnswers)}</div>
      ${arrayMetaHtml}
      ${optionsHtml}
      ${answerSectionHtml}
    </article>
  `;
}

function updateLoadMoreBar() {
  if (!loadMoreBar) return;
  const total = activeRenderedList.length;
  const remaining = total - activeRenderedCount;
  if (remaining <= 0) {
    loadMoreBar.hidden = true;
    return;
  }
  loadMoreBar.hidden = false;
  if (loadMoreInfo) {
    loadMoreInfo.textContent = `已顯示 ${activeRenderedCount} / ${total} 題（往下捲動自動載入）`;
  }
  if (loadMoreBtn) {
    loadMoreBtn.textContent = `載入下 ${Math.min(RENDER_BATCH_SIZE, remaining)} 題`;
  }
}

function appendNextRenderBatch(count = RENDER_BATCH_SIZE) {
  if (isQuizMode && quizPrefs.view === "focus") {
    if (loadMoreBar) loadMoreBar.hidden = true;
    return;
  }
  if (!activeRenderContext || activeRenderedCount >= activeRenderedList.length) {
    updateLoadMoreBar();
    return;
  }
  const batch = activeRenderedList.slice(activeRenderedCount, activeRenderedCount + count);
  if (batch.length === 0) {
    updateLoadMoreBar();
    return;
  }
  const prevLastEl = questionList.lastElementChild;
  const html = batch.map((item) => buildQuestionCardHtml(item, activeRenderContext)).join("");
  questionList.insertAdjacentHTML("beforeend", html);
  activeRenderedCount += batch.length;
  updateLoadMoreBar();

  const terms = activeRenderContext.activeHighlightTerms || [];
  if (terms.length > 0) {
    const isFirstBatch = !prevLastEl;
    if (isFirstBatch) {
      applySearchHighlights(questionList, terms, { append: false });
    } else {
      let el = prevLastEl.nextElementSibling;
      while (el) {
        applySearchHighlights(el, terms, { append: true });
        el = el.nextElementSibling;
      }
    }
  } else if (typeof CSS !== "undefined" && CSS.highlights && activeRenderedCount === batch.length) {
    CSS.highlights.clear();
    activeCssHighlight = null;
  }
}

function render() {
  if (!initialQuestionsReady) return;
  // 單次掃描收集所有課程統計、目前課程章節／題數／收藏／錯題／陣列探測與符合基礎條件的題目
  const courseSeen = new Set();
  const courses = [];
  for (const c of BUILTIN_COURSES) {
    const name = normalizeCourseName(c);
    if (!courseSeen.has(name)) {
      courseSeen.add(name);
      courses.push(name);
    }
  }
  const courseCounts = new Map();
  for (const q of questions) {
    const c = normalizeCourseName(q.course);
    if (!courseSeen.has(c)) {
      courseSeen.add(c);
      courses.push(c);
    }
    courseCounts.set(c, (courseCounts.get(c) || 0) + 1);
  }

  renderCourseControls(courses, courseCounts);
  applyCourseTheme(currentCourse);

  const chapterSeen = new Set();
  const chapters = [];
  const chapterCounts = new Map();
  let currentCourseCount = 0;
  let hasArrayProbe = false;
  let starredCount = 0;
  let wrongCount = 0;

  for (const q of questions) {
    const qCourse = normalizeCourseName(q.course);
    if (currentCourse !== "all" && qCourse !== currentCourse) continue;
    currentCourseCount++;
    const qChapter = normalizeChapterName(q.chapter);
    if (!chapterSeen.has(qChapter)) {
      chapterSeen.add(qChapter);
      chapters.push(qChapter);
    }
    chapterCounts.set(qChapter, (chapterCounts.get(qChapter) || 0) + 1);
    if (q.isArrayProbe) hasArrayProbe = true;
    const sk = getQuestionStableKey(q);
    if (starredKeys.has(sk)) starredCount++;
    if (wrongKeys.has(sk)) wrongCount++;
  }

  renderChapterControls(chapters, chapterCounts, currentCourseCount);

  if (arrayProbeFilterPill) {
    arrayProbeFilterPill.hidden = !hasArrayProbe;
  }
  if (!hasArrayProbe && selectedTags.has("陣列探測")) {
    selectedTags.delete("陣列探測");
  }
  syncFilterPillsUI();

  if (starredFilterPill) {
    starredFilterPill.textContent = starredCount > 0 ? `⭐ 收藏 (${starredCount})` : "⭐ 收藏";
  }
  updateWrongPillUI(wrongCount);

  const currentChapterCount = chapters.length;
  if (headerTitle) {
    headerTitle.textContent = `${currentCourse}題庫`;
  }
  headerSubtitle.innerHTML = `「${escapeHtml(currentCourse)}」共 ${currentCourseCount} 題（${currentChapterCount} 個章節）｜支援章節／題型多選、多關鍵字搜尋與 <kbd class="kbd">Ctrl+V</kbd> 貼上截圖查題`;
  document.title = `${currentCourse}題庫`;

  const rawQuery = searchInput.value.trim();
  clearBtn.hidden = rawQuery.length === 0 && !ocrScoreMap;
  const parsedQuery = parseSearchQuery(rawQuery);
  const hasQuery = parsedQuery.orBranches.length > 0 || (parsedQuery.globalExclude?.length > 0);
  const useOcrMode = !hasQuery && ocrScoreMap instanceof Map;

  const baseMatched = questions.filter((item) => matchesBaseFilters(item));
  let usedFuzzySearch = false;
  let usedSmartSearch = false;
  let activeScoreMap = useOcrMode ? ocrScoreMap : null;
  let activeHighlightTerms = useOcrMode ? ocrHighlightTerms : parsedQuery.highlightTerms;

  const baseWithDocs = !useOcrMode && hasQuery
    ? baseMatched.map((item) => ({ item, doc: buildSearchText(item) }))
    : null;

  let filtered = useOcrMode
    ? baseMatched.filter((item) => ocrScoreMap.has(item.id))
    : hasQuery
      ? baseWithDocs.filter((entry) => matchesParsedQuery(parsedQuery, entry.doc, false)).map((entry) => entry.item)
      : [...baseMatched];

  if (!useOcrMode && hasQuery && filtered.length === 0) {
    filtered = baseWithDocs
      .filter((entry) => matchesParsedQuery(parsedQuery, entry.doc, true))
      .map((entry) => entry.item);
    usedFuzzySearch = filtered.length > 0;
  }

  if (!useOcrMode && hasQuery && filtered.length === 0 && !parsedQuery.hasAdvancedSyntax && rawQuery.length >= 16) {
    const smartMatch = computeSmartMatchScores(rawQuery);
    if (smartMatch.scored.length > 0) {
      usedSmartSearch = true;
      activeScoreMap = smartMatch.scoreMap;
      activeHighlightTerms = smartMatch.keywords.slice(0, 5);
      filtered = baseMatched.filter((item) => activeScoreMap.has(item.id));
    }
  }

  const isMatchMode = useOcrMode || usedSmartSearch;
  const matchedTotalCount = isMatchMode && activeScoreMap ? activeScoreMap.size : 0;
  const hasHiddenMatches =
    isMatchMode &&
    matchedTotalCount > filtered.length &&
    getActiveFilterCount() > 0;

  ocrActiveBanner.hidden = !isMatchMode;
  if (usedSmartSearch && activeScoreMap) {
    const topSmartScore = Math.max(...activeScoreMap.values());
    ocrActiveBannerText.textContent = `長題目智慧比對：找到 ${matchedTotalCount} 題相近題目（最高匹配度 ${topSmartScore}%）`;
  }
  if (ocrEditTextBtn) {
    ocrEditTextBtn.hidden = !useOcrMode || !ocrTextPreview.value.trim();
  }
  if (ocrShowAllScopeBtn) {
    ocrShowAllScopeBtn.hidden = !hasHiddenMatches;
    if (hasHiddenMatches) {
      ocrShowAllScopeBtn.textContent = `切換至全部範圍檢視 ${matchedTotalCount} 筆結果`;
    }
  }
  if (clearOcrMatchBtn) {
    clearOcrMatchBtn.textContent = useOcrMode ? "清除截圖篩選" : "清除智慧比對";
  }

  if (isMatchMode && activeScoreMap) {
    filtered.sort((a, b) => (activeScoreMap.get(b.id) || 0) - (activeScoreMap.get(a.id) || 0));
  } else if (isShuffled) {
    if (shuffleSeedOrder.size !== questions.length) {
      rebuildShuffleOrder();
    }
    filtered.sort((a, b) => (shuffleSeedOrder.get(a.id) ?? a.id) - (shuffleSeedOrder.get(b.id) ?? b.id));
  }

  let totalBeforeLimit = filtered.length;
  if (isQuizMode) {
    const allIdMap = new Map(questions.map((q) => [q.id, q]));
    const hasOverride = Array.isArray(quizState.overrideIds) && quizState.overrideIds.length > 0;
    if (hasOverride) {
      const overrideItems = quizState.overrideIds.map((id) => allIdMap.get(id)).filter(Boolean);
      const validOverrideIds = overrideItems.map((q) => q.id);
      if (validOverrideIds.length !== quizState.overrideIds.length) {
        quizState.overrideIds = validOverrideIds.length > 0 ? validOverrideIds : null;
      }
      const overrideSig = `override:${validOverrideIds.join(",")}|${quizPrefs.shuffleOptions ? 1 : 0}|r${questionsRevision}`;
      if (quizState.scopeSig !== overrideSig || quizState.poolIds.length === 0) {
        const validSet = new Set(validOverrideIds);
        for (const mapRef of [quizState.userAnswers, quizState.results, quizState.optionOrderMap]) {
          for (const k of [...mapRef.keys()]) {
            if (!validSet.has(k)) mapRef.delete(k);
          }
        }
        for (const setRef of [quizState.revealedIds, quizState.flaggedIds]) {
          for (const k of [...setRef]) {
            if (!validSet.has(k)) setRef.delete(k);
          }
        }
        quizState.poolIds = validOverrideIds;
        quizState.scopeSig = overrideSig;
        quizState.optionOrderMap.clear();
        quizState.totalPoolBeforeLimit = overrideItems.length;
        if (quizState.focusIndex >= overrideItems.length) {
          quizState.focusIndex = Math.max(0, overrideItems.length - 1);
        }
        quizState.activeScopeLabel = buildQuizScopeSummary();
        startQuizTimer();
      }
      totalBeforeLimit = overrideItems.length;
      filtered = overrideItems;
    } else {
      const chapSig = [...selectedChapters].sort().join(",");
      const typeSig = [...selectedTypes].sort().join(",");
      const tagSig = [...selectedTags].sort().join(",");
      const ocrSig = useOcrMode ? `ocr:${ocrScoreSeq}` : usedSmartSearch ? "smart" : "";
      const wrongSig = selectedTags.has("錯題本") ? `|w${wrongKeysVersion}` : "";
      const scopeSig = `${currentCourse}|${chapSig}|${typeSig}|${tagSig}${wrongSig}|${rawQuery}|${ocrSig}|${quizPrefs.limit}|${quizPrefs.priority}|${quizPrefs.shuffleOptions ? 1 : 0}|${isShuffled ? "shuf" : "ord"}|r${questionsRevision}`;
      if (quizState.scopeSig !== scopeSig) {
        let pool = filtered.map((q) => q.id);
        totalBeforeLimit = pool.length;
        if (quizPrefs.limit > 0) {
          if (quizPrefs.priority === "wrong-first") {
            const wrongPool = shuffleArrayInPlace(
              pool.filter((id) => wrongKeys.has(getQuestionStableKey(allIdMap.get(id))))
            );
            const otherPool = shuffleArrayInPlace(
              pool.filter((id) => !wrongKeys.has(getQuestionStableKey(allIdMap.get(id))))
            );
            pool = [...wrongPool, ...otherPool].slice(0, quizPrefs.limit);
          } else {
            pool = shuffleArrayInPlace([...pool]).slice(0, quizPrefs.limit);
          }
        } else if (quizPrefs.priority === "wrong-first") {
          const wrongPool = pool.filter((id) => wrongKeys.has(getQuestionStableKey(allIdMap.get(id))));
          const otherPool = pool.filter((id) => !wrongKeys.has(getQuestionStableKey(allIdMap.get(id))));
          pool = [...wrongPool, ...otherPool];
        }
        quizState.poolIds = pool;
        quizState.scopeSig = scopeSig;
        quizState.totalPoolBeforeLimit = totalBeforeLimit;
        quizState.optionOrderMap.clear();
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
        quizState.activeScopeLabel = buildQuizScopeSummary();
        startQuizTimer();
      } else {
        totalBeforeLimit = quizState.totalPoolBeforeLimit || filtered.length;
      }
      filtered = quizState.poolIds.map((id) => allIdMap.get(id)).filter(Boolean);
    }
  } else {
    stopQuizTimer();
    quizState.poolIds = [];
    quizState.scopeSig = "";
    quizState.overrideIds = null;
    quizState.totalPoolBeforeLimit = 0;
  }

  lastRenderedQuizTotal = filtered.length;

  let displayList = filtered;
  if (isQuizMode && quizState.reviewFilter === "wrong") {
    displayList = filtered.filter((item) => {
      const res = quizState.results.get(item.id);
      return res === "wrong" || res === "skipped";
    });
  } else if (isQuizMode && quizState.reviewFilter === "flagged") {
    displayList = filtered.filter((item) => quizState.flaggedIds.has(item.id));
  }

  updateQuizStatsUI({ skipWrongPill: true });

  const courseScopedTotal = currentCourseCount;
  const limitNote =
    isQuizMode && quizPrefs.limit > 0 && totalBeforeLimit > filtered.length && !quizState.overrideIds
      ? `（自 ${totalBeforeLimit} 題${quizPrefs.priority === "wrong-first" ? "錯題優先" : "隨機"}抽 ${filtered.length} 題）`
      : "";
  const reviewNote =
    isQuizMode && quizState.reviewFilter === "wrong"
      ? `・僅看錯題 ${displayList.length} 題`
      : isQuizMode && quizState.reviewFilter === "flagged"
        ? `・僅看標記 ${displayList.length} 題`
        : "";
  resultCount.innerHTML = `顯示 <strong>${displayList.length}</strong> / ${courseScopedTotal} 題${
    usedFuzzySearch ? "（容錯模糊匹配）" : usedSmartSearch ? "（智慧相似度匹配）" : ""
  }${limitNote}${reviewNote}`;

  const isFocusView = isQuizMode && quizPrefs.view === "focus";
  questionList.classList.toggle("is-single-result", displayList.length === 1 || isFocusView);

  const syncAutoCollapseAfterRender = () => {
    if (!isScrollAutoCollapsed) return;
    const maxScroll = Math.max(0, (document.documentElement?.scrollHeight || 0) - (window.innerHeight || 0));
    if ((window.scrollY || 0) < 40 || maxScroll < 120) {
      isScrollAutoCollapsed = false;
      isScrollExpandOverride = false;
      syncFiltersCollapseUI();
    }
  };

  if (displayList.length === 0) {
    if (isQuizMode && quizState.poolIds.length === 0) stopQuizTimer();
    if (typeof CSS !== "undefined" && CSS.highlights) {
      CSS.highlights.clear();
      activeCssHighlight = null;
    }
    activeRenderedList = [];
    activeRenderedCount = 0;
    activeRenderContext = null;
    updateLoadMoreBar();
    renderQuizFocusUI([]);
    const isCourseEmpty =
      currentCourse !== "all" &&
      !isMatchMode &&
      !hasQuery &&
      questions.every((q) => normalizeCourseName(q.course) !== currentCourse);
    questionList.innerHTML = `
      <div class="empty-state">
        <p>${
          isCourseEmpty
            ? `目前「${escapeHtml(currentCourse)}」尚未收錄題目，可點右上角「＋ 新增／匯入題目」或直接傳截圖整理加入！`
            : isQuizMode && quizState.reviewFilter === "wrong"
              ? "太棒了！目前本輪沒有答錯的題目。"
              : isQuizMode && quizState.reviewFilter === "flagged"
                ? "目前沒有標記待檢查的題目。"
                : hasHiddenMatches
                  ? `已比對到 ${matchedTotalCount} 題相近題目，但被目前的章節／題型篩選隱藏，可點擊上方「切換至全部範圍檢視」按鈕查看。`
                  : useOcrMode
                    ? "截圖辨識文字在現有題庫中找不到相近題目，請改用上方關鍵字標籤或手動輸入關鍵字搜尋。"
                    : selectedTags.has("星號收藏")
                      ? "目前條件下找不到星號收藏題目，點擊題目卡片右上角的 ☆ 即可收藏！"
                      : selectedTags.has("錯題本")
                        ? "目前條件下錯題本是空的，表現很棒！"
                        : "找不到符合條件的題目，請試著更換關鍵字或重設篩選條件。"
        }</p>
      </div>
    `;
    syncAutoCollapseAfterRender();
    return;
  }

  activeRenderedList = displayList;
  activeRenderedCount = 0;
  activeRenderContext = {
    letters: ["A", "B", "C", "D", "E", "F"],
    isMatchMode,
    useOcrMode,
    activeScoreMap,
    activeHighlightTerms
  };
  questionList.innerHTML = "";
  if (isFocusView) {
    renderCurrentFocusCard();
  } else {
    renderQuizFocusUI([]);
    appendNextRenderBatch(RENDER_BATCH_SIZE);
  }
  syncAutoCollapseAfterRender();
}

// ==================== 雲端／本地／瀏覽器多引擎 OCR 截圖查題 ====================
function normalizeServerBase(url) {
  return String(url || "")
    .trim()
    .replace(/\/ocr\/?$/i, "")
    .replace(/\/+$/, "");
}

function loadOcrSettings() {
  try {
    const raw = localStorage.getItem(OCR_SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        const mode = ["auto", "server", "browser"].includes(parsed.mode) ? parsed.mode : "auto";
        ocrSettings = { mode, serverUrl: normalizeServerBase(parsed.serverUrl) };
      }
    }
  } catch {}
  ocrModeSelect.value = ocrSettings.mode;
  ocrServerUrlInput.value = ocrSettings.serverUrl;
}

function saveOcrSettings() {
  ocrSettings = {
    mode: ["auto", "server", "browser"].includes(ocrModeSelect.value) ? ocrModeSelect.value : "auto",
    serverUrl: normalizeServerBase(ocrServerUrlInput.value)
  };
  ocrServerUrlInput.value = ocrSettings.serverUrl;
  try {
    localStorage.setItem(OCR_SETTINGS_KEY, JSON.stringify(ocrSettings));
  } catch {}
}

function getCandidateServerBases() {
  if (ocrSettings.serverUrl) {
    return [ocrSettings.serverUrl];
  }
  const candidates = [];
  const proto = window.location.protocol;
  const host = window.location.hostname || "";
  const isStaticPages = /(?:^|\.)(?:github\.io|pages\.dev|netlify\.app)$/i.test(host);
  if ((proto === "http:" || proto === "https:") && !isStaticPages) {
    candidates.push(window.location.origin);
  }
  if (!candidates.includes(DEFAULT_LOCAL_OCR_BASE)) {
    candidates.push(DEFAULT_LOCAL_OCR_BASE);
  }
  return candidates;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 2500, externalSignal = null) {
  const controller = new AbortController();
  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener("abort", onExternalAbort, { once: true });
    }
  }
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
    if (externalSignal) {
      externalSignal.removeEventListener("abort", onExternalAbort);
    }
  }
}

function cancelActiveOcrRun() {
  ocrRunSeq++;
  if (ocrActiveAbortController) {
    try {
      ocrActiveAbortController.abort();
    } catch {}
    ocrActiveAbortController = null;
  }
}

function setOcrFeedback(msg, isError = false) {
  ocrFeedback.textContent = msg;
  ocrFeedback.classList.toggle("is-error", isError);
}

function setOcrPanelOpen(open, { skipHealthCheck = false } = {}) {
  ocrPanel.hidden = !open;
  toggleOcrBtn.setAttribute("aria-expanded", String(open));
  if (open && !skipHealthCheck) checkOcrServerHealth();
}

async function checkOcrServerHealth() {
  const mySeq = ++ocrHealthCheckSeq;
  if (ocrHealthAbortController) {
    try {
      ocrHealthAbortController.abort();
    } catch {}
  }
  const controller = new AbortController();
  ocrHealthAbortController = controller;

  if (ocrSettings.mode === "browser") {
    activeOcrServerBase = null;
    ocrServerStatus.textContent = "瀏覽器內建 OCR（Tesseract.js・免伺服器）";
    ocrServerStatus.className = "ocr-status is-info";
    return false;
  }

  ocrServerStatus.textContent = "檢查伺服器中...";
  ocrServerStatus.className = "ocr-status";
  activeOcrServerBase = null;

  const candidates = getCandidateServerBases();
  for (const base of candidates) {
    if (mySeq !== ocrHealthCheckSeq) return false;
    try {
      const res = await fetchWithTimeout(`${base}/health`, { method: "GET" }, 2500, controller.signal);
      if (mySeq !== ocrHealthCheckSeq) return false;
      const data = await res.json().catch(() => ({}));
      if (mySeq !== ocrHealthCheckSeq) return false;
      if (res.ok && data.status === "ok") {
        activeOcrServerBase = base;
        const prefix = base === DEFAULT_LOCAL_OCR_BASE ? "本機伺服器已連線" : "伺服器已連線";
        ocrServerStatus.textContent = `${prefix}（${data.engine || "rapidocr"}）`;
        ocrServerStatus.className = "ocr-status is-ok";
        return true;
      }
    } catch {}
  }

  if (mySeq !== ocrHealthCheckSeq) return false;
  if (ocrSettings.mode === "auto") {
    ocrServerStatus.textContent = "伺服器未連線・自動改用瀏覽器 OCR";
    ocrServerStatus.className = "ocr-status is-warn";
  } else {
    ocrServerStatus.textContent = "伺服器未連線（請啟動伺服器或切換「自動」模式）";
    ocrServerStatus.className = "ocr-status is-warn";
  }
  return false;
}

function normalizeForSimilarity(str) {
  const raw = String(str || "");
  const blankRe = getBlankTokenRegex(raw);
  return raw
    .normalize("NFKC")
    // 僅移除填空佔位符（避開 A[4]、A[9] 等陣列下標）
    .replace(blankRe, "")
    // 統一常見繁體異體字（避免 OCR 輸出異體字造成扣分）
    .replace(/羣/g, "群")
    .replace(/佈/g, "布")
    .replace(/爲/g, "為")
    .replace(/裏/g, "裡")
    .replace(/臺/g, "台")
    .toLowerCase()
    .replace(/[\s\u3000，。、：:；;？?！!（）()「」【】[\]'"`~_*—–\-°]/g, "");
}

function buildBigrams(str) {
  const set = new Set();
  if (str.length < 2) {
    if (str) set.add(str);
    return set;
  }
  for (let i = 0; i < str.length - 1; i++) {
    set.add(str.slice(i, i + 2));
  }
  return set;
}

function cleanOcrTextForMatch(ocrText) {
  return String(ocrText || "")
    .split(/\r?\n/)
    .map((line) =>
      line
        .trim()
        // 移除練習系統懸浮按鈕雜訊字樣
        .replace(/(?:修煉結束|結束修煉|妖獸終結|試煉完成)/g, "")
        .trim()
        // 移除題號前綴（例如「妖獸 2.」、「Beast 1.」、「第 3 題」、「12.」）
        .replace(/^(?:妖獸\s*\d+\s*[.、．):：]?|Beast\s*\d+\s*[.、．):：]?|第\s*\d+\s*題\s*[:：]?|\d+\s*[.、．)])\s*/i, "")
        // 移除單選／多選圖示與選項前綴（支援有無空白，如「OA.」、「O D.」、「○ A.」、「□ B.」）
        .replace(/^(?:[○◯oO0□☐☑✓]\s*)?\(?[A-Ea-e]\)?\s*[.、．):：]\s*/, "")
        .trim()
    )
    // 過濾純表格分隔線、空陣列索引列與長底線（如「| 0 | 1 | ...」、「一————一」）
    .filter((line) => line && !/^[|\s\d]+$/.test(line) && !/^[一—–\-_\s]+$/.test(line))
    .join("\n");
}

function extractOcrKeywords(ocrText) {
  const cleaned = cleanOcrTextForMatch(ocrText);
  const keywords = [];
  const pushUnique = (kw) => {
    const v = kw.trim();
    if (!v || v.length < 2) return;
    if (!keywords.some((k) => k.toLowerCase() === v.toLowerCase())) {
      keywords.push(v);
    }
  };

  // 優先萃取高鑑別度特徵：A[x]、h2(k)、c1 = x、英數專有名詞、中文詞段
  for (const m of cleaned.matchAll(/A\[\d+\]/gi)) pushUnique(m[0]);
  for (const m of cleaned.matchAll(/(?:c[12]\s*=\s*\d+|h[12]\(k\)|m\s*=\s*\d+|O\([^)]+\))/gi)) {
    pushUnique(m[0].replace(/\s+/g, ""));
  }
  for (const m of cleaned.matchAll(/[A-Za-z][A-Za-z0-9_-]{3,}/g)) {
    if (!/^(?:this|that|with|from|which|what|true|false)$/i.test(m[0])) {
      pushUnique(m[0]);
    }
  }
  for (const m of cleaned.matchAll(/[\u4e00-\u9fff]{2,8}/g)) {
    const seg = m[0];
    if (!/^(?:下列何者|請問陣列|哪些正確|考慮將鍵|單選題|多選題|填充題)$/.test(seg)) {
      pushUnique(seg);
    }
  }
  return keywords.slice(0, 8);
}

function bigramRecallFromSets(sourceNorm, srcBi, targetNorm, tgtBi) {
  if (!sourceNorm || !targetNorm) return 0;
  if (targetNorm.includes(sourceNorm)) return 1;
  if (!srcBi.size || !tgtBi.size) return 0;
  let overlap = 0;
  for (const bi of srcBi) {
    if (tgtBi.has(bi)) overlap++;
  }
  return overlap / srcBi.size;
}

function bigramRecall(sourceNorm, targetNorm) {
  if (!sourceNorm || !targetNorm) return 0;
  if (targetNorm.includes(sourceNorm)) return 1;
  return bigramRecallFromSets(sourceNorm, buildBigrams(sourceNorm), targetNorm, buildBigrams(targetNorm));
}

function extractDistinctSlots(text) {
  // 排除題幹固定範圍字樣「A[0] - A[10]」後，擷取實際選項或填空欄位（如 A[4]、A[9]）
  const withoutRange = String(text || "").replace(/A\[0\]\s*[-–—~～]\s*A\[\d+\]/gi, "");
  return [...new Set([...withoutRange.matchAll(/A\[\d+\]/gi)].map((m) => m[0].toLowerCase()))];
}

const OCR_PROBE_CHECKS = [
  { re: /線性探測|linear\s*probing/i, label: "linear" },
  { re: /二次探測|quadratic\s*probing/i, label: "quadratic" },
  { re: /雙重雜湊|double\s*hashing/i, label: "double" }
];

function extractOcrKeyDigits(txt) {
  const m = String(txt || "").match(/鍵值([\s\S]{4,60}?)插入/);
  return m ? m[1].replace(/\D+/g, "") : "";
}

function prepareOcrQueryFeatures(ocrText) {
  const cleanedOcr = cleanOcrTextForMatch(ocrText);
  const ocrNorm = normalizeForSimilarity(cleanedOcr);
  return {
    cleanedOcr,
    ocrNorm,
    ocrBigrams: ocrNorm ? buildBigrams(ocrNorm) : new Set(),
    ocrSlots: extractDistinctSlots(cleanedOcr),
    ocrProbe: OCR_PROBE_CHECKS.find((p) => p.re.test(cleanedOcr))?.label || "",
    ocrH2: cleanedOcr.match(/h2\s*\(k\)\s*=\s*(\d+)/i)?.[1] || "",
    ocrKeys: extractOcrKeyDigits(cleanedOcr)
  };
}

function getOcrItemFeatures(item) {
  if (item && typeof item === "object") {
    const cached = ocrItemFeatureCache.get(item);
    if (cached) return cached;
  }
  const qNorm = normalizeForSimilarity(item?.question || "");
  const blanksNorm = normalizeForSimilarity(item?.blanks || "");
  const options = Array.isArray(item?.options) ? item.options.filter(Boolean) : [];
  const optFeatures = [];
  let fullContentNorm = qNorm;
  for (const opt of options) {
    const optNorm = normalizeForSimilarity(opt);
    fullContentNorm += optNorm;
    if (optNorm) {
      optFeatures.push({ norm: optNorm, bigrams: buildBigrams(optNorm) });
    }
  }
  const isArrayProbe = Boolean(item?.isArrayProbe);
  const features = {
    qNorm,
    qBigrams: qNorm ? buildBigrams(qNorm) : new Set(),
    blanksNorm,
    blanksBigrams: blanksNorm ? buildBigrams(blanksNorm) : new Set(),
    optionCount: options.length,
    optFeatures,
    fullContentNorm,
    fullContentBigrams: options.length > 0 && fullContentNorm ? buildBigrams(fullContentNorm) : new Set(),
    itemSlots: blanksNorm ? extractDistinctSlots(item?.blanks || "") : [],
    isArrayProbe,
    itemProbe: isArrayProbe ? OCR_PROBE_CHECKS.find((p) => p.re.test(item?.question || ""))?.label || "" : "",
    itemH2: isArrayProbe ? (item?.question || "").match(/h2\s*\(k\)\s*=\s*(\d+)/i)?.[1] || "" : "",
    itemKeys: isArrayProbe ? extractOcrKeyDigits(item?.question || "") : ""
  };
  if (item && typeof item === "object") {
    ocrItemFeatureCache.set(item, features);
  }
  return features;
}

function scoreOcrMatch(ocrTextOrPrepared, item) {
  const qf =
    ocrTextOrPrepared && typeof ocrTextOrPrepared === "object" && "ocrNorm" in ocrTextOrPrepared
      ? ocrTextOrPrepared
      : prepareOcrQueryFeatures(ocrTextOrPrepared);
  if (!qf.ocrNorm) return 0;

  const it = getOcrItemFeatures(item);
  if (!it.qNorm) return 0;

  // 1. 題幹比對（排除系統內部「第N題 / #N / 題型」標籤）
  const qInOcr = bigramRecallFromSets(it.qNorm, it.qBigrams, qf.ocrNorm, qf.ocrBigrams);
  const ocrInQ = bigramRecallFromSets(qf.ocrNorm, qf.ocrBigrams, it.qNorm, it.qBigrams);

  let score = 0;

  if (it.optionCount > 0) {
    // 2A. 單選／多選題：獨立比對每個選項（完全不受 A/B/C/D 順序影響）
    let optSum = 0;
    let nonStemOptHits = 0;
    for (const ofeat of it.optFeatures) {
      const r = bigramRecallFromSets(ofeat.norm, ofeat.bigrams, qf.ocrNorm, qf.ocrBigrams);
      optSum += r;
      // 避開超短選項（如 1/i/n）或原本就出現在題幹中的子詞誤觸發「含選項」分支
      const isAmbiguousInStem = ofeat.norm.length < 4 || it.qNorm.includes(ofeat.norm);
      if (r >= 0.85 && !isAmbiguousInStem) nonStemOptHits++;
    }
    const optScore = optSum / it.optionCount;

    // 判斷截圖是否只截了題幹（未包含選項）
    const looksLikeStemOnly = qf.ocrNorm.length <= it.qNorm.length * 1.25 && nonStemOptHits === 0;
    if (looksLikeStemOnly) {
      score = qInOcr * 0.7 + ocrInQ * 0.3;
    } else {
      // 同時兼顧題幹、選項集合與 OCR 原文覆蓋度
      const ocrInFull = bigramRecallFromSets(qf.ocrNorm, qf.ocrBigrams, it.fullContentNorm, it.fullContentBigrams);
      score = qInOcr * 0.45 + optScore * 0.45 + ocrInFull * 0.1;
    }
  } else if (it.blanksNorm) {
    // 2B. 陣列填空題：比對題幹 + 填空欄位 A[x]
    let slotScore = 0;
    if (qf.ocrSlots.length > 0 && it.itemSlots.length > 0) {
      const hits = it.itemSlots.filter((s) => qf.ocrSlots.includes(s)).length;
      const union = new Set([...qf.ocrSlots, ...it.itemSlots]).size;
      slotScore = union ? hits / union : 0;
    } else {
      slotScore = bigramRecallFromSets(it.blanksNorm, it.blanksBigrams, qf.ocrNorm, qf.ocrBigrams);
    }
    score = qInOcr * 0.55 + slotScore * 0.45;
  } else {
    // 2C. 一般填充題（無選項、無 A[x] 填空欄）
    score = qInOcr * 0.7 + ocrInQ * 0.3;
  }

  // 3. 陣列探測題專屬精準區分（探測方式、h2 公式與鍵值序列）
  if (it.isArrayProbe) {
    if (qf.ocrProbe && it.itemProbe && qf.ocrProbe !== it.itemProbe) {
      score -= 0.25;
    }
    if (qf.ocrH2 && it.itemH2 && qf.ocrH2 !== it.itemH2) {
      score -= 0.2;
    }
    if (qf.ocrKeys.length >= 6 && it.itemKeys.length >= 6 && qf.ocrKeys !== it.itemKeys) {
      score -= 0.1;
    }
  }

  return Math.max(0, Math.min(100, Math.round(score * 100)));
}

function renderOcrKeywordChips(keywords) {
  if (!keywords.length) {
    ocrKeywords.hidden = true;
    ocrKeywords.innerHTML = "";
    return;
  }
  ocrKeywords.hidden = false;
  ocrKeywords.innerHTML =
    `<span class="ocr-keywords-label">點擊關鍵字精準搜尋：</span>` +
    keywords
      .map((kw) => `<button class="ocr-kw-chip" type="button" data-kw="${escapeHtml(kw)}">${escapeHtml(kw)}</button>`)
      .join("");
}

function computeSmartMatchScores(rawText) {
  const text = String(rawText || "").trim();
  const keywords = extractOcrKeywords(text);
  if (!text) {
    return { scored: [], scoreMap: new Map(), keywords };
  }

  // 計算題目相似度（若已選定特定課程則僅在該課程內比對），過濾低相似度並保留高度相近的前 6 名
  const OCR_MIN_SCORE = 45;
  const preparedQuery = prepareOcrQueryFeatures(text);
  const ocrCandidates =
    currentCourse !== "all"
      ? questions.filter((item) => normalizeCourseName(item.course) === currentCourse)
      : questions;
  const aboveMin = ocrCandidates
    .map((item) => ({ id: item.id, score: scoreOcrMatch(preparedQuery, item) }))
    .filter((r) => r.score >= OCR_MIN_SCORE)
    .sort((a, b) => b.score - a.score);
  const topScore = aboveMin[0]?.score || 0;
  const effectiveMin =
    topScore >= 95
      ? 95
      : topScore >= 75
        ? Math.max(OCR_MIN_SCORE, topScore - 25)
        : OCR_MIN_SCORE;
  const scored = aboveMin.filter((r) => r.score >= effectiveMin).slice(0, 6);
  return {
    scored,
    scoreMap: new Map(scored.map((r) => [r.id, r.score])),
    keywords
  };
}

function applyOcrSearch(ocrText) {
  const text = String(ocrText || "").trim();
  const { scored, scoreMap, keywords } = computeSmartMatchScores(text);
  renderOcrKeywordChips(keywords);

  if (!text) {
    ocrScoreMap = null;
    ocrHighlightTerms = [];
    ocrScoreSeq++;
    render();
    return;
  }

  searchInput.value = "";
  quizState.overrideIds = null;
  ocrScoreMap = scoreMap;
  ocrScoreSeq++;
  ocrHighlightTerms = keywords.slice(0, 5);

  if (scored.length > 0) {
    ocrActiveBannerText.textContent = `截圖 OCR 智慧比對：找到 ${scored.length} 題相近題目（最高匹配度 ${scored[0].score}%）`;
    setOcrFeedback(`辨識並比對完成：找到 ${scored.length} 題相近題目。`);
    setOcrPanelOpen(false);
  } else {
    ocrActiveBannerText.textContent = "截圖 OCR 智慧比對：未找到相近題目";
    setOcrFeedback("辨識完成，但題庫中沒有高度相近的題目，可修改辨識文字或點擊關鍵字重新搜尋。");
  }
  render();
}

function clearOcrSearch(hidePreview = false) {
  cancelActiveOcrRun();
  ocrScoreMap = null;
  ocrHighlightTerms = [];
  ocrScoreSeq++;
  if (hidePreview) {
    ocrResultWrap.hidden = true;
    ocrTextPreview.value = "";
    ocrKeywords.hidden = true;
    ocrKeywords.innerHTML = "";
    setOcrFeedback("");
  }
  render();
}

function withPromiseTimeout(promise, timeoutMs, errMsg) {
  let timer = null;
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(errMsg)), timeoutMs);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => {
    if (timer) clearTimeout(timer);
  });
}

function readImageFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("無法讀取圖片檔案"));
    reader.readAsDataURL(file);
  });
}

async function recognizeWithServer(dataUrl, baseUrl, signal = null) {
  const response = await fetchWithTimeout(
    `${baseUrl}/ocr`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: dataUrl, scale: 2 })
    },
    35000,
    signal
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.ok) {
    throw new Error(data.error || `OCR 伺服器錯誤（HTTP ${response.status}）`);
  }
  return (data.text || "").trim();
}

function loadTesseractScript() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  if (tesseractLoadPromise) return tesseractLoadPromise;
  tesseractLoadPromise = withPromiseTimeout(
    new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = TESSERACT_CDN_URL;
      script.async = true;
      script.onload = () => {
        if (window.Tesseract) resolve(window.Tesseract);
        else {
          tesseractLoadPromise = null;
          reject(new Error("瀏覽器 OCR 引擎載入失敗"));
        }
      };
      script.onerror = () => {
        tesseractLoadPromise = null;
        reject(new Error("無法載入瀏覽器 OCR 引擎（請確認網路連線）"));
      };
      document.head.appendChild(script);
    }),
    20000,
    "瀏覽器 OCR 引擎載入逾時，請稍後重試"
  ).catch((err) => {
    tesseractLoadPromise = null;
    throw err;
  });
  return tesseractLoadPromise;
}

function preprocessImageForBrowserOcr(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      if (!img.width || !img.height) {
        reject(new Error("圖片無有效尺寸（不支援無寬高 SVG），請改用 PNG / JPG 截圖"));
        return;
      }
      const scale = Math.max(img.width, img.height) < 1200 ? 2 : 1;
      const pad = 24;
      const w = img.width * scale;
      const h = img.height * scale;
      const canvas = document.createElement("canvas");
      canvas.width = w + pad * 2;
      canvas.height = h + pad * 2;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) {
        resolve(dataUrl);
        return;
      }

      // 先繪製原圖以估算背景亮度，若為深色背景則自動反相成白底黑字
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, pad, pad, w, h);

      const imgData = ctx.getImageData(pad, pad, w, h);
      const pixels = imgData.data;
      let sumLuma = 0;
      let sampleCount = 0;
      const step = Math.max(4, Math.floor(pixels.length / 4000) * 4);
      for (let i = 0; i < pixels.length; i += step) {
        sumLuma += 0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2];
        sampleCount++;
      }
      const isDarkBg = sampleCount > 0 && sumLuma / sampleCount < 115;

      if (isDarkBg) {
        for (let i = 0; i < pixels.length; i += 4) {
          pixels[i] = 255 - pixels[i];
          pixels[i + 1] = 255 - pixels[i + 1];
          pixels[i + 2] = 255 - pixels[i + 2];
        }
        ctx.putImageData(imgData, pad, pad);
      }

      resolve(canvas);
    };
    img.onerror = () => reject(new Error("無法載入截圖進行前處理"));
    img.src = dataUrl;
  });
}

async function recognizeWithBrowserOcr(dataUrl, runSeq) {
  setOcrFeedback("正在載入瀏覽器內建 OCR 引擎（首次使用需下載繁中語言包）...");
  const Tesseract = await loadTesseractScript();
  if (runSeq !== ocrRunSeq) return "";

  if (!tesseractWorkerPromise) {
    tesseractWorkerPromise = withPromiseTimeout(
      Tesseract.createWorker("chi_tra+eng", 1, {
        logger: (m) => {
          if (!m || !m.status || runSeq !== ocrRunSeq) return;
          const pct = typeof m.progress === "number" ? ` ${Math.round(m.progress * 100)}%` : "";
          if (m.status === "recognizing text") {
            setOcrFeedback(`瀏覽器 OCR 辨識中${pct}...`);
          } else if (/loading|downloading/i.test(m.status)) {
            setOcrFeedback(`正在準備瀏覽器 OCR 繁中語言包${pct}...`);
          }
        }
      }),
      60000,
      "瀏覽器 OCR 語言包初始化逾時，請確認網路連線後重試"
    ).catch((err) => {
      tesseractWorkerPromise = null;
      throw err;
    });
  }

  let worker = null;
  try {
    worker = await tesseractWorkerPromise;
    if (runSeq !== ocrRunSeq) return "";
    const source = await preprocessImageForBrowserOcr(dataUrl);
    if (runSeq !== ocrRunSeq) return "";
    const { data } = await withPromiseTimeout(
      worker.recognize(source),
      45000,
      "瀏覽器 OCR 辨識逾時，請換張較小或清晰的截圖再試"
    );
    const rawText = String(data?.text || "").trim();
    // 清除 Tesseract.js 在中文字之間插入的多餘空格，保留英數與標點間隔
    return rawText
      .replace(/([\u4e00-\u9fff])\s+(?=[\u4e00-\u9fff])/g, "$1")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  } catch (err) {
    // Worker 崩潰或逾時後自動銷毀並重置快取，避免後續永遠卡死
    tesseractWorkerPromise = null;
    try {
      await worker?.terminate?.();
    } catch {}
    throw err;
  }
}

async function handleOcrImageFile(file) {
  if (!file || !file.type.startsWith("image/")) {
    showToast("請選擇或貼上圖片檔案（PNG / JPG / WEBP）");
    return;
  }
  if (isOcrBusy) {
    showToast("正在辨識上一張截圖，請稍候...");
    return;
  }

  const myRun = ++ocrRunSeq;
  const controller = new AbortController();
  ocrActiveAbortController = controller;
  isOcrBusy = true;
  // 展開面板時略過重複健康檢查，避免清掉已連線的 activeOcrServerBase 並發出雙重請求
  setOcrPanelOpen(true, { skipHealthCheck: true });
  ocrResultWrap.hidden = false;

  try {
    const dataUrl = await readImageFileAsDataUrl(file);
    if (myRun !== ocrRunSeq) return;
    ocrThumb.hidden = false;
    ocrThumb.src = dataUrl;

    let text = "";
    let usedEngineLabel = "";

    if (ocrSettings.mode === "browser") {
      text = await recognizeWithBrowserOcr(dataUrl, myRun);
      usedEngineLabel = "瀏覽器 OCR";
    } else {
      if (!activeOcrServerBase) {
        await checkOcrServerHealth();
        if (myRun !== ocrRunSeq) return;
      }

      if (activeOcrServerBase) {
        setOcrFeedback("正在透過 RapidOCR 伺服器辨識截圖文字...");
        try {
          text = await recognizeWithServer(dataUrl, activeOcrServerBase, controller.signal);
          usedEngineLabel = "RapidOCR 伺服器";
        } catch (serverErr) {
          if (myRun !== ocrRunSeq) return;
          if (ocrSettings.mode === "auto") {
            activeOcrServerBase = null;
            setOcrFeedback("RapidOCR 伺服器回應異常，已自動切換為瀏覽器內建 OCR...");
            text = await recognizeWithBrowserOcr(dataUrl, myRun);
            usedEngineLabel = "瀏覽器 OCR（自動備援）";
          } else {
            throw serverErr;
          }
        }
      } else if (ocrSettings.mode === "auto") {
        setOcrFeedback("RapidOCR 伺服器未連線，自動改用瀏覽器內建 OCR 辨識...");
        text = await recognizeWithBrowserOcr(dataUrl, myRun);
        usedEngineLabel = "瀏覽器 OCR（自動備援）";
      } else {
        throw new Error("無法連線到 RapidOCR 伺服器。請確認伺服器已啟動，或將辨識引擎切換為「自動」／「瀏覽器內建 OCR」。");
      }
    }

    if (myRun !== ocrRunSeq) return;
    ocrTextPreview.value = text;
    if (!text) {
      setOcrFeedback(`未在截圖中辨識到文字（${usedEngineLabel}），請換一張較清晰的截圖再試。`, true);
      ocrScoreMap = null;
      ocrHighlightTerms = [];
      ocrScoreSeq++;
      render();
      return;
    }
    applyOcrSearch(text);
    showToast(`截圖辨識完成（${usedEngineLabel}），已更新查詢結果`);
  } catch (err) {
    if (myRun !== ocrRunSeq) return;
    const msg = err?.message || String(err);
    setOcrFeedback(msg, true);
    showToast("OCR 辨識失敗，請查看提示訊息");
    if (ocrSettings.mode !== "browser") {
      checkOcrServerHealth();
    }
  } finally {
    if (ocrActiveAbortController === controller) {
      ocrActiveAbortController = null;
    }
    if (myRun === ocrRunSeq) {
      isOcrBusy = false;
    } else {
      isOcrBusy = false;
    }
  }
}

toggleOcrBtn.addEventListener("click", () => {
  setOcrPanelOpen(ocrPanel.hidden);
});

closeOcrPanelBtn.addEventListener("click", () => {
  setOcrPanelOpen(false);
  toggleOcrBtn.focus();
});
recheckOcrBtn.addEventListener("click", checkOcrServerHealth);

ocrModeSelect.addEventListener("change", () => {
  saveOcrSettings();
  checkOcrServerHealth();
});

saveOcrSettingsBtn.addEventListener("click", async () => {
  saveOcrSettings();
  const ok = await checkOcrServerHealth();
  showToast(ok ? "已連線至 RapidOCR 伺服器" : "設定已儲存（目前未連上伺服器，自動模式將使用瀏覽器 OCR）");
});

ocrDropzone.addEventListener("click", () => ocrFileInput.click());

ocrFileInput.addEventListener("change", () => {
  const file = ocrFileInput.files?.[0];
  if (file) {
    handleOcrImageFile(file);
    ocrFileInput.value = "";
  }
});

// 支援將截圖拖曳到搜尋面板或 OCR 上傳區（阻擋冒泡避免 ocrDropzone 雙重觸發）
[searchPanel, ocrDropzone].forEach((zone) => {
  zone.addEventListener("dragover", (e) => {
    if (e.dataTransfer?.types?.includes("Files")) {
      e.preventDefault();
      e.stopPropagation();
      zone.classList.add("dragover");
    }
  });
  zone.addEventListener("dragleave", (e) => {
    if (!e.relatedTarget || !zone.contains(e.relatedTarget)) {
      zone.classList.remove("dragover");
    }
  });
  zone.addEventListener("drop", (e) => {
    if (!e.dataTransfer?.files?.length) return;
    const imgFile = Array.from(e.dataTransfer.files).find((f) => f.type.startsWith("image/"));
    if (!imgFile) return;
    e.preventDefault();
    e.stopPropagation();
    searchPanel.classList.remove("dragover");
    ocrDropzone.classList.remove("dragover");
    handleOcrImageFile(imgFile);
  });
});

// 支援在題庫頁面直接 Ctrl+V 貼上截圖查題（避開所有開啟中的對話框及帶純文字之輸入框貼上）
window.addEventListener("paste", (e) => {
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
  const items = e.clipboardData?.items;
  if (!items) return;
  const activeTag = document.activeElement?.tagName;
  const inTextField = activeTag === "INPUT" || activeTag === "TEXTAREA" || document.activeElement?.isContentEditable;
  if (inTextField) {
    const plainText = e.clipboardData?.getData?.("text/plain") || "";
    if (plainText.length > 0) return;
  }
  for (const item of items) {
    if (item.type && item.type.startsWith("image/")) {
      const file = item.getAsFile();
      if (file) {
        e.preventDefault();
        handleOcrImageFile(file);
        return;
      }
    }
  }
});

ocrKeywords.addEventListener("click", (e) => {
  const chip = e.target.closest(".ocr-kw-chip");
  if (!chip) return;
  const kw = chip.dataset.kw || "";
  cancelActiveOcrRun();
  ocrScoreMap = null;
  ocrHighlightTerms = [];
  ocrScoreSeq++;
  quizState.overrideIds = null;
  const current = searchInput.value.trim();
  searchInput.value = current ? `${current} ${kw}` : kw;
  searchInput.focus();
  render();
});

ocrRematchBtn.addEventListener("click", () => {
  applyOcrSearch(ocrTextPreview.value);
});

ocrClearResultBtn.addEventListener("click", () => clearOcrSearch(true));
clearOcrMatchBtn.addEventListener("click", () => {
  if (!ocrScoreMap && searchInput.value.trim()) {
    searchInput.value = "";
    searchInput.focus();
    render();
  } else {
    clearOcrSearch(false);
  }
});

ocrShowAllScopeBtn?.addEventListener("click", () => {
  resetAllFilters();
});

ocrEditTextBtn?.addEventListener("click", () => {
  setOcrPanelOpen(true);
  ocrResultWrap.hidden = false;
  ocrTextPreview.focus();
  ocrTextPreview.select();
});
