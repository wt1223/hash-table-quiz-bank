# 多課程可查詢題庫＋跨平台截圖 OCR

線上題庫網址：**https://wt1223.github.io/hash-table-quiz-bank/**

整合模組化多課程題庫、**Firebase Firestore 跨裝置即時同步**，以及 **RapidOCR（PP-OCRv5）＋ 瀏覽器內建 OCR（Tesseract.js）自動切換** 智慧截圖查題工具。

---

## 目前已收錄題庫（總計 2632 題，100% 附官方解答）

| 課程 | 章節 | 題庫檔案 | 題數 |
| :--- | :--- | :--- | :---: |
| 演算法 | 第 2 章：基礎與漸進分析（Algorithm Fundamentals） | `chapters/algo-ch02-fundamentals.js` | 73 題 |
| 演算法 | 第 3 章：遞迴關係式與分治分析（Recurrence Relations） | `chapters/algo-ch03-recurrences.js` | 56 題 |
| 演算法 | 第 4 章：堆積與優先佇列（Heap & Priority Queue） | `chapters/algo-ch04-heap.js` | 60 題 |
| 演算法 | 第 5 章：快速排序（Quick Sort） | `chapters/algo-ch05-quicksort.js` | 60 題 |
| 演算法 | 第 6 章：排序演算法（Sorting Algorithms） | `chapters/algo-ch06-sorting.js` | 61 題 |
| 演算法 | 第 7 章：中位數與順序統計量（Medians & Order Statistics） | `chapters/algo-ch07-medians.js` | 60 題 |
| 演算法 | 第 8 章：基礎資料結構（Basic Data Structures） | `chapters/algo-ch08-data-structures.js` | 60 題 |
| 演算法 | 第 9 章：雜湊表（Hash Table） | `chapters/algo-ch09-hash-table.js` | 60 題 |
| 演算法 | 第 10 章：動態規劃（Dynamic Programming） | `chapters/algo-ch10-dynamic-programming.js` | 60 題 |
| 演算法 | 第 11 章：貪婪演算法（Greedy Algorithms） | `chapters/algo-ch11-greedy.js` | 61 題 |
| 演算法 | 第 12 章：最小生成樹（Minimum Spanning Trees） | `chapters/algo-ch12-mst.js` | 59 題 |
| 演算法 | 第 13 章：單源最短路徑（Single-Source Shortest Paths） | `chapters/algo-ch13-shortest-paths.js` | 60 題 |
| 演算法 | 第 14 章：全點對最短路徑（All-Pairs Shortest Paths） | `chapters/algo-ch14-all-pairs.js` | 28 題 |
| 作業系統 | 第 2 章：作業系統基礎（OS Fundamentals） | `chapters/os-ch02-basics.js` | 108 題 |
| 作業系統 | 第 3 章：作業系統架構（OS Structures） | `chapters/os-ch03-architecture.js` | 259 題 |
| 作業系統 | 第 4 章：程序與 IPC（Processes & IPC） | `chapters/os-ch04-process.js` | 151 題 |
| 作業系統 | 第 5 章：執行緒與多執行緒（Threads & Multithreading） | `chapters/os-ch05-threads.js` | 132 題 |
| 作業系統 | 第 6 章：CPU 排程（CPU Scheduling） | `chapters/os-ch06-scheduling.js` | 288 題 |
| 作業系統 | 第 7 章：程序同步（Process Synchronization） | `chapters/os-ch07-synchronization.js` | 311 題 |
| 作業系統 | 第 8 章：死結（Deadlocks） | `chapters/os-ch08-deadlocks.js` | 258 題 |
| 作業系統 | 第 9 章：記憶體管理（Memory Management） | `chapters/os-ch09-memory-management.js` | 147 題 |
| 作業系統 | 第 10 章：虛擬記憶體（Virtual Memory） | `chapters/os-ch10-virtual-memory.js` | 150 題 |
| 作業系統 | 特別單元：挖寶單元（Treasure Hunt） | `chapters/os-treasure-hunt.js` | 70 題 |

---

## 主要功能

- **課程分頁（作業系統／演算法完全分開）**：頂部大分頁一次只顯示一門課並記住上次選擇，兩門課使用不同強調色（演算法藍色、作業系統青綠色）；可用 `?course=os`／`?course=algo` 網址分別加入書籤。錯題本與星號收藏依課程分開儲存，HTML 批次查題、OCR 比對與章節管理皆只在目前課程範圍內進行；匯入題目至另一門課時會自動切換到該分頁。
- **多層級篩選與進階智慧搜尋**：支援章節、題型、收藏、錯題與多關鍵字即時篩選；內建 `NFKC` 上下標／全半形正規化（如 `h2(k)` 命中 `h²(k)`）、去空白符號比對（如 `a[8]=59`）、中英縮寫同義詞展開（如 `cas`、`deadlock`、`banker`），以及 `OR` / `|`、`-排除詞`、`"精準片語"` 語法；嚴格搜尋無結果時，自動啟用拼字容錯與長題目相似度智慧匹配（被篩選遮蔽時亦提供一鍵切換檢視按鈕）。
- **📋 HTML 批次查題模式**：點擊頂部「📋 批次查題」即可拖放或選取「獵妖與修練」測驗 `.html` 檔（並支援純文字貼上備用），依原卷題號逐題對照官方正解並自動反查本卷選項代號（`A`～`F`），支援一鍵複製全部答案摘要與安全收錄未命中新題（`answers` 留空）。
- **截圖 OCR 智慧查題**：支援直接按 `Ctrl + V` 貼上截圖或拖曳圖片，自動濾除測驗網頁雜訊並依相似度排序顯示命中題目，支援橫幅快速展開修改辨識文字（亦支援 `?q=` 與 `?ocr=` URL 參數直達查題）。
- **多引擎自動切換備援**：預設優先連線本機 RapidOCR（PP-OCRv5）伺服器以獲得最高辨識率；若本機伺服器未啟動，自動切換為瀏覽器內建 Tesseract.js 離線辨識。
- **瀏覽器端「獵妖與修練」HTML 匯入**：支援拖放、多選 `.html` 檔或選取整個資料夾，自動排除誘餌與防作弊題、依 `val_map` 還原未作答代號、轉換 `[__N__]` 填充空格，並提供差異統計與逐題勾選預覽合併。
- **測驗與刷題模式增強**：支援**雙模式**（即時練習／模擬考統一交卷）與**雙視圖**（列表瀏覽／單題專注＋題號導覽格）、進階設定／結算總覽／最近 20 筆測驗歷史紀錄、選項洗牌、倒數限時歸零自動交卷、標記待檢查、自動錯題本（`❌ 錯題`，答對自動移出），以及填充題線上輸入核對（預設區分大小寫，可於設定切換為忽略大小寫）。
- **閱讀排版與窄視窗最佳化**：正確選項採實心圓形標章＋左側色條一眼鎖定正解，支援字體密度循環切換（`Aa 標準／大字／精簡`）、Sticky 毛玻璃搜尋列捲動自動收合、彈性搜尋框與手機／分割視窗單列化 Header。
- **Firebase Firestore 跨裝置同步與章節管理**：一般查題與練習免登入即可使用；登入管理權限後可跨裝置即時同步，並於「查重與備份」分頁檢視本機／雲端題數對照、章節題數總覽，執行章節改名／合併、整章刪除與附二次確認的還原預設操作（JSON 匯出檔名自動附帶日期）。

---

## 專案結構

- `index.html`：題庫主網頁純 HTML 骨架（頂部課程分頁、搜尋／OCR 面板、篩選列、測驗控制列、題目清單、6 個 `<dialog>` 與 Popover Toast）；邏輯已拆分為 `js/` 模組
- `js/`：依序同步載入之 6 支前端模組（維持純靜態零打包）：
  - `js/state.js`：全域常數、版號、`BUILTIN_CHAPTER_REGISTRY`、預設題庫動態載入器與共享狀態
  - `js/core.js`：課程／篩選控制、快取同步、穩定鍵與文字格式化
  - `js/quiz.js`：雙模式雙視圖測驗、結算總覽與歷史紀錄
  - `js/search-ocr.js`：進階搜尋、CSS Custom Highlight、卡片渲染與多引擎 OCR
  - `js/manage-lookup.js`：HTML 解析匯入、批次查題、單題表單與章節管理
  - `js/app.js`：事件委派、雲端橋接、網址參數與啟動入口
- `styles.css`：響應式介面樣式表（支援淺色／深色主題、三段字體密度與毛玻璃浮動搜尋列）
- `favicon.svg`：預設靜態 SVG 圖標（進入頁面後隨目前課程動態切換）
- `firebase-sync.js`：Firebase Firestore 即時同步、狀態回報與雙模式管理驗證模組（管理密碼／Google 帳號登入）
- `chapters/`：依課程與章節拆分之題庫資料夾（新增章節說明請見 [`chapters/README.md`](chapters/README.md)）
- `一鍵啟動題庫與OCR.bat`：Windows 本機一鍵啟動本地 RapidOCR 伺服器並開啟線上題庫網頁

---

## 快速開始

1. **直接使用線上題庫**：開啟 https://wt1223.github.io/hash-table-quiz-bank/ 即可於電腦或手機瀏覽、搜尋與使用瀏覽器端截圖查題。
2. **搭配本機高精度 OCR（Windows）**：雙擊 `一鍵啟動題庫與OCR.bat`，即會啟動本機 RapidOCR 伺服器（`http://127.0.0.1:8765`）並自動開啟線上題庫網頁。
3. **擴充新課程／新章節**：依照 [`chapters/README.md`](chapters/README.md) 的格式於 `chapters/` 新增 `.js` 檔，並在 `js/state.js` 的 `BUILTIN_CHAPTER_REGISTRY` 註冊新章節，同時更新 `DEFAULT_EXPECTED_COUNT`、`DEFAULT_SYNC_VERSION`、`CHAPTER_ASSET_VERSION`（以及 `index.html` 預設題數文字與資源 `?v=` 版本參數）即可自動整合。
