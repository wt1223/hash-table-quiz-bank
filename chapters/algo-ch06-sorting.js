// 演算法題庫 — 第 6 章：排序演算法（Sorting Algorithms）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "algo-ch06",
  "course": "演算法",
  "name": "第 6 章：排序演算法",
  "questions": [
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "基數排序（Radix Sort）通常用於排序什麼類型的資料？",
      "options": [
        "單一整數",
        "指標",
        "無序節點",
        "多位數鍵值"
      ],
      "answers": [
        "多位數鍵值"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "基數排序(Radix Sort)中，變數 r 的含義通常為？",
      "options": [
        "維位數",
        "處理的位數區段長度",
        "比較次數",
        "桶的數量"
      ],
      "answers": [
        "處理的位數區段長度"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "基數排序(Radix Sort)是從哪一位開始排序？",
      "options": [
        "隨機位",
        "最高有效位 (MSD)",
        "最低有效位 (LSD)",
        "中間位"
      ],
      "answers": [
        "最低有效位 (LSD)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "基數排序(Radix Sort)要求子排序演算法必須是？",
      "options": [
        "穩定排序",
        "原地排序",
        "快速排序",
        "比較排序"
      ],
      "answers": [
        "穩定排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "基數排序(Radix Sort)在處理 b-bit 數字時，時間複雜度為？",
      "options": [
        "O(n)",
        "O(n log n)",
        "Θ((b/r)(n + 2^r))",
        "O(n²)"
      ],
      "answers": [
        "Θ((b/r)(n + 2^r))"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "基數排序(Radix Sort)處理 b-bit 數字時，r 的選擇會影響？",
      "options": [
        "透視深度",
        "資料穩定性",
        "執行時間",
        "空間消耗"
      ],
      "answers": [
        "執行時間",
        "空間消耗"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "基數排序(Radix Sort)可以使用哪種穩定排序作為子程序？",
      "options": [
        "Merge Sort",
        "Counting Sort",
        "Insertion Sort",
        "Quick Sort"
      ],
      "answers": [
        "Merge Sort",
        "Counting Sort",
        "Insertion Sort"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些特徵是基數排序與計數排序(Radix Sort and Counting Sort)共有的？",
      "options": [
        "皆使用桶作為中間結構",
        "皆可達成線性時間",
        "皆非比較排序",
        "皆需穩定排序子程序"
      ],
      "answers": [
        "皆可達成線性時間",
        "皆非比較排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "基數排序(Radix Sort)的優點有？",
      "options": [
        "可擴展性強",
        "靈活處理多維資料",
        "穩定",
        "時間複雜度隨輸入長度線性增加"
      ],
      "answers": [
        "可擴展性強",
        "靈活處理多維資料",
        "穩定",
        "時間複雜度隨輸入長度線性增加"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "基數排序從 [__1__] 有效位開始排序 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "least"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的RADIX_SORT 演算法。\nRADIX_SORT(A, d)\n1 for i <- 1 to d\n2 do use a stable sort to sort array A on digit i\nA陣列的內容為 4329,4057,6507,2839,6436,7720,8355\n當 i = 3 時\nA陣列的內容為何[__1__] （依序填入所有數值，以逗號分隔）",
      "options": [],
      "answers": [
        "4057,4329,8355,6436,6507,7720,2839"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的RADIX_SORT 演算法。\nRADIX_SORT(A, d)\n1 for i <- 1 to d\n2 do use a stable sort to sort array A on digit i\nA陣列的內容為 4329,4057,6507,2839,6436,7720,8355\n當 i = 3 時\nA陣列的內容為陣列的內容為何[__1__] 格式: 2,5,3,0,2,3,0,3",
      "options": [],
      "answers": [
        "4057,4329,8355,6436,6507,7720,2839"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的RADIX_SORT 演算法。\nRADIX_SORT(A, d)\n1 for i <- 1 to d\n2 do use a stable sort to sort array A on digit i\nA陣列的內容為 329,457,657,839,436,720,355\n當 i = 2 時\nA陣列的內容為何[__1__] （依序填入所有數值，以逗號分隔）",
      "options": [],
      "answers": [
        "720,329,436,839,355,457,657"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的RADIX_SORT 演算法。\nRADIX_SORT(A, d)\n1 for i <- 1 to d\n2 do use a stable sort to sort array A on digit i\nA陣列的內容為 329,457,657,839,436,720,355\n當 i = 2 時\nA陣列的內容為陣列的內容為何[__1__] 格式: 2,5,3,0,2,3,0,3",
      "options": [],
      "answers": [
        "720,329,436,839,355,457,657"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "桶排序中(Bucket Sort)，每個桶內部的排序通常使用？",
      "options": [
        "基數排序",
        "快速排序",
        "插入排序",
        "計數排序"
      ],
      "answers": [
        "插入排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "桶排序(Bucket Sort)中，若資料均勻分佈，預期時間複雜度為？",
      "options": [
        "Θ(n)",
        "Θ(log n)",
        "Θ(n log n)",
        "Θ(n^2)"
      ],
      "answers": [
        "Θ(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "桶排序（Bucket Sort）假設輸入資料分佈為？",
      "options": [
        "常態分佈",
        "均勻分佈",
        "完全有序",
        "指數分佈"
      ],
      "answers": [
        "均勻分佈"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "桶排序(Bucket Sort)中，如果桶內的資料傾斜嚴重（Unbalanced），會導致？",
      "options": [
        "效能下降至 O(n^2)",
        "排序結果錯誤",
        "時間複雜度依然為 O(n)",
        "無法進行合併"
      ],
      "answers": [
        "效能下降至 O(n^2)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "桶排序(Bucket Sort)適合處理？",
      "options": [
        "需要線性效能數據",
        "均勻分佈數據",
        "完全雜亂無序數據",
        "區間範圍明確數據"
      ],
      "answers": [
        "需要線性效能數據",
        "均勻分佈數據",
        "區間範圍明確數據"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "桶排序(Bucket Sort)處理過程包含？",
      "options": [
        "合併桶",
        "分配至各桶",
        "隨機洗牌",
        "分別對桶排序"
      ],
      "answers": [
        "合併桶",
        "分配至各桶",
        "分別對桶排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "桶排序(Bucket Sort)的效能取決於？",
      "options": [
        "輸入元素的絕對值",
        "桶的數量",
        "輸入資料分布",
        "桶內部的排序演算法"
      ],
      "answers": [
        "桶的數量",
        "輸入資料分布",
        "桶內部的排序演算法"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "桶排序中，若桶內元素過多，複雜度會退化為 [__1__] (請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "O(n^2)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的BUCKET_SORT 演算法。\nBUCKET_SORT(A)\n1 n <- length[A]\n2 for i <- 1 to n\n3 do insert A[i] into\nlist B[⌊nA[i]⌋]\n4 for i <- 0 to n-1\n5 do sort list B[i] with insertion sort\n6 concatenate B[0], B[1], ..., B[n-1] together in order\n各桶初始為空，元素依輸入順序附加至桶尾。\nA陣列的內容為 0.78,0.17,0.39,0.26,0.72,0.94,0.21,0.12,0.23,0.68\n第2行做到 i=5，求下列桶的內容：\nB[1]：[__1__]\nB[2]：[__2__]\nB[7]：[__3__]\n每格內多個數值以逗號分隔。",
      "options": [],
      "answers": [
        "0.17/0.26/0.78,0.72"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的BUCKET_SORT 演算法。\nBUCKET_SORT(A)\n1 n <- length[A]\n2 for i <- 1 to n\n3 do insert A[i] into\nlist B[⌊nA[i]⌋]\n4 for i <- 0 to n-1\n5 do sort list B[i] with insertion sort\n6 concatenate B[0], B[1], ..., B[n-1] together in order\nA陣列的內容為 0.78,0.17,0.39,0.26,0.72,0.94,0.21,0.12,0.23,0.68\n第2行做到 i=5 B 陣列的內容如何\nB陣列的B[1]B[2]B[7] 的內容為何[__1__][__2__][__3__] 格式: 0.2,0.5,0.3,0.1,0.2,0.3,0.5,0.3",
      "options": [],
      "answers": [
        "0.17/0.26/0.78,0.72"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的BUCKET_SORT 演算法。\nBUCKET_SORT(A)\n1 n <- length[A]\n2 for i <- 1 to n\n3 do insert A[i] into\nlist B[⌊nA[i]⌋]\n4 for i <- 0 to n-1\n5 do sort list B[i] with insertion sort\n6 concatenate B[0], B[1], ..., B[n-1] together in order\n各桶初始為空，元素依輸入順序附加至桶尾。\nA陣列的內容為 0.78,0.17,0.39,0.26,0.72,0.94,0.21,0.12,0.23,0.68\n第2行做到 i=7，求下列桶的內容：\nB[1]：[__1__]\nB[2]：[__2__]\nB[7]：[__3__]\n每格內多個數值以逗號分隔。",
      "options": [],
      "answers": [
        "0.17/0.26,0.21/0.78,0.72"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的BUCKET_SORT 演算法。\nBUCKET_SORT(A)\n1 n <- length[A]\n2 for i <- 1 to n\n3 do insert A[i] into\nlist B[⌊nA[i]⌋]\n4 for i <- 0 to n-1\n5 do sort list B[i] with insertion sort\n6 concatenate B[0], B[1], ..., B[n-1] together in order\nA陣列的內容為 0.78,0.17,0.39,0.26,0.72,0.94,0.21,0.12,0.23,0.68\n第2行做到 i=7 B 陣列的內容如何\nB陣列的B[1]B[2]B[7] 的內容為何[__1__][__2__][__3__] 格式: 0.2,0.5,0.3,0.1,0.2,0.3,0.5,0.3",
      "options": [],
      "answers": [
        "0.17/0.26,0.21/0.78,0.72"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的BUCKET_SORT 演算法。\nBUCKET_SORT(A)\n1 n <- length[A]\n2 for i <- 1 to n\n3 do insert A[i] into\nlist B[⌊nA[i]⌋]\n4 for i <- 0 to n-1\n5 do sort list B[i] with insertion sort\n6 concatenate B[0], B[1], ..., B[n-1] together in order\n各桶初始為空，元素依輸入順序附加至桶尾。\nA陣列的內容為 0.78,0.17,0.39,0.26,0.72,0.94,0.21,0.12,0.23,0.68\n第4行做到 i=5，求下列桶的內容：\nB[1]：[__1__]\nB[2]：[__2__]\nB[6]：[__3__]\n每格內多個數值以逗號分隔。",
      "options": [],
      "answers": [
        "0.12,0.17/0.21,0.23,0.26/0.68"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的BUCKET_SORT 演算法。\nBUCKET_SORT(A)\n1 n <- length[A]\n2 for i <- 1 to n\n3 do insert A[i] into\nlist B[⌊nA[i]⌋]\n4 for i <- 0 to n-1\n5 do sort list B[i] with insertion sort\n6 concatenate B[0], B[1], ..., B[n-1] together in order\nA陣列的內容為 0.78,0.17,0.39,0.26,0.72,0.94,0.21,0.12,0.23,0.68 第4行做到 i=5 B 陣列的內容如何 B陣列的B[1]B[2]B[6] 的內容為何[__1__][__2__][__3__] 格式: 0.2,0.5,0.3,0.1,0.2,0.3,0.5,0.3",
      "options": [],
      "answers": [
        "0.12,0.17/0.21,0.23,0.26/0.68"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的BUCKET_SORT 演算法。\nBUCKET_SORT(A)\n1 n <- length[A]\n2 for i <- 1 to n\n3 do insert A[i] into\nlist B[⌊nA[i]⌋]\n4 for i <- 0 to n-1\n5 do sort list B[i] with insertion sort\n6 concatenate B[0], B[1], ..., B[n-1] together in order\n各桶初始為空，元素依輸入順序附加至桶尾。\nA陣列的內容為 0.78,0.17,0.39,0.26,0.72,0.94,0.21,0.12,0.23,0.68\n第4行做到 i=7，求下列桶的內容：\nB[1]：[__1__]\nB[2]：[__2__]\nB[7]：[__3__]\n每格內多個數值以逗號分隔。",
      "options": [],
      "answers": [
        "0.12,0.17/0.21,0.23,0.26/0.78,0.72"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的BUCKET_SORT 演算法。\nBUCKET_SORT(A)\n1 n <- length[A]\n2 for i <- 1 to n\n3 do insert A[i] into\nlist B[⌊nA[i]⌋]\n4 for i <- 0 to n-1\n5 do sort list B[i] with insertion sort\n6 concatenate B[0], B[1], ..., B[n-1] together in order\nA陣列的內容為 0.78,0.17,0.39,0.26,0.72,0.94,0.21,0.12,0.23,0.68\n第4行做到 i=7 B 陣列的內容如何\nB陣列的B[1]B[2]B[7] 的內容為何[__1__][__2__][__3__] 格式: 0.2,0.5,0.3,0.1,0.2,0.3,0.5,0.3",
      "options": [],
      "answers": [
        "0.12,0.17/0.21,0.23,0.26/0.78,0.72"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "決策樹的高度下界為？",
      "options": [
        "Ω(n^2)",
        "Ω(n log n)",
        "Ω(n)",
        "Ω(log n)"
      ],
      "answers": [
        "Ω(n log n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "決策樹模型證明了？",
      "options": [
        "桶排序的正確性",
        "比較排序的極限",
        "線性排序的極限",
        "堆積排序的正確性"
      ],
      "answers": [
        "比較排序的極限"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "決策樹模型（Decision Tree Model）主要用於分析哪類演算法？",
      "options": [
        "比較排序",
        "圖論演算法",
        "動態規劃",
        "線性排序"
      ],
      "answers": [
        "比較排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "任何基於比較的排序(comparison-based sorting)演算法，其最差時間複雜度下界為？",
      "options": [
        "Ω(n^2)",
        "O(log n)",
        "Ω(n log n)",
        "O(n)"
      ],
      "answers": [
        "Ω(n log n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "任何基於比較的排序(comparison-based sortin)演算法，其最差時間複雜度下界為？",
      "options": [
        "O(log n)",
        "Ω(n log n)",
        "Ω(n^2)",
        "O(n)"
      ],
      "answers": [
        "Ω(n log n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者不是線性時間排序演算法？",
      "options": [
        "桶排序",
        "計數排序",
        "快速排序",
        "基數排序"
      ],
      "answers": [
        "快速排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "決策樹中的每一個葉節點代表？",
      "options": [
        "一個桶",
        "一種可能的排序排列",
        "一個輸入元素",
        "一個比較操作"
      ],
      "answers": [
        "一種可能的排序排列"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在比較排序中，決策樹的葉節點個數等於？",
      "options": [
        "log n",
        "n!",
        "n²",
        "n"
      ],
      "answers": [
        "n!"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪種排序演算法是「穩定」的（Stable）？",
      "options": [
        "計數排序",
        "桶排序（若使用穩定排序作為子程序）",
        "快速排序",
        "堆積排序"
      ],
      "answers": [
        "計數排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "線性時間排序演算法的共通限制包括？",
      "options": [
        "不使用比較模型",
        "空間消耗可能較大",
        "無法處理負數",
        "通常有特定的輸入假設"
      ],
      "answers": [
        "不使用比較模型",
        "空間消耗可能較大",
        "通常有特定的輸入假設"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "線性時間排序演算法包含？",
      "options": [
        "Bucket Sort",
        "Heapsort",
        "Radix Sort",
        "Counting Sort"
      ],
      "answers": [
        "Bucket Sort",
        "Radix Sort",
        "Counting Sort"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於決策樹，下列敘述何者正確？",
      "options": [
        "每個分支代表一個比較結果",
        "每個內部節點是一個比較",
        "樹的葉節點數量至少為 n!",
        "樹的高度與比較次數無關"
      ],
      "answers": [
        "每個分支代表一個比較結果",
        "每個內部節點是一個比較",
        "樹的葉節點數量至少為 n!"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列關於排序演算法複雜度的敘述，正確的有？",
      "options": [
        "計數排序可以做到 Θ(n+k)",
        "比較排序下界 Ω(n log n)",
        "所有排序都能做到 O(n)",
        "桶排序平均情況為 Θ(n)"
      ],
      "answers": [
        "計數排序可以做到 Θ(n+k)",
        "比較排序下界 Ω(n log n)",
        "桶排序平均情況為 Θ(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列關於排序演算法複雜度的敘述，正確的有？",
      "options": [
        "計數排序可以做到 Θ(n+k)",
        "比較排序下界 Ω(n log n)",
        "所有排序都能做到 O(n)",
        "桶排序平均情況為 O(n)"
      ],
      "answers": [
        "計數排序可以做到 Θ(n+k)",
        "比較排序下界 Ω(n log n)",
        "桶排序平均情況為 O(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於線性時間排序，下列何者正確？",
      "options": [
        "不適用於任意物件",
        "需要額外假設",
        "空間換取時間",
        "比比較排序永遠快"
      ],
      "answers": [
        "不適用於任意物件",
        "需要額外假設",
        "空間換取時間"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "決策樹模型可以用來證明下列哪些演算法的最優性？",
      "options": [
        "Heap Sort",
        "Counting Sort",
        "Insertion Sort",
        "Merge Sort"
      ],
      "answers": [
        "Heap Sort",
        "Merge Sort"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "決策樹模型證明了任何比較排序在最壞情況下至少需要 [__1__] 比較次數 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "big-omega(nlogn)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "比較排序的時間複雜度下界為 [__1__] (請用英文回答，請用log，不可用lg，上標用^)",
      "options": [],
      "answers": [
        "big-omega(nlogn)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "決策樹的葉節點數量至少為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "n!"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "計數排序(Counting Sort)中，陣列 C 的作用是？",
      "options": [
        "儲存指標",
        "儲存每個鍵的出現次數或累積計數",
        "儲存原始資料",
        "作為樞紐"
      ],
      "answers": [
        "儲存每個鍵的出現次數或累積計數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "計數排序(Counting Sort)中，陣列 C 的作用是？",
      "options": [
        "儲存原始資料",
        "作為桶",
        "儲存指標",
        "儲存每個值的出現次數或累積計數"
      ],
      "answers": [
        "儲存每個值的出現次數或累積計數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "計數排序(Counting Sort)中，陣列 C 的作用是？",
      "options": [
        "儲存原始資料",
        "儲存指標",
        "儲存每個鍵值的出現次數或累積計數",
        "作為桶"
      ],
      "answers": [
        "儲存每個鍵值的出現次數或累積計數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "計數排序中的 C[i] 儲存的是？",
      "options": [
        "指向元素 i 的指標",
        "元素 i 的位置",
        "元素 i 的具體值",
        "小於或等於 i 的元素總數"
      ],
      "answers": [
        "小於或等於 i 的元素總數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "計數排序(Counting Sort)的空間複雜度主要取決於？",
      "options": [
        "透視深度",
        "參數 k (數值範圍)",
        "樹的高度",
        "輸入長度 n"
      ],
      "answers": [
        "參數 k (數值範圍)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "如果所有輸入元素皆為 1 到 k，計數排序(Counting Sort)的時間複雜度為？",
      "options": [
        "Θ(n + k)",
        "Θ(k log k)",
        "Θ(n log n)",
        "Θ(n^2)"
      ],
      "answers": [
        "Θ(n + k)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "計數排序（Counting Sort）要求輸入元素必須是？",
      "options": [
        "字串",
        "結構體",
        "整數",
        "實數"
      ],
      "answers": [
        "整數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當 k = O(n) 時，計數排序(Counting Sort)的時間複雜度為？",
      "options": [
        "Θ(n^2)",
        "Θ(n log n)",
        "Θ(n)",
        "Θ(log n)"
      ],
      "answers": [
        "Θ(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當 k = O(n) 時，計數排序(Counting Sort)的時間複雜度為？",
      "options": [
        "Θ(n)",
        "Θ(log n)",
        "Θ(n log n)",
        "Θ(n²)"
      ],
      "answers": [
        "Θ(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列選項中，哪些是計數排序使用的輔助陣列？（不含輸入陣列）",
      "options": [
        "陣列 B（存放排序後結果）",
        "陣列 C（記錄鍵值次數與累積位置）",
        "輸入陣列 A",
        "陣列 D（此演算法未使用）"
      ],
      "answers": [
        "陣列 B（存放排序後結果）",
        "陣列 C（記錄鍵值次數與累積位置）"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些情況下不適合使用計數排序(Counting Sort)？",
      "options": [
        "鍵值為浮點數",
        "鍵值範圍 k 極大",
        "資料僅為整數",
        "記憶體非常有限"
      ],
      "answers": [
        "鍵值為浮點數",
        "鍵值範圍 k 極大",
        "記憶體非常有限"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "計數排序(Counting Sort)的特性包含？",
      "options": [
        "線性時間複雜度",
        "適用於負數",
        "需要 O(k) 額外空間",
        "穩定"
      ],
      "answers": [
        "線性時間複雜度",
        "需要 O(k) 額外空間",
        "穩定"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "計數排序的時間複雜度為 [__1__] (請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "big-theta(n+k)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定 COUNTING_SORT 演算法（計數陣列支援鍵值 0 的版本）。\nCOUNTING_SORT(A, B, k)\n1 for i <- 0 to k\n2 do C[i] <- 0\n3 for j <- 1 to length[A]\n4 do C[A[j]] <- C[A[j]] + 1\n5 > C[i] now contains the number of elements equal to i\n6 for i <- 1 to k\n7 do C[i] <- C[i] + C[i-1]\n8 > C[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[C[A[j]]] <- A[j]\n11 C[A[j]] <- C[A[j]] - 1\nA 與 B 的索引從 1 開始，C 的索引從 0 開始，k=5。\nA陣列的內容為 2,5,3,0,2,3,0,3\n第 9 行迴圈開始前（尚未進行任何回填），求：\nB陣列的內容為何[__1__]\nC陣列 C[0..5] 的內容為何[__2__]\n每格依索引順序填入所有數值，以逗號分隔。",
      "options": [],
      "answers": [
        "0,0,0,0,0,0,0,0/2,2,4,7,7,8"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的COUNTING_SORT演算法。\nCOUNTING_SORT(A, B, k)\n1 for i <- 1 to k\n2 do c[i] <- 0\n3 for j <- 1 to length[A]\n4 do c[A[j]] <- c[A[j]] + 1\n5 > c[i] now contains the number of elements equal to i\n6 for i <- 2 to k\n7 do c[i] <- c[i] + c[i-1]\n8 > c[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[c[A[j]]] <- A[j]\n11 c[A[j]] <- c[A[j]] - 1\nA陣列的內容為 2,5,3,0,2,3,0,3\n做到第9行前\nB陣列的內容為何[__1__] 格式: 2,5,3,0,2,3,0,3\nC陣列的內容為何[__2__] 格式: 2,5,3,0,2,3,0,3",
      "options": [],
      "answers": [
        "0,0,0,0,0,0,0,0/2,2,4,7,7,8"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定 COUNTING_SORT 演算法（計數陣列支援鍵值 0 的版本）。\nCOUNTING_SORT(A, B, k)\n1 for i <- 0 to k\n2 do C[i] <- 0\n3 for j <- 1 to length[A]\n4 do C[A[j]] <- C[A[j]] + 1\n5 > C[i] now contains the number of elements equal to i\n6 for i <- 1 to k\n7 do C[i] <- C[i] + C[i-1]\n8 > C[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[C[A[j]]] <- A[j]\n11 C[A[j]] <- C[A[j]] - 1\nA 與 B 的索引從 1 開始，C 的索引從 0 開始，k=5。\nA陣列的內容為 2,5,3,0,2,3,0,3\n第 9 行 j=4 該輪開始時（尚未執行該輪第 10、11 行），求：\nB陣列的內容為何[__1__]\nC陣列 C[0..5] 的內容為何[__2__]\n每格依索引順序填入所有數值，以逗號分隔。",
      "options": [],
      "answers": [
        "0,0,0,2,0,3,3,0/1,2,3,5,7,8"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的COUNTING_SORT演算法。\nCOUNTING_SORT(A, B, k)\n1 for i <- 1 to k\n2 do C[i] <- 0\n3 for j <- 1 to length[A]\n4 do C[A[j]] <- C[A[j]] + 1\n5 > C[i] now contains the number of elements equal to i\n6 for i <- 2 to k\n7 do C[i] <- C[i] + C[i-1]\n8 > C[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[C[A[j]]] <- A[j]\n11 C[A[j]] <- C[A[j]] - 1\nA陣列的內容為 2,5,3,0,2,3,0,3\n做到第9行 j=4\nB陣列的內容為何[__1__] 格式: 2,5,3,0,2,3,0,3\nC陣列的內容為何[__2__] 格式: 2,5,3,0,2,3,0,3",
      "options": [],
      "answers": [
        "0,0,0,2,0,3,3,0/1,2,3,5,7,8"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定 COUNTING_SORT 演算法（計數陣列支援鍵值 0 的版本）。\nCOUNTING_SORT(A, B, k)\n1 for i <- 0 to k\n2 do C[i] <- 0\n3 for j <- 1 to length[A]\n4 do C[A[j]] <- C[A[j]] + 1\n5 > C[i] now contains the number of elements equal to i\n6 for i <- 1 to k\n7 do C[i] <- C[i] + C[i-1]\n8 > C[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[C[A[j]]] <- A[j]\n11 C[A[j]] <- C[A[j]] - 1\nA 與 B 的索引從 1 開始，C 的索引從 0 開始，k=5。\nA陣列的內容為 2,5,3,0,2,3,0,3\n第 9 行 j=2 該輪開始時（尚未執行該輪第 10、11 行），求：\nB陣列的內容為何[__1__]\nC陣列 C[0..5] 的內容為何[__2__]\n每格依索引順序填入所有數值，以逗號分隔。",
      "options": [],
      "answers": [
        "0,0,0,2,3,3,3,0/0,2,3,4,7,8"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的COUNTING_SORT演算法。\nCOUNTING_SORT(A, B, k)\n1 for i <- 1 to k\n2 do c[i] <- 0\n3 for j <- 1 to length[A]\n4 do c[A[j]] <- c[A[j]] + 1\n5 > c[i] now contains the number of elements equal to i\n6 for i <- 2 to k\n7 do c[i] <- c[i] + c[i-1]\n8 > c[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[c[A[j]]] <- A[j]\n11 c[A[j]] <- c[A[j]] - 1\nA陣列的內容為 2,5,3,0,2,3,0,3\n做到第9行 的 j = 2 時\nB陣列的內容為何[__1__] 格式: 2,5,3,0,2,3,0,3\nC陣列的內容為何[__2__] 格式: 2,5,3,0,2,3,0,3",
      "options": [],
      "answers": [
        "0,0,0,2,3,3,3,0/0,2,3,4,7,8"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定 COUNTING_SORT 演算法（計數陣列支援鍵值 0 的版本）。\nCOUNTING_SORT(A, B, k)\n1 for i <- 0 to k\n2 do C[i] <- 0\n3 for j <- 1 to length[A]\n4 do C[A[j]] <- C[A[j]] + 1\n5 > C[i] now contains the number of elements equal to i\n6 for i <- 1 to k\n7 do C[i] <- C[i] + C[i-1]\n8 > C[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[C[A[j]]] <- A[j]\n11 C[A[j]] <- C[A[j]] - 1\nA 與 B 的索引從 1 開始，C 的索引從 0 開始，k=5。\nA陣列的內容為 2,5,3,0,1,2,1,3,2,0,4\n第 9 行 j=4 該輪開始時（尚未執行該輪第 10、11 行），求：\nB陣列的內容為何[__1__]\nC陣列 C[0..5] 的內容為何[__2__]\n每格依索引順序填入所有數值，以逗號分隔。",
      "options": [],
      "answers": [
        "0,0,1,1,0,2,2,0,3,4,0/1,2,5,8,9,11"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的COUNTING_SORT演算法。\nCOUNTING_SORT(A, B, k)\n1 for i <- 1 to k\n2 do C[i] <- 0\n3 for j <- 1 to length[A]\n4 do C[A[j]] <- C[A[j]] + 1\n5 > C[i] now contains the number of elements equal to i\n6 for i <- 2 to k\n7 do C[i] <- C[i] + C[i-1]\n8 > C[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[C[A[j]]] <- A[j]\n11 C[A[j]] <- C[A[j]] - 1\nA陣列的內容為 2,5,3,0,1,2,1,3,2,0,4\n做到第9行 j=4\nB陣列的內容為何[__1__] 格式: 2,5,3,0,2,3,0,3\nC陣列的內容為何[__2__] 格式: 2,5,3,0,2,3,0,3",
      "options": [],
      "answers": [
        "0,0,1,1,0,2,2,0,3,4,0/1,2,5,8,9,11"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定 COUNTING_SORT 演算法（計數陣列支援鍵值 0 的版本）。\nCOUNTING_SORT(A, B, k)\n1 for i <- 0 to k\n2 do C[i] <- 0\n3 for j <- 1 to length[A]\n4 do C[A[j]] <- C[A[j]] + 1\n5 > C[i] now contains the number of elements equal to i\n6 for i <- 1 to k\n7 do C[i] <- C[i] + C[i-1]\n8 > C[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[C[A[j]]] <- A[j]\n11 C[A[j]] <- C[A[j]] - 1\nA 與 B 的索引從 1 開始，C 的索引從 0 開始，k=5。\nA陣列的內容為 2,5,3,0,1,2,1,3,2,0,4\n全部執行完成後，求：\nB陣列的內容為何[__1__]\nC陣列 C[0..5] 的內容為何[__2__]\n每格依索引順序填入所有數值，以逗號分隔。",
      "options": [],
      "answers": [
        "0,0,1,1,2,2,2,3,3,4,5/0,2,4,7,9,10"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的COUNTING_SORT演算法。\nCOUNTING_SORT(A, B, k)\n1 for i <- 1 to k\n2 do C[i] <- 0\n3 for j <- 1 to length[A]\n4 do C[A[j]] <- C[A[j]] + 1\n5 > C[i] now contains the number of elements equal to i\n6 for i <- 2 to k\n7 do C[i] <- C[i] + C[i-1]\n8 > C[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[C[A[j]]] <- A[j]\n11 C[A[j]] <- C[A[j]] - 1\nA陣列的內容為 2,5,3,0,1,2,1,3,2,0,4\n執行完後\nB陣列的內容為何[__1__] 格式: 2,5,3,0,2,3,0,3\nC陣列的內容為何[__2__] 格式: 2,5,3,0,2,3,0,3",
      "options": [],
      "answers": [
        "0,0,1,1,2,2,2,3,3,4,5/0,2,4,7,9,10"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定 COUNTING_SORT 演算法（計數陣列支援鍵值 0 的版本）。\nCOUNTING_SORT(A, B, k)\n1 for i <- 0 to k\n2 do C[i] <- 0\n3 for j <- 1 to length[A]\n4 do C[A[j]] <- C[A[j]] + 1\n5 > C[i] now contains the number of elements equal to i\n6 for i <- 1 to k\n7 do C[i] <- C[i] + C[i-1]\n8 > C[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[C[A[j]]] <- A[j]\n11 C[A[j]] <- C[A[j]] - 1\nA 與 B 的索引從 1 開始，C 的索引從 0 開始，k=5。\nA陣列的內容為 2,5,3,0,2,3,0,5,1,2,1,3,2,0,4\n第 9 行迴圈開始前（尚未進行任何回填），求：\nB陣列的內容為何[__1__]\nC陣列 C[0..5] 的內容為何[__2__]\n每格依索引順序填入所有數值，以逗號分隔。",
      "options": [],
      "answers": [
        "0,0,0,0,0,0,0,0,0,0,0,0,0,0,0/3,5,9,12,13,15"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的COUNTING_SORT演算法。\nCOUNTING_SORT(A, B, k)\n1 for i <- 1 to k\n2 do c[i] <- 0\n3 for j <- 1 to length[A]\n4 do c[A[j]] <- c[A[j]] + 1\n5 > c[i] now contains the number of elements equal to i\n6 for i <- 2 to k\n7 do c[i] <- c[i] + c[i-1]\n8 > c[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[c[A[j]]] <- A[j]\n11 c[A[j]] <- c[A[j]] - 1\nA陣列的內容為 2, 5, 3, 0, 2, 3, 0, 5, 1, 2, 1, 3, 2, 0, 4.\n做到第9行前\nB陣列的內容為何[__1__] 格式: 2,5,3,0,2,3,0,3\nC陣列的內容為何[__2__] 格式: 2,5,3,0,2,3,0,3",
      "options": [],
      "answers": [
        "0,0,0,0,0,0,0,0,0,0,0,0,0,0,0/3,5,9,12,13,15"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定 COUNTING_SORT 演算法（計數陣列支援鍵值 0 的版本）。\nCOUNTING_SORT(A, B, k)\n1 for i <- 0 to k\n2 do C[i] <- 0\n3 for j <- 1 to length[A]\n4 do C[A[j]] <- C[A[j]] + 1\n5 > C[i] now contains the number of elements equal to i\n6 for i <- 1 to k\n7 do C[i] <- C[i] + C[i-1]\n8 > C[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[C[A[j]]] <- A[j]\n11 C[A[j]] <- C[A[j]] - 1\nA 與 B 的索引從 1 開始，C 的索引從 0 開始，k=5。\nA陣列的內容為 2,5,3,0,2,3,0,5,1,2,1,3,2,0,4\n第 9 行 j=12 該輪開始時（尚未執行該輪第 10、11 行），求：\nB陣列的內容為何[__1__]\nC陣列 C[0..5] 的內容為何[__2__]\n每格依索引順序填入所有數值，以逗號分隔。",
      "options": [],
      "answers": [
        "0,0,0,0,0,0,0,0,2,0,0,0,4,0,0/2,5,8,12,12,15"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的COUNTING_SORT演算法。\nCOUNTING_SORT(A, B, k)\n1 for i <- 1 to k\n2 do c[i] <- 0\n3 for j <- 1 to length[A]\n4 do c[A[j]] <- c[A[j]] + 1\n5 > c[i] now contains the number of elements equal to i\n6 for i <- 2 to k\n7 do c[i] <- c[i] + c[i-1]\n8 > c[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[c[A[j]]] <- A[j]\n11 c[A[j]] <- c[A[j]] - 1\nA陣列的內容為 2, 5, 3, 0, 2, 3, 0, 5, 1, 2, 1, 3, 2, 0, 4.\n做到第9行 j = 12\nB陣列的內容為何[__1__] 格式: 2,5,3,0,2,3,0,3\nC陣列的內容為何[__2__] 格式: 2,5,3,0,2,3,0,3",
      "options": [],
      "answers": [
        "0,0,0,0,0,0,0,0,2,0,0,0,4,0,0/2,5,8,12,12,15"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定 COUNTING_SORT 演算法（計數陣列支援鍵值 0 的版本）。\nCOUNTING_SORT(A, B, k)\n1 for i <- 0 to k\n2 do C[i] <- 0\n3 for j <- 1 to length[A]\n4 do C[A[j]] <- C[A[j]] + 1\n5 > C[i] now contains the number of elements equal to i\n6 for i <- 1 to k\n7 do C[i] <- C[i] + C[i-1]\n8 > C[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[C[A[j]]] <- A[j]\n11 C[A[j]] <- C[A[j]] - 1\nA 與 B 的索引從 1 開始，C 的索引從 0 開始，k=5。\nA陣列的內容為 2,5,3,0,2,3,0,5,1,2,1,3,2,0,4\n第 9 行 j=4 該輪開始時（尚未執行該輪第 10、11 行），求：\nB陣列的內容為何[__1__]\nC陣列 C[0..5] 的內容為何[__2__]\n每格依索引順序填入所有數值，以逗號分隔。",
      "options": [],
      "answers": [
        "0,0,0,1,1,0,2,2,2,0,3,3,4,0,5/1,3,6,10,12,14"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的COUNTING_SORT演算法。\nCOUNTING_SORT(A, B, k)\n1 for i <- 1 to k\n2 do c[i] <- 0\n3 for j <- 1 to length[A]\n4 do c[A[j]] <- c[A[j]] + 1\n5 > c[i] now contains the number of elements equal to i\n6 for i <- 2 to k\n7 do c[i] <- c[i] + c[i-1]\n8 > c[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[c[A[j]]] <- A[j]\n11 c[A[j]] <- c[A[j]] - 1\nA陣列的內容為 2, 5, 3, 0, 2, 3, 0, 5, 1, 2, 1, 3, 2, 0, 4.\n做到第9行 j = 4\nB陣列的內容為何[__1__] 格式: 2,5,3,0,2,3,0,3\nC陣列的內容為何[__2__] 格式: 2,5,3,0,2,3,0,3",
      "options": [],
      "answers": [
        "0,0,0,1,1,0,2,2,2,0,3,3,4,0,5/1,3,6,10,12,14"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定 COUNTING_SORT 演算法（計數陣列支援鍵值 0 的版本）。\nCOUNTING_SORT(A, B, k)\n1 for i <- 0 to k\n2 do C[i] <- 0\n3 for j <- 1 to length[A]\n4 do C[A[j]] <- C[A[j]] + 1\n5 > C[i] now contains the number of elements equal to i\n6 for i <- 1 to k\n7 do C[i] <- C[i] + C[i-1]\n8 > C[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[C[A[j]]] <- A[j]\n11 C[A[j]] <- C[A[j]] - 1\nA 與 B 的索引從 1 開始，C 的索引從 0 開始，k=5。\nA陣列的內容為 2,5,3,0,2,3,0,5,1,2,1,3,2,0,4\n全部執行完成後，求：\nB陣列的內容為何[__1__]\nC陣列 C[0..5] 的內容為何[__2__]\n每格依索引順序填入所有數值，以逗號分隔。",
      "options": [],
      "answers": [
        "0,0,0,1,1,2,2,2,2,3,3,3,4,5,5/0,3,5,9,12,13"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "給定課本版本的COUNTING_SORT演算法。\nCOUNTING_SORT(A, B, k)\n1 for i <- 1 to k\n2 do c[i] <- 0\n3 for j <- 1 to length[A]\n4 do c[A[j]] <- c[A[j]] + 1\n5 > c[i] now contains the number of elements equal to i\n6 for i <- 2 to k\n7 do c[i] <- c[i] + c[i-1]\n8 > c[i] now contains the number of elements less than or equal to i\n9 for j <- length[A] downto 1\n10 do B[c[A[j]]] <- A[j]\n11 c[A[j]] <- c[A[j]] - 1\nA陣列的內容為 2, 5, 3, 0, 2, 3, 0, 5, 1, 2, 1, 3, 2, 0, 4.\n執行完後\nB陣列的內容為何[__1__] 格式: 2,5,3,0,2,3,0,3\nC陣列的內容為何[__2__] 格式: 2,5,3,0,2,3,0,3",
      "options": [],
      "answers": [
        "0,0,0,1,1,2,2,2,2,3,3,3,4,5,5/0,3,5,9,12,13"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 6 章：排序演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在決策樹模型中，樹的高度代表了？",
      "options": [
        "排序的空間成本",
        "節點的數量",
        "最差情況的比較次數",
        "平均情況的比較次數"
      ],
      "answers": [
        "最差情況的比較次數"
      ]
    }
  ]
});
