// 演算法題庫 — 第 3 章：遞迴關係式與分治分析（Recurrence Relations）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "algo-ch03",
  "course": "演算法",
  "name": "第 3 章：遞迴關係式與分治分析",
  "questions": [
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者不是求解遞迴關係式的主要方法？",
      "options": [
        "暴力列舉法",
        "代入法",
        "主定理",
        "遞迴樹法"
      ],
      "answers": [
        "暴力列舉法"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "代入法中，為了證明 T(n) <= cn log n，通常需要？",
      "options": [
        "修改原始遞迴式",
        "將 log 換成 ln",
        "忽略初始條件",
        "選擇適當的常數 c"
      ],
      "answers": [
        "選擇適當的常數 c"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者是代入法驗證時使用的核心數學工具？",
      "options": [
        "線性代數",
        "數學歸納法",
        "微積分",
        "集合論"
      ],
      "answers": [
        "數學歸納法"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "代入法求解遞迴關係式的第一步是？",
      "options": [
        "猜測解的形式",
        "忽略常數項",
        "驗證邊界條件",
        "進行數學歸納法"
      ],
      "answers": [
        "猜測解的形式"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在遞迴求解時，若猜測解不準確，我們應該？",
      "options": [
        "直接放棄該方法",
        "假設 n 為無限大",
        "將函數平方",
        "改善解的上下界並縮小差距"
      ],
      "answers": [
        "改善解的上下界並縮小差距"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些技術常用來改善遞迴解的猜測？",
      "options": [
        "使用隨機搜尋",
        "觀察小樣本數據",
        "觀察遞迴樹結構",
        "利用歸納法證明"
      ],
      "answers": [
        "觀察小樣本數據",
        "觀察遞迴樹結構",
        "利用歸納法證明"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "證明一個遞迴式的 O(n) 上界，通常需要？",
      "options": [
        "找到一個邊界值 n0",
        "使用數學歸納法",
        "檢查所有可能的輸入值",
        "找到一個常數 c"
      ],
      "answers": [
        "找到一個常數 c",
        "找到一個邊界值 n0",
        "使用數學歸納法"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "使用歸納法證明遞迴式時，需確保？",
      "options": [
        "歸納步驟正確",
        "猜測的函數形式符合 O 符號",
        "變數為整數",
        "基礎情況成立"
      ],
      "answers": [
        "基礎情況成立",
        "歸納步驟正確",
        "猜測的函數形式符合 O 符號"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在使用代入法時，常遇到的困難包含？",
      "options": [
        "證明邊界條件的繁瑣",
        "無法進行代數變換",
        "遞迴樹過於龐大",
        "猜測解的正確形式"
      ],
      "answers": [
        "猜測解的正確形式",
        "證明邊界條件的繁瑣",
        "無法進行代數變換"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "歸納法中的「歸納假設」是？",
      "options": [],
      "answers": [
        "假設對於較小的輸入值解是正確的"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "代入法需確保初始 [__1__] 也滿足",
      "options": [],
      "answers": [
        "conditions"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "代入法求解遞迴的第一步是猜測解的 [__1__]",
      "options": [],
      "answers": [
        "form"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在代入法中，證明常數通常使用數學 [__1__] 法",
      "options": [],
      "answers": [
        "induction"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "以代入法證明 T(n) = 2T(n/2) + n，我們先猜他是 O(nlogn)，請依此寫出之帶導入的式子",
      "options": [],
      "answers": [
        "T(n/2)<=c(n/2)log(n/2)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "遞迴樹的每一層代表？",
      "options": [
        "該層遞迴分解的成本",
        "樹的深度",
        "遞迴的總次數",
        "常數項"
      ],
      "answers": [
        "該層遞迴分解的成本"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "遞迴樹法中，我們關注的是？",
      "options": [
        "樹的根節點代價",
        "樹的節點數量",
        "樹的高度",
        "樹中所有節點的成本總和"
      ],
      "answers": [
        "樹中所有節點的成本總和"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "遞迴樹的葉節點深度通常為？",
      "options": [
        "log_b(n), _b表示下標",
        "n²",
        "log(n!)",
        "n"
      ],
      "answers": [
        "log_b(n), _b表示下標"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "對於 T(n) = T(n/2) + n，其複雜度為何？",
      "options": [
        "O(log n)",
        "O(n)",
        "O(n log n)",
        "O(n²)"
      ],
      "answers": [
        "O(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "遞迴樹法中，若每一層成本相等，且有 log n 層，總成本為？",
      "options": [
        "O(n²)",
        "O(log n)",
        "O(n log n)",
        "O(n)"
      ],
      "answers": [
        "O(n log n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "遞迴樹的葉節點代價總和通常為？",
      "options": [
        "對數時間 O(log n)",
        "線性時間 O(n)",
        "平方時間 O(n²)",
        "常數時間 O(1)"
      ],
      "answers": [
        "線性時間 O(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "遞迴式 T(n) = T(n/2) + T(n/2) + 1 的解時間複雜度級別為何？",
      "options": [
        "線性 O(n)",
        "平方 O(n²)",
        "對數 O(log n)",
        "階乘 O(n!)"
      ],
      "answers": [
        "線性 O(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "遞迴樹的總成本計算，需考慮？",
      "options": [
        "全域變數值",
        "葉節點代價",
        "中間層節點代價",
        "根節點代價"
      ],
      "answers": [
        "根節點代價",
        "中間層節點代價",
        "葉節點代價"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "遞迴樹法在下列哪些情況下特別有用？",
      "options": [
        "當 f(n) 在遞迴樹中變化時",
        "當需要產生好的猜測時",
        "當遞迴樹非常對稱時",
        "當使用代入法過於複雜時"
      ],
      "answers": [
        "當需要產生好的猜測時",
        "當 f(n) 在遞迴樹中變化時",
        "當使用代入法過於複雜時",
        "當遞迴樹非常對稱時"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "遞迴樹法主要由哪幾個步驟組成？",
      "options": [
        "寫出遞迴式",
        "繪製遞迴樹",
        "計算每層代價",
        "將所有層級代價加總"
      ],
      "answers": [
        "繪製遞迴樹",
        "計算每層代價",
        "將所有層級代價加總"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "遞迴樹中，每一層的代價總和稱為 [__1__] 代價",
      "options": [],
      "answers": [
        "level"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "遞迴樹的高度通常為 [__1__]",
      "options": [],
      "answers": [
        "logn"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "遞迴樹法的核心是將問題拆解為 [__1__] 結構",
      "options": [],
      "answers": [
        "tree"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "使用遞迴樹法時，最後需將所有層的代價進行 [__1__]",
      "options": [],
      "answers": [
        "summation"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "大師定理適用於？",
      "options": [
        "分治演算法的複雜度分析",
        "動態規劃的路徑選擇",
        "圖論中的最短路徑",
        "資料結構的記憶體分配"
      ],
      "answers": [
        "分治演算法的複雜度分析"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "大師定理中，若 f(n) 成長速度慢於 O(n^(log_b(a)))，則複雜度為？",
      "options": [
        "O(f(n))",
        "O(n log n)",
        "O(n)",
        "O(n^(log_b(a)))"
      ],
      "answers": [
        "O(n^(log_b(a)))"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者不是大師定理分析的變數？",
      "options": [
        "a",
        "n!",
        "f(n)",
        "b"
      ],
      "answers": [
        "n!"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "大師定理主要用於解決哪種形式的遞迴？",
      "options": [
        "T(n)=2T(n/2)+n²",
        "T(n)=aT(n/b)+f(n)",
        "T(n)=T(n-1)+f(n)",
        "T(n)=aT(n-b)+f(n)"
      ],
      "answers": [
        "T(n)=aT(n/b)+f(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "大師定理中 a 與 b 的物理意義為何？",
      "options": [
        "a 為遞迴深度",
        "b 為單層處理成本",
        "b 為輸入大小縮減因子",
        "a 為子問題個數"
      ],
      "answers": [
        "a 為子問題個數",
        "b 為輸入大小縮減因子"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "大師定理若適用，必須滿足 a >= [__1__]",
      "options": [],
      "answers": [
        "1"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "大師定理是用來解決 [__1__] 形式的遞迴關係式",
      "options": [],
      "answers": [
        "t(n)=at(n/b)+f(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當 f(n) 在大師定理中成長速度大於 n^(log_b(a)) 時，我們稱之為 Case [__1__]",
      "options": [],
      "answers": [
        "three"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "大師定理 Case 3 要求 f(n) 必須 [__1__] 大於 n^(log_b(a))",
      "options": [],
      "answers": [
        "polynomially"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "對於 T(n) = 2T(n/2) + n，其複雜度為 O(n [ [__1__] ] n)",
      "options": [],
      "answers": [
        "log"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "大師定理分析中 f(n) 與 n^(log_b(a)) 的成長率需進行 [__1__]",
      "options": [],
      "answers": [
        "comparison"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "大師定理是一種 [__1__] 分析工具",
      "options": [],
      "answers": [
        "asymptotic"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "若遞迴式的解是 O(nlogn)，其中的 log 底數通常為 [__1__]",
      "options": [],
      "answers": [
        "2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "為何遞迴分析中要忽略底數的取整函數？",
      "options": [
        "因為它們屬於硬體層面",
        "因為它們會導致計算錯誤",
        "因為它們在程式語言中不適用",
        "因為它們對漸進複雜度影響微乎其微"
      ],
      "answers": [
        "因為它們對漸進複雜度影響微乎其微"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "「忽略技術細節」(neglecting technical details)在演算法分析中代表？",
      "options": [
        "簡化代數計算",
        "只考慮最佳情況",
        "捨棄對漸進複雜度無影響的因素",
        "錯誤的分析方式"
      ],
      "answers": [
        "捨棄對漸進複雜度無影響的因素"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當遞迴式包含下取整或上取整時，我們通常？",
      "options": [
        "忽略它們",
        "將其改為指數",
        "將其改為絕對值",
        "將其改為階乘"
      ],
      "answers": [
        "忽略它們"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "關於遞迴關係式的技術細節，我們通常會？",
      "options": [
        "嚴格計算每一步",
        "將函數定義域限制為實數",
        "忽略邊界條件與取整函數",
        "強制包含常數因子"
      ],
      "answers": [
        "忽略邊界條件與取整函數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "若遞迴關係式包含下取整 (floor)，在分析時我們通常？",
      "options": [
        "將它視為一般變數",
        "僅在最後驗證時考慮",
        "忽略它以簡化分析",
        "嚴格遵守取整結果"
      ],
      "answers": [
        "忽略它以簡化分析",
        "僅在最後驗證時考慮"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "處理遞迴中的 n/b 時，若非整數，我們常會忽略 [__1__] 函數",
      "options": [],
      "answers": [
        "floor"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "遞迴關係式分析中，我們通常會忽略 [__1__] 條件",
      "options": [],
      "answers": [
        "boundary"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在處理 T(n) = 2T(n/2 + 17) + n 時，我們通常使用？",
      "options": [
        "陣列平移",
        "代入法",
        "圖形繪製",
        "硬編碼"
      ],
      "answers": [
        "代入法"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於遞迴式 T(n) = T(n-1) + n 的描述，何者正確？",
      "options": [
        "不能使用大師定理",
        "解為 O(n²)",
        "適用大師定理",
        "屬於線性遞迴"
      ],
      "answers": [
        "屬於線性遞迴",
        "解為 O(n²)",
        "不能使用大師定理"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "遞迴式 T(n) = 2T(n/2 + 17) + n 的分析難點在於？",
      "options": [
        "不能直接使用大師定理",
        "無法使用歸納法",
        "需要更複雜的代數變換",
        "17 的存在使得 n/2 不純粹"
      ],
      "answers": [
        "17 的存在使得 n/2 不純粹",
        "需要更複雜的代數變換",
        "不能直接使用大師定理"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "遞迴關係式 T(n) = T(floor(n/2)) + T(ceil(n/2)) + 1 的解為 O( [__1__] )",
      "options": [],
      "answers": [
        "n"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "T(n) = 2T(sqrt(n)) + logn，這問題需要用變數變換的技巧，我們會設定 m = [__1__] 來做變數變換",
      "options": [],
      "answers": [
        "logn"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些方法可以求解 T(n) = 2T(n/2) + n？",
      "options": [
        "大師定理",
        "遞迴樹法",
        "以上皆非",
        "代入法"
      ],
      "answers": [
        "代入法",
        "遞迴樹法",
        "大師定理"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列何者可用於分析 T(n) = n²logn？",
      "options": [
        "暴力破解",
        "大師定理的變形",
        "代入法",
        "遞迴樹法"
      ],
      "answers": [
        "代入法",
        "遞迴樹法",
        "大師定理的變形"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 3 章：遞迴關係式與分治分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於漸進符號 (Asymptotic Notation) 的敘述，何者正確？",
      "options": [
        "O 符號代表上界",
        "Ω 符號代表下界",
        "Θ 符號代表緊確界",
        "漸進符號只能用於遞迴式"
      ],
      "answers": [
        "O 符號代表上界",
        "Ω 符號代表下界",
        "Θ 符號代表緊確界"
      ]
    }
  ]
});
