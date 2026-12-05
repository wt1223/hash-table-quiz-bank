// 演算法題庫 — 第 4 章：堆積與優先佇列（Heap & Priority Queue）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "algo-ch04",
  "course": "演算法",
  "name": "第 4 章：堆積與優先佇列",
  "questions": [
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "二元堆積（Binary Heap）可以被視為哪種資料結構？",
      "options": [
        "完全二元樹",
        "雜湊表",
        "連結串列",
        "圖"
      ],
      "answers": [
        "完全二元樹"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "堆積的類型有哪些？",
      "options": [
        "Binary-Heap",
        "Min-Heap",
        "Max-Heap",
        "Linked-Heap"
      ],
      "answers": [
        "Binary-Heap",
        "Min-Heap",
        "Max-Heap"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "堆積的完整樹形狀意味著？",
      "options": [
        "節點由左至右填入",
        "除最後一層外均填滿",
        "沒有空缺",
        "可以有空節點"
      ],
      "answers": [
        "節點由左至右填入",
        "除最後一層外均填滿",
        "沒有空缺"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "堆積是一種陣列物件，可被視為一棵 [__1__] 二元樹 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "complete"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "堆積樹的高度通常為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "logn"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "二元堆積結構常以何種形式實作？",
      "options": [],
      "answers": [
        "陣列"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "堆積結構中的節點通常以 [__1__] 儲存 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "array"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "給定陣列索引 i，其父節點的索引計算方式為？",
      "options": [
        "floor(i/2)",
        "2i+1",
        "i-1",
        "2i"
      ],
      "answers": [
        "floor(i/2)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "堆積結構中的關鍵概念為何？",
      "options": [
        "Right(i)",
        "Left(i)",
        "Depth(i)",
        "Parent(i)"
      ],
      "answers": [
        "Right(i)",
        "Left(i)",
        "Parent(i)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 Binary Heap 陣列表示法，下列何者正確？",
      "options": [
        "父節點位於 ⌊ i/2 ⌋",
        "陣列長度即堆積大小",
        "子節點位於 2i 與 2i+1",
        "索引 1 為根節點"
      ],
      "answers": [
        "父節點位於 ⌊ i/2 ⌋",
        "子節點位於 2i 與 2i+1",
        "索引 1 為根節點"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 Max-Heapify 中，若節點索引為 i，其左子節點為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "2i"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Max-Heap 中，父節點的值與子節點相比應為？",
      "options": [
        "小於或等於",
        "大於或等於",
        "必須相等",
        "無關"
      ],
      "answers": [
        "大於或等於"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者定義了堆積（Heap）的性質？",
      "options": [
        "Sort Property",
        "BST Property",
        "Heap Property",
        "Search Property"
      ],
      "answers": [
        "Heap Property"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Max-Heap 的最大元素位於？",
      "options": [
        "倒數位置",
        "根節點",
        "最後一個位置",
        "任意處"
      ],
      "answers": [
        "根節點"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些操作在 Max-Heap 中維持屬性？",
      "options": [
        "Heap-Sort",
        "Max-Heapify",
        "Build-Max-Heap",
        "Extract-Max"
      ],
      "answers": [
        "Max-Heapify",
        "Build-Max-Heap",
        "Extract-Max"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 Max-Heap 中，父節點的值必須 [__1__] 子節點 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "greater"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 Max-Heap 中，根節點通常包含 [__1__] 值 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "maximum"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Max-Heapify 操作的時間複雜度為？",
      "options": [
        "O(log n)",
        "O(1)",
        "O(n log n)",
        "O(n)"
      ],
      "answers": [
        "O(log n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Max-Heapify 的作用是？",
      "options": [
        "刪除最大值",
        "插入元素",
        "維護堆積屬性",
        "建立新堆積"
      ],
      "answers": [
        "維護堆積屬性"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Max-Heapify 假設子樹已經是？",
      "options": [
        "Empty",
        "Max-Heap",
        "Binary-Tree",
        "Sorted-List"
      ],
      "answers": [
        "Max-Heap"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Max-Heapify 需要哪些參數？",
      "options": [
        "比較運算子",
        "堆積大小 n",
        "陣列 A",
        "節點索引 i"
      ],
      "answers": [
        "陣列 A",
        "節點索引 i"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Max-Heapify 可能會影響哪些節點的屬性？",
      "options": [
        "父節點",
        "右子節點",
        "左子節點",
        "目標節點"
      ],
      "answers": [
        "右子節點",
        "左子節點",
        "目標節點"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請寫出 Max-Heapify (A, i) 的遞回式 [__1__] (請用英文回答，請用 log，不可用 lg；上標用 ^；符號中間不留空白)",
      "options": [],
      "answers": [
        "T(n)<=T(2n/3)+big-theta(1)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是堆積排序中用來維護堆積性質的函數 (請用小寫英文回答，單字間留 -)",
      "options": [],
      "answers": [
        "max-heapify"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於虛擬碼的 第6與第10行 請問以下哪些正確",
      "options": [
        "line 6：A[largest] > A[r]",
        "line 10：Max-Heapify(A, largest)",
        "line 10：Max-Heapify(A, i)",
        "line 6：A[r] > A[largest]"
      ],
      "answers": [
        "line 10：Max-Heapify(A, largest)",
        "line 6：A[r] > A[largest]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Build-Max-Heap 的時間複雜度為？",
      "options": [
        "O(n)",
        "O(n log n)",
        "O(n^2)",
        "O(log n)"
      ],
      "answers": [
        "O(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Build-Max-Heap 包含哪些操作？",
      "options": [
        "初始化堆積",
        "對非葉節點進行 Max-Heapify",
        "將陣列轉換為堆積",
        "從中間節點往根部進行"
      ],
      "answers": [
        "初始化堆積",
        "對非葉節點進行 Max-Heapify",
        "將陣列轉換為堆積",
        "從中間節點往根部進行"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Build-Max-Heap 的複雜度為 [__1__]",
      "options": [],
      "answers": [
        "O(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Build-Max-Heap 的過程是為了建立 [__1__] 屬性 (請用小寫英文回答，單字間留 -)",
      "options": [],
      "answers": [
        "max-heap"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "堆積排序演算法中，迴圈執行的次數大約為？",
      "options": [
        "n/2",
        "log n",
        "n-1",
        "n^2"
      ],
      "answers": [
        "n-1"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "堆積排序的第一步驟是？",
      "options": [
        "Increase-Key",
        "Heap-Sort",
        "Extract-Max",
        "Build-Max-Heap"
      ],
      "answers": [
        "Build-Max-Heap"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "堆積排序中，交換 A[1] 與 A[i] 的目的是？",
      "options": [
        "增加堆積高度",
        "清空堆積",
        "減少比較次數",
        "將最大值放到正確位置"
      ],
      "answers": [
        "將最大值放到正確位置"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Heapsort 過程中，堆積的大小（heap-size）會？",
      "options": [
        "逐漸增加",
        "保持不變",
        "逐漸減少",
        "指數增加"
      ],
      "answers": [
        "逐漸減少"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "堆積排序（Heapsort）的時間複雜度為？",
      "options": [
        "O(n^2)",
        "O(n)",
        "O(log n)",
        "O(n log n)"
      ],
      "answers": [
        "O(n log n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者不是堆積排序的優點？",
      "options": [
        "易於實作",
        "原地排序",
        "複雜度 O(n log n)",
        "是穩定的排序"
      ],
      "answers": [
        "是穩定的排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些關於堆積排序的敘述是正確的？",
      "options": [
        "原地排序",
        "複雜度 O(n log n)",
        "不穩定排序",
        "需要 O(n) 額外空間"
      ],
      "answers": [
        "原地排序",
        "複雜度 O(n log n)",
        "不穩定排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些是堆積排序的特性？",
      "options": [
        "複雜度 O(n log n)",
        "穩定排序",
        "使用遞迴",
        "原地排序"
      ],
      "answers": [
        "複雜度 O(n log n)",
        "使用遞迴",
        "原地排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "堆積排序為何較 Insertion Sort 快？",
      "options": [
        "因為比較次數較少",
        "因為時間複雜度較低",
        "因為原地交換",
        "因為是穩定排序"
      ],
      "answers": [
        "因為比較次數較少",
        "因為時間複雜度較低",
        "因為原地交換"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "堆積排序屬於 [__1__] 排序，意指不需要額外儲存空間 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "in-place"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "堆積排序演算法中，執行 heap-size[A] <- heap-size[A] - 1 是為了 [__1__] 堆積大小 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "decrease"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "堆積排序的時間複雜度為 [__1__]",
      "options": [],
      "answers": [
        "O(nlogn)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "堆積排序的比較次數大約為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "nlogn"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Heapsort 中的 exchange 是為了 [__1__] 元素 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "swap"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "堆積排序屬於哪種排序類型？",
      "options": [],
      "answers": [
        "原地排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當堆積大小 < 1 時，Extract-Max 會發生？",
      "options": [
        "Heap-Underflow",
        "Success",
        "Overflow",
        "Reset"
      ],
      "answers": [
        "Heap-Underflow"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Extract-Max 操作的時間複雜度為？",
      "options": [
        "O(log n)",
        "O(1)",
        "O(n^2)",
        "O(n)"
      ],
      "answers": [
        "O(log n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者是優先佇列（Priority Queue）支援的操作？",
      "options": [
        "Insert",
        "Delete-All",
        "Binary-Search",
        "Sort"
      ],
      "answers": [
        "Insert"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "優先佇列支援哪些操作？",
      "options": [
        "Maximum",
        "Increase-Key",
        "Extract-Max",
        "Insert"
      ],
      "answers": [
        "Maximum",
        "Increase-Key",
        "Extract-Max",
        "Insert"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "優先佇列的應用場景包含？",
      "options": [
        "網路封包傳輸",
        "任務排程",
        "處理程序管理",
        "靜態搜尋"
      ],
      "answers": [
        "網路封包傳輸",
        "任務排程",
        "處理程序管理"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列關於 Extract-Max 的敘述，哪些正確？",
      "options": [
        "移除並回傳最大值",
        "需維護堆積屬性",
        "只適用於空堆積",
        "時間複雜度 O(log n)"
      ],
      "answers": [
        "移除並回傳最大值",
        "需維護堆積屬性",
        "時間複雜度 O(log n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Increase-Key 動作需要？",
      "options": [
        "維護堆積屬性",
        "僅修改根節點",
        "更新節點值",
        "向上比較直到根"
      ],
      "answers": [
        "維護堆積屬性",
        "更新節點值",
        "向上比較直到根"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "優先佇列中，插入操作的複雜度通常為 [__1__]",
      "options": [],
      "answers": [
        "O(logn)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "請問下列的最小-最大堆積樹中的「?」，應該填入那一個值才是正確？",
      "options": [
        "2",
        "9",
        "5",
        "3"
      ],
      "answers": [
        "9",
        "5"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列何者影響堆積效率？",
      "options": [
        "堆積高度",
        "資料存取頻率",
        "陣列大小",
        "比較操作次數"
      ],
      "answers": [
        "堆積高度",
        "資料存取頻率",
        "陣列大小",
        "比較操作次數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "堆積結構適用於哪類問題？",
      "options": [
        "需要 O(n log n) 排序",
        "持續更新優先級",
        "穩定的大量資料排序",
        "尋找最大值"
      ],
      "answers": [
        "需要 O(n log n) 排序",
        "持續更新優先級",
        "尋找最大值"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "堆積排序為何常被應用？",
      "options": [
        "演算法多樣性",
        "作為其他演算法的子程序",
        "應用程式本身需要",
        "處理非原地排序"
      ],
      "answers": [
        "演算法多樣性",
        "作為其他演算法的子程序",
        "應用程式本身需要"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "這是Build-Max-Heap(A) 建立過程的結果 目前程式跑到 i 點 下一步 也就是 i-1 陣列A內應該是甚麼結果",
      "options": [],
      "answers": [
        "4,1,10,14,16,9,3,2,8,7"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "這是Heapsort(A) 過程的結果 目前程式跑到 i 點 下一步 也就是 i-1 陣列A內應該是甚麼結果",
      "options": [],
      "answers": [
        "10,8,9,4,7,1,3,2,14,16"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "這是Build-Max-Heap(A) 建立過程的結果 目前程式跑到 i 點 下一步 也就是 i-1 陣列A內應該是甚麼結果\nBuild-Max-Heap(A)\n1 heap-size[A] = length[A]\n2 for i = flooe(length[A]/2) downto 1\n3 do Max-Heapify(A, i)\n索引 i: (1)\n陣列位置內容 A: [__1__]\n(1)[__2__]\n/ \\\n(2)[__3__] i(3)[__4__]\n/ \\ / \\\n(4)[__5__] (5)[__6__] (6)[__7__] (7)[__8__]\n/ \\ /\n(8)[__9__] (9)[__10__] (10)[__11__]\n[__12__] (請用數字回答) 格式: 1,2,3,4,5,6,7,8,9",
      "options": [],
      "answers": [
        "4,1,10,14,16,9,3,2,8,7"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "請問下列的最小-最大堆積樹中的「?」，應該填入那一個值才是正確？\n4\n/ \\\n50 40\n/ \\ / \\\n10 8 7 ?\n/ \\\n30 20",
      "options": [
        "9",
        "5",
        "2",
        "3"
      ],
      "answers": [
        "9",
        "5"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "這是Build-Max-Heap(A) 建立過程的結果 目前程式跑到 i 點 下一步 也就是 i-1 陣列A內應該是甚麼結果\nBuild-Max-Heap(A)\n1 heap-size[A] = length[A]\n2 for i = flooe(length[A]/2) downto 1\n3 do Max-Heapify(A, i)\n索引 i: (1)\n陣列位置內容 A: [__1__]\n(1)[__2__]\n/ \\\n(2)[__3__] (3)[__4__]\n/ \\ / \\\n(4)[__5__] i(5)[__6__] (6)[__7__] (7)[__8__]\n/ \\ /\n(8)[__9__] (9)[__10__] (10)[__11__]\n[__12__] (請用數字回答) 格式: 1,2,3,4,5,6,7,8,9",
      "options": [],
      "answers": [
        "4,1,3,2,16,9,10,14,8,7"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "這是Heapsort(A) 過程的結果 目前程式跑到 i 點 下一步 也就是 i-1 陣列A內應該是甚麼結果\n索引 i: (1)\n陣列位置內容 A: [__1__]\n(1)[__2__]\n/ \\\n(2)[__3__] (3)[__4__]\n/ \\ / \\\n(4)[__5__] (5)[__6__] (6)[__7__] i(7)[__8__]\n/ \\ /\n(8)[__9__] (9)[__10__] (10)[__11__]\n[__12__] (請用數字回答) 格式: 1,2,3,4,5,6,7,8,9",
      "options": [],
      "answers": [
        "7,4,3,1,2,8,9,10,14,16"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 4 章：堆積與優先佇列",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "這是Heapsort(A) 過程的結果 目前程式跑到 i 點 下一步 也就是 i-1 陣列A內應該是甚麼結果\n索引 i: (1)\n陣列位置內容 A: [__1__]\n(1)[__2__]\n/ \\\n(2)[__3__] (3)[__4__]\n/ \\ / \\\n(4)[__5__] (5)[__6__] (6)[__7__] (7)[__8__]\n/ \\ /\n(8)[__9__] (9)[__10__] i(10)[__11__]\n[__12__] (請用數字回答) 格式: 1,2,3,4,5,6,7,8,9",
      "options": [],
      "answers": [
        "10,8,9,4,7,1,3,2,14,16"
      ]
    }
  ]
});
