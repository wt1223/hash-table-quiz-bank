# 演算法題庫章節資料夾（`chapters/`）

本資料夾依「章節」模組化存放各章預設題目，方便日後持續擴充新章節而不必修改主程式邏輯。

## 目前已收錄章節
- `ch09-hash-table.js`：**第 9 章：雜湊表（Hash Table）**（共 55 題）

## 後續如何新增其他章節（例如第 10 章）
1. 在 `chapters/` 新增一個檔案，例如 `ch10-bst.js`，格式如下：
   ```js
   window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
   window.QUIZ_CHAPTERS.push({
     id: "ch10",
     name: "第 10 章：二元搜尋樹",
     questions: [
       {
         chapter: "第 10 章：二元搜尋樹",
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
   <script src="chapters/ch10-bst.js"></script>
   ```
3. 重新整理網頁，上方「章節篩選列」即會自動出現新章節按鈕；若要直接在網頁中臨時新增，也可透過「＋ 新增／匯入題目」直接輸入新章節名稱。
