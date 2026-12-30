// 切換視窗分頁
function switchTab(tabName) {
  manageDialog.querySelectorAll('[role="tab"]').forEach((t) => {
    t.setAttribute("aria-selected", String(t.dataset.tab === tabName));
  });
  document.getElementById("tabBatch").hidden = tabName !== "batch";
  document.getElementById("tabHtml").hidden = tabName !== "html";
  document.getElementById("tabSingle").hidden = tabName !== "single";
  document.getElementById("tabBackup").hidden = tabName !== "backup";
  if (tabName === "backup") {
    renderBackupStatusCard();
    renderChapterManagerList();
    if (!defaultQuestionsLoaded) {
      ensureDefaultQuestionsLoaded()
        .then(() => {
          renderBackupStatusCard();
          updateDefaultSyncBanner();
        })
        .catch(() => {});
    }
  }
}

manageDialog.querySelector(".tabs").addEventListener("click", (e) => {
  const tab = e.target.closest('[role="tab"]');
  if (tab) switchTab(tab.dataset.tab);
});

function openManageModal(defaultTab = "batch") {
  editingId = null;
  manageDialogTitle.textContent = "新增／匯入題目";
  singleForm.reset();
  const activeCourse = currentCourse !== "all" ? currentCourse : DEFAULT_COURSE_NAME;
  const courseChapters = getAllChapters(activeCourse);
  const activeCh =
    selectedChapters.size === 1
      ? [...selectedChapters][0]
      : courseChapters[0] || DEFAULT_CHAPTER_NAME;
  batchCourse.value = activeCourse;
  singleCourse.value = activeCourse;
  batchChapter.value = activeCh;
  singleChapter.value = activeCh;
  if (htmlPreviewItems.length === 0) {
    htmlCourse.value = activeCourse;
    htmlChapter.value = activeCh;
  }
  renderBackupStatusCard();
  renderChapterManagerList();
  switchTab(defaultTab);
  manageDialog.showModal();
}

openManageBtn.addEventListener("click", () => openManageModal("batch"));
closeManageBtn.addEventListener("click", () => manageDialog.close());
clearBatchBtn.addEventListener("click", () => {
  batchText.value = "";
  batchText.focus();
});

// 執行批次解析與雙格式智慧合併
runBatchImportBtn.addEventListener("click", () => {
  const raw = batchText.value.trim();
  if (!raw) return showToast("請先貼上題目文字");

  const mode = batchMode.value;
  let parsed = [];

  if (mode === "answers") {
    parsed = parseAnswerFormat(raw);
  } else if (mode === "options") {
    parsed = parseOptionsFormat(raw);
  } else {
    // 自動偵測：若出現「正確答案：」且格式偏向黏在一起的答案格式，先以答案解析器，否則用選項解析器
    const hasAnswerMarker = /(?:正確答案|參考答案|標準答案|解答|答案)\s*[：:]/i.test(raw);
    const hasQuestionMarker = /(?:題目|Q)\s*[：:]/i.test(raw);
    if (hasAnswerMarker && hasQuestionMarker) {
      parsed = parseAnswerFormat(raw);
    } else {
      parsed = parseOptionsFormat(raw);
      if (!parsed.length && hasAnswerMarker) {
        parsed = parseAnswerFormat(raw);
      }
    }
  }

  if (!parsed.length) {
    showToast("無法辨識格式，請確認包含選項（A. B.）或「題目：… 正確答案：…」");
    return;
  }

  const targetCourse = normalizeCourseName(batchCourse.value);
  const targetChapter = normalizeChapterName(batchChapter.value);
  const tagged = parsed.map((p) => ({ ...p, course: targetCourse, chapter: targetChapter }));
  const { added, merged, skipped } = mergeIncomingQuestions(tagged);
  const note = followImportedCourses([targetCourse]);
  batchText.value = "";
  manageDialog.close();
  showToast(`完成！新增 ${added} 題、合併 ${merged} 題、略過 ${skipped} 題重複${note}`);
});

// =========================================================================
// 「獵妖與修練」HTML 檔案解析與差異預覽匯入
// =========================================================================
let htmlPreviewItems = [];
let htmlParsedStats = null;
let htmlParsedBatch = [];

// 保留 <br> 換行並從元素擷取文字（不破壞 <pre> 縮排與 ASCII 圖形）
function extractElementTextPreservingBr(rootEl, { replaceInputsWithBlanks = false } = {}) {
  if (!rootEl) return "";
  const clone = rootEl.cloneNode(true);
  clone.querySelectorAll("br").forEach((br) => {
    br.replaceWith(clone.ownerDocument.createTextNode("\n"));
  });
  if (replaceInputsWithBlanks) {
    const inputs = [...clone.querySelectorAll('input:not([type]), input[type="text"], input[type=""]')];
    inputs.forEach((inp, idx) => {
      const token = clone.ownerDocument.createTextNode(`[__${idx + 1}__]`);
      inp.replaceWith(token);
    });
  }
  return clone.textContent || "";
}

// 清理「獵妖與修練」題幹開頭前綴（Beast N. / 妖獸 N.）與陣列表格雜訊（保留 <pre> 縮排與 ASCII 圖形空白）
function cleanCultivatorQuestionText(rawText) {
  let text = String(rawText || "")
    .replace(/\r\n/g, "\n")
    .replace(/\u00a0/g, " ")
    .replace(/^(?:Beast|妖獸)\s*\d+\s*[\.。、]\s*/i, "")
    .replace(/^題目\s*[：:]\s*/i, "")
    .trim();

  // 拆開同一行並排的多個 A[x] = [__N__] 欄位，交由 extractBlanksAndCleanQuestion 統一格式化
  text = text.replace(/\s+(?=A\[\d+\]\s*=\s*\[__\d+__\])/gi, "\n");
  const rawLines = text.split("\n");
  const cleanedLines = [];
  let blankLineCaptured = [];
  let sawArrayTable = false;

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;
    const isDiagramOrIndented =
      isAsciiGraphDiagramLine(rawLine) ||
      /^\s{2,}\S/.test(rawLine) ||
      /\s{2,}/.test(trimmed) && /^[\s()A-Za-z0-9/\\|\-=+*,.:;[\]{}<>_]+$/.test(trimmed);
    const line = isDiagramOrIndented
      ? rawLine.replace(/[ \t]+$/, "")
      : trimmed.replace(/[ \t]+/g, " ");

    if (/^\|\s*0\s*\|\s*1\s*\|/.test(trimmed) || /^\|(?:\s*\|)+$/.test(trimmed)) {
      sawArrayTable = true;
      continue;
    }
    if (/^A\[\d+\]\s*=\s*(?:\[__\d+__\]|_{2,})/.test(trimmed)) {
      blankLineCaptured.push(trimmed.replace(/[ \t]+/g, " "));
      continue;
    }
    // 陣列探測題表格後方若有一般填充提示行（含 [__N__]），納入 blanks 欄位以對齊題庫結構
    if (sawArrayTable && /\[__\d+__\]/.test(trimmed)) {
      blankLineCaptured.push(trimmed.replace(/[ \t]+/g, " "));
      continue;
    }
    cleanedLines.push(line);
  }

  const question = cleanedLines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  const blanks = blankLineCaptured.join("　｜　");
  return { question, blanks };
}

// 從包含文字 <input> 的元素擷取文字，將輸入框依序轉成 [__1__]、[__2__]...
function extractTextWithBlanks(rootEl) {
  return extractElementTextPreservingBr(rootEl, { replaceInputsWithBlanks: true });
}

// 收集同題幹內被瀏覽器拆出 <p> 之外的相鄰節點文字（例如 <pre>），並保留 <br> 換行
function collectBlockQuestionText(startEl, stopSelector) {
  if (!startEl) return "";
  const parts = [];
  let cur = startEl;
  while (cur) {
    if (stopSelector && cur.nodeType === 1 && cur.matches(stopSelector)) break;
    if (cur.nodeType === 1) {
      const isPre = cur.tagName === "PRE";
      const text = isPre
        ? (cur.textContent || "").replace(/\r\n/g, "\n").replace(/^\n+|\n+$/g, "")
        : extractElementTextPreservingBr(cur).trim();
      if (text.trim()) parts.push(text);
    } else if (cur.nodeType === 3 && cur.textContent.trim()) {
      parts.push(cur.textContent.trim());
    }
    cur = cur.nextSibling;
  }
  return parts.join("\n");
}

// 解析單一「獵妖與修練」測驗頁 HTML Document
function parseQuizPageDoc(doc, fileName = "") {
  const parsed = [];
  const blocks = [...doc.querySelectorAll(".question-block")];

  for (const block of blocks) {
    if (block.id === "sys-v-node" || block.closest("#sys-v-node")) continue;
    if (block.querySelector('input[name="v_user_answer"]')) continue;
    const answerInputs = [...block.querySelectorAll('input[name^="answers["]')];
    if (answerInputs.length === 0) continue;

    const qIdMatch = (answerInputs[0].getAttribute("name") || "").match(/answers\[(\d+)\]/);
    const sourceId = qIdMatch ? qIdMatch[1] : "";
    const textInputSel = 'input:not([type]), input[type="text"], input[type=""]';
    const textInputs = [...block.querySelectorAll(textInputSel)];
    const topQEl = block.querySelector(":scope > p.question-text") || block.querySelector("p.question-text");
    const optionsContainer = block.querySelector(".options");

    if (textInputs.length > 0) {
      // 填充題：優先找含文字輸入框之 .options .question-text，若不在內則回退至整個 .options 或 block
      const innerCandidate = optionsContainer?.querySelector(".question-text");
      const innerQEl =
        innerCandidate && innerCandidate.querySelector(textInputSel)
          ? innerCandidate
          : optionsContainer && optionsContainer.querySelector(textInputSel)
            ? optionsContainer
            : block;
      const topRaw = topQEl && innerQEl !== block ? collectBlockQuestionText(topQEl, ".options") : "";
      const topPrefix = topRaw.replace(/^(?:Beast|妖獸)\s*\d+\s*[\.。、]\s*/i, "").trim();
      let bodyText = extractTextWithBlanks(innerQEl);
      if (topPrefix && innerQEl !== topQEl && !bodyText.includes(topPrefix)) {
        bodyText = `${topPrefix}\n${bodyText}`;
      }
      const cleaned = cleanCultivatorQuestionText(bodyText);
      if (!cleaned.question) continue;

      parsed.push({
        sourceFile: fileName,
        sourceId,
        type: "填充題",
        isArrayProbe: Boolean(cleaned.blanks || /陣列\s*A\[0\]\s*-\s*A\[10\]/i.test(cleaned.question)),
        question: cleaned.question,
        blanks: cleaned.blanks,
        options: [],
        answers: [],
        valMap: {}
      });
    } else {
      // 單選／多選題：收集從 p.question-text 起直到 .options 前的文字（含 <pre>）
      const rawQ = topQEl
        ? collectBlockQuestionText(topQEl, ".options")
        : collectBlockQuestionText(block.firstChild, ".options");
      const cleaned = cleanCultivatorQuestionText(rawQ);
      if (!cleaned.question) continue;

      const options = [];
      const valMap = {};
      let hasCheckbox = false;

      const labels = optionsContainer ? [...optionsContainer.querySelectorAll("label")] : [];
      for (const label of labels) {
        const inp = label.querySelector('input[type="radio"], input[type="checkbox"]');
        if (!inp) continue;
        if (inp.type === "checkbox") hasCheckbox = true;
        const rawVal = String(inp.value || "").trim().toUpperCase();

        const labelClone = label.cloneNode(true);
        labelClone.querySelectorAll("input").forEach((el) => el.remove());
        const optText = labelClone.textContent
          .replace(/\s+/g, " ")
          .trim()
          .replace(/^[A-F]\s*[\.。、]\s*/i, "")
          .trim();
        if (!optText) continue;

        options.push(optText);
        if (rawVal) valMap[rawVal] = optText;
      }

      parsed.push({
        sourceFile: fileName,
        sourceId,
        type: hasCheckbox ? "多選題" : "單選題",
        isArrayProbe: /陣列\s*A\[0\]\s*-\s*A\[10\]/i.test(cleaned.question),
        question: cleaned.question,
        blanks: cleaned.blanks,
        options,
        answers: [],
        valMap
      });
    }
  }

  return parsed;
}

// 解析單一「獵妖與修練」結果頁 HTML Document
function parseResultPageDoc(doc, fileName = "") {
  const parsed = [];
  const cards = [...doc.querySelectorAll(".question-result")];

  for (const card of cards) {
    const children = [...card.children];
    let qStartIdx = -1;
    let yourAnsEl = null;
    let correctAnsEl = null;

    children.forEach((el, idx) => {
      const strongText = el.querySelector("strong")?.textContent?.trim() || "";
      if (qStartIdx === -1 && strongText.startsWith("題目")) qStartIdx = idx;
      if (!yourAnsEl && strongText.startsWith("你的答案")) yourAnsEl = el;
      if (!correctAnsEl && strongText.startsWith("正確答案")) correctAnsEl = el;
    });

    if (qStartIdx === -1 || !correctAnsEl) continue;

    const qParts = [];
    for (let i = qStartIdx; i < children.length; i++) {
      const el = children[i];
      if (el === yourAnsEl || el === correctAnsEl) break;
      const t = el.tagName === "PRE"
        ? (el.textContent || "").replace(/\r\n/g, "\n").replace(/^\n+|\n+$/g, "")
        : extractElementTextPreservingBr(el).trim();
      if (t.trim()) qParts.push(t);
    }

    const cleaned = cleanCultivatorQuestionText(qParts.join("\n"));
    if (!cleaned.question) continue;

    const yourAnsText = yourAnsEl ? yourAnsEl.textContent : "";
    const isUnanswered = /未作答/.test(yourAnsText);

    const ansClone = correctAnsEl.cloneNode(true);
    ansClone.querySelectorAll("strong").forEach((s) => s.remove());
    ansClone.querySelectorAll("br").forEach((br) => br.replaceWith(ansClone.ownerDocument.createTextNode("\n")));
    const rawAnswers = ansClone.textContent
      .split("\n")
      .map((line) => line.replace(/^[A-F]\s*[\.。、]\s*/i, "").trim())
      .filter(Boolean);

    const isFillBlank =
      /\[__\d+__\]|_{3,}|(?<![A-Za-z0-9_\]])\[[1-9]\d*\]/.test(cleaned.question) ||
      /\[__\d+__\]/.test(cleaned.blanks);

    parsed.push({
      sourceFile: fileName,
      question: cleaned.question,
      blanks: cleaned.blanks,
      isFillBlank,
      isArrayProbe: Boolean(cleaned.blanks || /陣列\s*A\[0\]\s*-\s*A\[10\]/i.test(cleaned.question)),
      isUnanswered,
      rawAnswers
    });
  }

  return parsed;
}

function getSourceFolderKey(fileName = "") {
  const normalized = String(fileName || "").replace(/\\/g, "/").replace(/^\/+/, "");
  const idx = normalized.lastIndexOf("/");
  return idx >= 0 ? normalized.slice(0, idx) : "";
}

function isSameValMap(a = {}, b = {}) {
  const keysA = Object.keys(a).sort();
  const keysB = Object.keys(b).sort();
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k, i) => k === keysB[i] && a[k] === b[k]);
}

// 判斷結果頁答案是否為未作答之選項代號（如 "A" 或 "A,B"），已作答題目絕不誤改真實單字母選項（如 "A"/"C"）
function extractChoiceLetterCodes(rawAnswers, isFillBlank, isUnanswered, matchedOptions = [], valMap = {}) {
  if (isFillBlank || rawAnswers.length !== 1) return null;
  const single = rawAnswers[0].trim();
  if (/^[A-F](?:\s*[,，]\s*[A-F])+$/i.test(single)) {
    const isLiteralOpt = matchedOptions.some((o) => normalizeExactCompareToken(o) === normalizeExactCompareToken(single));
    if (!isLiteralOpt) {
      return single.split(/\s*[,，]\s*/).map((c) => c.trim().toUpperCase());
    }
  }
  if (/^[A-F]$/i.test(single) && isUnanswered) {
    return [single.toUpperCase()];
  }
  return null;
}

// 整合解析多份 HTML 檔案並依所屬資料夾精準配對測驗頁／結果頁與代號還原（禁止跨卷混用不同洗牌 valMap）
function parseCultivatorHtmlFiles(fileEntries) {
  const parser = new DOMParser();
  const quizFiles = [];
  const resultFiles = [];
  const ignoredFiles = [];
  const quizQuestions = [];
  const resultItems = [];

  for (const entry of fileEntries) {
    const doc = parser.parseFromString(entry.content || "", "text/html");
    const hasResults = doc.querySelectorAll(".question-result").length > 0;
    const hasBlocks = doc.querySelectorAll(".question-block").length > 0;

    if (hasResults) {
      resultFiles.push(entry.name);
      resultItems.push(...parseResultPageDoc(doc, entry.name));
    } else if (hasBlocks) {
      quizFiles.push(entry.name);
      quizQuestions.push(...parseQuizPageDoc(doc, entry.name));
    } else {
      ignoredFiles.push(entry.name);
    }
  }

  // 先合併同批內重複的測驗頁題目，並按資料夾分別保存各自洗牌的 valMap
  const batchItems = [];
  const registerValMap = (target, folderKey, valMap) => {
    if (!valMap || Object.keys(valMap).length === 0) return;
    if (!target.valMapsByFolder) target.valMapsByFolder = new Map();
    if (!target.valMapsByFolder.has(folderKey)) {
      target.valMapsByFolder.set(folderKey, { map: { ...valMap }, conflict: false });
    } else {
      const slot = target.valMapsByFolder.get(folderKey);
      if (!isSameValMap(slot.map, valMap)) {
        slot.conflict = true;
      }
    }
  };

  for (const qItem of quizQuestions) {
    const folderKey = getSourceFolderKey(qItem.sourceFile);
    const existing = batchItems.find((b) => isSameQuestion(b, qItem));
    if (existing) {
      if ((!existing.options || !existing.options.length) && qItem.options?.length) {
        existing.options = qItem.options;
      }
      if (qItem.type === "多選題") {
        existing.type = "多選題";
      }
      registerValMap(existing, folderKey, qItem.valMap);
    } else {
      const record = { ...qItem, warnings: [], valMapsByFolder: new Map() };
      registerValMap(record, folderKey, qItem.valMap);
      batchItems.push(record);
    }
  }

  // 依結果頁所在資料夾尋找專屬無衝突的 valMap
  const resolveValMapForResult = (matchedQuiz, resFolder) => {
    const byFolder = matchedQuiz?.valMapsByFolder;
    if (!byFolder || byFolder.size === 0) return { valMap: null, reason: "missing" };
    if (byFolder.has(resFolder)) {
      const slot = byFolder.get(resFolder);
      if (slot.conflict) return { valMap: null, reason: "conflict" };
      return { valMap: slot.map, reason: "ok" };
    }
    // 僅當全批所有該題測驗頁的 valMap 彼此完全一致且無衝突時，才允許跨目錄共用
    const slots = [...byFolder.values()];
    if (slots.some((s) => s.conflict)) return { valMap: null, reason: "conflict" };
    const first = slots[0].map;
    if (slots.every((s) => isSameValMap(s.map, first))) {
      return { valMap: first, reason: "ok" };
    }
    return { valMap: null, reason: "conflict" };
  };

  // 套用結果頁官方正解，並依專屬 val_map 還原未作答代號
  for (const resItem of resultItems) {
    const resFolder = getSourceFolderKey(resItem.sourceFile);
    const matchedQuiz = batchItems.find((b) => isSameQuestion(b, resItem));
    const resolved = resolveValMapForResult(matchedQuiz, resFolder);
    const valMap = resolved.valMap || {};
    const hasValMap = Boolean(resolved.valMap && Object.keys(valMap).length > 0);
    const letterCodes = extractChoiceLetterCodes(
      resItem.rawAnswers,
      resItem.isFillBlank,
      resItem.isUnanswered,
      matchedQuiz?.options || [],
      valMap
    );

    let finalAnswers = [];
    let warningMsg = "";

    if (letterCodes) {
      if (resolved.reason === "conflict") {
        warningMsg = `多份測驗卷選項洗牌順序不同，無法確定未作答代號（${letterCodes.join(", ")}）對應哪份測驗頁，已依規範留空`;
      } else if (!hasValMap) {
        warningMsg = `未作答代號（${letterCodes.join(", ")}）缺少對應測驗頁 val_map，已依規範留空`;
      } else {
        const missingCodes = letterCodes.filter((code) => !valMap[code]);
        if (missingCodes.length > 0) {
          warningMsg = `代號 ${missingCodes.join(", ")} 無法在測驗頁選項對照表還原，已依規範留空`;
        } else {
          finalAnswers = letterCodes.map((code) => valMap[code]);
        }
      }
    } else if (resItem.isFillBlank && resItem.rawAnswers.length > 1) {
      finalAnswers = [resItem.rawAnswers.join("/")];
    } else {
      finalAnswers = [...resItem.rawAnswers];
    }

    if (matchedQuiz) {
      if (finalAnswers.length > 0) {
        matchedQuiz.answers = finalAnswers;
        if (matchedQuiz.options.length > 0) {
          // 保留測驗頁已知之 checkbox 多選題，即使僅 1 個正解也不降級為單選題
          if (finalAnswers.length > 1 || matchedQuiz.type === "多選題") {
            matchedQuiz.type = "多選題";
          } else {
            matchedQuiz.type = "單選題";
          }
        }
        // 已成功取得有效官方解答，清除先前因未還原代號所留之警告
        matchedQuiz.warnings = matchedQuiz.warnings.filter(
          (w) => !/已依規範留空/.test(w)
        );
      } else if (warningMsg && !matchedQuiz.warnings.includes(warningMsg)) {
        matchedQuiz.warnings.push(warningMsg);
      }
    } else {
      const inferredType = resItem.isFillBlank
        ? "填充題"
        : finalAnswers.length > 1
          ? "多選題"
          : "單選題";
      batchItems.push({
        sourceFile: resItem.sourceFile,
        type: inferredType,
        isArrayProbe: resItem.isArrayProbe,
        question: resItem.question,
        blanks: resItem.blanks,
        options: [],
        answers: finalAnswers,
        valMap: {},
        warnings: warningMsg ? [warningMsg] : []
      });
    }
  }

  // 整理最終資訊提示
  for (const item of batchItems) {
    if ((!item.answers || item.answers.length === 0) && item.warnings.length === 0) {
      item.noOfficialAnswer = true;
    }
  }

  return {
    stats: {
      quizFileCount: quizFiles.length,
      resultFileCount: resultFiles.length,
      ignoredFileCount: ignoredFiles.length,
      ignoredFiles
    },
    items: batchItems
  };
}

// 預覽與既有題庫之差異狀態（唯讀模擬 mergeIncomingQuestions 行為，限同課程並兼顧大小寫敏感選項）
function computeHtmlImportPreview(batchItems, targetCourse, targetChapter) {
  const course = normalizeCourseName(targetCourse);
  const chapter = normalizeChapterName(targetChapter);

  return batchItems.map((item, idx) => {
    const candidate = {
      course,
      chapter,
      type: item.type || detectType(item.question, item.options || [], item.answers || []),
      isArrayProbe: Boolean(item.isArrayProbe),
      question: item.question,
      blanks: item.blanks || "",
      options: item.options || [],
      answers: item.answers || []
    };

    const existing = questions.find(
      (q) => normalizeCourseName(q.course) === course && isSameQuestion(q, candidate, { requireSameCourse: true })
    );
    let status = "new";
    const changeReasons = [];

    if (existing) {
      if (candidate.options.length > 0 && (!existing.options || existing.options.length === 0)) {
        changeReasons.push("補齊選項");
      }
      const caseSens = hasCaseSensitiveOptionCollision([...(existing.options || []), ...candidate.options]);
      if (candidate.answers.length > 0 && !arraysEqual(existing.answers || [], candidate.answers, caseSens)) {
        changeReasons.push(existing.answers?.length > 0 ? "更新答案" : "補齊答案");
      }
      status = changeReasons.length > 0 ? "merge" : "duplicate";
    }

    const hasWarning = Boolean(item.warnings && item.warnings.length > 0);
    return {
      idx,
      item: candidate,
      status,
      changeReasons,
      warnings: item.warnings || [],
      noOfficialAnswer: Boolean(item.noOfficialAnswer),
      hasWarning,
      checked: status !== "duplicate"
    };
  });
}

function updateConfirmHtmlImportButton() {
  const selectedCount = htmlPreviewItems.filter((p) => p.checked).length;
  confirmHtmlImportBtn.textContent = `確認匯入已勾選題目 (${selectedCount} 題)`;
  confirmHtmlImportBtn.disabled = selectedCount === 0;
}

function renderHtmlImportPreview() {
  if (!htmlParsedStats || htmlPreviewItems.length === 0) {
    htmlPreviewSection.hidden = true;
    htmlPreviewList.innerHTML = "";
    updateConfirmHtmlImportButton();
    return;
  }

  htmlPreviewSection.hidden = false;
  const { quizFileCount, resultFileCount, ignoredFileCount } = htmlParsedStats;
  const ignoredNote = ignoredFileCount > 0 ? `・略過無效檔 ${ignoredFileCount} 份` : "";
  htmlFileSummary.textContent = `已讀取：測驗頁 ${quizFileCount} 份、結果頁 ${resultFileCount} 份${ignoredNote}（共解析出 ${htmlPreviewItems.length} 題）`;

  const counts = { new: 0, merge: 0, duplicate: 0, warning: 0 };
  for (const p of htmlPreviewItems) {
    counts[p.status]++;
    if (p.hasWarning) counts.warning++;
  }

  htmlDiffSummary.innerHTML = `
        <span class="html-stat-chip is-new">新增 ${counts.new} 題</span>
        <span class="html-stat-chip is-merge">補齊／更新 ${counts.merge} 題</span>
        <span class="html-stat-chip is-dup">已存在重複 ${counts.duplicate} 題</span>
        ${counts.warning > 0 ? `<span class="html-stat-chip is-warn">⚠️ 警告 ${counts.warning} 題</span>` : ""}
      `;

  const filterVal = htmlPreviewFilter.value;
  const visibleItems = htmlPreviewItems.filter((p) => {
    if (filterVal === "importable") return p.status === "new" || p.status === "merge";
    if (filterVal === "warning") return p.hasWarning;
    return true;
  });

  if (visibleItems.length === 0) {
    htmlPreviewList.innerHTML = `<div class="html-preview-empty">目前篩選條件下無符合項目</div>`;
    updateConfirmHtmlImportButton();
    return;
  }

  htmlPreviewList.innerHTML = visibleItems
    .map((p) => {
      const statusBadge =
        p.status === "new"
          ? `<span class="html-badge is-new">新增</span>`
          : p.status === "merge"
            ? `<span class="html-badge is-merge">${escapeHtml(p.changeReasons.join("＋"))}</span>`
            : `<span class="html-badge is-dup">已存在（重複）</span>`;
      const ansBadge = p.hasWarning
        ? `<span class="html-badge is-warn">⚠️ 代號未還原</span>`
        : p.noOfficialAnswer
          ? `<span class="html-badge is-pending">無官方解答（留空）</span>`
          : "";
      const typeBadge = `<span class="html-badge is-type">${escapeHtml(p.item.type)}</span>`;

      const blanksLine = p.item.blanks ? `<div class="html-preview-meta">填空欄位：${escapeHtml(p.item.blanks)}</div>` : "";
      const optsLine =
        p.item.options.length > 0
          ? `<div class="html-preview-meta">選項 (${p.item.options.length})：${escapeHtml(p.item.options.join(" ｜ "))}</div>`
          : "";
      const ansLine =
        p.item.answers.length > 0
          ? `<div class="html-preview-ans">官方答案：${escapeHtml(p.item.answers.join("、"))}</div>`
          : "";
      const warnLine = p.hasWarning
        ? `<div class="html-preview-warn">${escapeHtml(p.warnings.join("；"))}</div>`
        : "";

      return `
            <label class="html-preview-item ${p.hasWarning ? "has-warning" : ""} ${p.status === "duplicate" ? "is-dup" : ""}">
              <input type="checkbox" class="html-preview-check" data-idx="${p.idx}" ${p.checked ? "checked" : ""} />
              <div class="html-preview-body">
                <div class="html-preview-badges">
                  ${statusBadge}
                  ${typeBadge}
                  ${ansBadge}
                </div>
                <div class="html-preview-question">${escapeHtml(p.item.question)}</div>
                ${blanksLine}
                ${optsLine}
                ${ansLine}
                ${warnLine}
              </div>
            </label>
          `;
    })
    .join("");

  updateConfirmHtmlImportButton();
}

function resetHtmlImportState() {
  htmlPreviewItems = [];
  htmlParsedStats = null;
  htmlParsedBatch = [];
  htmlFilesInput.value = "";
  htmlFolderInput.value = "";
  htmlPreviewFilter.value = "all";
  renderHtmlImportPreview();
}

async function collectHtmlFilesFromDrop(dataTransfer) {
  const items = [...(dataTransfer?.items || [])];
  const files = [];

  // 依 HTML DnD API 規範，必須在任何 await 之前同步擷取所有 webkitGetAsEntry()，否則第 2 筆起會被瀏覽器清空
  const rootEntries =
    items.length > 0 && typeof items[0].webkitGetAsEntry === "function"
      ? items.map((item) => item.webkitGetAsEntry()).filter(Boolean)
      : null;

  async function walkEntry(entry) {
    if (!entry) return;
    if (entry.isFile) {
      const file = await new Promise((resolve) => entry.file(resolve, () => resolve(null)));
      if (file && /\.html?$/i.test(file.name)) {
        if (entry.fullPath) {
          try {
            Object.defineProperty(file, "_dropRelativePath", { value: entry.fullPath, configurable: true });
          } catch {}
        }
        files.push(file);
      }
    } else if (entry.isDirectory) {
      const reader = entry.createReader();
      const readBatch = () =>
        new Promise((resolve) => reader.readEntries(resolve, () => resolve([])));
      let batch = await readBatch();
      while (batch.length > 0) {
        for (const child of batch) {
          await walkEntry(child);
        }
        batch = await readBatch();
      }
    }
  }

  if (rootEntries && rootEntries.length > 0) {
    for (const entry of rootEntries) {
      await walkEntry(entry);
    }
    return files;
  }

  return [...(dataTransfer?.files || [])].filter((f) => /\.html?$/i.test(f.name));
}

async function handleIncomingHtmlFiles(fileList) {
  const htmlFiles = [...fileList].filter((f) => /\.html?$/i.test(f.name));
  if (htmlFiles.length === 0) {
    showToast("未偵測到 .html / .htm 檔案");
    return;
  }

  const fileEntries = await Promise.all(
    htmlFiles.map(async (f) => ({
      name: f._dropRelativePath || f.webkitRelativePath || f.name,
      content: await f.text()
    }))
  );

  const { stats, items } = parseCultivatorHtmlFiles(fileEntries);
  if (items.length === 0) {
    resetHtmlImportState();
    showToast("所選 HTML 內未辨識到「獵妖與修練」題目或結果區塊");
    return;
  }

  htmlParsedStats = stats;
  htmlParsedBatch = items;
  htmlPreviewItems = computeHtmlImportPreview(items, htmlCourse.value, htmlChapter.value);
  renderHtmlImportPreview();
  showToast(`已解析 ${items.length} 題，請確認預覽清單後匯入`);
}

selectHtmlFilesBtn.addEventListener("click", () => htmlFilesInput.click());
selectHtmlFolderBtn.addEventListener("click", () => htmlFolderInput.click());
htmlFilesInput.addEventListener("change", (e) => {
  if (e.target.files?.length) handleIncomingHtmlFiles(e.target.files);
  htmlFilesInput.value = "";
});
htmlFolderInput.addEventListener("change", (e) => {
  if (e.target.files?.length) handleIncomingHtmlFiles(e.target.files);
  htmlFolderInput.value = "";
});

htmlDropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  htmlDropZone.classList.add("is-dragover");
});
htmlDropZone.addEventListener("dragleave", (e) => {
  if (!htmlDropZone.contains(e.relatedTarget)) {
    htmlDropZone.classList.remove("is-dragover");
  }
});
htmlDropZone.addEventListener("drop", async (e) => {
  e.preventDefault();
  htmlDropZone.classList.remove("is-dragover");
  const files = await collectHtmlFilesFromDrop(e.dataTransfer);
  handleIncomingHtmlFiles(files);
});

[htmlCourse, htmlChapter].forEach((input) => {
  input.addEventListener("input", () => {
    if (htmlParsedBatch.length === 0) return;
    const checkedMap = new Map(htmlPreviewItems.map((p) => [p.idx, p.checked]));
    htmlPreviewItems = computeHtmlImportPreview(htmlParsedBatch, htmlCourse.value, htmlChapter.value);
    htmlPreviewItems.forEach((p) => {
      if (checkedMap.has(p.idx)) p.checked = checkedMap.get(p.idx);
    });
    renderHtmlImportPreview();
  });
});

htmlPreviewFilter.addEventListener("change", renderHtmlImportPreview);
htmlPreviewList.addEventListener("change", (e) => {
  const cb = e.target.closest(".html-preview-check");
  if (!cb) return;
  const idx = Number(cb.dataset.idx);
  const target = htmlPreviewItems.find((p) => p.idx === idx);
  if (target) {
    target.checked = cb.checked;
    updateConfirmHtmlImportButton();
  }
});

htmlSelectImportableBtn.addEventListener("click", () => {
  htmlPreviewItems.forEach((p) => {
    p.checked = p.status !== "duplicate";
  });
  renderHtmlImportPreview();
});
htmlDeselectAllBtn.addEventListener("click", () => {
  htmlPreviewItems.forEach((p) => {
    p.checked = false;
  });
  renderHtmlImportPreview();
});
clearHtmlImportBtn.addEventListener("click", () => {
  resetHtmlImportState();
  showToast("已清空 HTML 匯入清單");
});

confirmHtmlImportBtn.addEventListener("click", () => {
  const selected = htmlPreviewItems.filter((p) => p.checked).map((p) => p.item);
  if (selected.length === 0) return;
  const targetCourse = normalizeCourseName(htmlCourse.value);
  const targetChapter = normalizeChapterName(htmlChapter.value);
  const tagged = selected.map((item) => ({ ...item, course: targetCourse, chapter: targetChapter }));
  const { added, merged, skipped } = mergeIncomingQuestions(tagged);
  const note = followImportedCourses([targetCourse]);
  resetHtmlImportState();
  manageDialog.close();
  showToast(`HTML 匯入完成！新增 ${added} 題、合併 ${merged} 題、略過 ${skipped} 題重複${note}`);
});

// =========================================================================
// HTML / 純文字批次查題（逐題對照官方解答＋反查本卷選項代號）
// =========================================================================
let batchLookupResults = [];
let batchLookupSourceItems = [];
let batchLookupSourceLabel = "";
const batchLookupExpandedIndices = new Set();
let batchLookupInputExpanded = false;

function mapAnswersToExamLetters(examOptions = [], officialAnswers = []) {
  if (!examOptions.length || !officialAnswers.length) return [];
  const letters = ["A", "B", "C", "D", "E", "F"];
  const caseSensitive = hasCaseSensitiveOptionCollision(examOptions);
  const compactAnsSet = caseSensitive
    ? null
    : new Set(officialAnswers.map((a) => toCompactSearchText(a)).filter(Boolean));
  const matchedLetters = [];
  examOptions.forEach((opt, idx) => {
    const matched =
      isOptionMatchedByAnswers(opt, officialAnswers, examOptions) ||
      (!caseSensitive && compactAnsSet?.has(toCompactSearchText(opt)));
    if (matched) {
      matchedLetters.push(letters[idx] || String(idx + 1));
    }
  });
  return matchedLetters;
}

function buildBatchLookupIndex(courseName = currentCourse) {
  const coursePool = [];
  const exactKeyMap = new Map();
  for (const q of questions) {
    if (normalizeCourseName(q.course) !== courseName) continue;
    coursePool.push(q);
    const nk = normalizeQuestionKey(q);
    if (!nk) continue;
    if (!exactKeyMap.has(nk)) exactKeyMap.set(nk, []);
    exactKeyMap.get(nk).push(q);
  }
  return { coursePool, exactKeyMap };
}

function lookupSingleExamQuestion(examItem, index, lookupCtx = null) {
  const { coursePool, exactKeyMap } = lookupCtx || buildBatchLookupIndex(currentCourse);
  const itemKey = normalizeQuestionKey(examItem);
  const exactCandidates = itemKey ? exactKeyMap.get(itemKey) : null;
  let exact = exactCandidates ? exactCandidates.find((q) => isSameQuestion(q, examItem)) : null;
  if (!exact) {
    exact = coursePool.find((q) => isSameQuestion(q, examItem)) || null;
  }
  let matched = exact || null;
  let status = "";
  let score = exact ? 100 : 0;

  let matchKind = exact ? "exact" : "missing";
  if (exact) {
    status = exact.answers && exact.answers.length > 0 ? "exact" : "pending";
  } else {
    const queryText = [
      examItem.question || "",
      examItem.blanks || "",
      ...(examItem.options || [])
    ]
      .filter(Boolean)
      .join("\n");
    const preparedQuery = prepareOcrQueryFeatures(queryText);
    let best = null;
    let bestScore = 0;
    for (const q of coursePool) {
      const s = scoreOcrMatch(preparedQuery, q);
      if (s > bestScore) {
        bestScore = s;
        best = q;
      }
    }
    score = bestScore;
    if (best && bestScore >= 55) {
      matched = best;
      matchKind = "similar";
      status = best.answers && best.answers.length > 0 ? "similar" : "pending";
    } else {
      matched = null;
      matchKind = "missing";
      status = "missing";
    }
  }

  const officialAnswers = matched ? compactFillAnswers(matched) : [];
  const examLetters = mapAnswersToExamLetters(examItem.options || [], officialAnswers);
  return {
    index,
    examItem,
    matched,
    status,
    matchKind,
    score,
    officialAnswers,
    examLetters
  };
}

function formatSingleLookupCopyText(entry) {
  if (!entry.officialAnswers.length) return "（尚未收錄解答）";
  if (entry.examLetters.length > 0) {
    return `${entry.examLetters.join("、")}（${entry.officialAnswers.join(" / ")}）`;
  }
  return entry.officialAnswers.join(" / ");
}

function formatSingleLookupCodeOnly(entry) {
  if (!entry.officialAnswers.length) {
    return entry.status === "pending" ? "（待補答案）" : "（未收錄）";
  }
  if (entry.examLetters.length > 0) {
    return entry.examLetters.join("、");
  }
  return entry.officialAnswers.join(" / ");
}

function syncBatchLookupLayout() {
  const hasResults = batchLookupResults.length > 0;
  batchLookupDialog?.classList.toggle("has-results", hasResults);
  if (batchLookupInputPanel) {
    batchLookupInputPanel.hidden = hasResults && !batchLookupInputExpanded;
  }
  if (toggleBatchInputBtn) {
    toggleBatchInputBtn.textContent = batchLookupInputExpanded ? "收合匯入區" : "＋ 重新匯入";
  }
}

function getVisibleBatchLookupResults() {
  const filterVal = batchLookupFilter?.value || "all";
  const rawSearch = batchLookupSearchInput?.value.trim() || "";
  const hashMatch = rawSearch.match(/^#(\d+)$/);
  const exactNum = hashMatch ? Number(hashMatch[1]) : null;
  const searchTerms =
    exactNum === null && rawSearch
      ? rawSearch
          .split(/\s+/)
          .map((t) => normalizeSearchText(t))
          .filter(Boolean)
      : [];

  return batchLookupResults.filter((r) => {
    if (filterVal === "matched" && r.status !== "exact" && r.status !== "similar") return false;
    if (filterVal === "unmatched" && r.status !== "missing" && r.status !== "pending") return false;
    if (exactNum !== null) return r.index + 1 === exactNum;
    if (searchTerms.length > 0) {
      const hay = normalizeSearchText(
        [
          String(r.index + 1),
          `#${r.index + 1}`,
          r.examItem.question || "",
          r.examItem.blanks || "",
          ...(r.examItem.options || []),
          ...(r.officialAnswers || []),
          ...(r.examLetters || [])
        ].join(" ")
      );
      if (!searchTerms.every((term) => hay.includes(term))) return false;
    }
    return true;
  });
}

function syncBatchExpandAllButton(visible = getVisibleBatchLookupResults()) {
  if (!toggleBatchExpandAllBtn) return;
  const allExpanded =
    visible.length > 0 && visible.every((r) => batchLookupExpandedIndices.has(r.index));
  toggleBatchExpandAllBtn.textContent = allExpanded ? "全部收合" : "展開全部";
  toggleBatchExpandAllBtn.disabled = visible.length === 0;
}

function renderBatchLookupResults() {
  if (!batchLookupResultSection) return;
  if (batchLookupResults.length === 0) {
    batchLookupResultSection.hidden = true;
    batchLookupList.innerHTML = "";
    syncBatchLookupLayout();
    return;
  }

  batchLookupResultSection.hidden = false;
  syncBatchLookupLayout();
  const counts = { exact: 0, similar: 0, pending: 0, missing: 0 };
  for (const r of batchLookupResults) counts[r.status]++;

  batchLookupStats.innerHTML = `
        <span class="html-stat-chip is-dup">${escapeHtml(batchLookupSourceLabel || "批次查題")}：共 ${batchLookupResults.length} 題</span>
        <span class="html-stat-chip is-new">精準命中 ${counts.exact} 題</span>
        ${counts.similar > 0 ? `<span class="html-stat-chip is-merge">相似匹配 ${counts.similar} 題</span>` : ""}
        ${counts.pending > 0 ? `<span class="html-stat-chip is-warn">待補答案 ${counts.pending} 題</span>` : ""}
        ${counts.missing > 0 ? `<span class="html-stat-chip is-warn">未收錄 ${counts.missing} 題</span>` : ""}
      `;

  if (importMissingLookupBtn) {
    importMissingLookupBtn.hidden = counts.missing === 0;
    if (counts.missing > 0) {
      importMissingLookupBtn.textContent = `＋ 收錄未命中新題 (${counts.missing} 題，答案留空)`;
    }
  }

  const visible = getVisibleBatchLookupResults();
  syncBatchExpandAllButton(visible);

  if (visible.length === 0) {
    batchLookupList.innerHTML = `<div class="html-preview-empty">目前篩選條件下無符合題目</div>`;
    return;
  }

  const optionLetters = ["A", "B", "C", "D", "E", "F"];
  batchLookupList.innerHTML = visible
    .map((r) => {
      const isExpanded = batchLookupExpandedIndices.has(r.index);
      const compactQuestion = String(r.examItem.question || "")
        .replace(/\s+/g, " ")
        .trim();
      const isSimilarMatch = r.status === "similar" || r.matchKind === "similar";
      const inlineStatusTag =
        r.status === "similar"
          ? `<span class="lookup-status-tag is-similar">相似 ${r.score}%</span>`
          : r.status === "pending"
            ? `<span class="lookup-status-tag is-pending">${isSimilarMatch ? `相似 ${r.score}% · 待補` : "待補"}</span>`
            : r.status === "missing"
              ? `<span class="lookup-status-tag is-missing">未收錄</span>`
              : "";

      let answerInlineHtml = "";
      if (r.officialAnswers.length > 0) {
        const letterPillHtml =
          r.examLetters.length > 0
            ? `<span class="lookup-letter-pill">選 ${escapeHtml(r.examLetters.join("、"))}</span>`
            : "";
        answerInlineHtml = `
              ${letterPillHtml}
              <span class="lookup-answer-text">${escapeHtml(r.officialAnswers.join(" / "))}</span>
            `;
      } else if (r.status === "pending") {
        answerInlineHtml = `<span class="lookup-empty-inline is-pending">待補答案（題庫 #${r.matched.id}）</span>`;
      } else {
        answerInlineHtml = `<span class="lookup-empty-inline is-missing">尚未收錄</span>`;
      }

      const copyBtnHtml =
        r.officialAnswers.length > 0
          ? `<button class="copy-btn copy-btn-sm" type="button" data-action="copy-lookup-one" data-idx="${r.index}">複製</button>`
          : "";

      const detailStatusBadge =
        r.status === "exact"
          ? `<span class="html-badge is-new">精準命中</span>`
          : r.status === "similar"
            ? `<span class="html-badge is-merge">相似匹配 ${r.score}%</span>`
            : r.status === "pending"
              ? `<span class="html-badge is-pending">${isSimilarMatch ? `相似匹配 ${r.score}%（待補答案）` : "題庫待補答案"}</span>`
              : `<span class="html-badge is-warn">未收錄</span>`;
      const detailTypeBadge = `<span class="html-badge is-type">${escapeHtml(r.examItem.type || "單選題")}</span>`;
      const detailIdHtml = r.matched ? `<span class="card-breadcrumb">題庫 #${r.matched.id}</span>` : "";
      const blanksHtml = r.examItem.blanks
        ? `<div class="html-preview-meta">填空欄位：${escapeHtml(r.examItem.blanks)}</div>`
        : "";
      const examOptions = Array.isArray(r.examItem.options) ? r.examItem.options : [];
      const letterSet = new Set(r.examLetters || []);
      const optionsHtml =
        examOptions.length > 0
          ? `
                <div class="lookup-detail-options">
                  ${examOptions
                .map((opt, optIdx) => {
                  const letter = optionLetters[optIdx] || String(optIdx + 1);
                  const isCorrectOpt = letterSet.has(letter);
                  return `
                    <div class="lookup-detail-opt${isCorrectOpt ? " is-correct" : ""}">
                      <span class="lookup-detail-opt-letter">${escapeHtml(letter)}.</span>
                      <span>${escapeHtml(opt)}</span>
                    </div>
                  `;
                })
                .join("")}
                </div>
              `
          : "";
      const similarRefHtml =
        isSimilarMatch && r.matched
          ? `<div class="lookup-similar-ref">比對到題庫 #${r.matched.id}：${escapeHtml(String(r.matched.question || ""))}</div>`
          : "";
      const detailActionsHtml = r.matched
        ? `
              <div class="lookup-detail-actions">
                <button class="btn btn-sm" type="button" data-action="locate-lookup-one" data-id="${r.matched.id}">🔍 主頁定位</button>
                <button class="btn btn-sm admin-only-action" type="button" data-action="edit-lookup-one" data-id="${r.matched.id}">✏️ 編輯題庫原題</button>
                ${
              isSimilarMatch
                ? `<button class="btn btn-sm btn-primary admin-only-action" type="button" data-action="apply-lookup-stem" data-idx="${r.index}">🔄 套用本卷題幹</button>`
                : ""
            }
              </div>
            `
        : "";

      return `
            <article class="batch-lookup-row is-${r.status}${isExpanded ? " is-expanded" : ""}" data-idx="${r.index}">
              <div class="batch-lookup-row-main" role="button" tabindex="0" aria-expanded="${isExpanded}">
                <span class="lookup-col-num">
                  <span class="lookup-dot is-${r.status}" aria-hidden="true"></span>
                  <span>#${r.index + 1}</span>
                </span>
                <div class="lookup-col-question">
                  ${inlineStatusTag}
                  <span class="lookup-q-text" title="${escapeHtml(compactQuestion)}">${escapeHtml(compactQuestion)}</span>
                </div>
                <div class="lookup-col-answer">
                  ${answerInlineHtml}
                </div>
                <div class="lookup-col-actions">
                  ${copyBtnHtml}
                  <span class="lookup-chevron" aria-hidden="true">▾</span>
                </div>
              </div>
              <div class="batch-lookup-row-detail"${isExpanded ? "" : " hidden"}>
                <div class="lookup-detail-head">
                  <div class="lookup-detail-meta">
                    ${detailStatusBadge}
                    ${detailTypeBadge}
                    ${detailIdHtml}
                  </div>
                  ${detailActionsHtml}
                </div>
                <div class="lookup-detail-question">${escapeHtml(r.examItem.question)}</div>
                ${blanksHtml}
                ${optionsHtml}
                ${similarRefHtml}
              </div>
            </article>
          `;
    })
    .join("");
}

function executeBatchLookupOnItems(items, label) {
  if (batchLookupTitle) {
    batchLookupTitle.textContent = `📋 HTML 批次查題（${currentCourse}）`;
  }
  batchLookupSourceItems = items;
  batchLookupSourceLabel = label;
  batchLookupExpandedIndices.clear();
  batchLookupInputExpanded = false;
  if (batchLookupFilter) batchLookupFilter.value = "all";
  if (batchLookupSearchInput) batchLookupSearchInput.value = "";
  const lookupCtx = buildBatchLookupIndex(currentCourse);
  batchLookupResults = items.map((item, idx) => lookupSingleExamQuestion(item, idx, lookupCtx));
  renderBatchLookupResults();
}

function refreshBatchLookupPreservingExpanded() {
  if (!batchLookupSourceItems.length) return;
  const lookupCtx = buildBatchLookupIndex(currentCourse);
  batchLookupResults = batchLookupSourceItems.map((item, idx) => lookupSingleExamQuestion(item, idx, lookupCtx));
  renderBatchLookupResults();
}

async function runHtmlBatchLookup(fileList) {
  const htmlFiles = [...(fileList || [])].filter((f) => /\.html?$/i.test(f.name));
  if (htmlFiles.length === 0) {
    showToast("請選擇測驗 .html / .htm 檔案");
    return;
  }

  const parser = new DOMParser();
  const parsedAll = [];
  const names = [];
  for (const file of htmlFiles) {
    const content = await file.text();
    const doc = parser.parseFromString(content, "text/html");
    const items = parseQuizPageDoc(doc, file.name);
    if (items.length > 0) {
      parsedAll.push(...items);
      names.push(file.name);
    }
  }

  if (parsedAll.length === 0) {
    showToast("未在所選 HTML 檔中偵測到「獵妖與修練」測驗題目區塊");
    return;
  }

  const label = names.length === 1 ? names[0] : `${names.length} 份 HTML`;
  executeBatchLookupOnItems(parsedAll, label);
  showToast(`已解析 ${parsedAll.length} 題並完成對照`);
}

function parseFallbackTextLookupItems(rawText) {
  const parsedOpts = parseOptionsFormat(rawText);
  if (parsedOpts.length > 0) return parsedOpts;

  const text = cleanNoiseLines(rawText).trim();
  if (!text) return [];
  const chunks = text
    .split(/\n(?=(?:妖獸\s*\d+|Beast\s*\d+|\d+\s*[.、．)]))/i)
    .map((c) => c.trim())
    .filter(Boolean);
  const list = chunks.length > 1 ? chunks : text.split(/\n{2,}/).map((c) => c.trim()).filter(Boolean);
  return list
    .map((chunk) => {
      const cleaned = extractBlanksAndCleanQuestion(cleanQuestionTitle(chunk));
      if (!cleaned.question) return null;
      return {
        type: detectType(cleaned.question, [], []),
        isArrayProbe: Boolean(cleaned.blanks),
        question: cleaned.question,
        blanks: cleaned.blanks,
        options: [],
        answers: []
      };
    })
    .filter(Boolean);
}

function resetBatchLookupState() {
  batchLookupResults = [];
  batchLookupSourceItems = [];
  batchLookupSourceLabel = "";
  batchLookupExpandedIndices.clear();
  batchLookupInputExpanded = false;
  batchLookupFileInput.value = "";
  batchLookupTextarea.value = "";
  batchLookupFilter.value = "all";
  if (batchLookupSearchInput) batchLookupSearchInput.value = "";
  renderBatchLookupResults();
}

// 單題新增／編輯送出
singleForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = singleQuestion.value.trim();
  if (!q) return;

  const isEditing = editingId !== null;
  if (isEditing && !document.body.classList.contains("is-admin-logged-in")) {
    showToast("請先登入管理權限後再儲存修改");
    return;
  }

  const nextType = QUIZ_TYPE_VALUES.has(singleType.value) ? singleType.value : "單選題";
  const rawOpts = singleOptions.value
    .split("\n")
    .map(stripOptionPrefix)
    .filter(Boolean);
  const opts = nextType === "填充題" ? [] : rawOpts;

  const optNormSet = new Set(opts.map((o) => normalizeExactCompareToken(o)));
  const rawAns = singleAnswers.value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((line) => {
      if (opts.length > 0 && !optNormSet.has(normalizeExactCompareToken(line))) {
        const stripped = stripOptionPrefix(line);
        if (stripped && optNormSet.has(normalizeExactCompareToken(stripped))) {
          return stripped;
        }
      }
      return line;
    });

  if (nextType === "單選題" && rawAns.length > 1) {
    showToast("單選題最多只能填寫 1 個正確答案；若有多個答案請改選「多選題」");
    singleAnswers.focus();
    return;
  }

  const targetCourse = normalizeCourseName(singleCourse.value);
  const targetChapter = normalizeChapterName(singleChapter.value);
  const compactedAns = compactFillAnswers({ type: nextType, answers: rawAns });
  const preserveBatchLookup = Boolean(batchLookupDialog?.open && batchLookupSourceItems.length > 0);

  if (isEditing) {
    const target = questions.find((item) => item.id === editingId);
    if (!target) {
      showToast("原題已不存在或已被雲端移除，請重新確認");
      editingId = null;
      editingItemKey = null;
      manageDialog.close();
      return;
    }
    const oldCourse = normalizeCourseName(target.course);
    const oldKey = getQuestionStableKey(target);

    target.course = targetCourse;
    target.chapter = targetChapter;
    target.type = nextType;
    target.question = q;
    target.options = opts;
    target.answers = compactedAns;
    invalidateSearchTextCache(target);

    const newKey = getQuestionStableKey(target);
    migrateQuestionUserMarks(oldCourse, oldKey, targetCourse, newKey);

    questionsRevision++;
    quizState.optionOrderMap.delete(target.id);
    quizState.userAnswers.delete(target.id);
    quizState.results.delete(target.id);
    quizState.revealedIds.delete(target.id);

    saveQuestions();
    render();
    const note = followImportedCourses([targetCourse], { preserveBatchLookup });
    if (preserveBatchLookup) {
      refreshBatchLookupPreservingExpanded();
    }
    const fillClearNote = nextType === "填充題" && rawOpts.length > 0 ? "（已自動清空填充題多餘選項）" : "";
    showToast(`已更新第 ${editingId} 題${fillClearNote}${note}`);
  } else {
    const { added, merged, skipped } = mergeIncomingQuestions([
      { course: targetCourse, chapter: targetChapter, type: nextType, question: q, options: opts, answers: compactedAns }
    ]);
    const note = followImportedCourses([targetCourse], { preserveBatchLookup });
    if (preserveBatchLookup) {
      refreshBatchLookupPreservingExpanded();
    }
    showToast(
      skipped > 0
        ? `題庫中已有完全相同的題目，已自動略過${note}`
        : merged > 0
          ? `偵測到相同題目，已自動合併更新${note}`
          : `已新增 ${added} 題${note}`
    );
  }

  editingId = null;
  editingItemKey = null;
  singleForm.reset();
  manageDialog.close();
});

resetSingleBtn.addEventListener("click", () => {
  editingId = null;
  editingItemKey = null;
  manageDialogTitle.textContent = "新增／匯入題目";
  singleForm.reset();
});

// 一鍵掃描並清理重複題目
dedupeBankBtn.addEventListener("click", () => {
  const removed = deduplicateExistingBank();
  manageDialog.close();
  showToast(
    removed > 0
      ? `查重完成！已合併並清理 ${removed} 題重複題目`
      : "查重完成！目前題庫沒有重複題目 ✓"
  );
});

function formatSyncTime(ts) {
  if (!ts) return "尚未同步";
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return "尚未同步";
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function renderBackupStatusCard() {
  if (!backupStatusCard) return;
  const isAdmin = document.body.classList.contains("is-admin-logged-in");
  const localCount = questions.length;
  const defaultCount = defaultQuestionsLoaded ? DEFAULT_QUESTIONS.length : DEFAULT_EXPECTED_COUNT;
  const { connected, error, cloudEmpty, cloudQuestionCount, cloudChapterCount, lastSyncedAt, userEmail } =
    cloudSyncStatus;

  let syncBadgeHtml = "";
  let cloudSummaryText = "";
  if (error || !connected) {
    syncBadgeHtml = `<span class="backup-status-pill is-muted">僅本機模式（未連線雲端）</span>`;
    cloudSummaryText = "未連線";
  } else if (cloudEmpty) {
    syncBadgeHtml = `<span class="backup-status-pill is-warn">雲端尚無資料</span>`;
    cloudSummaryText = "0 題（空集合）";
  } else if (localCount === cloudQuestionCount) {
    syncBadgeHtml = `<span class="backup-status-pill is-ok">本機與雲端題數一致 ✓</span>`;
    cloudSummaryText = `${cloudQuestionCount} 題（${cloudChapterCount} 章）`;
  } else {
    syncBadgeHtml = `<span class="backup-status-pill is-warn">本機與雲端題數不同（差異 ${localCount - cloudQuestionCount > 0 ? `+${localCount - cloudQuestionCount}` : localCount - cloudQuestionCount} 題）</span>`;
    cloudSummaryText = `${cloudQuestionCount} 題（${cloudChapterCount} 章）`;
  }

  const authNote = isAdmin
    ? `已驗證管理權限${userEmail ? `（${escapeHtml(userEmail)}）` : ""}`
    : "未登入管理權限（已鎖定還原與章節異動）";

  backupStatusCard.innerHTML = `
        <div class="backup-status-top">
          <strong>同步與題庫狀態</strong>
          ${syncBadgeHtml}
        </div>
        <div class="backup-status-grid">
          <div class="backup-status-item"><span>本機題庫</span><strong>${localCount} 題</strong></div>
          <div class="backup-status-item"><span>預設題庫</span><strong>${defaultCount} 題</strong></div>
          <div class="backup-status-item"><span>雲端題庫</span><strong>${escapeHtml(cloudSummaryText)}</strong></div>
          <div class="backup-status-item"><span>上次雲端同步</span><strong>${escapeHtml(formatSyncTime(lastSyncedAt))}</strong></div>
        </div>
        <div class="backup-status-auth ${isAdmin ? "is-admin" : ""}">${authNote}</div>
      `;
}

function renderChapterManagerList() {
  if (!chapterManagerList) return;
  const groups = new Map();
  for (const item of questions) {
    const c = normalizeCourseName(item.course);
    if (c !== currentCourse) continue;
    const ch = normalizeChapterName(item.chapter);
    const key = `${c}::${ch}`;
    if (!groups.has(key)) {
      groups.set(key, { course: c, chapter: ch, count: 0 });
    }
    groups.get(key).count++;
  }

  if (groups.size === 0) {
    chapterManagerList.innerHTML = `<div class="chapter-manager-empty">目前「${escapeHtml(currentCourse)}」沒有任何章節</div>`;
    return;
  }

  chapterManagerList.innerHTML = [...groups.values()]
    .map(
      (g) => `
            <div class="chapter-manager-item">
              <div class="chapter-manager-info">
                <span class="chapter-manager-name">${escapeHtml(g.course)} › ${escapeHtml(g.chapter)}</span>
                <span class="chapter-manager-count">${g.count} 題</span>
              </div>
              <div class="chapter-manager-actions">
                <button
                  class="btn btn-sm admin-only-action"
                  type="button"
                  data-action="rename-chapter"
                  data-course="${escapeHtml(g.course)}"
                  data-chapter="${escapeHtml(g.chapter)}"
                >✎ 改名／合併</button>
                <button
                  class="btn btn-sm btn-danger admin-only-action"
                  type="button"
                  data-action="delete-chapter"
                  data-course="${escapeHtml(g.course)}"
                  data-chapter="${escapeHtml(g.chapter)}"
                >🗑 刪除整章</button>
              </div>
            </div>
          `
    )
    .join("");
}

// 備份／匯入 JSON／還原預設
exportJsonBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(questions, null, 2)], {
    type: "application/json;charset=utf-8"
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const dateStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  a.href = url;
  a.download = `course-quiz-bank-${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("已匯出題庫 JSON");
});

importJsonBtn.addEventListener("click", () => importJsonFile.click());
importJsonFile.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      const { added, merged, skipped, rejected } = mergeIncomingQuestions(data);
      renderBackupStatusCard();
      renderChapterManagerList();
      manageDialog.close();
      const rejNote = rejected > 0 ? `，略過 ${rejected} 筆格式無效項目` : "";
      showToast(`JSON 匯入完成：新增 ${added} 題、合併 ${merged} 題、略過 ${skipped} 題重複${rejNote}`);
    } catch (err) {
      showToast(err?.message || "JSON 格式錯誤，無法匯入");
    }
    importJsonFile.value = "";
  };
  reader.readAsText(file, "utf-8");
});

function openSingleEditModal(id) {
  if (!document.body.classList.contains("is-admin-logged-in")) {
    showToast("請先登入管理權限後再編輯題目");
    return;
  }
  const item = questions.find((q) => q.id === id);
  if (!item) return;
  editingId = id;
  editingItemKey = `${normalizeCourseName(item.course)}\u0000${getQuestionStableKey(item)}`;
  manageDialogTitle.textContent = `編輯第 ${id} 題`;
  singleCourse.value = normalizeCourseName(item.course);
  singleChapter.value = normalizeChapterName(item.chapter);
  singleType.value = item.type || "單選題";
  singleQuestion.value = item.question || "";
  singleOptions.value = (item.options || []).join("\n");
  singleAnswers.value = (item.answers || []).join("\n");
  switchTab("single");
  if (!manageDialog.open) manageDialog.showModal();
}

async function performRestoreDefaultQuestions() {
  if (!document.body.classList.contains("is-admin-logged-in")) {
    showToast("請先登入管理權限後再執行還原");
    return false;
  }
  if (!defaultQuestionsLoaded) {
    showToast("正在載入預設題庫...");
    try {
      await ensureDefaultQuestionsLoaded();
    } catch {
      showToast("載入預設題庫失敗，請檢查網路連線後重試");
      return false;
    }
  }
  const ok = window.confirm(
    `確定要將題庫還原為預設 ${DEFAULT_QUESTIONS.length} 題嗎？\n\n目前本機共有 ${questions.length} 題，此操作將覆寫現有題庫並同步覆寫 Firebase 雲端資料庫，無法復原！`
  );
  if (!ok) return false;
  questions = structuredClone(DEFAULT_QUESTIONS);
  questionsRevision++;
  if (isQuizMode) {
    resetQuizSessionState({ keepOverride: false, restartTimer: false });
  }
  try {
    localStorage.setItem(DEFAULT_SYNC_KEY, DEFAULT_SYNC_VERSION);
    localStorage.setItem(DEFAULT_SYNC_DISMISSED_KEY, DEFAULT_SYNC_VERSION);
  } catch {}
  saveQuestions();
  render();
  renderBackupStatusCard();
  renderChapterManagerList();
  if (manageDialog.open) manageDialog.close();
  showToast(`已還原為預設 ${DEFAULT_QUESTIONS.length} 題`);
  return true;
}

restoreDefaultBtn.textContent = `還原預設 ${DEFAULT_EXPECTED_COUNT} 題`;
restoreDefaultBtn.addEventListener("click", () => {
  performRestoreDefaultQuestions();
});

chapterManagerList?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  if (!document.body.classList.contains("is-admin-logged-in")) {
    showToast("請先登入管理權限後再管理章節");
    return;
  }
  const action = btn.dataset.action;
  const oldCourse = btn.dataset.course || "";
  const oldChapter = btn.dataset.chapter || "";
  const targets = questions.filter(
    (q) => normalizeCourseName(q.course) === oldCourse && normalizeChapterName(q.chapter) === oldChapter
  );
  if (targets.length === 0) return;

  if (action === "rename-chapter") {
    const inputCourse = window.prompt(`請輸入「${oldCourse} › ${oldChapter}」的新課程名稱：`, oldCourse);
    if (inputCourse === null) return;
    const inputChapter = window.prompt(`請輸入「${oldCourse} › ${oldChapter}」的新章節名稱：`, oldChapter);
    if (inputChapter === null) return;

    const nextCourse = normalizeCourseName(inputCourse);
    const nextChapter = normalizeChapterName(inputChapter);
    if (nextCourse === oldCourse && nextChapter === oldChapter) return;

    const targetExists = questions.some(
      (q) =>
        normalizeCourseName(q.course) === nextCourse &&
        normalizeChapterName(q.chapter) === nextChapter &&
        (oldCourse !== nextCourse || oldChapter !== nextChapter)
    );
    const confirmMsg = targetExists
      ? `目標「${nextCourse} › ${nextChapter}」已存在，是否將「${oldCourse} › ${oldChapter}」共 ${targets.length} 題合併過去並自動查重？\n（將同步更新 Firebase 雲端資料）`
      : `確定要將「${oldCourse} › ${oldChapter}」（${targets.length} 題）改名為「${nextCourse} › ${nextChapter}」嗎？\n（將同步更新 Firebase 雲端資料）`;
    if (!window.confirm(confirmMsg)) return;

    for (const item of targets) {
      const oldKey = getQuestionStableKey(item);
      item.course = nextCourse;
      item.chapter = nextChapter;
      invalidateSearchTextCache(item);
      if (nextCourse !== oldCourse) {
        migrateQuestionUserMarks(oldCourse, oldKey, nextCourse, getQuestionStableKey(item));
      }
    }
    let removed = 0;
    if (targetExists) {
      const seenInTarget = [];
      const kept = [];
      for (const item of questions) {
        const inTarget =
          normalizeCourseName(item.course) === nextCourse &&
          normalizeChapterName(item.chapter) === nextChapter;
        if (!inTarget) {
          kept.push(item);
          continue;
        }
        const dup = seenInTarget.find((u) => isSameQuestion(u, item, { requireSameCourse: true }));
        if (dup) {
          let dupChanged = false;
          if ((!dup.options || !dup.options.length) && item.options?.length) {
            dup.options = item.options;
            dupChanged = true;
          }
          if ((!dup.answers || !dup.answers.length) && item.answers?.length) {
            dup.answers = item.answers;
            dupChanged = true;
          }
          if (!dup.image && item.image) {
            dup.image = item.image;
            dupChanged = true;
          }
          if (dupChanged) invalidateSearchTextCache(dup);
          removed++;
        } else {
          seenInTarget.push(item);
          kept.push(item);
        }
      }
      if (removed > 0) questions = kept;
    }
    reindexQuestions();
    questionsRevision++;
    saveQuestions();
    if (currentCourse === oldCourse && selectedChapters.has(oldChapter)) {
      if (nextCourse !== oldCourse) {
        currentCourse = nextCourse;
        selectedChapters.clear();
        selectedChapters.add(nextChapter);
        resetQuizSessionState({ keepOverride: false, restartTimer: isQuizMode });
        if (typeof cancelActiveOcrRun === "function") cancelActiveOcrRun();
        ocrScoreMap = null;
        ocrHighlightTerms = [];
        ocrScoreSeq++;
        if (batchLookupResults.length > 0) resetBatchLookupState();
        try {
          localStorage.setItem(COURSE_KEY, nextCourse);
        } catch {}
        syncCourseUrlParam(nextCourse);
        bindCourseScopedSets();
      } else {
        selectedChapters.delete(oldChapter);
        selectedChapters.add(nextChapter);
      }
      syncFilterPillsUI();
    } else if (nextCourse !== oldCourse && currentCourse === oldCourse) {
      const remainingInOld = questions.some((q) => normalizeCourseName(q.course) === oldCourse);
      if (!remainingInOld) {
        setCurrentCourse(nextCourse, { skipRender: true });
      }
      syncFilterPillsUI();
    }
    render();
    renderBackupStatusCard();
    renderChapterManagerList();
    showToast(
      targetExists
        ? `已合併至「${nextCourse} › ${nextChapter}」${removed > 0 ? `（清理 ${removed} 題重複）` : ""}`
        : `已更名為「${nextCourse} › ${nextChapter}」`
    );
  } else if (action === "delete-chapter") {
    const ok = window.confirm(
      `確定要刪除「${oldCourse} › ${oldChapter}」全部 ${targets.length} 題嗎？\n\n此操作將同步刪除 Firebase 雲端對應資料，無法復原！`
    );
    if (!ok) return;

    questions = questions.filter(
      (q) => !(normalizeCourseName(q.course) === oldCourse && normalizeChapterName(q.chapter) === oldChapter)
    );
    if (selectedChapters.has(oldChapter) && (currentCourse === "all" || currentCourse === oldCourse)) {
      selectedChapters.delete(oldChapter);
    }
    reindexQuestions();
    questionsRevision++;
    if (isQuizMode) {
      resetQuizSessionState({ keepOverride: false, restartTimer: false });
    }
    const availableCourses = getAllCourses();
    if (currentCourse !== "all" && !availableCourses.includes(currentCourse)) {
      setCurrentCourse(availableCourses[0], { skipRender: true });
    }
    syncFilterPillsUI();
    saveQuestions();
    render();
    renderBackupStatusCard();
    renderChapterManagerList();
    showToast(`已刪除「${oldCourse} › ${oldChapter}」（${targets.length} 題）`);
  }
});
