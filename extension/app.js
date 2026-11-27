const DEFAULT_SETTINGS = {
  engine: "local",
  serverUrl: "http://127.0.0.1:8765/ocr",
  scale: 2,
  ocrSpaceApiKey: "",
  ocrSpaceLang: "cht"
};

const statusBadge = document.getElementById("statusBadge");
const btnOpenTab = document.getElementById("btnOpenTab");
const dropzone = document.getElementById("dropzone");
const fileInput = document.getElementById("fileInput");
const previewWrap = document.getElementById("previewWrap");
const previewImg = document.getElementById("previewImg");
const previewName = document.getElementById("previewName");
const previewInfo = document.getElementById("previewInfo");
const btnRecognize = document.getElementById("btnRecognize");
const btnClear = document.getElementById("btnClear");
const btnCopy = document.getElementById("btnCopy");
const btnDownload = document.getElementById("btnDownload");
const resultBox = document.getElementById("resultBox");
const feedback = document.getElementById("feedback");

const engineSelect = document.getElementById("engineSelect");
const localFields = document.getElementById("localFields");
const cloudFields = document.getElementById("cloudFields");
const serverUrlInput = document.getElementById("serverUrl");
const scaleSelect = document.getElementById("scaleSelect");
const apiKeyInput = document.getElementById("apiKeyInput");
const cloudLangSelect = document.getElementById("cloudLangSelect");
const btnSaveSettings = document.getElementById("btnSaveSettings");

let queuedFiles = []; // Array<{ name: string, dataUrl: string }>

function setFeedback(msg, isError = false) {
  feedback.textContent = msg;
  feedback.classList.toggle("error", isError);
}

function toggleEngineFields(engine) {
  localFields.classList.toggle("hidden", engine !== "local");
  cloudFields.classList.toggle("hidden", engine !== "ocrspace");
}

function refreshStatus(engine) {
  if (engine === "ocrspace") {
    statusBadge.textContent = "雲端模式";
    statusBadge.className = "badge badge-cloud";
    return;
  }
  statusBadge.textContent = "檢查中...";
  statusBadge.className = "badge badge-checking";
  chrome.runtime.sendMessage({ action: "CHECK_LOCAL_HEALTH" }, (res) => {
    if (res && res.ok) {
      statusBadge.textContent = "伺服器已連線";
      statusBadge.className = "badge badge-ok";
    } else {
      statusBadge.textContent = "伺服器未啟動";
      statusBadge.className = "badge badge-warn";
    }
  });
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error(`無法讀取檔案：${file.name}`));
    reader.readAsDataURL(file);
  });
}

function sendOcrRequest(item) {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(
      { action: "OCR_IMAGE", dataUrl: item.dataUrl, filename: item.name },
      (res) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
          return;
        }
        if (!res || !res.ok) {
          reject(new Error((res && res.error) || "辨識失敗"));
          return;
        }
        resolve(res.text || "");
      }
    );
  });
}

function updatePreview() {
  if (!queuedFiles.length) {
    previewWrap.classList.add("hidden");
    btnRecognize.disabled = true;
    btnClear.disabled = true;
    return;
  }
  const first = queuedFiles[0];
  previewImg.src = first.dataUrl;
  previewName.textContent =
    queuedFiles.length === 1
      ? first.name
      : `${first.name} 等共 ${queuedFiles.length} 張截圖`;
  previewInfo.textContent = "已載入，點擊「開始辨識」或直接貼上新截圖";
  previewWrap.classList.remove("hidden");
  btnRecognize.disabled = false;
  btnClear.disabled = false;
}

async function handleFiles(fileList, autoStart = true) {
  const images = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
  if (!images.length) {
    setFeedback("請選擇或貼上圖片檔（PNG、JPG、WEBP 等）。", true);
    return;
  }

  try {
    queuedFiles = [];
    for (const file of images) {
      const dataUrl = await readFileAsDataUrl(file);
      queuedFiles.push({
        name: file.name || `pasted-${Date.now()}.png`,
        dataUrl
      });
    }
    updatePreview();
    if (autoStart) {
      await runBatchOcr();
    }
  } catch (err) {
    setFeedback(err.message || String(err), true);
  }
}

async function runBatchOcr() {
  if (!queuedFiles.length) return;
  btnRecognize.disabled = true;
  btnClear.disabled = true;
  const outputs = [];

  try {
    for (let i = 0; i < queuedFiles.length; i++) {
      const item = queuedFiles[i];
      setFeedback(
        queuedFiles.length === 1
          ? `正在辨識「${item.name}」...`
          : `正在辨識第 ${i + 1} / ${queuedFiles.length} 張（${item.name}）...`
      );
      const text = await sendOcrRequest(item);
      if (queuedFiles.length > 1) {
        outputs.push(`=== ${item.name} ===\n${text || "（未辨識到文字）"}`);
      } else {
        outputs.push(text || "（未辨識到文字）");
      }
    }
    resultBox.value = outputs.join("\n\n");
    setFeedback(`辨識完成（共 ${queuedFiles.length} 張）。`);
  } catch (err) {
    setFeedback(err.message || String(err), true);
  } finally {
    btnRecognize.disabled = false;
    btnClear.disabled = false;
  }
}

async function init() {
  const data = await chrome.storage.local.get(["ocrSettings", "lastOcrResult"]);
  const settings = { ...DEFAULT_SETTINGS, ...(data.ocrSettings || {}) };

  engineSelect.value = settings.engine;
  serverUrlInput.value = settings.serverUrl;
  scaleSelect.value = String(settings.scale);
  apiKeyInput.value = settings.ocrSpaceApiKey;
  cloudLangSelect.value = settings.ocrSpaceLang;
  toggleEngineFields(settings.engine);
  refreshStatus(settings.engine);

  if (data.lastOcrResult && data.lastOcrResult.text) {
    resultBox.value = data.lastOcrResult.text;
  }
}

if (btnOpenTab) {
  btnOpenTab.addEventListener("click", () => {
    chrome.tabs.create({ url: chrome.runtime.getURL("workspace.html") });
  });
}

dropzone.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", () => {
  if (fileInput.files && fileInput.files.length) {
    handleFiles(fileInput.files, true);
    fileInput.value = "";
  }
});

dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropzone.classList.add("dragover");
});

dropzone.addEventListener("dragleave", () => {
  dropzone.classList.remove("dragover");
});

dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropzone.classList.remove("dragover");
  if (e.dataTransfer && e.dataTransfer.files) {
    handleFiles(e.dataTransfer.files, true);
  }
});

window.addEventListener("paste", (e) => {
  const items = e.clipboardData && e.clipboardData.items;
  if (!items) return;
  const imageFiles = [];
  for (const item of items) {
    if (item.type && item.type.startsWith("image/")) {
      const file = item.getAsFile();
      if (file) imageFiles.push(file);
    }
  }
  if (imageFiles.length) {
    e.preventDefault();
    handleFiles(imageFiles, true);
  }
});

btnRecognize.addEventListener("click", runBatchOcr);

btnClear.addEventListener("click", () => {
  queuedFiles = [];
  updatePreview();
  setFeedback("已清除選取的圖片。");
});

btnCopy.addEventListener("click", async () => {
  if (!resultBox.value) return;
  try {
    await navigator.clipboard.writeText(resultBox.value);
    setFeedback("已複製到剪貼簿。");
  } catch {
    resultBox.select();
    document.execCommand("copy");
    setFeedback("已複製到剪貼簿。");
  }
});

btnDownload.addEventListener("click", () => {
  if (!resultBox.value) return;
  const blob = new Blob([resultBox.value], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ocr-result-${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  setFeedback("已下載文字檔。");
});

engineSelect.addEventListener("change", () => {
  toggleEngineFields(engineSelect.value);
});

btnSaveSettings.addEventListener("click", async () => {
  const ocrSettings = {
    engine: engineSelect.value,
    serverUrl: serverUrlInput.value.trim() || DEFAULT_SETTINGS.serverUrl,
    scale: Number(scaleSelect.value) || 2,
    ocrSpaceApiKey: apiKeyInput.value.trim(),
    ocrSpaceLang: cloudLangSelect.value || "cht"
  };
  await chrome.storage.local.set({ ocrSettings });
  setFeedback("設定已儲存。");
  refreshStatus(ocrSettings.engine);
});

init();
