// 演算法題庫 — 第 2 章：基礎與漸進分析（Algorithm Fundamentals）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "algo-ch02",
  "course": "演算法",
  "name": "第 2 章：基礎與漸進分析",
  "questions": [
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "漸進緊確界（Asymptotic tight bound）是用下列哪一個漸進符號表示？",
      "options": [
        "O",
        "Θ",
        "o",
        "Ω"
      ],
      "answers": [
        "Θ"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "漸進下界（Asymptotic lower bound）是用下列哪一個漸進符號表示？",
      "options": [
        "O",
        "Ω",
        "Θ",
        "o"
      ],
      "answers": [
        "Ω"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "非漸進緊確的下界（Lower bound that is not asymptotically tight）是用下列哪一個符號表示？",
      "options": [
        "ω",
        "O",
        "Ω",
        "o"
      ],
      "answers": [
        "ω"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "非漸進緊確的上界（Upper bound that is not asymptotically tight）是用哪一個符號表示？",
      "options": [
        "O",
        "Ω",
        "o",
        "Θ"
      ],
      "answers": [
        "o"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於漸進符號的遞移性（Transitivity），下列哪些選項是正確的？",
      "options": [
        "若 f(n)=Θ(g(n)) 且 g(n)=Θ(h(n))，則 f(n)=Θ(h(n))",
        "若 f(n)=O(g(n)) 且 g(n)=O(h(n))，則 f(n)=O(h(n))",
        "若 f(n)=Ω(g(n)) 且 g(n)=Ω(h(n))，則 f(n)=Ω(h(n))",
        "若 f(n)=o(g(n)) 且 g(n)=o(h(n))，則 f(n)=o(h(n))"
      ],
      "answers": [
        "若 f(n)=Θ(g(n)) 且 g(n)=Θ(h(n))，則 f(n)=Θ(h(n))",
        "若 f(n)=O(g(n)) 且 g(n)=O(h(n))，則 f(n)=O(h(n))",
        "若 f(n)=Ω(g(n)) 且 g(n)=Ω(h(n))，則 f(n)=Ω(h(n))",
        "若 f(n)=o(g(n)) 且 g(n)=o(h(n))，則 f(n)=o(h(n))"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列漸進符號集合的數學定義，哪些是正確的？",
      "options": [
        "Θ(g(n))：存在 c1,c2,n0，使 c1g(n) <= f(n) <= c2g(n)（n>=n0）",
        "o(g(n))：lim f(n)/g(n) = 0",
        "Ω(g(n))：存在 c,n0，使 0 <= c*g(n) <= f(n)（n>=n0）",
        "O(g(n))：存在 c,n0，使 0 <= f(n) <= c*g(n)（n>=n0）"
      ],
      "answers": [
        "Θ(g(n))：存在 c1,c2,n0，使 c1g(n) <= f(n) <= c2g(n)（n>=n0）",
        "o(g(n))：lim f(n)/g(n) = 0",
        "Ω(g(n))：存在 c,n0，使 0 <= c*g(n) <= f(n)（n>=n0）",
        "O(g(n))：存在 c,n0，使 0 <= f(n) <= c*g(n)（n>=n0）"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列關於漸進符號對稱性（Symmetry）與轉置對稱性（Transpose Symmetry）的敘述，哪些正確？",
      "options": [
        "f(n) = o(g(n)) 若且唯若 g(n) = ω(f(n))",
        "f(n) = O(g(n)) 若且唯若 g(n) = O(f(n))",
        "f(n) = Θ(g(n)) 若且唯若 g(n) = Θ(f(n))",
        "f(n) = O(g(n)) 若且唯若 g(n) = Ω(f(n))"
      ],
      "answers": [
        "f(n) = o(g(n)) 若且唯若 g(n) = ω(f(n))",
        "f(n) = Θ(g(n)) 若且唯若 g(n) = Θ(f(n))",
        "f(n) = O(g(n)) 若且唯若 g(n) = Ω(f(n))"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "若且唯若 f(n)=O(g(n)) 且 f(n)=Ω(g(n))，則 f(n)= [__1__]。",
      "options": [],
      "answers": [
        "big-theta(g(n))"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "對成本函數 f(n)，漸進上界與漸進下界的表示法分別為 [__1__] 與 [__2__]。",
      "options": [],
      "answers": [
        "O(f(n))/big-omega(f(n))"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "若 f(n)=O(g(n))，依轉置對稱（transpose symmetry）可寫成 g(n)= [__1__]。",
      "options": [],
      "answers": [
        "big-omega(f(n))"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "若 m <= n 則 f(m) <= f(n)，此函數屬於哪一種單調性？",
      "options": [
        "嚴格遞減 (Strictly decreasing)",
        "嚴格遞增 (Strictly increasing)",
        "單調遞增 (Monotonically increasing)",
        "單調遞減 (Monotonically decreasing)"
      ],
      "answers": [
        "單調遞增 (Monotonically increasing)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "若滿足 m < n 則 f(m) < f(n)，此函數性質稱為 [__1__]。",
      "options": [],
      "answers": [
        "strictly increasing"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "若滿足 m <= n 則 f(m) >= f(n)，此函數性質稱為 [__1__]。",
      "options": [],
      "answers": [
        "monotonically decreasing"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "大於或等於實數 x 的最小整數是用下列哪一個函數表示？",
      "options": [
        "四捨五入 (Round)",
        "地板函數 (Floor)",
        "絕對值 (Absolute)",
        "天花板函數 (Ceiling)"
      ],
      "answers": [
        "天花板函數 (Ceiling)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "小於或等於實數 x 的最大整數是用下列哪一個函數表示？",
      "options": [
        "Ceiling",
        "Floor",
        "Round",
        "Absolute"
      ],
      "answers": [
        "Floor"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "對於任意實數 x 或整數 n，下列關於地板與天花板函數的數學性質哪些是正確的？（D 選項中的 a、b 為正整數。）",
      "options": [
        "⌈n/2⌉ + ⌊n/2⌋ = n",
        "x - 1 < ⌊x⌋ <= x",
        "x <= ⌈x⌉ < x + 1",
        "⌊⌊n/a⌋/b⌋ = ⌊n/(ab)⌋"
      ],
      "answers": [
        "⌈n/2⌉ + ⌊n/2⌋ = n",
        "x - 1 < ⌊x⌋ <= x",
        "x <= ⌈x⌉ < x + 1",
        "⌊⌊n/a⌋/b⌋ = ⌊n/(ab)⌋"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於模運算（Modular arithmetic），下列哪些數學公式或關係是正確的？",
      "options": [
        "a mod n = a - ⌊a/n⌋ * n",
        "若 (a mod n) = (b mod n)，則寫作 a ≡ b (mod n)",
        "a mod n 代表 a 除以 n 的餘數",
        "若 a ≡ b (mod n)，表示 a 與 b 模 n 等價"
      ],
      "answers": [
        "a mod n = a - ⌊a/n⌋ * n",
        "若 (a mod n) = (b mod n)，則寫作 a ≡ b (mod n)",
        "a mod n 代表 a 除以 n 的餘數",
        "若 a ≡ b (mod n)，表示 a 與 b 模 n 等價"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在計算機科學中，若無特別註明，「lg n」通常表示以下列哪一個數為底的對數？",
      "options": [
        "e",
        "Infinity",
        "2",
        "10"
      ],
      "answers": [
        "2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "對於任何常數 a > 1，當 n 趨近於無窮大時，(n^b / a^n) 的極限值為多少？",
      "options": [
        "無窮大 (Infinity)",
        "0(zero)",
        "Undefined",
        "1(one)"
      ],
      "answers": [
        "0(zero)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於函數增長率的比較，下列哪些敘述是正確的？",
      "options": [
        "n log n 增長速度快於 n^2",
        "任何正多項式函數增長速度都快於任何多對數 (Polylogarithmic) 函數",
        "對數函數增長快於階乘函數",
        "任何正指數函數增長速度都快於任何多項式函數"
      ],
      "answers": [
        "任何正多項式函數增長速度都快於任何多對數 (Polylogarithmic) 函數",
        "任何正指數函數增長速度都快於任何多項式函數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些函數屬於多項式有界 f(n)=n^{O(1)} 的例子？",
      "options": [
        "10n^2+5n",
        "n^3",
        "2^n",
        "√n"
      ],
      "answers": [
        "10n^2+5n",
        "n^3",
        "√n"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些函數屬於多對數有界（Polylogarithmically bounded）的範疇？",
      "options": [
        "f(n) = (lg n)^2",
        "f(n) = (lg n)^5",
        "f(n) = lg(lg n)",
        "f(n) = n"
      ],
      "answers": [
        "f(n) = (lg n)^2",
        "f(n) = (lg n)^5",
        "f(n) = lg(lg n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "對於所有 x > -1，下列關於對數函數（Logarithm）的數學不等式哪些是正確的？",
      "options": [
        "x / (1 + x) <= ln(1 + x)",
        "ln(1 + x) < x",
        "ln(1 + x) > x",
        "ln(1 + x) = x - x^2/2 + x^3/3 - x^4/4 + ... (|x| < 1)"
      ],
      "answers": [
        "x / (1 + x) <= ln(1 + x)",
        "ln(1 + x) < x",
        "ln(1 + x) = x - x^2/2 + x^3/3 - x^4/4 + ... (|x| < 1)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "對於所有實數 x，下列關於指數函數的性質哪些是正確的？",
      "options": [
        "1 + x <= e^x",
        "e^x 永遠小於 1",
        "當 n 趨向無窮大時，lim (1 + x/n)^n = e^x",
        "當 |x| <= 1 時，e^x <= 1 + x + x^2/2"
      ],
      "answers": [
        "1 + x <= e^x",
        "當 n 趨向無窮大時，lim (1 + x/n)^n = e^x",
        "當 |x| <= 1 時，e^x <= 1 + x + x^2/2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "若一個函數滿足 f(n) = [__1__]，則稱此函數是多項式有界。",
      "options": [],
      "answers": [
        "O(n^k)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "若一個函數滿足 f(n) = [__1__]，則稱此函數是多對數有界（polylogarithmically bounded）。",
      "options": [],
      "answers": [
        "O(logn)^k"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "重複對數函數值 lg* 16 的結果為多少？",
      "options": [
        "3",
        "2",
        "4",
        "1"
      ],
      "answers": [
        "3"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "費氏數列（Fibonacci numbers）中定義的黃金比例 φ（Golden ratio）之近似值約為多少？",
      "options": [
        "1.414",
        "2.718",
        "1.618",
        "3.141"
      ],
      "answers": [
        "1.618"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於重複對數函數（Iterative logarithm function, lg* n），下列敘述哪些是正確的？",
      "options": [
        "lg* 65536 = 4",
        "在可觀測宇宙中幾乎遇不到 n 使得 lg* n > 5",
        "lg* 2 = 1",
        "它是極度緩慢增長的函數"
      ],
      "answers": [
        "lg* 65536 = 4",
        "在可觀測宇宙中幾乎遇不到 n 使得 lg* n > 5",
        "lg* 2 = 1",
        "它是極度緩慢增長的函數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於費氏數列（Fibonacci numbers），下列定義與數學公式哪些是正確的？",
      "options": [
        "F0=0、F1=1",
        "對 i>=2，Fi=F(i-1)+F(i-2)",
        "可用黃金比例 φ 與其共軛表示閉式公式",
        "Fibonacci 數列呈指數等級增長"
      ],
      "answers": [
        "F0=0、F1=1",
        "對 i>=2，Fi=F(i-1)+F(i-2)",
        "可用黃金比例 φ 與其共軛表示閉式公式",
        "Fibonacci 數列呈指數等級增長"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "lg* 4 = [__1__]。",
      "options": [],
      "answers": [
        "2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "重複對數函數（Iterative logarithm）的符號寫成 [__1__]。",
      "options": [],
      "answers": [
        "lg*(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請完成 Fibonacci 程式：if ( [__1__] ) return 0; else if ( [__2__] ) return 1;",
      "options": [],
      "answers": [
        "n<=0/n==1"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "史特林公式（Stirling's approximation）主要用來估計哪一類函數？",
      "options": [
        "Logarithm",
        "Polynomial",
        "Exponential",
        "Factorial"
      ],
      "answers": [
        "Factorial"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列關於階乘（Factorial）增長率的漸進關係，哪些選項是正確的？",
      "options": [
        "log(n!) = Θ(n log n)",
        "n! = o(n^n)",
        "n! = ω(2^n)",
        "n! = O(2^n)"
      ],
      "answers": [
        "log(n!) = Θ(n log n)",
        "n! = o(n^n)",
        "n! = ω(2^n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "史特林近似公式指出 log(n!) = [__1__]。",
      "options": [],
      "answers": [
        "big-theta(nlogn)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "史特林公式中指出，階乘 n! 的增長大於常數指數 2^n，即 n! = [__1__]。",
      "options": [],
      "answers": [
        "omega(2^n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "階乘增長率與指數增長率相比，n! 屬於 o(n^n)，但與 2^n 相比，n! 屬於 [__1__] 關係。",
      "options": [],
      "answers": [
        "omega(2^n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "插入排序法（Insertion Sort）採用的是下列哪一種演算法設計方法？",
      "options": [
        "增量法 (Incremental Approach)",
        "貪婪演算法 (Greedy Algorithm)",
        "動態規劃 (Dynamic Programming)",
        "分治法 (Divide-and-Conquer)"
      ],
      "answers": [
        "增量法 (Incremental Approach)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "插入排序法（Insertion Sort）採用的是下列哪一種演算法設計方法？（另一版本選項順序）",
      "options": [
        "增量法 (Incremental Approach)",
        "分治法 (Divide-and-Conquer)",
        "貪婪演算法 (Greedy Algorithm)",
        "動態規劃 (Dynamic Programming)"
      ],
      "answers": [
        "增量法 (Incremental Approach)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪一種排序演算法屬於 in-place sorting？",
      "options": [
        "Radix Sort",
        "Insertion Sort",
        "Merge Sort",
        "Counting Sort"
      ],
      "answers": [
        "Insertion Sort"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "插入排序法（Insertion Sort）在最壞情況（Worst-case）下的時間複雜度為何？",
      "options": [
        "O(n log n)",
        "O(2^n)",
        "O(n^2)",
        "O(n)"
      ],
      "answers": [
        "O(n^2)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "插入排序法（Insertion Sort）在最佳情況（Best-case）下的時間複雜度為何？",
      "options": [
        "O(n log n)",
        "O(1)",
        "O(n^2)",
        "O(n)"
      ],
      "answers": [
        "O(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 Insertion Sort 的 loop invariant，下列哪些敘述正確？",
      "options": [
        "可用來證明演算法正確性",
        "A[1..j-1] 由原本 A[1..j-1] 的元素組成",
        "A[1..j-1] 已排序",
        "A[j..n] 一定已排序"
      ],
      "answers": [
        "可用來證明演算法正確性",
        "A[1..j-1] 由原本 A[1..j-1] 的元素組成",
        "A[1..j-1] 已排序"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "若一排序演算法在重排陣列時，最多僅需常數個額外記憶體空間在陣列外，此演算法被稱為 [__1__] 排序。",
      "options": [],
      "answers": [
        "in place"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "插入排序法的最壞情況執行時間是 n 的 [__1__] 函數，最佳情況執行時間是 n 的 [__2__] 函數（最嚴謹答案）。",
      "options": [],
      "answers": [
        "big-theta(n^2)/big-theta(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "證明 Insertion Sort 正確性時，使用的核心方法稱為 [__1__]。",
      "options": [],
      "answers": [
        "loop invariant"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Insertion-Sort(A)（每行成本皆為 1）：\n1 for j ← 2 to length[A]\n2 do key ← A[j]\n3 // 將 A[j] 插入已排序的 A[1 .. j - 1]\n4 i ← j - 1\n5 while i > 0 and A[i] > key\n6 do A[i + 1] ← A[i]\n7 i ← i - 1\n8 A[i + 1] ← key\n若 A 長度為 n，且第 5 行在每次外層迭代中都執行 1 次，總執行成本是多少？（請以小寫英文作答，不留空白。）",
      "options": [],
      "answers": [
        "5n-4"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "合併排序法（Merge Sort）採用的是下列哪一種演算法設計方法？",
      "options": [
        "Backtracking",
        "Incremental",
        "Greedy",
        "Divide-and-Conquer"
      ],
      "answers": [
        "Divide-and-Conquer"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "合併排序法（Merge Sort）採用的是下列哪一種演算法設計方法？（另一版本選項順序）",
      "options": [
        "Greedy",
        "Backtracking",
        "Divide-and-Conquer",
        "Incremental"
      ],
      "answers": [
        "Divide-and-Conquer"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Merge Sort 在最壞情況下的時間複雜度為何？",
      "options": [
        "O(n)",
        "O(n log n)",
        "O(n^2)",
        "O(2^n)"
      ],
      "answers": [
        "O(n log n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "分治法（Divide-and-Conquer）通常包含下列哪些核心步驟？",
      "options": [
        "Combine",
        "Conquer",
        "Backtrack",
        "Divide"
      ],
      "answers": [
        "Combine",
        "Conquer",
        "Divide"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在合併排序法的 Merge(A,p,q,r) 中，使用了哪些輔助常規？",
      "options": [
        "完全不需要額外的記憶體空間",
        "建立兩個輔助陣列 L 和 R",
        "將排序結果複製回原陣列 A",
        "在輔助陣列尾端放置無限大值 (∞) 作為哨兵 (Sentinels)"
      ],
      "answers": [
        "建立兩個輔助陣列 L 和 R",
        "將排序結果複製回原陣列 A",
        "在輔助陣列尾端放置無限大值 (∞) 作為哨兵 (Sentinels)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當問題規模 n > 1 時，Merge Sort 的遞迴關係式為 T(n)=2T(n/2)+ [__1__]。",
      "options": [],
      "answers": [
        "big-theta(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "遞迴式 T(n)=2T(n/2)+cn 的漸進解為 [__1__]。",
      "options": [],
      "answers": [
        "big-theta(nlogn)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "分析演算法時，可能考慮哪些資源（resources）？",
      "options": [
        "Time",
        "Memory",
        "Communication bandwidth",
        "Logic gates"
      ],
      "answers": [
        "Time",
        "Memory",
        "Communication bandwidth",
        "Logic gates"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 RAM（Random Access Machine）模型，下列哪些敘述正確？",
      "options": [
        "基本指令可視為常數時間",
        "記憶體可隨機存取",
        "基本模型以單一處理器、循序執行為主",
        "假設記憶體或通訊頻寬是無限大"
      ],
      "answers": [
        "基本指令可視為常數時間",
        "記憶體可隨機存取",
        "基本模型以單一處理器、循序執行為主"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "為什麼演算法分析通常特別關注 worst-case running time？",
      "options": [
        "它提供執行時間的保證上界",
        "最壞情況在實務上可能相當常見",
        "平均情況有時和最壞情況一樣差，例如 insertion sort",
        "因為最壞情況一定最容易算出精確常數"
      ],
      "answers": [
        "它提供執行時間的保證上界",
        "最壞情況在實務上可能相當常見",
        "平均情況有時和最壞情況一樣差，例如 insertion sort"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請輸入 Merge Sort 遞迴解的 LMS 精確字串。",
      "options": [],
      "answers": [
        "big-theta(nlogn)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請輸入 log(n!) 的 LMS 精確漸進答案。",
      "options": [],
      "answers": [
        "big-theta(nlogn)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請輸入 n! 相對於 2^n 的 LMS 精確答案。",
      "options": [],
      "answers": [
        "omega(2^n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請輸入 Insertion Sort 最壞／最佳的 LMS 精確答案。",
      "options": [],
      "answers": [
        "big-theta(n^2)/big-theta(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "function fibonacci(n) {\nif ( [__1__] ) {\nreturn 0;\n} else if ( [__2__] ) {\nreturn 1;\n}\nint prev2 = 0;\nint prev1 = 1;\nint current = 0;\nfor (int i = 2; i <= n; i++) {\ncurrent = prev1 + prev2;\nprev2 = prev1;\nprev1 = current;\n}\nreturn current;\n}\n以上是計算費氏數列的函數 請正確地完成此程式 (用英文 變數要符合程式內的設定 填空格字裡不要有空白)",
      "options": [],
      "answers": [
        "n<=0/n==1"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "插入排序法的最壞情況執行時間是 n 的 [__1__] 函數，最佳情況執行時間是 n 的 [__2__] 函數(要用最嚴謹的答案回答)。(請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "big-theta(n^2)/big-theta(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "根據定理，f(n) = Θ(g(n)) 成立的充分且必要條件為下列哪些？",
      "options": [
        "f(n) = Ω(g(n))",
        "f(n) = ω(g(n))",
        "f(n) = o(g(n))",
        "f(n) = O(g(n))"
      ],
      "answers": [
        "f(n) = Ω(g(n))",
        "f(n) = O(g(n))"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "分治法將問題分解成子問題，遞迴求解。其三個主要動作分別為： [__1__] 、 [__2__] 、 [__3__] 。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "divide/conquer/combine"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪一個排序演算法是原地排序（Sorted in place），不需要額外的線性輔助空間？",
      "options": [
        "基數排序 (Radix Sort)",
        "計數排序 (Counting Sort)",
        "插入排序 (Insertion Sort)",
        "合併排序 (Merge Sort)"
      ],
      "answers": [
        "插入排序 (Insertion Sort)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "演算法分析中，通常專注於尋找「最壞情況執行時間」（Worst-case running time）的原因有哪些？",
      "options": [
        "它最容易被計算出精確的常數項",
        "平均情況往往和最壞情況一樣糟（例如插入排序）",
        "最壞情況發生的頻率在實際應用中相當高",
        "它提供了執行時間的保證上限（Upper Bound）"
      ],
      "answers": [
        "平均情況往往和最壞情況一樣糟（例如插入排序）",
        "最壞情況發生的頻率在實際應用中相當高",
        "它提供了執行時間的保證上限（Upper Bound）"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "遞迴式 T(n) = 2T(n/2) + cn 的漸進解為 [__1__] 。(請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "big-theta(nlogn)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列關於漸進符號對稱性（Symmetry）與轉置對稱性（Transpose Symmetry）的敘述，哪些是正確的？",
      "options": [
        "f(n) = o(g(n)) 若且唯若 g(n) = ω(f(n))",
        "f(n) = O(g(n)) 若且唯若 g(n) = O(f(n))",
        "f(n) = O(g(n)) 若且唯若 g(n) = Ω(f(n))",
        "f(n) = Θ(g(n)) 若且唯若 g(n) = Θ(f(n))"
      ],
      "answers": [
        "f(n) = o(g(n)) 若且唯若 g(n) = ω(f(n))",
        "f(n) = O(g(n)) 若且唯若 g(n) = Ω(f(n))",
        "f(n) = Θ(g(n)) 若且唯若 g(n) = Θ(f(n))"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "若滿足 m <= n 則 f(m) >= f(n)，此函數性質稱為 [__1__] 。(請用英文小寫回答，單字間留一空白)",
      "options": [],
      "answers": [
        "monotonically decreasing"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "分析演算法（Analyzing algorithms）時，通常需要預測演算法所需的哪些資源？",
      "options": [
        "執行時間 (Time)",
        "記憶體空間 (Memory)",
        "邏輯閘數量 (Logic gates)",
        "網路頻寬 (Communication bandwidth)"
      ],
      "answers": [
        "執行時間 (Time)",
        "記憶體空間 (Memory)",
        "邏輯閘數量 (Logic gates)",
        "網路頻寬 (Communication bandwidth)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "表示重複對數函數（Iterative logarithm function）的數學寫法為 [__1__] 。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "lg*(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "若一個函數滿足 f(n) = [__1__] ，則稱此函數是多項式有界。(請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^ 指數符號 用 k)",
      "options": [],
      "answers": [
        "O(n^k)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在計算機科學中，若無特別註明，常數「lgn」通常表示以下列哪一個數為底的對數？",
      "options": [
        "Infinity",
        "2",
        "10",
        "e"
      ],
      "answers": [
        "2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "非漸進緊確的上界（Upper bound that is not asymptotically tight）是用下列哪一個符號表示？",
      "options": [
        "Ω",
        "O",
        "o",
        "ω"
      ],
      "answers": [
        "o"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "對於任何常數 a > 1，當 n 趨近於無窮大時，多項式函數與指數函數的關係極限值為（n^b / a^n）？",
      "options": [
        "Undefined",
        "0(zero)",
        "無窮大 (Infinity)",
        "1(one)"
      ],
      "answers": [
        "0(zero)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "史特林近似公式（Stirling's approximation）指出阶乘 n! 的增長趨勢。寫成極限與漸進公式時，log(n!) = [__1__] 。(請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "big-theta(nlogn)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當一個函數 f(n) 同時滿足 O(g(n)) 且 Ω(g(n)) 時，我們說 g(n) 是 f(n) 的漸進緊確界，其符號為 [__1__] 。(請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "big-theta(g(n))"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 2 章：基礎與漸進分析",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "若滿足 m <= n 則 f(m) <= f(n)，此函數性質稱為何者？",
      "options": [
        "單調遞增 (Monotonically increasing)",
        "單調遞減 (Monotonically decreasing)",
        "嚴格遞減 (Strictly decreasing)",
        "嚴格遞增 (Strictly increasing)"
      ],
      "answers": [
        "單調遞增 (Monotonically increasing)"
      ]
    }
  ]
});
