// 演算法題庫 — 第 13 章：單源最短路徑（Single-Source Shortest Paths）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "algo-ch13",
  "course": "演算法",
  "name": "第 13 章：單源最短路徑",
  "questions": [
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "單源最短路徑問題的目標是？",
      "options": [
        "從單一源點到特定終點",
        "尋找圖中的所有環",
        "從所有點到所有點的最短距離",
        "從單一源點到所有其他頂點的最短距離"
      ],
      "answers": [
        "從單一源點到所有其他頂點的最短距離"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "路徑的權重定義為？",
      "options": [
        "路徑長度",
        "路徑上邊權重的乘積",
        "路徑上最大的權重",
        "路徑上所有邊權重的總和"
      ],
      "answers": [
        "路徑上所有邊權重的總和"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "最短路徑問題的變體包含？",
      "options": [
        "單目標最短路徑",
        "單對最短路徑",
        "全對最短路徑",
        "單源最短路徑"
      ],
      "answers": [
        "單目標最短路徑",
        "單對最短路徑",
        "全對最短路徑",
        "單源最短路徑"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "最短路徑的權重定義適用於？",
      "options": [
        "有向圖",
        "加權圖",
        "循環圖",
        "存在負權重邊的圖"
      ],
      "answers": [
        "有向圖",
        "加權圖",
        "循環圖",
        "存在負權重邊的圖"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "最短路徑定義適用於 [__1__] 邊權重的圖 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "directed"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "單源最短路徑問題中，d[v] 代表什麼？",
      "options": [
        "v 到源點的距離",
        "v 的直接前驅",
        "目前從源點到 v 的最短路徑估計值",
        "v 的權重"
      ],
      "answers": [
        "目前從源點到 v 的最短路徑估計值"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "初始化單源最短路徑時，源點的距離設為？",
      "options": [
        "為無窮大",
        "為0",
        "為-1",
        "為1"
      ],
      "answers": [
        "為0"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "圖中，若 d[v] = ∞，代表什麼？",
      "options": [
        "頂點 v 不存在",
        "尚未到達頂點 v",
        "距離為 0",
        "頂點 v 為源點"
      ],
      "answers": [
        "尚未到達頂點 v"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "關於單源最短路徑，下列正確的是？",
      "options": [
        "最短路徑一定是唯一的",
        "鬆弛次數越多越慢",
        "子路徑也是最短路徑",
        "最短路徑一定包含所有頂點"
      ],
      "answers": [
        "子路徑也是最短路徑"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "最短路徑具有什麼樣的結構特性？",
      "options": [
        "重疊子問題",
        "線性結構",
        "最佳子結構 (Optimal substructure)",
        "隨機結構"
      ],
      "answers": [
        "最佳子結構 (Optimal substructure)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "最短路徑的最佳子結構意指？",
      "options": [
        "無法被分解",
        "可以定義遞迴關係",
        "可以透過子問題求解",
        "最短路徑的子路徑也是最短路徑"
      ],
      "answers": [
        "可以定義遞迴關係",
        "可以透過子問題求解",
        "最短路徑的子路徑也是最短路徑"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "最短路徑問題具備 [__1__] 子結構特性 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "optimal"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當邊 (u, v) 被鬆弛後，v 的前驅（predecessor）會更新為？",
      "options": [
        "源點",
        "v 本身",
        "無",
        "u"
      ],
      "answers": [
        "u"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "最短路徑樹（Shortest-path tree）是？",
      "options": [
        "可能不唯一",
        "一種生成樹",
        "所有節點到源點的路徑皆最短",
        "包含所有頂點"
      ],
      "answers": [
        "可能不唯一",
        "一種生成樹",
        "所有節點到源點的路徑皆最短",
        "包含所有頂點"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於前驅子圖 (Predecessor subgraph)？",
      "options": [
        "包含源點到各點路徑",
        "是最短路徑樹",
        "由前驅指標組成",
        "可能會形成迴路"
      ],
      "answers": [
        "包含源點到各點路徑",
        "是最短路徑樹",
        "由前驅指標組成"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "最短路徑樹由 [__1__] 指標組成 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "predecessor"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "單源最短路徑最終生成的結構為 [__1__] 樹 (請用小寫英文回答，單字間留一空白)",
      "options": [],
      "answers": [
        "shortest path"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在鬆弛操作中，d[v] > d[u] + w(u, v) 時會發生什麼？",
      "options": [
        "更新 d[v]",
        "保持原樣",
        "刪除邊",
        "回報錯誤"
      ],
      "answers": [
        "更新 d[v]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "鬆弛（Relaxation）操作的目的是？",
      "options": [
        "增加邊權重",
        "找到最大路徑",
        "刪除邊",
        "更新頂點的最短路徑估計值"
      ],
      "answers": [
        "更新頂點的最短路徑估計值"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於鬆弛操作的正確敘述？",
      "options": [
        "不一定改變 d[v]",
        "會降低 d[v] 的值",
        "僅在 d[u] + w(u, v) < d[v] 時執行",
        "必須進行 V 次"
      ],
      "answers": [
        "不一定改變 d[v]",
        "會降低 d[v] 的值",
        "僅在 d[u] + w(u, v) < d[v] 時執行"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "鬆弛操作滿足的性質包括？",
      "options": [
        "上界性質",
        "收斂性質",
        "隨機性",
        "路徑鬆弛性質"
      ],
      "answers": [
        "上界性質",
        "收斂性質",
        "路徑鬆弛性質"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "鬆弛操作的正確順序會影響？",
      "options": [
        "最短路徑的正確性",
        "最終結果",
        "收斂速度",
        "執行效能"
      ],
      "answers": [
        "收斂速度",
        "執行效能"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "如果 d[v] > d[u] + w(u, v)，則執行 [__1__] 操作 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "relaxation"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "鬆弛操作中 w(u, v) 代表邊的 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "weight"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "單源最短路徑的演算法核心操作為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "relaxation"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "對於負權重圖，可行的方法有？",
      "options": [
        "Dijkstra",
        "Bellman-Ford",
        "SPFA",
        "窮舉法"
      ],
      "answers": [
        "Bellman-Ford",
        "SPFA",
        "窮舉法"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些情況會導致最短路徑不存在？",
      "options": [
        "孤立頂點",
        "負權重路徑",
        "存在負權環且可達",
        "圖不連通"
      ],
      "answers": [
        "負權重路徑",
        "存在負權環且可達"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "如果圖中沒有負權環，Bellman-Ford 的執行結果？",
      "options": [
        "無法預測",
        "保證能找到最短路徑",
        "可能失敗",
        "只適用於小型圖"
      ],
      "answers": [
        "保證能找到最短路徑"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Bellman-Ford 演算法中，總共需要鬆弛幾次所有邊？",
      "options": [
        "V-1 次",
        "V 次",
        "E 次",
        "log V 次"
      ],
      "answers": [
        "V-1 次"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Bellman-Ford 演算法的基礎是什麼？",
      "options": [
        "鬆弛操作 (Relaxation)",
        "堆積排序",
        "線性規劃",
        "深度優先搜尋"
      ],
      "answers": [
        "鬆弛操作 (Relaxation)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Bellman-Ford 演算法可以用來解決？",
      "options": [
        "包含負權重邊的圖",
        "無向圖",
        "僅包含正權重邊的圖",
        "空圖"
      ],
      "answers": [
        "包含負權重邊的圖"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Bellman-Ford 鬆弛操作次數為何是 V-1？",
      "options": [
        "超過 V-1 次不會再更新",
        "因為最短路徑最多有 V-1 條邊",
        "路徑不可能包含迴路",
        "這是實驗結果"
      ],
      "answers": [
        "超過 V-1 次不會再更新",
        "因為最短路徑最多有 V-1 條邊",
        "路徑不可能包含迴路"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Bellman-Ford 演算法可以用於？",
      "options": [
        "計算最短路徑",
        "包含負權重邊的圖",
        "僅限非負權重圖",
        "偵測負權環"
      ],
      "answers": [
        "計算最短路徑",
        "包含負權重邊的圖",
        "偵測負權環"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Bellman-Ford 的執行步驟？",
      "options": [
        "重複 V-1 次所有邊的鬆弛",
        "檢查是否存在負權環",
        "初始化源點距離為 0",
        "使用優先佇列"
      ],
      "answers": [
        "重複 V-1 次所有邊的鬆弛",
        "檢查是否存在負權環",
        "初始化源點距離為 0"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Bellman-Ford 需要進行 [__1__] 次全圖邊鬆弛 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "v-1"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Bellman-Ford 演算法的時間複雜度通常為 [__1__] (請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "O(VE)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "BELLMAN-FORD(G, w, s)\n1  INITIALIZE-SINGLE-SOURCE(G, s)\n2  for i <- 1 to |V(G)| - 1\n3      do for each edge (u, v) in E[G]\n4          do [__1__]\n5  for each edge (u, v) in E[G]\n6      do if [__2__]\n7          then return FALSE\n8  return TRUE\n\n請完成 BELLMAN-FORD虛擬碼",
      "options": [],
      "answers": [
        "RELAX(u,v,w)/d[v]>d[u]+w(u,v)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "如果圖中存在負權環（negative-weight cycle），Bellman-Ford 演算法會？",
      "options": [
        "找到最短路徑",
        "回報存在負權環",
        "進入無限迴圈",
        "回報路徑不存在"
      ],
      "answers": [
        "回報存在負權環"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Bellman-Ford 偵測負權環的方法？",
      "options": [
        "檢查是否有 d[v] > d[u] + w(u, v)",
        "無特別方法",
        "執行第 V 次鬆弛",
        "確認路徑總權重是否減少"
      ],
      "answers": [
        "檢查是否有 d[v] > d[u] + w(u, v)",
        "執行第 V 次鬆弛",
        "確認路徑總權重是否減少"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "對一個圖 G(v, e), Bellman-Ford 演算法檢查負權環需進行 [__1__] 次鬆弛 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "v"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Bellman-Ford 能夠偵測 [__1__] 權環 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "negative"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Dijkstra 演算法是一種什麼策略？",
      "options": [
        "動態規劃",
        "分治法",
        "貪婪演算法",
        "窮舉法"
      ],
      "answers": [
        "貪婪演算法"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Dijkstra 演算法在選定頂點後？",
      "options": [
        "可以重新評估",
        "不再重新評估該頂點的距離",
        "必須回溯",
        "會檢查所有邊"
      ],
      "answers": [
        "不再重新評估該頂點的距離"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Dijkstra 演算法適用於權重為？",
      "options": [
        "任意權重",
        "權重皆為 0",
        "非負權重 (Non-negative)",
        "負權重"
      ],
      "answers": [
        "非負權重 (Non-negative)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 Dijkstra 演算法，正確的有？",
      "options": [
        "無法偵測負權環",
        "貪婪策略",
        "效率高於 Bellman-Ford",
        "只能處理非負權重"
      ],
      "answers": [
        "無法偵測負權環",
        "貪婪策略",
        "效率高於 Bellman-Ford",
        "只能處理非負權重"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "導致 Dijkstra 演算法無法處理負權重的原因？",
      "options": [
        "距離可能被過早定案",
        "執行速度太快",
        "鬆弛操作依賴非負性",
        "貪婪選擇假設不成立"
      ],
      "answers": [
        "距離可能被過早定案",
        "鬆弛操作依賴非負性",
        "貪婪選擇假設不成立"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 Dijkstra 的貪婪選擇，指的？",
      "options": [
        "局部最佳導致全局最佳",
        "確定該頂點的最短路徑",
        "每次選擇當前距離最小的頂點",
        "考慮所有路徑"
      ],
      "answers": [
        "局部最佳導致全局最佳",
        "確定該頂點的最短路徑",
        "每次選擇當前距離最小的頂點"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Dijkstra 演算法不適用於包含 [__1__] 權重邊的圖 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "negative"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Dijkstra 演算法通常使用哪種資料結構來選取最小距離頂點？",
      "options": [
        "陣列",
        "堆疊",
        "優先佇列 (Priority Queue)",
        "鏈結串列"
      ],
      "answers": [
        "優先佇列 (Priority Queue)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者是 Dijkstra 演算法的時間複雜度（使用二元堆積）？",
      "options": [
        "O(V log V)",
        "O(E log V)",
        "O(V^2)",
        "O(VE)"
      ],
      "answers": [
        "O(E log V)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Dijkstra 演算法的優化可使用？",
      "options": [
        "雜湊表",
        "二元堆積",
        "斐波那契堆積",
        "鏈結串列"
      ],
      "answers": [
        "二元堆積",
        "斐波那契堆積"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Dijkstra 演算法通常使用 [__1__] 佇列進行實作 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "priority"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列何者是 Dijkstra 演算法的關鍵步驟？",
      "options": [
        "更新優先佇列",
        "隨機選擇頂點",
        "鬆弛該頂點的所有出邊",
        "提取具有最小 d[v] 的頂點"
      ],
      "answers": [
        "更新優先佇列",
        "鬆弛該頂點的所有出邊",
        "提取具有最小 d[v] 的頂點"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "DIJKSTRA(G, w, s)\n1  INITIALIZE-SINGLE-SOURCE(G, s)\n2  S <- ∅\n3  Q <- V[G]\n4  while Q ≠ ∅\n5      do u <- EXTRACT-MIN(Q)\n6         S <- S ∪ {u}\n7         for each vertex v ∈ [__1__]\n8             do [__2__]\n\n請完成Dijkstra  演算法虛擬碼",
      "options": [],
      "answers": [
        "Adj[u]/RELAX(u,v,w)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Bellman-Ford 與 Dijkstra 的差異？",
      "options": [
        "時間複雜度不同",
        "策略不同",
        "目標不同",
        "處理負權重能力不同"
      ],
      "answers": [
        "時間複雜度不同",
        "策略不同",
        "處理負權重能力不同"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請問上面的圖 由BELLMAN-FORD 演算法 進行下一步修正後 s u v x y 點的值分別是多少 [__1__] (請用數字 格式 : 5,7,8,9,2)",
      "options": [],
      "answers": [
        "0,2,4,7,-2"
      ],
      "image": "images/algo-ch13-056.png"
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請問上面的圖 由BELLMAN-FORD 演算法 進行下一步修正後 s u v x y 點的值分別是多少 [__1__] (請用數字 格式 : 5,7,8,9,2)",
      "options": [],
      "answers": [
        "0,6,4,7,2"
      ],
      "image": "images/algo-ch13-057.png"
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請問上面的圖 由Dijkstra 演算法 進行下一步修正後 s u v x y 點的值分別是多少 [__1__] (請用數字 格式 : 5,7,8,9,2)",
      "options": [],
      "answers": [
        "0,8,13,5,7"
      ],
      "image": "images/algo-ch13-058.png"
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請問上面的圖 由Dijkstra 演算法 進行下一步修正後 s u v x y 點的值分別是多少 [__1__] (請用數字 格式 : 5,7,8,9,2)",
      "options": [],
      "answers": [
        "0,8,9,5,7"
      ],
      "image": "images/algo-ch13-059.png"
    },
    {
      "course": "演算法",
      "chapter": "第 13 章：單源最短路徑",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請問上面的圖 由Dijkstra 演算法 演算法做到最後 s u v x y 點的值分別是多少 [__1__] (請用數字 格式 : 5,7,8,9,2)",
      "options": [],
      "answers": [
        "0,8,9,5,7"
      ],
      "image": "images/algo-ch13-060.png"
    }
  ]
});
