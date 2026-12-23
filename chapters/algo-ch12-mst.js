// 演算法題庫 — 第 12 章：最小生成樹（Minimum Spanning Trees）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "algo-ch12",
  "course": "演算法",
  "name": "第 12 章：最小生成樹",
  "questions": [
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者是連通圖的定義？",
      "options": [
        "圖中沒有邊",
        "圖中只有一個頂點",
        "任意兩頂點間均無路徑",
        "任意兩頂點間均有路徑"
      ],
      "answers": [
        "任意兩頂點間均有路徑"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "生成樹的概念適用於？",
      "options": [
        "有向圖",
        "不連通圖",
        "連通、無向圖",
        "無邊圖"
      ],
      "answers": [
        "連通、無向圖"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "生成樹（Spanning Tree）必須具備什麼特性？",
      "options": [
        "必須包含權重為 0 的邊",
        "包含所有邊",
        "無迴路（Acyclic）",
        "包含圖中所有頂點"
      ],
      "answers": [
        "無迴路（Acyclic）"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "一個具有 V 個頂點的生成樹，其邊的數量必定為？",
      "options": [
        "V",
        "V - 1",
        "2V",
        "V + 1"
      ],
      "answers": [
        "V - 1"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "生成樹與原圖的關係？",
      "options": [
        "是原圖的子圖",
        "包含原圖所有頂點",
        "邊數為 V-1",
        "原圖的所有邊都在樹中"
      ],
      "answers": [
        "是原圖的子圖",
        "包含原圖所有頂點",
        "邊數為 V-1"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "如果一個圖是連通的，則它？",
      "options": [
        "可能有迴路",
        "一定為完全圖",
        "一定有生成樹",
        "邊數至少為 V-1"
      ],
      "answers": [
        "可能有迴路",
        "一定有生成樹",
        "邊數至少為 V-1"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "生成樹必須是無 [__1__] 的 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "cycle"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "MST 的英文全稱是 Minimum [__1__] Tree (請用小寫英文回答)",
      "options": [],
      "answers": [
        "spanning"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "最小生成樹必須滿足的性質是？",
      "options": [
        "包含圖中所有邊",
        "權重總和為最大",
        "連通所有頂點且無迴路",
        "只包含正權重邊"
      ],
      "answers": [
        "連通所有頂點且無迴路"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "若圖中的邊權重皆不相同，則其最小生成樹為？",
      "options": [
        "不唯一",
        "可能有兩種",
        "不存在",
        "唯一"
      ],
      "answers": [
        "唯一"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "最小生成樹（Minimum Spanning Tree）問題的目標是？",
      "options": [
        "連接所有頂點且權重和最小",
        "尋找兩點間最短路徑",
        "連接任意兩個頂點",
        "連接所有頂點且權重和最大"
      ],
      "answers": [
        "連接所有頂點且權重和最小"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 MST 定義中，權重和最小的樹稱為？",
      "options": [
        "完全圖",
        "最小生成樹",
        "子圖",
        "最短路徑樹"
      ],
      "answers": [
        "最小生成樹"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "最小生成樹的性質包含？",
      "options": [
        "所有生成樹中權重最小",
        "必須是連通的",
        "邊數等於頂點數",
        "必須無迴路"
      ],
      "answers": [
        "所有生成樹中權重最小",
        "必須是連通的",
        "必須無迴路"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列敘述正確的有？",
      "options": [
        "MST 一定是生成樹",
        "MST 一定包含所有權重最小的邊",
        "MST 的所有頂點連通",
        "MST 權重和一定小於或等於其他生成樹"
      ],
      "answers": [
        "MST 一定是生成樹",
        "MST 的所有頂點連通",
        "MST 權重和一定小於或等於其他生成樹"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些情形會影響 MST 的唯一性？",
      "options": [
        "圖只有兩個頂點",
        "存在相同權重的邊",
        "圖為非連通",
        "邊權重皆不同"
      ],
      "answers": [
        "存在相同權重的邊",
        "圖為非連通"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "MST 問題中，邊的權重表示？",
      "options": [
        "連接兩點的成本",
        "兩點間的流量",
        "兩點的編號",
        "兩點間的距離"
      ],
      "answers": [
        "連接兩點的成本"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "最小生成樹的實際應用包括？",
      "options": [
        "電路設計",
        "管線配置",
        "最短路徑規劃",
        "網路拓撲設計"
      ],
      "answers": [
        "電路設計",
        "管線配置",
        "網路拓撲設計"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "最小生成樹演算法中，邊的權重？",
      "options": [
        "通常為非負",
        "可以是零",
        "可以是負數",
        "必須為整數"
      ],
      "answers": [
        "通常為非負",
        "可以是零",
        "可以是負數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "跨越切的「輕邊（Light edge）」定義為？",
      "options": [
        "長度最短的邊",
        "權重最小的跨越邊",
        "權重為負的邊",
        "權重最大的跨越邊"
      ],
      "answers": [
        "權重最小的跨越邊"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 MST 的演算法中，所謂的「切（Cut）」是指？",
      "options": [
        "移除圖中所有邊",
        "找到權重最小的邊",
        "將圖分成兩個不相連的圖",
        "圖頂點集的分割"
      ],
      "answers": [
        "圖頂點集的分割"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 MST 演算法中，安全邊（Safe edge）是指？",
      "options": [
        "必須是權重最大的邊",
        "絕對不會被選到的邊",
        "加入後不違反 MST 特性的邊",
        "必須連接到根節點"
      ],
      "answers": [
        "加入後不違反 MST 特性的邊"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於圖的「切（Cut）」，正確的有？",
      "options": [
        "切分方式只有一種",
        "安全邊必跨越切",
        "將頂點集分為兩部分",
        "輕邊是跨越切中最輕的"
      ],
      "answers": [
        "安全邊必跨越切",
        "將頂點集分為兩部分",
        "輕邊是跨越切中最輕的"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "最小生成樹演算法通常屬於哪種演算法設計範式？",
      "options": [
        "回溯法",
        "貪婪演算法（Greedy algorithm）",
        "動態規劃",
        "分治法"
      ],
      "answers": [
        "貪婪演算法（Greedy algorithm）"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "MST 演算法屬於貪婪演算法，是因為？",
      "options": [
        "每步做局部最佳選擇",
        "局部最優可達全局最優",
        "只考慮邊權重",
        "不需要回溯"
      ],
      "answers": [
        "每步做局部最佳選擇",
        "局部最優可達全局最優",
        "不需要回溯"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "MST 演算法的核心機制包含？",
      "options": [
        "隨機搜尋",
        "貪婪選擇",
        "迴路（Cycle）性質",
        "切（Cut）性質"
      ],
      "answers": [
        "貪婪選擇",
        "迴路（Cycle）性質",
        "切（Cut）性質"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "MST 問題在演算法中？",
      "options": [
        "通常透過回溯求解",
        "可用多項式時間求解",
        "屬於 P 問題",
        "具備最佳子結構"
      ],
      "answers": [
        "可用多項式時間求解",
        "屬於 P 問題",
        "具備最佳子結構"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "MST 演算法利用了貪婪選擇的 [__1__] 特性 (請用英文小寫回答，單字間留一空白)",
      "options": [],
      "answers": [
        "optimal substructure"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者是 Kruskal 演算法的關鍵步驟？",
      "options": [
        "使用深度優先搜尋",
        "使用廣度優先搜尋",
        "計算所有點對最短路徑",
        "排序所有邊"
      ],
      "answers": [
        "排序所有邊"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Kruskal 演算法在選擇邊時，必須確保不會形成？",
      "options": [
        "迴路",
        "樹",
        "連通",
        "邊"
      ],
      "answers": [
        "迴路"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 Kruskal 演算法，下列正確的是？",
      "options": [
        "適合稀疏圖（Sparse graphs）",
        "時間複雜度與頂點數無關",
        "使用互斥集結構",
        "需先將邊依權重排序"
      ],
      "answers": [
        "適合稀疏圖（Sparse graphs）",
        "使用互斥集結構",
        "需先將邊依權重排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Kruskal 演算法主要使用哪種資料結構來維護連通分量？",
      "options": [
        "互斥集（Disjoint-set）",
        "雜湊表",
        "佇列",
        "堆疊"
      ],
      "answers": [
        "互斥集（Disjoint-set）"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Kruskal 演算法中，若 FIND_SET(u) 等於 FIND_SET(v)，表示？",
      "options": [
        "u 與 v 已在同一連通分量",
        "u 與 v 為孤立點",
        "u 與 v 不在同一連通分量",
        "u 與 v 為同一點"
      ],
      "answers": [
        "u 與 v 已在同一連通分量"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "對於一個有 V 個頂點、E 條邊的圖，Kruskal 演算法的時間複雜度通常為？",
      "options": [
        "O(E log E)",
        "O(V log E)",
        "O(V^2)",
        "O(E + V log V)"
      ],
      "answers": [
        "O(E log E)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Kruskal 演算法中，FIND-SET 操作的時間複雜度？",
      "options": [
        "受路徑壓縮影響",
        "與邊數成正比",
        "受秩合併影響",
        "接近常數時間"
      ],
      "answers": [
        "受路徑壓縮影響",
        "受秩合併影響",
        "接近常數時間"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於互斥集（Disjoint-set），下列敘述正確的是？",
      "options": [
        "主要用於快速排序",
        "支援合併操作",
        "支援搜尋元素所屬集合",
        "用於維護連通分量"
      ],
      "answers": [
        "支援合併操作",
        "支援搜尋元素所屬集合",
        "用於維護連通分量"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在 Kruskal 演算法中，操作包括？",
      "options": [
        "MAKE-SET",
        "DECREASE-KEY",
        "FIND-SET",
        "UNION"
      ],
      "answers": [
        "MAKE-SET",
        "FIND-SET",
        "UNION"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "MST 的 [__1__] 演算法的時間複雜度與 E log E 有關 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "kruskal"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Kruskal 演算法用於維護集合的資料結構稱為 [__1__] (請用英文小寫回答，單字間留一空白)",
      "options": [],
      "answers": [
        "disjoint set"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Prim 演算法的運作邏輯類似於？",
      "options": [
        "合併排序",
        "桶排序",
        "Dijkstra 最短路徑演算法",
        "快速排序"
      ],
      "answers": [
        "Dijkstra 最短路徑演算法"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Prim 演算法在每一步會選擇什麼樣的邊加入？",
      "options": [
        "任意邊",
        "跨越切且權重最小的邊",
        "跨越切且權重最大的邊",
        "最短的迴路邊"
      ],
      "answers": [
        "跨越切且權重最小的邊"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Prim 演算法的優化可利用？",
      "options": [
        "雜湊表",
        "費波那契堆積（Fibonacci heap）",
        "陣列",
        "二元堆積（Binary heap）"
      ],
      "answers": [
        "費波那契堆積（Fibonacci heap）",
        "二元堆積（Binary heap）"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Prim 演算法的關鍵技術？",
      "options": [
        "記錄已訪問頂點",
        "貪婪選擇輕邊",
        "遞迴搜尋所有路徑",
        "動態更新頂點權重"
      ],
      "answers": [
        "記錄已訪問頂點",
        "貪婪選擇輕邊",
        "動態更新頂點權重"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 Prim 演算法，下列正確的是？",
      "options": [
        "使用優先佇列來選取輕邊",
        "需先排序所有邊",
        "從單一頂點開始生長",
        "適合稠密圖（Dense graphs）"
      ],
      "answers": [
        "使用優先佇列來選取輕邊",
        "從單一頂點開始生長",
        "適合稠密圖（Dense graphs）"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 演算法從單一頂點開始生長 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "prim"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列有關 Kruskal 與 Prim 的比較？",
      "options": [
        "Prim 對頂點操作",
        "Kruskal 對邊操作",
        "Kruskal 適合稀疏圖",
        "Prim 適合稀疏圖"
      ],
      "answers": [
        "Prim 對頂點操作",
        "Kruskal 對邊操作",
        "Kruskal 適合稀疏圖"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "常用的 MST 演算法包括？",
      "options": [
        "Prim 演算法",
        "Dijkstra 演算法",
        "Bellman-Ford 演算法",
        "Kruskal 演算法"
      ],
      "answers": [
        "Prim 演算法",
        "Kruskal 演算法"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "        (B)------- 6 -------(C)\n       / |                 / | \\\n      3  |                2  |  5\n     /   |               /   |   \\\n   (A)   8             (F)   4   (E)\n     \\   |               \\   |   /\n      7  |                1  |  9\n       \\ |                 \\ | /\n        (D)--------9---------(G)\n若使用 KRUSKAL 的演算法  請 找出 最先選中的三邊 [__1__] (請用(ab) 代表一個邊， 英文字母順序小的在前  寫法格式  (ab)(bc)(cd)  )",
      "options": [],
      "answers": [
        "(AB)(CF)(FG)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "        (B)------- 6 -------(C)\n       / |                 / | \\\n      3  |                2  |  5\n     /   |               /   |   \\\n   (A)   8             (F)   4   (E)\n     \\   |               \\   |   /\n      7  |                1  |  9\n       \\ |                 \\ | /\n        (D)--------9---------(G)\n若使用 prim 的演算法  由A點出發  請 找出 最先選中的三邊 [__1__] (請用(ab) 代表一個邊， 英文字母順序小的在前  寫法格式  (ab)(bc)(cd)  )",
      "options": [],
      "answers": [
        "(AB)(BC)(CF)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "        (B)------- 6 -------(C)\n       / |                 / | \\\n      3  |                2  |  5\n     /   |               /   |   \\\n   (A)   8             (F)   4   (E)\n     \\   |               \\   |   /\n      7  |                1  |  9\n       \\ |                 \\ | /\n        (D)--------9---------(G)\n若使用 PRIM的演算法  請 找出 最小生成樹 (MST) 總成本 [__1__] (請用數字)",
      "options": [],
      "answers": [
        "24"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "        (B)------- 6 -------(C)\n       / |                 / | \\\n      3  |                2  |  5\n     /   |               /   |   \\\n   (A)   8             (F)   4   (E)\n     \\   |               \\   |   /\n      7  |                1  |  9\n       \\ |                 \\ | /\n        (D)--------9---------(G)\n若使用 KRUSKAL 的演算法  請 找出 選中的邊 [__1__] (請用(ab) 代表一個邊， 英文字母順序小的在前  寫法格式  (ab)(bc)(cd)  )",
      "options": [],
      "answers": [
        "(AB)(AD)(BC)(CE)(CF)(FG)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "       (B)------- 3 -------(C)\n       / |                 / |\n      2  |                1  |\n     /   |               /   |\n   (A)   6             (E)   4\n     \\   |               \\   |\n      5  |                7  |\n       \\ |                 \\ |\n        (D)--------7---------(E)\n若使用 KRUSKAL 的演算法  請 找出 最先挑選出的 三個邊 [__1__] (請用(ab) 代表一個邊， 英文字母順序小的在前  寫法格式  (ab)(bc)(cd)  )",
      "options": [],
      "answers": [
        "(AB)(BC)(CE)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "       (B)------- 3 -------(C)\n       / |                 / |\n      2  |                1  |\n     /   |               /   |\n   (A)   6             (E)   4\n     \\   |               \\   |\n      5  |                7  |\n       \\ |                 \\ |\n        (D)--------7---------(E)\n若使用 KRUSKAL 的演算法  請 找出 最小的成本 [__1__] (請用數字 )",
      "options": [],
      "answers": [
        "10"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "       (B)------- 3 -------(C)\n       / |                 / |\n      2  |                1  |\n     /   |               /   |\n   (A)   6             (E)   4\n     \\   |               \\   |\n      5  |                7  |\n       \\ |                 \\ |\n        (D)--------7---------(E)\n若使用 prim 的演算法  由A點出發  請 找出 最先選中的三邊 [__1__] (請用(ab) 代表一個邊， 英文字母順序小的在前  寫法格式  (ab)(bc)(cd)  )",
      "options": [],
      "answers": [
        "(AB)(BC)(CE)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "        (b)------- 8 -------(c)------- 7 -------(d)\n       / |                 / | \\                 | \\\n      4  |               2   |  4                |  9\n     /   |              /    |   \\               |   \\\n   (a)  11           (i)     |    \\             14   (e)\n     \\   |          /  \\     |     \\             |   /\n      8  |         7    6    |      \\            |  10\n       \\ |        /      \\   |       \\           | /\n        (h)----- 1 ------(g)------- 2 -------(f)\n若使用 PRIM 的演算法 由a 點開始 請 找出 最先挑選出的 三個邊 [__1__] (請用(ab) 代表一個邊， 英文字母順序小的在前  寫法格式  (ab)(bc)(cd)  )",
      "options": [],
      "answers": [
        "(ab)(bc)(ci)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "        (b)------- 8 -------(c)------- 7 -------(d)\n       / |                 / | \\                 | \\\n      4  |               2   |  4                |  9\n     /   |              /    |   \\               |   \\\n   (a)  11           (i)     |    \\             14   (e)\n     \\   |          /  \\     |     \\             |   /\n      8  |         7    6    |      \\            |  10\n       \\ |        /      \\   |       \\           | /\n        (h)----- 1 ------(g)------- 2 -------(f)\n若使用 KRUSKAL 的演算法 請 找出 最先挑選的 三個邊 [__1__] (請用(ab) 代表一個邊， 英文字母順序小的在前  寫法格式  (ab)(bc)(cd)  )",
      "options": [],
      "answers": [
        "(ci)(fg)(gh)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "        (b)------- 8 -------(c)------- 7 -------(d)\n       / |                 / | \\                 | \\\n      4  |               2   |  4                |  9\n     /   |              /    |   \\               |   \\\n   (a)  11           (i)     |    \\             14   (e)\n     \\   |          /  \\     |     \\             |   /\n      8  |         7    6    |      \\            |  10\n       \\ |        /      \\   |       \\           | /\n        (h)----- 1 ------(g)------- 2 -------(f)\n若使用 KRUSKAL 的演算法 請 找出 的生成樹 最小成本是 [__1__] (請填數字 )",
      "options": [],
      "answers": [
        "29"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "       (B)------- 9 -------(C)------- 6 -------(D)\n       / |                 / | \\                 | \\\n      3  |               2   |  5                |  8\n     /   |              /    |   \\               |   \\\n   (A)  10           (I)     |    \\             12   (E)\n     \\   |          /  \\     |     \\             |   /\n      7  |         4    7    |      \\            |  11\n       \\ |        /      \\   |       \\           | /\n        (H)====== 1 ======(G)------- 3 -------(F)\n若使用 KRUSKAL 的演算法  請 找出 最先挑選出的 四個邊 [__1__] (請用(ab) 代表一個邊， 英文字母順序小的在前  寫法格式  (ab)(bc)(cd)  )",
      "options": [],
      "answers": [
        "(AB)(CI)(FG)(GH)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "       (B)------- 9 -------(C)------- 6 -------(D)\n       / |                 / | \\                 | \\\n      3  |               2   |  5                |  8\n     /   |              /    |   \\               |   \\\n   (A)  10           (I)     |    \\             12   (E)\n     \\   |       /     \\     |     \\             |   /\n      7  |    4         7    |      \\            |  11\n       \\ |  /            \\   |       \\           | /\n        (H)====== 1 ======(G)------- 3 -------(F)\n若使用 PRIM 的演算法 由A 點開始 請 找出 最先挑選出的 三個邊 [__1__] (請用(ab) 代表一個邊， 英文字母順序小的在前  寫法格式  (ab)(bc)(cd)  )",
      "options": [],
      "answers": [
        "(AB)(AH)(GH)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 12 章：最小生成樹",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "       (B)------- 9 -------(C)------- 6 -------(D)\n       / |                 / | \\                 | \\\n      3  |               2   |  5                |  8\n     /   |              /    |   \\               |   \\\n   (A)  10           (I)     |    \\             12   (E)\n     \\   |          /  \\     |     \\             |   /\n      7  |         4    7    |      \\            |  11\n       \\ |        /      \\   |       \\           | /\n        (H)====== 1 ======(G)------- 3 -------(F)\n若使用 KRUSKAL 的演算法  請 找出 最後挑出的 成本 [__1__] (請用數字)",
      "options": [],
      "answers": [
        "34"
      ]
    }
  ]
});
