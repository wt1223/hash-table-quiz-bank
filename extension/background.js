const DEFAULT_SETTINGS = {
  engine: "local", // "local" | "ocrspace"
  serverUrl: "http://127.0.0.1:8765/ocr",
  scale: 2,
  ocrSpaceApiKey: "",
  ocrSpaceLang: "cht"
};

async function getSettings() {
  const stored = await chrome.storage.local.get(["ocrSettings"]);
  return { ...DEFAULT_SETTINGS, ...(stored.ocrSettings || {}) };
}

async function recognizeWithLocalServer(dataUrl, settings) {
  let response;
  try {
    response = await fetch(settings.serverUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        image: dataUrl,
        scale: Number(settings.scale) || 2
      })
    });
  } catch {
    throw new Error(
      `無法連線到本地 OCR 伺服器（${settings.serverUrl}）。請確認 py server.py 正在執行，或在設定改用 OCR.space 雲端模式。`
    );
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.ok) {
    throw new Error(data.error || `本地伺服器回傳錯誤（HTTP ${response.status}）`);
  }
  return data.text || "";
}

async function recognizeWithOcrSpace(dataUrl, settings) {
  if (!settings.ocrSpaceApiKey || !settings.ocrSpaceApiKey.trim()) {
    throw new Error("尚未設定 OCR.space API Key，請先在設定中填入。");
  }

  const formData = new FormData();
  formData.append("base64Image", dataUrl);
  formData.append("language", settings.ocrSpaceLang || "cht");
  formData.append("isOverlayRequired", "false");
  formData.append("OCREngine", "2");
  formData.append("scale", "true");

  const response = await fetch("https://api.ocr.space/parse/image", {
    method: "POST",
    headers: { apikey: settings.ocrSpaceApiKey.trim() },
    body: formData
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.IsErroredOnProcessing) {
    const msg = Array.isArray(data.ErrorMessage)
      ? data.ErrorMessage.join(" ")
      : data.ErrorMessage || `OCR.space 錯誤（HTTP ${response.status}）`;
    throw new Error(msg);
  }

  return (data.ParsedResults || [])
    .map((r) => (r.ParsedText || "").trim())
    .filter(Boolean)
    .join("\n");
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  (async () => {
    try {
      if (message.action === "OCR_IMAGE") {
        const settings = await getSettings();
        const text =
          settings.engine === "ocrspace"
            ? await recognizeWithOcrSpace(message.dataUrl, settings)
            : await recognizeWithLocalServer(message.dataUrl, settings);

        await chrome.storage.local.set({
          lastOcrResult: {
            text,
            filename: message.filename || "",
            timestamp: Date.now()
          }
        });
        sendResponse({ ok: true, text });
        return;
      }

      if (message.action === "CHECK_LOCAL_HEALTH") {
        const settings = await getSettings();
        const healthUrl = settings.serverUrl.replace(/\/ocr\/?$/, "/health");
        try {
          const res = await fetch(healthUrl, { method: "GET" });
          const json = await res.json().catch(() => ({}));
          sendResponse({ ok: res.ok && json.status === "ok" });
        } catch {
          sendResponse({ ok: false });
        }
        return;
      }

      sendResponse({ ok: false, error: "未知指令" });
    } catch (err) {
      sendResponse({ ok: false, error: err.message || String(err) });
    }
  })();
  return true;
});
