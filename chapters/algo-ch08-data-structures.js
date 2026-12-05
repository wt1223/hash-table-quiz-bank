// 演算法題庫 — 第 8 章：基礎資料結構（Basic Data Structures）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "algo-ch08",
  "course": "演算法",
  "name": "第 8 章：基礎資料結構",
  "questions": [
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當堆疊已滿時再進行 push 操作，會發生什麼？",
      "options": [
        "溢位 (Overflow)",
        "下溢 (Underflow)",
        "正常執行",
        "自動擴展"
      ],
      "answers": [
        "溢位 (Overflow)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "雙向鏈結串列相比單向鏈結串列的優點？",
      "options": [
        "更容易刪除節點",
        "每個節點節省記憶體",
        "更容易在節點前插入",
        "支援反向遍歷"
      ],
      "answers": [
        "更容易刪除節點",
        "更容易在節點前插入",
        "支援反向遍歷"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "雙向鏈結串列每個節點通常包含 [__1__] 與 prev 指標 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "next"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些操作會改變鏈結串列的結構？",
      "options": [
        "INSERT",
        "SEARCH",
        "DELETE",
        "TRAVERSE"
      ],
      "answers": [
        "INSERT",
        "DELETE"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在指標實作中，物件通常透過 [__1__] 進行配置 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "allocate"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "垃圾回收器（Garbage Collector）的功能是？",
      "options": [
        "清理檔案系統",
        "自動回收不再使用的記憶體",
        "排序陣列",
        "優化堆疊存取"
      ],
      "answers": [
        "自動回收不再使用的記憶體"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在鏈結串列中，刪除節點 x 後需更新其前後節點的 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "pointers"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "鏈結串列的搜尋操作需要進行 [__1__] 遍歷 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "linear"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "鏈結串列相比陣列的優勢為？",
      "options": [
        "隨機存取速度快",
        "插入與刪除彈性較大",
        "記憶體連續",
        "無需儲存指標"
      ],
      "answers": [
        "插入與刪除彈性較大"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "指標 nil[L] 在鏈結串列中通常用於？",
      "options": [
        "錯誤紀錄",
        "指向下一個清單",
        "作為哨兵(Sentinel)節點",
        "儲存資料"
      ],
      "answers": [
        "作為哨兵(Sentinel)節點"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "陣列實作 vs 指標實作，下列敘述正確的是？",
      "options": [
        "指標實作無需記憶體",
        "陣列實作空間固定",
        "陣列實作存取快",
        "指標實作插入彈性好"
      ],
      "answers": [
        "陣列實作空間固定",
        "陣列實作存取快",
        "指標實作插入彈性好"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪種結構支援 FIFO？",
      "options": [
        "二元樹",
        "堆疊",
        "佇列",
        "陣列"
      ],
      "answers": [
        "佇列"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在雙向鏈結串列中，刪除節點 x 需要？",
      "options": [
        "prev[next[x]] = prev[x]",
        "更新指標",
        "移動資料",
        "next[prev[x]] = next[x]"
      ],
      "answers": [
        "prev[next[x]] = prev[x]",
        "更新指標",
        "next[prev[x]] = next[x]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "垃圾回收機制的應用場景為？",
      "options": [
        "陣列大小變更",
        "動態物件管理",
        "指標安全性提升",
        "記憶體洩漏預防"
      ],
      "answers": [
        "動態物件管理",
        "指標安全性提升",
        "記憶體洩漏預防"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在指標實作中，節點的記憶體通常透過什麼分配？",
      "options": [
        "自動分配",
        "編譯器決定",
        "動態配置 (例如 malloc/new)",
        "靜態宣告"
      ],
      "answers": [
        "動態配置 (例如 malloc/new)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "鏈結串列（Linked List）的節點通常包含什麼？",
      "options": [
        "僅指標",
        "鍵值與指標",
        "整數陣列",
        "僅鍵值"
      ],
      "answers": [
        "鍵值與指標"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "動態記憶體配置通常使用 [__1__] 函數 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "malloc"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "PUSH(S, x)\n1 top[S] <- top[S] + 1\n2 [__1__] <- x\nPOP(S)\n1 if STACK-EMPTY(S)\n2 then error \"underflow\"\n3 else top[S] <- top[S] - 1\n4 return [__2__]",
      "options": [],
      "answers": [
        "S[top[S]]/S[top[S]+1]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "環狀鏈結串列適用於？",
      "options": [
        "需要常數時間尋找最值",
        "處理 buffer",
        "作業系統排程",
        "需要循環遍歷的系統"
      ],
      "answers": [
        "處理 buffer",
        "作業系統排程",
        "需要循環遍歷的系統"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當堆疊無法再容納新元素時，稱為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "overflow"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "鏈結串列的常見變體有？",
      "options": [
        "單向鏈結串列",
        "佇列",
        "環狀鏈結串列",
        "雙向鏈結串列"
      ],
      "answers": [
        "單向鏈結串列",
        "環狀鏈結串列",
        "雙向鏈結串列"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "鏈結串列是一種 [__1__] 資料結構 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "dynamic"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在陣列實作的堆疊中，需要維護的資訊有？",
      "options": [
        "每個節點的指標",
        "陣列最大容量",
        "top 指標",
        "陣列內容"
      ],
      "answers": [
        "陣列最大容量",
        "top 指標",
        "陣列內容"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "堆疊支援的基本操作包含？",
      "options": [
        "PUSH",
        "STACK-EMPTY",
        "POP",
        "SEARCH"
      ],
      "answers": [
        "PUSH",
        "STACK-EMPTY",
        "POP"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "堆疊刪除空堆疊的操作會造成 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "underflow"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "鏈結串列的節點通常包含一個關鍵字域稱為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "key"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "鏈結串列中的哨兵節點通常稱為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "sentinel"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "佇列的 head 指標通常指向？",
      "options": [
        "最後一個插入的元素",
        "下一個將被移除的元素",
        "隊伍中間的元素",
        "NULL"
      ],
      "answers": [
        "下一個將被移除的元素"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些結構是動態的？",
      "options": [
        "鏈結串列",
        "靜態陣列",
        "堆疊",
        "佇列"
      ],
      "answers": [
        "鏈結串列",
        "堆疊",
        "佇列"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 PUSH 操作，下列何者正確？",
      "options": [
        "檢查 overflow",
        "檢查 underflow",
        "增加 top 指標",
        "將值放入 stack[top]"
      ],
      "answers": [
        "檢查 overflow",
        "增加 top 指標",
        "將值放入 stack[top]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當堆疊為空時再進行 pop 操作，會發生什麼？",
      "options": [
        "溢位 (Overflow)",
        "正常執行",
        "無反應",
        "下溢 (Underflow)"
      ],
      "answers": [
        "下溢 (Underflow)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "佇列支援的基本操作包含？",
      "options": [
        "IS-EMPTY",
        "SEARCH",
        "DEQUEUE",
        "ENQUEUE"
      ],
      "answers": [
        "IS-EMPTY",
        "DEQUEUE",
        "ENQUEUE"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "堆疊（Stack）資料結構遵循哪種原則？",
      "options": [
        "隨機存取",
        "優先級最高先出",
        "先進先出 (FIFO)",
        "後進先出 (LIFO)"
      ],
      "answers": [
        "後進先出 (LIFO)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "環狀鏈結串列（Circular Linked List）的最後一個節點指向？",
      "options": [
        "隨機節點",
        "第一個節點 (頭節點)",
        "NULL",
        "自己"
      ],
      "answers": [
        "第一個節點 (頭節點)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些是動態集合（Dynamic Set）操作？",
      "options": [
        "INSERT",
        "SEARCH",
        "SORT",
        "DELETE"
      ],
      "answers": [
        "INSERT",
        "SEARCH",
        "DELETE"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "佇列移除操作稱為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "dequeue"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪種結構支援 LIFO？",
      "options": [
        "佇列",
        "陣列",
        "雜湊表",
        "堆疊"
      ],
      "answers": [
        "堆疊"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "佇列遵循 [__1__] 原則 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "fifo"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哨兵節點通常用於？",
      "options": [
        "鏈結串列",
        "雜湊表",
        "佇列",
        "二元樹"
      ],
      "answers": [
        "鏈結串列",
        "雜湊表",
        "二元樹"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於雙向鏈結串列，下列正確的有？",
      "options": [
        "每個節點有 next 指標",
        "支援 O(1) 雙向遍歷",
        "插入節點需更新多個指標",
        "每個節點有 prev 指標"
      ],
      "answers": [
        "每個節點有 next 指標",
        "支援 O(1) 雙向遍歷",
        "插入節點需更新多個指標",
        "每個節點有 prev 指標"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "堆疊的 top 指標通常初始值設定為？",
      "options": [
        "設定為 NULL",
        "設定為 1",
        "設定為 -1",
        "設定為 0"
      ],
      "answers": [
        "設定為 0"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "處理不再使用的物件的機制稱為 [__1__] (請用小寫英文回答，單字間留一空白)",
      "options": [],
      "answers": [
        "garbage collection"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "鏈結串列的節點表示法通常包含？",
      "options": [
        "prev 指標",
        "key 欄位",
        "length 欄位",
        "next 指標"
      ],
      "answers": [
        "prev 指標",
        "key 欄位",
        "next 指標"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "如果一個鏈結串列的 head 為 NULL，代表？",
      "options": [
        "該清單已滿",
        "該清單為空",
        "該清單為環狀",
        "該清單只有一個元素"
      ],
      "answers": [
        "該清單為空"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "LIST_INSERT(L, x)\n1 next[x] <- head[L]\n2 if head[L] != NIL\n3 then [__1__] <- x\n4 head[L] <- x\n5 prev[x] <- NIL",
      "options": [],
      "answers": [
        "prev[head[L]]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在堆疊中，刪除操作稱為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "pop"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "環狀鏈結串列最後一個節點指向 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "head"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在雙向鏈結串列中，每個節點通常有幾個指標？",
      "options": [
        "4",
        "1",
        "2",
        "3"
      ],
      "answers": [
        "2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "LIST_DELETE(L, x)\n▪ (Call LIST_SEARCH first O(n))\n1 if prev[x] != NIL\n2 then [__1__] <- next[x]\n3 else head[L] <- next[x]\n4 if next[x] != NIL\n5 then prev[next[x]] <- [__2__]",
      "options": [],
      "answers": [
        "next[prev[x]]/prev[x]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在單向鏈結串列中，刪除一個節點的時間複雜度（已知指標）為？",
      "options": [
        "O(n)",
        "O(log n)",
        "O(n log n)",
        "O(1)"
      ],
      "answers": [
        "O(1)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "鏈結串列的插入操作？",
      "options": [
        "可以在 head 插入",
        "可以在 tail 插入",
        "可以在中間插入",
        "不需要指標移動"
      ],
      "answers": [
        "可以在 head 插入",
        "可以在 tail 插入",
        "可以在中間插入"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "鏈結串列中的 search 操作複雜度取決於？",
      "options": [
        "是否為排序列表",
        "清單長度",
        "指標的存取速度",
        "是否為環狀結構"
      ],
      "answers": [
        "清單長度"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "佇列（Queue）資料結構遵循哪種原則？",
      "options": [
        "隨機存取",
        "後進先出 (LIFO)",
        "先進先出 (FIFO)",
        "優先級最高先出"
      ],
      "answers": [
        "先進先出 (FIFO)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在佇列中，插入操作通常稱為？",
      "options": [
        "enqueue",
        "dequeue",
        "pop",
        "push"
      ],
      "answers": [
        "enqueue"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "鏈結串列的刪除操作需要注意？",
      "options": [
        "更新前一個節點的 next 指標",
        "處理刪除頭尾節點的特殊情況",
        "刪除後釋放記憶體",
        "更新下一個節點的 prev 指標"
      ],
      "answers": [
        "更新前一個節點的 next 指標",
        "處理刪除頭尾節點的特殊情況",
        "刪除後釋放記憶體",
        "更新下一個節點的 prev 指標"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者是雙向鏈結串列（Doubly Linked List）的特點？",
      "options": [
        "固定大小",
        "僅能向前遍歷",
        "可同時向前與向後遍歷",
        "僅能向後遍歷"
      ],
      "answers": [
        "可同時向前與向後遍歷"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哨兵節點（Sentinel）的好處是？",
      "options": [
        "增加程式碼可讀性",
        "減少條件判斷式",
        "簡化邊界條件處理",
        "節省額外記憶體"
      ],
      "answers": [
        "增加程式碼可讀性",
        "減少條件判斷式",
        "簡化邊界條件處理"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在堆疊中，刪除操作通常稱為？",
      "options": [
        "push",
        "dequeue",
        "enqueue",
        "pop"
      ],
      "answers": [
        "pop"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在佇列中，插入操作稱為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "enqueue"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 8 章：基礎資料結構",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "堆疊遵循 [__1__] 原則 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "lifo"
      ]
    }
  ]
});
