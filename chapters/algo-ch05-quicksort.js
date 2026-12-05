// 演算法題庫 — 第 5 章：快速排序（Quick Sort）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "algo-ch05",
  "course": "演算法",
  "name": "第 5 章：快速排序",
  "questions": [
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當分割後左右兩邊的子問題大小非常不平均時，會發生什麼情況？",
      "options": [
        "效能下降至最差情況",
        "排序失敗",
        "效能提升",
        "記憶體溢位"
      ],
      "answers": [
        "效能下降至最差情況"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "快速排序的空間複雜度 (Space complexity) 主要取決於？",
      "options": [
        "Pivot 的大小",
        "陣列總長度",
        "比較次數",
        "遞迴堆疊的深度"
      ],
      "answers": [
        "遞迴堆疊的深度"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "快速排序的平均時間複雜度為？",
      "options": [
        "O(n²)",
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
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "關於快速排序的遞迴，下列何者正確？",
      "options": [
        "只對右子陣列遞迴",
        "不需要遞迴",
        "只對左子陣列遞迴",
        "對左右兩個子陣列分別進行遞迴"
      ],
      "answers": [
        "對左右兩個子陣列分別進行遞迴"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "快速排序在最差情況 (Worst-case) 下的時間複雜度為？",
      "options": [
        "O(n²)",
        "O(n log n)",
        "O(log n)",
        "O(n)"
      ],
      "answers": [
        "O(n²)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "快速排序在處理已經排序過的陣列 (且選擇最後一個元素為 pivot) 時，複雜度為？",
      "options": [
        "O(n log n)",
        "O(log n)",
        "O(n)",
        "O(n²)"
      ],
      "answers": [
        "O(n²)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "快速排序的遞迴呼叫順序為何？",
      "options": [
        "先對 p 到 q-1 進行排序",
        "沒有特定的順序",
        "再對 q+1 到 r 進行排序",
        "對中間的 pivot 進行排序"
      ],
      "answers": [
        "先對 p 到 q-1 進行排序",
        "再對 q+1 到 r 進行排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "選出課本上的 Quicksort Partition(A, p, r) average-case partition 可能的 遞迴式子",
      "options": [
        "T(n)=T(9n/10)+T(n/10)+Θ(n)",
        "T(n)=T(n-1)+Θ(n)",
        "T(n)=2T(n/2)+Θ(n)",
        "T(n)=2T(n-1)+Θ(n)"
      ],
      "answers": [
        "T(n)=T(9n/10)+T(n/10)+Θ(n)",
        "T(n)=2T(n/2)+Θ(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在分析 QuickSort 時，什麼會影響複雜度？",
      "options": [
        "Pivot 的選擇",
        "遞迴樹的結構",
        "資料的分佈情況",
        "電腦的處理器速度"
      ],
      "answers": [
        "Pivot 的選擇",
        "遞迴樹的結構",
        "資料的分佈情況"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在分析快速排序時，我們考慮？",
      "options": [
        "平均情況",
        "最差情況",
        "最好情況",
        "陣列的顏色"
      ],
      "answers": [
        "平均情況",
        "最差情況",
        "最好情況"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "選出課本上的 Quicksort Partition(A, p, r) Worst-case partition 與 Best-case partition 遞迴式子",
      "options": [
        "T(n)=2T(n/2)+Θ(n)",
        "T(n)=T(n-1)+Θ(n)",
        "T(n)=2T(n/2)+Θ(1)",
        "T(n)=T(n-1)-Θ(n)"
      ],
      "answers": [
        "T(n)=2T(n/2)+Θ(n)",
        "T(n)=T(n-1)+Θ(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "快速排序的最差情況 (O(n²)) 可能發生在？",
      "options": [
        "輸入陣列為反向排序",
        "輸入陣列已排序",
        "Pivot 選擇總是最大或最小值",
        "Pivot 選擇總是中間值"
      ],
      "answers": [
        "輸入陣列為反向排序",
        "輸入陣列已排序",
        "Pivot 選擇總是最大或最小值"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "若要達成 O(n log n) 的期望時間複雜度，快速排序需要？",
      "options": [
        "有限的記憶體",
        "正確的遞迴處理",
        "隨機選擇 pivot",
        "均勻的分割"
      ],
      "answers": [
        "正確的遞迴處理",
        "隨機選擇 pivot",
        "均勻的分割"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "快速排序的空間開銷來源包括？",
      "options": [
        "陣列的指針",
        "遞迴堆疊",
        "輸入陣列",
        "交換用的暫存變數"
      ],
      "answers": [
        "遞迴堆疊",
        "交換用的暫存變數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序的遞迴樹深度在理想情況為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "logn"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序最差情況的複雜度為 [__1__] (請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "O(n^2)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序法的遞迴式若為 T(n)=T(9n/10)+T(n/10)Θ(n) 用遞迴樹展開後 較高的那邊 高度是多少？ [__1__] (請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，下標請用_，如 log_(5)(n^2)，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "log_(10/9)(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序處理 n 個元素的複雜度級別為 [__1__] (請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "O(nlogn)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序法的遞迴式若為 T(n)=T(9n/10)+T(n/10)Θ(n) 用遞迴樹展開後 較低的那邊 高度是多少 [__1__] (請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，下標請用_，如 log_(5)(n^2) log_(5)(n)，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "log_(10)(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序的空間複雜度為 [__1__] (請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "O(logn)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序的時間複雜度在平均情況為 [__1__] (請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "O(nlogn)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "課本上的 Quicksort Partition(A, p, r) 一開始陣列A 指標位置：p 和 j 指向第一個元素 2，i 位於 p 的左側外 pivot 是 [4] (尚未進入陣列)。 陣列內容：[2] [8] [7] [1] [3] [5] [6] [4]\n當PARTITION 函數執行完畢後，pivot 元素會位於什麼位置？",
      "options": [
        "陣列的第一個位置",
        "陣列的最後一個位置",
        "陣列的第5個位置",
        "陣列的第4個位置"
      ],
      "answers": [
        "陣列的第4個位置"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在快速排序的 PARTITION 函數中，pivot (樞紐) 通常選擇哪一個元素？",
      "options": [
        "第一個元素 (A[p])",
        "中間元素",
        "隨機元素",
        "最後一個元素 (A[r])"
      ],
      "answers": [
        "最後一個元素 (A[r])"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列關於 PARTITION 的敘述，何者正確？",
      "options": [
        "移動小於 pivot 的元素到右側",
        "交換陣列的所有元素",
        "回傳所有元素的總和",
        "回傳 pivot 的索引"
      ],
      "answers": [
        "回傳 pivot 的索引"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "課本上的 Quicksort Partition(A, p, r) 一開始陣列A 指標位置：p 和 j 指向第一個元素 2，i 位於 p 的左側外 (尚未進入陣列)。 陣列內容：[2] [8] [7] [1] [3] [5] [6] [4]\n當j 執行到指向[3] 這個元素 時 陣列內容：是以下哪一個",
      "options": [
        "[2] [8] [7] [1] [3] [5] [6] [4]",
        "[2] [1] [7] [8] [3] [5] [6] [4]",
        "[2] [1] [3] [4] [7] [5] [6] [8]",
        "[2] [1] [3] [8] [7] [5] [6] [4]"
      ],
      "answers": [
        "[2] [1] [7] [8] [3] [5] [6] [4]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Partition 演算法中的 j 指標作用是？",
      "options": [
        "計算交換次數",
        "指向陣列開頭",
        "指向 pivot",
        "掃描陣列元素"
      ],
      "answers": [
        "掃描陣列元素"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "為什麼快速排序需要進行交換 (exchange)？",
      "options": [
        "確保 pivot 歸位",
        "移動元素到適當分區",
        "清除不需要的元素",
        "維持原地排序性質"
      ],
      "answers": [
        "確保 pivot 歸位",
        "移動元素到適當分區",
        "維持原地排序性質"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "PARTITION 執行後的性質包含？",
      "options": [
        "Pivot 位於 q 位置",
        "陣列已經完全排序",
        "所有左側元素 <= pivot",
        "所有右側元素 > pivot"
      ],
      "answers": [
        "Pivot 位於 q 位置",
        "所有左側元素 <= pivot",
        "所有右側元素 > pivot"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 Partition 函數的變數，下列敘述正確的是？",
      "options": [
        "x 為 Pivot",
        "p 為陣列的結束索引",
        "j 用於掃描陣列",
        "i 用來標記小於 pivot 的區域邊界"
      ],
      "answers": [
        "x 為 Pivot",
        "j 用於掃描陣列",
        "i 用來標記小於 pivot 的區域邊界"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Partition 函數中的 exchange 操作用於？",
      "options": [
        "節省陣列空間",
        "將較大元素留在右區",
        "將 pivot 移到正確位置",
        "將較小元素移到左區"
      ],
      "answers": [
        "將 pivot 移到正確位置",
        "將較小元素移到左區"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在快速排序中，我們通常選擇陣列的 [__1__] 元素作為 pivot (請用小寫英文回答)",
      "options": [],
      "answers": [
        "last"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的快速排序法分割演算法 Partition(A, p, r)。\nPARTITION(A, p, r)\n1 x = A[r]\n2 i = p - 1\n3 for j = p to r - 1\n4 if A[j] ≤ x\n5 i = i + 1\n6 exchange(A[i], A[j])\n7 exchange(A[i+1], A[r])\n8 return i + 1\n若改為以第一個元素 A[p] 為 pivot\nPARTITION(A, p, r)\n1 x = A[p]\n2 i = p\n3 for j = p + 1 to r\n4 if A[j] ≤ x\n5 i = i + 1\n6 exchange(A[i], A[j])\n7 [__1__]\n8 [__2__]\n第7與8行要怎麼改 (空格中不要留空白)",
      "options": [],
      "answers": [
        "第 1 格：exchange(A[p],A[i])/第 2 格：returni"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 partition 函數中，pivot 的值為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "x"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在快速排序中，交換元素使用 [__1__] 操作 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "exchange"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序為了避免最差情況，可以使用 [__1__] 策略 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "randomized"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "若快速排序出現最差情況，通常是因為 [__1__] 選擇不當 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "pivot"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的快速排序法分割演算法 Partition(A, p, r)。\n一開始，陣列 A 的狀態如下： Array contents: [__1__] [__2__] [__3__] [__4__] [__5__] [__6__] [__7__] [__8__] 指標位置：p 和 j 指向第一個元素 3，且 i 位於 p 的左側外 (尚未進入陣列)。 陣列內容：\n問題 1：當 j 移動到指向元素 1 的當下，陣列的內容會是哪一個？ [__9__]\n問題 2：當 PARTITION 函數執行完畢後，最終的陣列內容會是什麼？ [__10__]\n(Please format your answer as: 1,2,3,4,5,6,7,8)",
      "options": [],
      "answers": [
        "第 1 格：3,2,9,8,1,7,6,5/第 2 格：3,2,1,5,9,7,6,8"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "快速排序 (Quicksort) 主要利用哪種演算法設計策略？",
      "options": [
        "貪婪演算法 (Greedy Algorithm)",
        "動態規劃 (Dynamic Programming)",
        "回溯法 (Backtracking)",
        "分治法 (Divide and Conquer)"
      ],
      "answers": [
        "分治法 (Divide and Conquer)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在快速排序遞迴呼叫中，不包含哪個部分？",
      "options": [
        "合併 (Combine)",
        "分治 (Divide)",
        "選擇 (pivot)",
        "征服 (Conquer)"
      ],
      "answers": [
        "合併 (Combine)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "若陣列中有重複元素，快速排序可以處理嗎？",
      "options": [
        "僅能處理整數",
        "會造成無窮迴圈",
        "可以",
        "不可以"
      ],
      "answers": [
        "可以"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "快速排序演算法中的「征服 (Conquer)」步驟意指？",
      "options": [
        "將結果連結",
        "將陣列分割",
        "遞迴呼叫排序子問題",
        "尋找 pivot"
      ],
      "answers": [
        "遞迴呼叫排序子問題"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些演算法與快速排序同樣使用分治法？",
      "options": [
        "Heap Sort",
        "Insertion Sort",
        "Binary Search",
        "Merge Sort"
      ],
      "answers": [
        "Binary Search",
        "Merge Sort"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是快速排序的關鍵步驟？",
      "options": [
        "Conquer",
        "Combine",
        "Divide",
        "Scan"
      ],
      "answers": [
        "Conquer",
        "Combine",
        "Divide"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 Quicksort(A, p, r)，下列正確的是？",
      "options": [
        "若 p >= r 則進行 partition",
        "p 是起始索引",
        "若 p < r 則進行 partition",
        "r 是結束索引"
      ],
      "answers": [
        "p 是起始索引",
        "若 p < r 則進行 partition",
        "r 是結束索引"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序將陣列分為兩部分後，分別對左右陣列 [__1__] 排序 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "recursively"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序的征服階段包含兩個 [__1__] 呼叫 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "recursive"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序的 [__1__] 步驟通常不需額外動作 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "combine"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序的主要策略是 [__1__] (請用英文小寫回答，單字間留一空白)",
      "options": [],
      "answers": [
        "divide and conquer"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者是快速排序的特徵？",
      "options": [
        "非原地排序",
        "需要 O(n) 額外空間",
        "原地排序 (In-place)",
        "穩定排序 (Stable)"
      ],
      "answers": [
        "原地排序 (In-place)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "快速排序在工程實作中為何受歡迎？",
      "options": [
        "保證最壞情況為 O(n log n)",
        "程式碼最簡短",
        "效能優良且常數因子小",
        "是穩定排序"
      ],
      "answers": [
        "效能優良且常數因子小"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者會導致快速排序變慢？",
      "options": [
        "Pivot 選擇太好",
        "沒有進行排序",
        "Pivot 選擇不佳 (分割不平衡)",
        "陣列元素太少"
      ],
      "answers": [
        "Pivot 選擇不佳 (分割不平衡)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "隨機化快速排序 (Randomized Quicksort) 的主要目的是？",
      "options": [
        "簡化程式碼",
        "避免最差情況的頻繁發生",
        "增加記憶體使用量",
        "減少比較次數"
      ],
      "answers": [
        "避免最差情況的頻繁發生"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "快速排序與合併排序 (Merge Sort) 的主要差別在於？",
      "options": [
        "快速排序需要大量記憶體",
        "兩者無差別",
        "快速排序是原地排序",
        "合併排序較慢"
      ],
      "answers": [
        "快速排序是原地排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "快速排序在處理小陣列時可能會較慢，原因為？",
      "options": [
        "比較次數過多",
        "Partition 函數的效能",
        "不穩定性",
        "遞迴呼叫的額外開銷"
      ],
      "answers": [
        "比較次數過多",
        "遞迴呼叫的額外開銷"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "如何提升快速排序的效率？",
      "options": [
        "避免使用遞迴",
        "在子問題很小時切換到插入排序",
        "使用三數取中法 (Median-of-three)",
        "使用隨機化 Pivot"
      ],
      "answers": [
        "在子問題很小時切換到插入排序",
        "使用三數取中法 (Median-of-three)",
        "使用隨機化 Pivot"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些是快速排序的優點？",
      "options": [
        "不穩定排序",
        "容易實作",
        "不需要額外記憶體",
        "平均情況下非常快"
      ],
      "answers": [
        "容易實作",
        "不需要額外記憶體",
        "平均情況下非常快"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "快速排序與堆積排序的比較，下列正確的是？",
      "options": [
        "兩者都是原地排序",
        "快速排序在平均情況下通常較快",
        "堆積排序保證 O(n log n)",
        "兩者都是穩定排序"
      ],
      "answers": [
        "兩者都是原地排序",
        "快速排序在平均情況下通常較快",
        "堆積排序保證 O(n log n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "快速排序的「原地 (in-place)」特性指？",
      "options": [
        "不需要複製陣列",
        "在輸入陣列本身進行運算",
        "不需要變數",
        "僅使用常數額外空間"
      ],
      "answers": [
        "不需要複製陣列",
        "在輸入陣列本身進行運算",
        "僅使用常數額外空間"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序適用於 [__1__] 陣列排序 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "large"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 5 章：快速排序",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "快速排序在 [__1__] 情況下表現最好 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "average"
      ]
    }
  ]
});
