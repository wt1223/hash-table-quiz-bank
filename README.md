# 多課程可查詢題庫＋跨平台截圖 OCR

線上題庫網址：**https://wt1223.github.io/hash-table-quiz-bank/**

整合模組化多課程題庫、**Firebase Firestore 跨裝置即時同步**，以及 **RapidOCR（PP-OCRv5）＋ 瀏覽器內建 OCR（Tesseract.js）自動切換** 智慧截圖查題工具。

---

## 目前已收錄題庫（總計 165 題，100% 附官方解答）

| 課程 | 章節 | 題庫檔案 | 題數 |
| :--- | :--- | :--- | :---: |
| 演算法 | 第 9 章：雜湊表（Hash Table） | `chapters/algo-ch09-hash-table.js` | 59 題 |
| 作業系統 | 第 7 章：程序同步（Process Synchronization） | `chapters/os-ch07-synchronization.js` | 76 題 |
| 作業系統 | 第 8 章：死結（Deadlocks） | `chapters/os-ch08-deadlocks.js` | 30 題 |

---

## 主要功能

- **多層級篩選與容錯搜尋**：支援課程、章節、題型與多關鍵字即時篩選；當嚴格搜尋無結果時，自動啟用英文拼字容錯與中文片段模糊比對。
- **截圖 OCR 智慧查題**：支援直接按 `Ctrl + V` 貼上截圖或拖曳圖片，自動濾除測驗網頁雜訊並依相似度排序顯示命中題目（亦支援 `?q=` 與 `?ocr=` URL 參數直達查題）。
- **多引擎自動切換備援**：預設優先連線本機 RapidOCR（PP-OCRv5）伺服器以獲得最高辨識率；若本機伺服器未啟動，自動切換為瀏覽器內建 Tesseract.js 離線辨識。
- **Firebase Firestore 跨裝置即時同步**：一般查題與練習免登入即可使用；輸入管理密碼或登入授權的 Google 帳號後，可跨電腦與手機即時新增、修改與同步題庫。
- **便利操作與防呆機制**：提供測驗模式（隱藏答案）、淺色／深色主題切換、批次貼上智慧匯入、掃描清理重複題目、JSON 匯出／匯入，以及刪除題目二次確認防呆。

---

## 專案結構

- `index.html`：題庫主網頁與搜尋／截圖 OCR 智慧比對邏輯
- `styles.css`：響應式介面樣式表（支援淺色／深色主題）
- `firebase-sync.js`：Firebase Firestore 即時同步與雙模式管理驗證模組（管理密碼／Google 帳號登入）
- `chapters/`：依課程與章節拆分之題庫資料夾（新增章節說明請見 [`chapters/README.md`](chapters/README.md)）
- `一鍵啟動題庫與OCR.bat`：Windows 本機一鍵啟動本地 RapidOCR 伺服器並開啟線上題庫網頁

---

## 快速開始

1. **直接使用線上題庫**：開啟 https://wt1223.github.io/hash-table-quiz-bank/ 即可於電腦或手機瀏覽、搜尋與使用瀏覽器端截圖查題。
2. **搭配本機高精度 OCR（Windows）**：雙擊 `一鍵啟動題庫與OCR.bat`，即會啟動本機 RapidOCR 伺服器（`http://127.0.0.1:8765`）並自動開啟線上題庫網頁。
3. **擴充新課程／新章節**：依照 [`chapters/README.md`](chapters/README.md) 的格式於 `chapters/` 新增 `.js` 檔，並在 `index.html` 加入對應 `<script src="chapters/xxx.js"></script>` 即可自動整合。
