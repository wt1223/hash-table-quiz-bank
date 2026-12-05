// 演算法題庫 — 第 7 章：中位數與順序統計量（Medians & Order Statistics）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "algo-ch07",
  "course": "演算法",
  "name": "第 7 章：中位數與順序統計量",
  "questions": [
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "一個集合的第 i 個順序統計量（ith order statistic）是指該集合中第幾個小的元素？",
      "options": [
        "第 i 小的元素",
        "第 i 大的元素",
        "中位數",
        "平均數"
      ],
      "answers": [
        "第 i 小的元素"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "選擇問題（Selection Problem）的輸入為何？",
      "options": [
        "一組包含 n 個數字的集合與數字 i",
        "僅一組 n 個數字",
        "僅數字 i",
        "一個已排序陣列"
      ],
      "answers": [
        "一組包含 n 個數字的集合與數字 i"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者是中位數（Median）的定義？",
      "options": [
        "第 n/2 個順序統計量",
        "最小值",
        "最大值",
        "總和"
      ],
      "answers": [
        "第 n/2 個順序統計量"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "**********若 n=1，集合的第 1 個順序統計量即為？",
      "options": [
        "唯一的元素",
        "為 0",
        "無窮大",
        "不確定"
      ],
      "answers": [
        "唯一的元素"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "**********順序統計量問題通常屬於哪類演算法應用？",
      "options": [
        "選擇問題",
        "排序問題",
        "圖論",
        "字串處理"
      ],
      "answers": [
        "選擇問題"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "順序統計量演算法中，處理 n 個元素時，n 通常假設為？",
      "options": [
        "大於 0 的正整數",
        "負數",
        "複數",
        "無限大"
      ],
      "answers": [
        "大於 0 的正整數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "尋找中位數是一種？",
      "options": [
        "選擇問題",
        "插值問題",
        "雜湊問題",
        "圖形掃描"
      ],
      "answers": [
        "選擇問題"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "順序統計量中的 i 是指？",
      "options": [
        "查詢的排名順序",
        "陣列的大小",
        "pivot 的索引",
        "比較次數"
      ],
      "answers": [
        "查詢的排名順序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列何者是順序統計量相關的操作？",
      "options": [
        "Minimum",
        "Maximum",
        "Median",
        "Sorting"
      ],
      "answers": [
        "Minimum",
        "Maximum",
        "Median"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是選擇問題的輸入條件？",
      "options": [
        "集合元素各不相同",
        "需指定 i",
        "元素個數 n >= 1",
        "需為已排序"
      ],
      "answers": [
        "集合元素各不相同",
        "需指定 i",
        "元素個數 n >= 1"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些屬於順序統計量應用？",
      "options": [
        "排程系統中的優先級處理",
        "統計學中的四分位數計算",
        "資料集的中位數分析",
        "陣列元素的穩定排序"
      ],
      "answers": [
        "排程系統中的優先級處理",
        "統計學中的四分位數計算",
        "資料集的中位數分析"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在中位數問題中，對於 n 為偶數的處理？",
      "options": [
        "可定義為兩個中位數的平均",
        "選取第 n/2 個元素",
        "選取第 n/2+1 個元素",
        "不定義"
      ],
      "answers": [
        "可定義為兩個中位數的平均",
        "選取第 n/2 個元素",
        "選取第 n/2+1 個元素"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "順序統計量演算法常見複雜度？",
      "options": [
        "O(n)",
        "O(n log n)",
        "O(n²)",
        "O(1)"
      ],
      "answers": [
        "O(n)",
        "O(n log n)",
        "O(n²)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "順序統計量與排序的關係？",
      "options": [
        "排序後的陣列可直接取得順序統計量",
        "排序時間複雜度為 O(n log n)",
        "順序統計量可透過排序間接得到",
        "兩者無任何關係"
      ],
      "answers": [
        "排序後的陣列可直接取得順序統計量",
        "排序時間複雜度為 O(n log n)",
        "順序統計量可透過排序間接得到"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "中位數是第[__1__]個順序統計量",
      "options": [],
      "answers": [
        "n/2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "順序統計量問題中，我們假設元素是[__1__]的",
      "options": [],
      "answers": [
        "distinct"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "尋找集合中最小值（Minimum）的基本演算法時間複雜度為？",
      "options": [
        "O(n)",
        "O(log n)",
        "O(n log n)",
        "O(1)"
      ],
      "answers": [
        "O(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "要在一個有 n 個元素的集合中同時找到最小值與最大值，最有效率的比較次數大約為？",
      "options": [
        "1.5n",
        "2n",
        "n",
        "n log n"
      ],
      "answers": [
        "1.5n"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "若以兩兩比較的方式，尋找最小值需要進行幾次比較？",
      "options": [
        "n-1",
        "n",
        "n/2",
        "1"
      ],
      "answers": [
        "n-1"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "尋找最小值與最大值的優化方法包含？",
      "options": [
        "配對比較法",
        "直接掃描",
        "使用堆積",
        "先排序"
      ],
      "answers": [
        "配對比較法",
        "直接掃描"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "比較次數分析中，同時尋找最大值與最小值的好處？",
      "options": [
        "減少總比較次數",
        "提升效率",
        "簡化程式邏輯",
        "減少記憶體使用"
      ],
      "answers": [
        "減少總比較次數",
        "提升效率"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "為什麼最小/最大值演算法比較有效率？",
      "options": [
        "利用配對比較特性",
        "降低比較總數",
        "不需進行完整排序",
        "直接記憶陣列值"
      ],
      "answers": [
        "利用配對比較特性",
        "降低比較總數",
        "不需進行完整排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "尋找 n 個元素中的最小值需要[__1__]次比較",
      "options": [],
      "answers": [
        "n-1"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "同時尋找最大與最小值時，配對比較法總共需要[__1__]次比較",
      "options": [],
      "answers": [
        "3n/2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "同時找出陣列中的最大值（Maximum）與最小值（Minimum）\n以下的做法 會經過幾次比較 [__1__]\n先尋找最小值 再 尋找最大值",
      "options": [],
      "answers": [
        "2n-2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "同時找出陣列中的最大值（Maximum）與最小值（Minimum）\n完成以下的做法使它經過(3 n/2 )次比較 得到結果\nGET_MIN_MAX(A)\n1 n <- A.length\n2 if n = 0\n3 then return (NIL, NIL)\n4\n5 // 步驟 1：初始化 min 與 max\n6 if n % 2 != 0 // 陣列長度為奇數\n7 then min <- A[1]\n8 max <- A[1]\n9 start_idx <- 2\n10 else // 陣列長度為偶數\n11 if A[1] < A[2]\n12 then min <- A[1]\n13 max <- A[2]\n14 else min <- A[2]\n15 max <- A[1]\n16 start_idx <- 3\n17\n18 // 步驟 2：兩兩分組進行比較\n19 for i <- [__1__] to n - 1 step 2\n20 do if A[i] < [__2__]\n21 then if A[i] < min\n22 then min <- A[i]\n23 if A[i + 1] > max\n24 then max <- A[i + 1]\n25 else if A[i + 1] < min\n26 then min <- A[i + 1]\n27 if A[i] > max\n28 then max <- A[i]\n29\n30 return (min, max)",
      "options": [],
      "answers": [
        "start_idx/A[i+1]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在尋找第二小元素（Second smallest）時，最壞情況下需要的比較次數為？",
      "options": [
        "n + ⌈log n⌉ - 2",
        "n",
        "2n",
        "log n"
      ],
      "answers": [
        "n + ⌈log n⌉ - 2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "尋找第二小元素的步驟？",
      "options": [
        "先找到最小值",
        "比較可能為次小的元素",
        "維護一個候選集合",
        "直接對陣列排序"
      ],
      "answers": [
        "先找到最小值",
        "比較可能為次小的元素",
        "維護一個候選集合"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "尋找第二小元素在最壞情況下需要[__1__]次比較",
      "options": [],
      "answers": [
        "n+logn-2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Randomized-Select 中的 Partition 操作目的是？",
      "options": [
        "將元素劃分為兩部分",
        "排序陣列",
        "尋找最大值",
        "計算總和"
      ],
      "answers": [
        "將元素劃分為兩部分"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Partition 之後，pivot 元素位於？",
      "options": [
        "其正確的順序位置",
        "陣列開頭",
        "陣列結尾",
        "隨機位置"
      ],
      "answers": [
        "其正確的順序位置"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Partition 操作中，哪些索引會變動？",
      "options": [
        "i",
        "j",
        "pivot",
        "陣列長度"
      ],
      "answers": [
        "i",
        "j"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Select 演算法中的 Partition 操作？",
      "options": [
        "與 Quicksort 中的類似",
        "回傳 pivot 的索引",
        "重新排列元素",
        "改變陣列大小"
      ],
      "answers": [
        "與 Quicksort 中的類似",
        "回傳 pivot 的索引",
        "重新排列元素"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Randomized-Select 演算法依賴[__1__]函數來進行分割",
      "options": [],
      "answers": [
        "partition"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 partition 操作中，pivot 最終歸位於[__1__]",
      "options": [],
      "answers": [
        "q"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "順序統計量(order statistic)演算法中，[__1__]的作用與 Quicksort 相同",
      "options": [],
      "answers": [
        "partition"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Randomized-Select 演算法是基於哪種排序演算法的變形？",
      "options": [
        "Quicksort",
        "Heapsort",
        "Merge Sort",
        "Insertion Sort"
      ],
      "answers": [
        "Quicksort"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Randomized-Select 的平均時間複雜度為？",
      "options": [
        "O(n)",
        "O(n²)",
        "O(log n)",
        "O(n log n)"
      ],
      "answers": [
        "O(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Randomized-Select 在最壞情況下的時間複雜度為？",
      "options": [
        "O(n²)",
        "O(n)",
        "O(log n)",
        "O(n log n)"
      ],
      "answers": [
        "O(n²)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Randomized-Select 演算法中，pivot 的選擇方式是？",
      "options": [
        "隨機選擇",
        "總是選擇第一個",
        "總是選擇最後一個",
        "總是選擇中間"
      ],
      "answers": [
        "隨機選擇"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Randomized-Select 若 pivot 每次都能將陣列平分，則複雜度為？",
      "options": [
        "O(n)",
        "O(n²)",
        "O(log n)",
        "O(n log n)"
      ],
      "answers": [
        "O(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Randomized-Select 與 Quicksort 的共同點為？",
      "options": [
        "皆使用 Partition",
        "皆依賴 pivot",
        "皆使用分治法",
        "皆為穩定排序"
      ],
      "answers": [
        "皆使用 Partition",
        "皆依賴 pivot",
        "皆使用分治法"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Randomized-Select 的優勢在於？",
      "options": [
        "平均執行時間為 O(n)",
        "不需要額外儲存空間",
        "實現簡便",
        "在最壞情況下非常快速"
      ],
      "answers": [
        "平均執行時間為 O(n)",
        "不需要額外儲存空間",
        "實現簡便"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Randomized-Select 最壞情況的發生條件？",
      "options": [
        "pivot 總選擇到最大值或最小值",
        "陣列已幾乎排序完成",
        "陣列元素全部相同",
        "pivot 總選擇到中位數"
      ],
      "answers": [
        "pivot 總選擇到最大值或最小值",
        "陣列已幾乎排序完成"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Randomized-Select 中，Randomized-Partition 的意義？",
      "options": [
        "隨機選擇 pivot 以避免最壞情況",
        "強制陣列排序",
        "確保 pivot 永遠在中間",
        "加速 Partition 的執行"
      ],
      "answers": [
        "隨機選擇 pivot 以避免最壞情況",
        "加速 Partition 的執行"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Randomized-Select 的平均時間複雜度為[__1__]",
      "options": [],
      "answers": [
        "O(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "中位數選擇法（Median Order / Quickselect）\n假設我們有以下 18 個未排序的整數：\n42, 17, 89, 8, 55, 23, 71, 94, 12, 63, 31, 76, 5, 50, 82, 29, 66, 37\n當他進行第一輪分割後\n選中的基準值 (Pivot) 為何 [__1__]\n比基準值 (Pivot) 大的有幾個 [__2__]",
      "options": [],
      "answers": [
        "63/6"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "中位數選擇法（Median Order / Quickselect）\n假設我們有以下 18 個未排序的整數：\n42, 17, 89, 8, 55, 23, 71, 94, 12, 59, 31, 76, 5, 50, 82, 29, 66, 37\n當他進行第一輪分割後\n選中的基準值 (Pivot) 為何 [__1__]\n我們要找的目標 是在比基準值 (Pivot) 大的組裡的 第幾小的數 [__2__]",
      "options": [],
      "answers": [
        "59/2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "中位數選擇法（Median Order / Quickselect）\n假設我們有以下 18 個未排序的整數：\n42, 17, 89, 8, 55, 23, 71, 94, 12, 63, 31, 76, 5, 50, 82, 29, 66, 37\n當他進行第一輪分割後\n要找的目標在比選中的基準值 (Pivot) 大的組別裡面的第幾個 [__1__]\n比基準值 (Pivot) 小的有幾個 [__2__]",
      "options": [],
      "answers": [
        "5/11"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Randomized-Select 的時間複雜度在最壞情況為 O([__1__])",
      "options": [],
      "answers": [
        "n^2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請完成以下的虛擬碼\nRANDOMIZED_SELECT(A, p, r, i)\n1 if p = r\n2 then return A[p]\n3 q <- RANDOMIZED_PARTITION(A, p, r)\n4 k <- q - p + 1\n5 if i = k > the pivot value is the answer\n6 then return A[q]\n7 elseif i < k\n8 then return RANDOMIZED_SELECT(A, p, [__1__] , i)\n9 else return RANDOMIZED_SELECT(A, [__2__] , r, [__3__] )",
      "options": [],
      "answers": [
        "q-1/q+1/i-k"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Randomized-Select 演算法在[__1__]情況下表現最快",
      "options": [],
      "answers": [
        "average"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "**********Select 演算法（Deterministic-Select）的時間複雜度為？",
      "options": [
        "O(n)",
        "O(n²)",
        "O(log n)",
        "O(n log n)"
      ],
      "answers": [
        "O(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於確定性選擇演算法（Select），正確的敘述有？",
      "options": [
        "時間複雜度為 O(n)",
        "使用中位數的中位數作為 pivot",
        "克服了最壞情況 O(n²)",
        "比隨機選擇快"
      ],
      "answers": [
        "時間複雜度為 O(n)",
        "使用中位數的中位數作為 pivot",
        "克服了最壞情況 O(n²)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 Select 演算法，下列正確的是？",
      "options": [
        "使用 Partition 函數",
        "遞迴地求解",
        "確保 pivot 選擇品質",
        "直接回傳陣列"
      ],
      "answers": [
        "使用 Partition 函數",
        "遞迴地求解",
        "確保 pivot 選擇品質"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Select 演算法的優點？",
      "options": [
        "保證線性時間複雜度",
        "對輸入數據不敏感",
        "比 Randomized-Select 更穩定",
        "完全不需要 Partition"
      ],
      "answers": [
        "保證線性時間複雜度",
        "對輸入數據不敏感",
        "比 Randomized-Select 更穩定"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在中位數計算中，何謂「中位數的中位數」？",
      "options": [
        "一種 pivot 選擇策略",
        "用於確定性 Select",
        "確保分割效果",
        "一種排序方法"
      ],
      "answers": [
        "一種 pivot 選擇策略",
        "用於確定性 Select",
        "確保分割效果"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "根據課本的例子，考慮以下的 Median of Medians 的遞迴關係式\nT(n) = O(1), if n < 140\nT(n) = T(⌈n/5⌉) + [__1__] + [__2__] , if n >= 140",
      "options": [],
      "answers": [
        "T(7n/10+6)",
        "O(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "假定有 n 個數 (以下的 A B C D .... 都是數值) 考慮以下的 Median of Medians 問題 若根據課本的的演算法 各組已排序 且找到中位數也以排序\n若以下的 M 為中間值 請問 比M大的 節點數 會大於多少 (不用 CEILING 與 FLOOR) [__1__]\nA ... B C D ... E\nF ... G H I ... J\nK ... L_M_N ... O\nP ... Q R S ... T\nU ... V W X",
      "options": [],
      "answers": [
        "3n/10-6"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 7 章：中位數與順序統計量",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "為了保證線性時間， median order 裡面的Select 演算法將元素分成[__1__]組",
      "options": [],
      "answers": [
        "five"
      ]
    }
  ]
});
