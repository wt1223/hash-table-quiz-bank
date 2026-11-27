# 雜湊表（Hash Table）可查詢題庫＋跨平台截圖 OCR

單一整合專案，支援**本機離線**、**純靜態網站**與**雲端容器（Docker）**三種執行模式，並內建 **RapidOCR（PP-OCRv5）＋ 瀏覽器內建 OCR（Tesseract.js）自動切換備援**。

## 資料夾結構

- `index.html`：雜湊表題庫主網頁（支援多關鍵字搜尋、測驗模式、雙格式智慧匯入與查重、**多引擎截圖 OCR 查題**、淺色／深色主題）
- `一鍵啟動題庫與OCR.bat`：Windows 本機一鍵同時開啟題庫網頁並啟動本地 OCR 伺服器
- `一鍵啟動OCR伺服器.bat`：僅啟動本地 OCR 伺服器（`http://127.0.0.1:8765`）
- `local-server/`：RapidOCR（PP-OCRv5 原生繁中＋深色背景自動反相＋雜訊過濾）伺服器（`server.py`、`requirements.txt`、`start_ocr_server.bat`），同時於 `GET /` 提供 `index.html`
- `Dockerfile` 與 `.dockerignore`：雲端容器部署設定（相容 Hugging Face Spaces、Render、Railway）
- `extension/`：選用之 Chrome / Edge 瀏覽器擴充功能

## 本機快速開始

1. **首次安裝 Python 相依套件**（若尚未安裝）：
   ```powershell
   py -m pip install -r local-server\requirements.txt
   ```
2. **一鍵啟動**：
   - 雙擊 **`一鍵啟動題庫與OCR.bat`**，瀏覽器會自動開啟 `index.html`，命令提示字元視窗會啟動本地 OCR 伺服器（使用期間可縮小，請勿關閉）。
3. **截圖查題**：
   - 在題庫網頁中，直接按 **`Ctrl + V`** 貼上剛截好的題目圖片、將圖片拖曳至搜尋面板，或點選搜尋列右側「**📷 截圖查題**」，即可自動辨識文字並依匹配度列出最相近的題目。

## 線上部署（方案 A＋B 共存）

本專案已內建多引擎自動切換（預設為**自動模式**：優先連線 RapidOCR 伺服器，若伺服器未啟動或休眠則自動退回瀏覽器內建 `Tesseract.js`）：

1. **方案 A（最推薦・全功能 PP-OCRv5 上線）— Hugging Face Spaces（Docker）**：
   - 至 Hugging Face 建立新的 Space，SDK 選擇 **Docker**（Blank）。
   - 上傳 `Dockerfile`、`.dockerignore`、`index.html` 與 `local-server/` 內的 `server.py`、`requirements.txt`。
   - 建置完成後開啟 Space 網址即可直接瀏覽題庫並使用雲端 PP-OCRv5 截圖查題。
2. **方案 B（永遠秒開・零維護）— Cloudflare Pages / GitHub Pages / Netlify**：
   - 直接上傳單一檔案 `index.html` 即可上線，透過內建的瀏覽器端 `Tesseract.js` 免伺服器查題。
   - 若同時部署了方案 A 的 Hugging Face Space，還可在網頁的「進階設定」填入該 Space 網址，享有「靜態頁秒開＋雲端 PP-OCRv5 高精度＋休眠自動備援」的完整體驗。
