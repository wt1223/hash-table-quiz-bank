# 多課程題庫章節資料夾（`chapters/`）

本資料夾依「課程」與「章節」模組化存放各章預設題目，方便日後持續擴充不同課程與新章節而不必修改主程式邏輯。

## 檔案命名慣例
- **演算法**：`algo-ch09-hash-table.js`、`algo-ch10-xxx.js` ...
- **作業系統**：`os-ch01-xxx.js`、`os-ch02-xxx.js` ...

## 目前已收錄章節
- `algo-ch09-hash-table.js`：**演算法 — 第 9 章：雜湊表（Hash Table）**（共 59 題）
- `algo-ch10-dynamic-programming.js`：**演算法 — 第 10 章：動態規劃（Dynamic Programming）**（共 21 題）
- `os-ch07-synchronization.js`：**作業系統 — 第 7 章：程序同步（Process Synchronization）**（共 76 題）
- `os-ch08-deadlocks.js`：**作業系統 — 第 8 章：死結（Deadlocks）**（共 113 題）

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
2. 在 `index.html` 的章節腳本區新增一行：
   ```html
   <script src="chapters/os-ch01-overview.js"></script>
   ```
3. 重新整理網頁，上方「課程篩選列」與「章節篩選列」即會自動顯示該課程與章節；若要直接在網頁中臨時新增，也可透過「＋ 新增／匯入題目」直接選擇或輸入課程與章節名稱。
