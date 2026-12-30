# 多課程題庫章節資料夾（`chapters/`）

本資料夾依「課程」與「章節」模組化存放各章預設題目，方便日後持續擴充不同課程與新章節而不必修改主程式邏輯。

## 檔案命名慣例
- **演算法**：`algo-ch09-hash-table.js`、`algo-ch10-xxx.js` ...
- **作業系統**：`os-ch01-xxx.js`、`os-ch02-xxx.js` ...

## 目前已收錄章節
- `algo-ch02-fundamentals.js`：**演算法 — 第 2 章：基礎與漸進分析（Algorithm Fundamentals）**（共 73 題）
- `algo-ch03-recurrences.js`：**演算法 — 第 3 章：遞迴關係式與分治分析（Recurrence Relations）**（共 56 題）
- `algo-ch04-heap.js`：**演算法 — 第 4 章：堆積與優先佇列（Heap & Priority Queue）**（共 60 題）
- `algo-ch05-quicksort.js`：**演算法 — 第 5 章：快速排序（Quick Sort）**（共 60 題）
- `algo-ch06-sorting.js`：**演算法 — 第 6 章：排序演算法（Sorting Algorithms）**（共 61 題）
- `algo-ch07-medians.js`：**演算法 — 第 7 章：中位數與順序統計量（Medians & Order Statistics）**（共 60 題）
- `algo-ch08-data-structures.js`：**演算法 — 第 8 章：基礎資料結構（Basic Data Structures）**（共 60 題）
- `algo-ch09-hash-table.js`：**演算法 — 第 9 章：雜湊表（Hash Table）**（共 60 題）
- `algo-ch10-dynamic-programming.js`：**演算法 — 第 10 章：動態規劃（Dynamic Programming）**（共 60 題）
- `algo-ch11-greedy.js`：**演算法 — 第 11 章：貪婪演算法（Greedy Algorithms）**（共 61 題）
- `algo-ch12-mst.js`：**演算法 — 第 12 章：最小生成樹（Minimum Spanning Trees）**（共 59 題）
- `algo-ch13-shortest-paths.js`：**演算法 — 第 13 章：單源最短路徑（Single-Source Shortest Paths）**（共 60 題）
- `algo-ch14-all-pairs.js`：**演算法 — 第 14 章：全點對最短路徑（All-Pairs Shortest Paths）**（共 28 題）
- `os-ch02-basics.js`：**作業系統 — 第 2 章：作業系統基礎（OS Fundamentals）**（共 108 題）
- `os-ch03-architecture.js`：**作業系統 — 第 3 章：作業系統架構（OS Structures）**（共 259 題）
- `os-ch04-process.js`：**作業系統 — 第 4 章：程序與 IPC（Processes & IPC）**（共 151 題）
- `os-ch05-threads.js`：**作業系統 — 第 5 章：執行緒與多執行緒（Threads & Multithreading）**（共 132 題）
- `os-ch06-scheduling.js`：**作業系統 — 第 6 章：CPU 排程（CPU Scheduling）**（共 288 題）
- `os-ch07-synchronization.js`：**作業系統 — 第 7 章：程序同步（Process Synchronization）**（共 311 題）
- `os-ch08-deadlocks.js`：**作業系統 — 第 8 章：死結（Deadlocks）**（共 258 題）
- `os-ch09-memory-management.js`：**作業系統 — 第 9 章：記憶體管理（Memory Management）**（共 147 題）
- `os-ch10-virtual-memory.js`：**作業系統 — 第 10 章：虛擬記憶體（Virtual Memory）**（共 150 題）
- `os-treasure-hunt.js`：**作業系統 — 特別單元：挖寶單元（Treasure Hunt）**（共 70 題）

## 後續如何新增其他課程或章節（例如作業系統第 1 章）
1. 在 `chapters/` 新增一個檔案，例如 `os-ch01-overview.js`，格式如下：
   ```js
   window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
   window.QUIZ_CHAPTERS.push({
     id: "os-ch01",
     course: "作業系統",
     name: "第 1 章：作業系統概論",
     questions: [
       {
         course: "作業系統",
         chapter: "第 1 章：作業系統概論",
         type: "單選題",
         isArrayProbe: false,
         question: "題目內容...",
         options: ["選項 A", "選項 B", "選項 C", "選項 D"],
         answers: []
       }
     ]
   });
   ```
2. 在 `js/state.js` 的 `BUILTIN_CHAPTER_REGISTRY` 新增註冊物件（含 `id`、`course`、`name`、`src`）：
   ```js
   { id: "os-ch01", course: "作業系統", name: "第 1 章：作業系統概論", src: "chapters/os-ch01-overview.js" }
   ```
   並同步更新 `js/state.js` 中的 `DEFAULT_EXPECTED_COUNT`、`DEFAULT_SYNC_VERSION`、`CHAPTER_ASSET_VERSION`，以及 `index.html` 中的預設題數文字與 `js/*.js?v=` 版本字串。
3. 重新整理網頁，上方「課程篩選列」與「章節篩選列」即會自動顯示該課程與章節；若要直接在網頁中臨時新增，也可透過「＋ 新增／匯入題目」直接選擇或輸入課程與章節名稱。
