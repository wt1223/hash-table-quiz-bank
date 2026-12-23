// 演算法題庫 — 第 14 章：全點對最短路徑（All-Pairs Shortest Paths）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "algo-ch14",
  "course": "演算法",
  "name": "第 14 章：全點對最短路徑",
  "questions": [
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "若兩個頂點 i 和 j 之間無路徑，距離應記為？",
      "options": [
        "為-1",
        "為0",
        "為1",
        "為無限大"
      ],
      "answers": [
        "為無限大"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "全對最短路徑問題（All-Pairs Shortest Paths）的目標是？",
      "options": [
        "找出圖中的所有迴路",
        "找出所有頂點對之間的最短路徑",
        "找出圖中權重最小的邊",
        "找出單一源點到所有點的路徑"
      ],
      "answers": [
        "找出所有頂點對之間的最短路徑"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Floyd-Warshall 演算法的輸入通常是？",
      "options": [
        "鄰接矩陣 (Adjacency Matrix)",
        "雜湊表",
        "鄰接串列 (Adjacency List)",
        "邊列表"
      ],
      "answers": [
        "鄰接矩陣 (Adjacency Matrix)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些演算法適用於權重矩陣 W 的輸入？",
      "options": [
        "Floyd-Warshall",
        "Bellman-Ford",
        "Johnson",
        "Kruskal"
      ],
      "answers": [
        "Floyd-Warshall",
        "Bellman-Ford",
        "Johnson"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於所有最短路徑演算法？",
      "options": [
        "皆可適用於特定圖類",
        "皆需處理權重總和",
        "皆需處理 inifinity 值",
        "效能取決於圖的結構"
      ],
      "answers": [
        "皆可適用於特定圖類",
        "皆需處理權重總和",
        "皆需處理 inifinity 值",
        "效能取決於圖的結構"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "全對最短路徑問題可以利用以下哪種結構計算？",
      "options": [
        "動態規劃",
        "矩陣運算",
        "貪婪算法",
        "堆積樹"
      ],
      "answers": [
        "動態規劃",
        "矩陣運算",
        "貪婪算法",
        "堆積樹"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "全對最短路徑問題的最佳子結構性質意味著？",
      "options": [
        "最短路徑的子路徑也是最短路徑",
        "適用動態規劃",
        "無需紀錄中間狀態",
        "可以將問題拆解為較小問題"
      ],
      "answers": [
        "最短路徑的子路徑也是最短路徑",
        "適用動態規劃",
        "可以將問題拆解為較小問題"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於前驅矩陣 π？",
      "options": [
        "可透過遞迴追溯路徑",
        "當 i=j 時 πᵢⱼ = NIL",
        "對每個頂點對皆有定義",
        "用來儲存最短路徑的結構"
      ],
      "answers": [
        "可透過遞迴追溯路徑",
        "當 i=j 時 πᵢⱼ = NIL",
        "對每個頂點對皆有定義",
        "用來儲存最短路徑的結構"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "全對最短路徑的輸出包含距離矩陣與 [__1__] 矩陣 (請用英文小寫回答，單字間留一空白)",
      "options": [],
      "answers": [
        "predecessor matrix"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Floyd-Warshall 的遞迴公式基於什麼思想？",
      "options": [
        "隨機搜尋",
        "窮舉所有路徑",
        "動態規劃的轉移方程",
        "貪婪選擇"
      ],
      "answers": [
        "動態規劃的轉移方程"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Floyd-Warshall 演算法主要使用哪種演算法設計範式？",
      "options": [
        "分治法",
        "動態規劃 (Dynamic Programming)",
        "回溯法",
        "貪婪演算法"
      ],
      "answers": [
        "動態規劃 (Dynamic Programming)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 Floyd-Warshall 演算法的正確敘述？",
      "options": [
        "可以偵測負環",
        "只適用於有向圖",
        "可從距離矩陣恢復路徑",
        "基於三層嵌套迴圈"
      ],
      "answers": [
        "可以偵測負環",
        "可從距離矩陣恢復路徑",
        "基於三層嵌套迴圈"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Floyd-Warshall 矩陣轉移方程中使用 [__1__] 運算來選取路徑 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "min"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Floyd-Warshall 演算法是一種 [__1__] 規劃演算法 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "dynamic"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "如果圖中存在負權環，Floyd-Warshall 演算法會？",
      "options": [
        "無法執行",
        "正常運作並輸出正確路徑",
        "在對角線上產生負值",
        "會導致系統崩潰"
      ],
      "answers": [
        "在對角線上產生負值"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列關於 Floyd-Warshall 的敘述，正確的是？",
      "options": [
        "只能用於 DAG",
        "只能用於無向圖",
        "不適用於負權邊",
        "適用於負權邊"
      ],
      "answers": [
        "適用於負權邊"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當圖中存在 [__1__] 環時，最短路徑問題變得不確定 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "negative"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Floyd-Warshall 演算法的空間複雜度為？",
      "options": [
        "O(V)",
        "O(V^3)",
        "O(E)",
        "O(V^2)"
      ],
      "answers": [
        "O(V^2)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Floyd-Warshall 演算法中，最內層的迴圈次數為？",
      "options": [
        "V",
        "V^2",
        "E",
        "log V"
      ],
      "answers": [
        "V"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Floyd-Warshall 效率的提升？",
      "options": [
        "可以平行化處理",
        "可利用位元運算加速矩陣乘法",
        "必須使用硬碟儲存",
        "空間可壓縮至 O(V^2)"
      ],
      "answers": [
        "可以平行化處理",
        "可利用位元運算加速矩陣乘法",
        "空間可壓縮至 O(V^2)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "若圖中允許負權重邊但無負權環，可用哪種演算法求全對最短路徑？",
      "options": [
        "Dijkstra 演算法",
        "計數排序",
        "Johnson 演算法",
        "堆積排序"
      ],
      "answers": [
        "Johnson 演算法"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Johnson 演算法中，重新加權的步驟目的為何？",
      "options": [
        "消除負權重邊",
        "利用 Dijkstra 處理負權圖",
        "減少計算量",
        "使得邊權重皆為正"
      ],
      "answers": [
        "消除負權重邊",
        "利用 Dijkstra 處理負權圖",
        "使得邊權重皆為正"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Johnson 演算法需確認圖中沒有負 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "cycles"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Johnson 演算法的第一步是將權重 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "reweight"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Johnson 演算法結合了 Bellman-Ford 與 [__1__] 演算法 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "dijkstra"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Johnson 演算法對於稀疏圖優於 Floyd-Warshall 的原因是？",
      "options": [
        "對所有圖皆快",
        "利用了圖的稀疏特性",
        "時間複雜度為 O(VE + V^2 log V)",
        "不需 O(V^3) 的開銷"
      ],
      "answers": [
        "利用了圖的稀疏特性",
        "時間複雜度為 O(VE + V^2 log V)",
        "不需 O(V^3) 的開銷"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Johnson 演算法在稀疏圖中比 Floyd-Warshall 更 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "efficient"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 14 章：全點對最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Johnson 演算法主要應用於 [__1__] 圖 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "sparse"
      ]
    }
  ]
});
