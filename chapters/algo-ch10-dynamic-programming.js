// 演算法題庫 — 第 10 章：動態規劃（Dynamic Programming）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "algo-ch10",
  "course": "演算法",
  "name": "第 10 章：動態規劃",
  "questions": [
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "最長共同子序列（Longest Common Subsequence, LCS）\n已知S1 = ABAZDC S2 = BACZDBA,請用可課本教的動態規劃演算法技巧找出S1、S2的最長共同子字串\nj 0 1 2 3 4 5 6 7\ni B A C Z D B A\n0 | | | | | | | | |\n1A | | | | | | | | |\n2B | | | | | | | | |\n3A | | | | | | | | |\n4Z | | | | | | | | |\n5D | | | | | | | | |\n6C | | | | | | | | |\n請完成 LCS 計算並回答\n根據課本的 回溯矩陣 最後輸出的 字串是[__1__] 格式 : ABCD",
      "options": [],
      "answers": [
        "ABZD"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "矩陣相乘 的動態規劃計算 選出正確的項目\nA is a 2x4 Matrix,\nB is a 4x3 Matrix,\nC is a 3x2 Matrix,\nD is a 2x5 Matrix,\nm 矩陣\n|(1)|(2)|(3)|\n|(4)|(5)|\n|(6)|\ns 矩陣\n|(a)|(b)|(c)|\n|(d)|(e)|\n|(f)|\n請回答\n(1) [__1__]\n(2) [__2__]\n(3) [__3__]\n(請用數字回答)",
      "options": [],
      "answers": [
        "56/64/30"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "完成 最長共同子序列（Longest Common Subsequence, LCS）虛擬碼\nLCS_LENGTH(X, Y)\n1 m <- length[X]\n2 n <- length[Y]\n3 for i <- 1 to m\n4 do c[i, 0] <- 0\n5 for j <- 1 to n\n6 do c[0, j] <- 0\n7 for i <- 1 to m\n8 do for j <- 1 to n\n9 do if x_i = y_j\n10 then c[i, j] <- [__1__]\n11 b[i, j] <- \"↖\"\n12 else if c[i-1, j] >= c[i, j-1]\n13 then c[i, j] <- c[i-1, j]\n14 b[i, j] <- \"↑\"\n15 else c[i, j] <- [__2__]\n16 b[i, j] <- \"←\"\n17 return c and b\n答案中都不留空白",
      "options": [],
      "answers": [
        "c[i-1,j-1]+1/c[i,j-1]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "以下水果編號、單價與重量\nNO NAME WEIGHT VALUE\n0 李子 4KG NT4500\n1 蘋果 5KG NT5700\n2 橘子 2KG NT2250\n3 草莓 1KG NT1100\n4 甜瓜 6KG NT6700\n有一個小偷的背包負重最多可達8公斤，小偷希望在背包中裝入負重範圍內最高總價之物品。注意，水果不能切割。 [__1__] (請用數字回答)\n最後取的水果是那些[__2__] 填編號 由小到大 格式 : 012",
      "options": [],
      "answers": [
        "9050/123"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "最長共同子序列（Longest Common Subsequence, LCS）虛擬碼\nLCS_LENGTH(X, Y)\n1 m <- length[X]\n2 n <- length[Y]\n3 for i <- 1 to m\n4 do c[i, 0] <- 0\n5 for j <- 1 to n\n6 do c[0, j] <- 0\n7 for i <- 1 to m\n8 do for j <- 1 to n\n9 do if x_i = y_j\n10 then c[i, j] <- __AAA__\n11 b[i, j] <- \"↖\"\n12 else if c[i-1, j] >= __BBB__\n13 then c[i, j] <- c[i-1, j]\n14 b[i, j] <- \"↑\"\n15 else c[i, j] <- __CCC__\n16 b[i, j] <- \"←\"\n17 return __DDD__\n選出正確的",
      "options": [
        "CCC 是 c[i, j-1]",
        "BBB 是 c[i, j-1]",
        "AAA 是 c[i-1, j-1] + 1",
        "DDD 是 b"
      ],
      "answers": [
        "AAA 是 c[i-1, j-1] + 1",
        "BBB 是 c[i, j-1]",
        "CCC 是 c[i, j-1]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "動態規劃求解過程的最後一個步驟通常是？",
      "options": [
        "初始化變數",
        "建構最佳解",
        "定義遞迴關係",
        "刪除子問題"
      ],
      "answers": [
        "建構最佳解"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "最長共同子序列（Longest Common Subsequence, LCS）\n已知S1 = ABCBDAB S2 = BDCABA,請用可課本教的動態規劃演算法技巧找出S1、S2的最長共同子字串\nj 0 1 2 3 4 5 6\ni B D C A B A\n0 | | | | | | | |\n1A | | | | | | | |\n2B | | | | | | | |\n3C | | | | | | | |\n4B | | | | | | | |\n5D | | | | | | | |\n6A | | | | | | | |\n7B | | | | | | | |\n請完成 LCS 計算並回答\n根據課本的 回溯矩陣 最後輸出的 字串是[__1__] 格式 : ABCD",
      "options": [],
      "answers": [
        "BCBA"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "最長共同子序列（Longest Common Subsequence, LCS）虛擬碼\nLCS_LENGTH(X, Y)\n1 m <- length[X]\n2 n <- length[Y]\n3 for i <- 1 to m\n4 do c[i, 0] <- 0\n5 for j <- 1 to n\n6 do c[0, j] <- 0\n7 for i <- 1 to m\n8 do for j <- 1 to n\n9 do if x_i = y_j\n10 then c[i, j] <- __AAA__\n11 b[i, j] <- \"↖\"\n12 else if c[i-1, j] >= __BBB__\n13 then c[i, j] <- c[i-1, j]\n14 b[i, j] <- \"↑\"\n15 else c[i, j] <- __CCC__\n16 b[i, j] <- \"←\"\n17 return __DDD__\n選出正確的",
      "options": [
        "AAA 是 c[i, j-1]",
        "BBB 是 c[i-1, j]",
        "DDD 是 c[i-1, j-1] + 1",
        "CCC 是 c[i, j-1]"
      ],
      "answers": [
        "BBB 是 c[i-1, j]",
        "CCC 是 c[i, j-1]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "選出那些包括在動態規劃演算法開發的四個步驟裡的項目",
      "options": [
        "建構最佳解",
        "由下而上計算數值",
        "刻畫最佳解結構",
        "遞迴定義最佳解值"
      ],
      "answers": [
        "刻畫最佳解結構",
        "遞迴定義最佳解值",
        "由下而上計算數值",
        "建構最佳解"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在課本裝配線排程（Assembly-line scheduling）中，\n進入裝配線 1 需時間 e1 = 2分 離開時間：x1 = 3,\n進入裝配線 2 需時間 e2 = 4分 離開時間：x2 = 2,\n從線路 1 換到線路 2 的時間\nt1 代表從線路 1 的 j-1 站換到線路 2 的 j 站：\nt1 = [-, 2, 3, 1, 3, 4]\n從線路 2 換到線路 1 的時間\nt2 代表從線路 2 的 j-1 站換到線路 1 的 j 站：\nt2 = [-, 2, 1, 2, 2, 1]\n各站點處理時間 (共 1 2 3 4 5 6 站點)\n線路 1：[7, 9, 3, 4, 8, 4]分\n線路 2：[8, 5, 6, 4, 5, 7]分\n請問到 完成組裝的最少時間是多少分",
      "options": [
        "40",
        "38",
        "52",
        "35"
      ],
      "answers": [
        "38"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "矩陣相乘 的動態規劃計算 選出正確的項目\nA is a 3x2 Matrix,\nB is a 2x2 Matrix,\nC is a 2x3 Matrix,\nD is a 3x4 Matrix,\nm 矩陣\n|(1)|(2)|(3)|\n|(6)|(7)|\n|(10)|\ns 矩陣\n|(a)|(b)|(c)|\n|(e)|(f)|\n|(h)|\n請回答\n(6) [__1__] (請用數字回答)\n(7) [__2__] (請用數字回答)\n已知最少次數的相乘 之矩陣 結合 (AB) 一定要先做 [__3__] 寫出相乘的結合式子\nEX ((A((BC)D)))",
      "options": [],
      "answers": [
        "30/12/((AB)(CD))"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "裝配線排程問題中，移動到另一條線的時間稱為？",
      "options": [
        "組裝時間",
        "站點時間",
        "固定開銷",
        "轉換成本"
      ],
      "answers": [
        "轉換成本"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在課本裝配線排程（Assembly-line scheduling）中，\n進入裝配線 1 需時間 e1 = 3分 離開時間：x1 = 2,\n進入裝配線 2 需時間 e2 = 2分 離開時間：x2 = 4,\n從線路 1 換到線路 2 的時間\nt1 代表從線路 1 的 j-1 站換到線路 2 的 j 站：t1 = [-, 4, 2, 3]\n從線路 2 換到線路 1 的時間\nt2 代表從線路 2 的 j-1 站換到線路 1 的 j 站：t2 = [-, 2, 5, 1]\n各站點處理時間 (共 1 2 3 4 站點)\n線路 1：[5, 8, 4, 7]分\n線路 2：[7, 3, 9, 4]分\n請問到 站點 4 的最少時間是多少",
      "options": [
        "27",
        "29",
        "25",
        "30"
      ],
      "answers": [
        "25"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "動態規劃與分治法（Divide and Conquer）的主要差異在於？",
      "options": [
        "子問題是否重疊",
        "編碼難度",
        "空間需求",
        "執行速度"
      ],
      "answers": [
        "子問題是否重疊"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "MATRIX_CHAIN_ORDER(p)\n1 n <- length[p] - 1\n2 for i <- 1 to n\n3 do m[i, i] <- 0\n4 for ____1____\n5 do for ____2____\n6 do j <- i + l - 1\n7 m[i, j] <- ∞\n8 for ____3____\n9 do q <- m[i, k] + m[k + 1, j] + p_{i-1} * p_k * p_j\n10 if q < m[i, j]\n11 then m[i, j] <- q\n12 s[i, j] <- k\n13 return m and s\n選出正確的",
      "options": [
        "3 處 k <- i to j + 1",
        "1 處 l <- 2 to n",
        "2 處 i <- 1 to n - l - 1",
        "時間複雜度 O(n^3)"
      ],
      "answers": [
        "時間複雜度 O(n^3)",
        "1 處 l <- 2 to n"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "矩陣相乘 的動態規劃計算 選出正確的項目\nA is a 3x3 Matrix,\nB is a 3x2 Matrix,\nC is a 2x2 Matrix,\nD is a 2x3 Matrix,\nE is a 3x4 Matrix,\nm 矩陣\n|(1)|(2)|(3)|(4)|(5)|\n|(6)|(7)|(8)|(9)|\n|(10)|(11)|(12)|\n|(13)|(14)|\n|(15)|\ns 矩陣\n|(a)|(b)|(c)|(d)|\n|(e)|(f)|(g)|\n|(h)|(i)|\n|(j)|",
      "options": [
        "切割成 ((ABC)(DE))最少乘法次數為89",
        "切割成 ((ABCD)E)最少乘法次數為96",
        "切割成 ((ABCD)E)最少乘法次數為84",
        "切割成 ((AB)(CDE))最少乘法次數為87"
      ],
      "answers": [
        "切割成 ((ABCD)E)最少乘法次數為96",
        "切割成 ((ABCD)E)最少乘法次數為84"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "動態規劃不適用於沒有 [__1__] 的問題 (請用英文小寫回答，單字間留一空白)",
      "options": [],
      "answers": [
        "optimal substructure"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "動態規劃中的 '表格填寫'（filling a table）屬於哪個步驟？",
      "options": [
        "建構解",
        "計算最佳解數值",
        "刻畫結構",
        "定義遞迴"
      ],
      "answers": [
        "計算最佳解數值"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "矩陣相乘 的動態規劃計算 選出正確的項目\nA is a 3x3 Matrix,\nB is a 3x2 Matrix,\nC is a 2x2 Matrix,\nD is a 2x3 Matrix,\nE is a 3x4 Matrix,\nm 矩陣\n|(1)|(2)|(3)|(4)|(5)|\n|(6)|(7)|(8)|(9)|\n|(10)|(11)|(12)|\n|(13)|(14)|\n|(15)|\ns 矩陣\n|(a)|(b)|(c)|(d)|\n|(e)|(f)|(g)|\n|(h)|(i)|\n|(j)|",
      "options": [
        "CDE最少乘法次數36",
        "BCD最少乘法次數36",
        "ABC最少乘法次數30",
        "BCDE最少乘法次數60"
      ],
      "answers": [
        "ABC最少乘法次數30",
        "BCDE最少乘法次數60",
        "CDE最少乘法次數36"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "動態規劃的自底向上（bottom-up）策略是指？",
      "options": [
        "遞迴解題",
        "隨機解題",
        "先解大問題",
        "先解出小問題再合併"
      ],
      "answers": [
        "先解出小問題再合併"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "動態規劃中，儲存表格的方式有？",
      "options": [
        "鏈結串列",
        "陣列",
        "雜湊表",
        "樹"
      ],
      "answers": [
        "陣列",
        "雜湊表"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者是動態規劃的問題特性？",
      "options": [
        "唯一解",
        "最佳子結構",
        "必須是線性",
        "不能遞迴"
      ],
      "answers": [
        "最佳子結構"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "裝配線排程的輸出結果通常為？",
      "options": [
        "最小總花費",
        "各階段的處理時間",
        "各站點的最佳路線",
        "最終產品品質"
      ],
      "answers": [
        "最小總花費",
        "各站點的最佳路線"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "矩陣相乘 的動態規劃計算 選出正確的項目\nA is a 3x3 Matrix,\nB is a 3x2 Matrix,\nC is a 2x2 Matrix,\nD is a 2x3 Matrix,\nE is a 3x4 Matrix,\nm 矩陣\n|(1)|(2)|(3)|(4)|(5)|\n|(6)|(7)|(8)|(9)|\n|(10)|(11)|(12)|\n|(13)|(14)|\n|(15)|\ns 矩陣\n|(a)|(b)|(c)|(d)|\n|(e)|(f)|(g)|\n|(h)|(i)|\n|(j)|",
      "options": [
        "最佳括號化順序((AB)C)(DE)",
        "最佳括號化順序(AB)((CD)E)",
        "計算 ABCDE 的最少乘法次數為 87",
        "計算 ABCDE 的最少乘法次數為 78"
      ],
      "answers": [
        "最佳括號化順序((AB)C)(DE)",
        "最佳括號化順序(AB)((CD)E)",
        "計算 ABCDE 的最少乘法次數為 78"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "矩陣相乘 的動態規劃計算 選出正確的項目\nA is a 3x2 Matrix,\nB is a 2x2 Matrix,\nC is a 2x3 Matrix,\nD is a 3x4 Matrix,\nm 矩陣\n|(1)|(2)|(3)|\n|(6)|(7)|\n|(10)|\ns 矩陣\n|(a)|(b)|(c)|\n|(e)|(f)|\n|(h)|\n請回答\n(1) [__1__]\n(2) [__2__]\n(10) [__3__]\n(請用數字回答)",
      "options": [],
      "answers": [
        "60/36/12"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列有關最佳子結構，正確的是？",
      "options": [
        "問題的最優解包含子問題的最優解",
        "所有問題都具備此特性",
        "是動態規劃的基本前提",
        "可透過局部優化達到全局最優"
      ],
      "answers": [
        "問題的最優解包含子問題的最優解",
        "是動態規劃的基本前提",
        "可透過局部優化達到全局最優"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在課本裝配線排程（Assembly-line scheduling）中，\n進入裝配線 1 需時間 e1 = 2分 離開時間：x1 = 3,\n進入裝配線 2 需時間 e2 = 4分 離開時間：x2 = 2,\n從線路 1 換到線路 2 的時間（t1 代表從線路 1 的 j-1 站換到線路 2 的 j 站：t1 = [-, 2, 3, 1, 3, 4]\n從線路 2 換到線路 1 的時間（t2 代表從線路 2 的 j-1 站換到線路 1 的 j 站：t2 = [-, 2, 1, 2, 2, 1]\n各站點處理時間 (共 1 2 3 4 5 6 站點)\n線路 1：[7, 9, 3, 4, 8, 4]分\n線路 2：[8, 5, 6, 4, 5, 7]分\n請問到 站點 6 的最少時間是多少",
      "options": [
        "30",
        "38",
        "35",
        "37"
      ],
      "answers": [
        "35"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在課本裝配線排程（Assembly-line scheduling）中，\n進入裝配線 1 需時間 e1 = 3分 離開時間：x1 = 2,\n進入裝配線 2 需時間 e2 = 2分 離開時間：x2 = 4,\n從線路 1 換到線路 2 的時間（t1 代表從線路 1 的 j-1 站換到線路 2 的 j 站：t1 = [-, 4, 2, 3]\n從線路 2 換到線路 1 的時間（t2 代表從線路 2 的 j-1 站換到線路 1 的 j 站：t2 = [-, 2, 5, 1]\n各站點處理時間 (共 1 2 3 4 站點)\n線路 1：[5, 8, 4, 7]分\n線路 2：[7, 3, 9, 4]分\n請問到 最終出廠總時間最少是多少 [__1__] (請用數字回答)",
      "options": [],
      "answers": [
        "29"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "最長共同子序列（Longest Common Subsequence, LCS）\n已知S1 = ABCBDAB S2 = BDCABA,請用可課本教的動態規劃演算法技巧找出S1、S2的最長共同子字串\nj 0 1 2 3 4 5 6\ni B D C A B A\n0 | | | | | | | |\n1A | | | | | | | |\n2B | | | | | | | |\n3C | | | | | | | |\n4B | | | | | | | |\n5D | | | | | | | |\n6A | | | | | | | |\n7B | | | | | | | |\n請完成 LCS 計算並回答\n[3,4] [__1__] (請用數字) 箭頭 [__2__] 左上 請填 LU 上 請填 U 左請填 L\n[4,6] [__3__] (請用數字) 箭頭 [__4__]\n[7,6] [__5__] (請用數字) 箭頭 [__6__]",
      "options": [],
      "answers": [
        "2/L/3/L/4/U"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在課本裝配線排程（Assembly-line scheduling）中，\n進入裝配線 1 需時間 e1 = 2分 離開時間：x1 = 4,\n進入裝配線 2 需時間 e2 = 3分 離開時間：x2 = 2,\n從線路 1 換到線路 2 的時間（t1 代表從線路 1 的 j-1 站換到線路 2 的 j 站：t1 = [-, 2, 4, 3]\n從線路 2 換到線路 1 的時間（t2 代表從線路 2 的 j-1 站換到線路 1 的 j 站：t2 = [-, 3, 1, 5]\n各站點處理時間 (共 1 2 3 4 站點)\n線路 1：[6, 3, 8, 2]分\n線路 2：[4, 7, 2, 6]分\n請問到 最終出廠總時間最少是多少 [__1__] (請用數字回答)\n最佳路徑為 [__2__] (格式 1,S11,S22,S13,S24)\n第一個1表示先進線路1若是進線路2請寫2, sxy 表示 X線的y站點 S11 表示1線的1站點",
      "options": [],
      "answers": [
        "22/1,S11,S12,S13,S14"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "最長共同子序列（Longest Common Subsequence, LCS）\n已知S1 = ABCBDAB S2 = BDCABA,請用可課本教的動態規劃演算法技巧找出S1、S2的最長共同子字串\nj 0 1 2 3 4 5 6\ni B D C A B A\n0 | | | | | | | |\n1A | | | | | | | |\n2B | | | | | | | |\n3C | | | | | | | |\n4B | | | | | | | |\n5D | | | | | | | |\n6A | | | | | | | |\n7B | | | | | | | |\n請完成 LCS 計算並回答\n請完成 LCS 計算並回答\n[3,3] [__1__] (請用數字) 箭頭 [__2__] 左上 請填 LU 上 請填 U 左請填 L\n[4,4] [__3__] (請用數字) 箭頭 [__4__]\n[6,6] [__5__] (請用數字) 箭頭 [__6__]",
      "options": [],
      "answers": [
        "2/LU/2/U/4/LU"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些問題適用動態規劃求解？",
      "options": [
        "0/1 背包問題",
        "快速排序",
        "矩陣鏈乘法",
        "最長共同子序列"
      ],
      "answers": [
        "0/1 背包問題",
        "矩陣鏈乘法",
        "最長共同子序列"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "動態規劃的核心精神是將問題分解為？",
      "options": [
        "隨機問題",
        "獨立問題",
        "無限問題",
        "重疊子問題"
      ],
      "answers": [
        "重疊子問題"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "矩陣相乘 的動態規劃計算 選出正確的項目\nA is a 2x4 Matrix,\nB is a 4x3 Matrix,\nC is a 3x2 Matrix,\nD is a 2x5 Matrix,\nm 矩陣\n|(1)|(2)|(3)|\n|(4)|(5)|\n|(6)|\ns 矩陣\n|(a)|(b)|(c)|\n|(d)|(e)|\n|(f)|\n請回答\n(ABC)結合方式 [__1__] 格式 EX (A(BC))\n(ABCD)結合方式 [__2__] 格式 EX (A(B(CD))",
      "options": [],
      "answers": [
        "((AB)C)/(((AB)C)D)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "動態規劃的計算方式通常可以分為？",
      "options": [
        "只由上而下",
        "只由下而上",
        "隨機計算",
        "由下而上與由上而下"
      ],
      "answers": [
        "由下而上與由上而下"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "裝配線排程問題的關鍵輸入包含？",
      "options": [
        "每站組裝時間",
        "線間轉換時間",
        "首站進入時間",
        "末站離開時間"
      ],
      "answers": [
        "每站組裝時間",
        "線間轉換時間",
        "首站進入時間",
        "末站離開時間"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "最長共同子序列（LCS）結果的回溯路徑（PRINT_LCS）虛擬碼\nPRINT_LCS(b, X, i, j)\n1 if i = 0 or j = 0\n2 then return\n3 if b[i, j] = \"↖\"\n4 then PRINT_LCS(b, X, i-1, j-1)\n5 _____C_____\n6 else if b[i, j] = \"↑\"\n7 then _____B_____\n8 else PRINT_LCS(b, X, i, j-1)\n選出正確的",
      "options": [
        "C 處 PRINT_LCS(b, X, i-1, j)",
        "C 處 print xi",
        "B 處 PRINT_LCS(b, X, i+1, j-1)",
        "B 處 PRINT_LCS(b, X, i-1, j)"
      ],
      "answers": [
        "C 處 print xi",
        "B 處 PRINT_LCS(b, X, i-1, j)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "矩陣相乘 的動態規劃計算 選出正確的項目\nA is a 3x3 Matrix,\nB is a 3x2 Matrix,\nC is a 2x2 Matrix,\nD is a 2x3 Matrix,\nE is a 3x4 Matrix,\nm 矩陣\n|(1)|(2)|(3)|(4)|(5)|\n|(6)|(7)|(8)|(9)|\n|(10)|(11)|(12)|\n|(13)|(14)|\n|(15)|\ns 矩陣\n|(a)|(b)|(c)|(d)|\n|(e)|(f)|(g)|\n|(h)|(i)|\n|(j)|",
      "options": [
        "切割成((BC)(DE))：最少乘法次數66",
        "切割成 (A(BCD))最少乘法次數57",
        "切割成 ((AB)(CD))最少乘法次數48",
        "切割成(B(CDE))最少乘法次數60"
      ],
      "answers": [
        "切割成 (A(BCD))最少乘法次數57",
        "切割成 ((AB)(CD))最少乘法次數48",
        "切割成(B(CDE))最少乘法次數60"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "課本的裝配線排程問題中，每個裝配線有幾裝配線跟幾個工作站？",
      "options": [
        "n線2站",
        "2線n站",
        "n線n站",
        "2線2站"
      ],
      "answers": [
        "2線n站"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "動態規劃與貪婪演算法（Greedy Algorithm）的差異？",
      "options": [
        "貪婪演算法考慮所有選項",
        "動態規劃考慮所有選項",
        "動態規劃不可遞迴",
        "兩者完全相同"
      ],
      "answers": [
        "動態規劃考慮所有選項"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "動態規劃求解步驟的第一步是刻畫最佳解 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "structure"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "動態規劃中的 '記憶化'（Memoization）優點？",
      "options": [
        "完全取消遞迴",
        "避免重複計算",
        "提高程式執行效率",
        "簡化遞迴邏輯"
      ],
      "answers": [
        "避免重複計算",
        "提高程式執行效率",
        "簡化遞迴邏輯"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "動態規劃演算法設計時，表格的順序應？",
      "options": [
        "滿足遞迴依賴關係",
        "可由使用者任意決定",
        "無強制規定",
        "由小規模問題到大規模問題"
      ],
      "answers": [
        "滿足遞迴依賴關係",
        "由小規模問題到大規模問題"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在課本裝配線排程（Assembly-line scheduling）中，\n進入裝配線 1 需時間 e1 = 2分 離開時間：x1 = 3,\n進入裝配線 2 需時間 e2 = 3分 離開時間：x2 = 2,\n從線路 1 換到線路 2 的時間（t1 代表從線路 1 的 j-1 站換到線路 2 的 j 站：t1 = [-, 3, 1, 4]\n從線路 2 換到線路 1 的時間（t2 代表從線路 2 的 j-1 站換到線路 1 的 j 站：t2 = [-, 2, 5, 2]\n各站點處理時間 (共 1 2 3 4 站點)\n線路 1：[4, 2, 6, 3]分\n線路 2：[2, 7, 1, 5]分\n請問到 用正常的算法找到最終最少出廠路線 若是選這個算法算完的另一個 時機是多少 [__1__] (請用數字回答)\n(例如 算完後最少時間是由1線 離開 那此時你算完的線2 離開是多少時間)\n算到站點4的最小值為 [__2__]",
      "options": [],
      "answers": [
        "18/15"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "若一個問題不具備最佳子結構，則？",
      "options": [
        "可以用動態規劃",
        "必須使用雜湊",
        "需要改用圖論",
        "無法用動態規劃"
      ],
      "answers": [
        "無法用動態規劃"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "動態規劃中，'由下而上' 計算的優點？",
      "options": [
        "避免遞迴函數呼叫的 Overhead",
        "適用於所有問題",
        "執行順序較明確",
        "容易實現為迭代形式"
      ],
      "answers": [
        "避免遞迴函數呼叫的 Overhead",
        "執行順序較明確",
        "容易實現為迭代形式"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "動態規劃解決問題的條件是？",
      "options": [
        "具有最佳子結構",
        "子問題獨立",
        "子問題重疊",
        "問題可無限遞迴"
      ],
      "answers": [
        "具有最佳子結構",
        "子問題重疊"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "動態規劃（Dynamic Programming）通常應用於哪類問題？",
      "options": [
        "圖形掃描",
        "排序問題",
        "最佳化問題",
        "線性搜尋"
      ],
      "answers": [
        "最佳化問題"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "MATRIX_CHAIN_ORDER(p)\n1 n <- length[p] - 1\n2 for i <- 1 to n\n3 do m[i, i] <- 0\n4 for ____1____\n5 do for ____2____\n6 do j <- i + l - 1\n7 m[i, j] <- ∞\n8 for ____3____\n9 do q <- m[i, k] + m[k + 1, j] + p_{i-1} * p_k * p_j\n10 if q < m[i, j]\n11 then m[i, j] <- q\n12 s[i, j] <- k\n13 return m and s\n選出正確的",
      "options": [
        "2 處 i <- 1 to n - l + 1",
        "時間複雜度 O(n^3)",
        "3 處 k <- i to j - 1",
        "1 處 l <- 2 to n"
      ],
      "answers": [
        "2 處 i <- 1 to n - l + 1",
        "時間複雜度 O(n^3)",
        "3 處 k <- i to j - 1",
        "1 處 l <- 2 to n"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在課本裝配線排程（Assembly-line scheduling）中，\n進入裝配線 1 需時間 e1 = 2分 離開時間：x1 = 3,\n進入裝配線 2 需時間 e2 = 3分 離開時間：x2 = 2,\n從線路 1 換到線路 2 的時間（t1 代表從線路 1 的 j-1 站換到線路 2 的 j 站：t1 = [-, 3, 1, 4]\n從線路 2 換到線路 1 的時間（t2 代表從線路 2 的 j-1 站換到線路 1 的 j 站：t2 = [-, 2, 5, 2]\n各站點處理時間 (共 1 2 3 4 站點)\n線路 1：[4, 2, 6, 3]分\n線路 2：[2, 7, 1, 5]分\n請問到 算到站點2時間最少是多少 [__1__] (請用數字回答)\n請問到 算到站點3時間最少是多少 [__2__]",
      "options": [],
      "answers": [
        "8/10"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "動態規劃的核心是將問題分解為 [__1__] 子問題 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "overlapping"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在課本裝配線排程（Assembly-line scheduling）中，\n進入裝配線 1 需時間 e1 = 2分 離開時間：x1 = 3,\n進入裝配線 2 需時間 e2 = 4分 離開時間：x2 = 2,\n從線路 1 換到線路 2 的時間（t1 代表從線路 1 的 j-1 站換到線路 2 的 j 站：t1 = [-, 2, 3, 1, 3, 4]\n從線路 2 換到線路 1 的時間（t2 代表從線路 2 的 j-1 站換到線路 1 的 j 站：t2 = [-, 2, 1, 2, 2, 1]\n各站點處理時間 (共 1 2 3 4 5 6 站點)\n線路 1：[7, 9, 3, 4, 8, 4]分\n線路 2：[8, 5, 6, 4, 5, 7]分\n請問到 站點 2 的最少時間是多少",
      "options": [
        "18",
        "16",
        "20",
        "12"
      ],
      "answers": [
        "16"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "動態規劃通常應用於 [__1__] 問題 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "optimization"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "動態規劃演算法開發的第一步是？",
      "options": [
        "刻畫最佳解結構",
        "輸出結果",
        "定義遞迴值",
        "計算數值"
      ],
      "answers": [
        "刻畫最佳解結構"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在動態規劃中，通常透過什麼方式儲存子問題的解以提升效能？",
      "options": [
        "記憶化",
        "網路傳輸",
        "硬碟儲存",
        "立即丟棄"
      ],
      "answers": [
        "記憶化"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在課本裝配線排程（Assembly-line scheduling）中，\n進入裝配線 1 需時間 e1 = 3分 離開時間：x1 = 2,\n進入裝配線 2 需時間 e2 = 2分 離開時間：x2 = 4,\n從線路 1 換到線路 2 的時間（t1 代表從線路 1 的 j-1 站換到線路 2 的 j 站：t1 = [-, 4, 2, 3]\n從線路 2 換到線路 1 的時間（t2 代表從線路 2 的 j-1 站換到線路 1 的 j 站：t2 = [-, 2, 5, 1]\n各站點處理時間 (共 1 2 3 4 站點)\n線路 1：[5, 8, 4, 7]分\n線路 2：[7, 3, 9, 4]分\n請問到 站點 2 的最少時間是多少",
      "options": [
        "20",
        "15",
        "12",
        "21"
      ],
      "answers": [
        "12"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "最長共同子序列（LCS）結果的回溯路徑（PRINT_LCS）虛擬碼\nPRINT_LCS(b, X, i, j)\n1 if i = 0 or j = 0\n2 then return\n3 if b[i, j] = \"↖\"\n4 then PRINT_LCS(b, X, i-1, j-1)\n5 _____C_____\n6 else if b[i, j] = \"↑\"\n7 then _____B_____\n8 else PRINT_LCS(b, X, i, j-1)\n選出正確的",
      "options": [
        "B 處 PRINT_LCS(b, X, i-1, j)",
        "時間複雜度 O(m+n)",
        "時間複雜度 O(mn)",
        "C 處 PRINT_LCS(b, X, i+1, j)"
      ],
      "answers": [
        "B 處 PRINT_LCS(b, X, i-1, j)",
        "時間複雜度 O(m+n)",
        "C 處 PRINT_LCS(b, X, i+1, j)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "最長共同子序列（Longest Common Subsequence, LCS）\n已知S1 = ABAZDC S2 = BACZDBA,請用可課本教的動態規劃演算法技巧找出S1、S2的最長共同子字串\nj 0 1 2 3 4 5 6 7\ni B A C Z D B A\n0 | | | | | | | | |\n1A | | | | | | | | |\n2B | | | | | | | | |\n3A | | | | | | | | |\n4Z | | | | | | | | |\n5D | | | | | | | | |\n6C | | | | | | | | |\n請完成 LCS 計算並回答\n[3,4] [__1__] (請用數字) 箭頭 [__2__] 左上 請填 LU 上 請填 U 左請填 L\n[4,6] [__3__] (請用數字) 箭頭 [__4__]\n[6,3] [__5__] (請用數字) 箭頭 [__6__]",
      "options": [],
      "answers": [
        "2/L/3/L/3/LU"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在課本裝配線排程（Assembly-line scheduling）中，\n進入裝配線 1 需時間 e1 = 2分 離開時間：x1 = 3,\n進入裝配線 2 需時間 e2 = 4分 離開時間：x2 = 2,\n從線路 1 換到線路 2 的時間（t1 代表從線路 1 的 j-1 站換到線路 2 的 j 站：t1 = [-, 2, 3, 1, 3, 4]\n從線路 2 換到線路 1 的時間（t2 代表從線路 2 的 j-1 站換到線路 1 的 j 站：t2 = [-, 2, 1, 2, 2, 1]\n各站點處理時間 (共 1 2 3 4 5 6 站點)\n線路 1：[7, 9, 3, 4, 8, 4]分\n線路 2：[8, 5, 6, 4, 5, 7]分\n請問到 站點 4 的最少時間是多少",
      "options": [
        "24分",
        "22分",
        "20分",
        "25分"
      ],
      "answers": [
        "24分"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 10 章：動態規劃",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在課本裝配線排程（Assembly-line scheduling）中，\n進入裝配線 1 需時間 e1 = 2分 離開時間：x1 = 3,\n進入裝配線 2 需時間 e2 = 3分 離開時間：x2 = 2,\n從線路 1 換到線路 2 的時間（t1 代表從線路 1 的 j-1 站換到線路 2 的 j 站：t1 = [-, 3, 1, 4]\n從線路 2 換到線路 1 的時間（t2 代表從線路 2 的 j-1 站換到線路 1 的 j 站：t2 = [-, 2, 5, 2]\n各站點處理時間 (共 1 2 3 4 站點)\n線路 1：[4, 2, 6, 3]分\n線路 2：[2, 7, 1, 5]分\n請問到 最終出廠總時間最少是多少 [__1__] (請用數字回答)\n最佳路徑為 [__2__] (格式 1,S11,S22,S13,S24)\n第一個1表示先進線路1若是進線路2請寫2, sxy 表示 X線的y站點 S11 表示1線的1站點",
      "options": [],
      "answers": [
        "17/2,S21,S12,S23,S24"
      ]
    }
  ]
});
