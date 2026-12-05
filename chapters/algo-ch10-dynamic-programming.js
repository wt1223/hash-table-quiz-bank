// 演算法題庫 — 第 10 章：動態規劃（Dynamic Programming）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: "algo-ch10",
  course: "演算法",
  name: "第 10 章：動態規劃",
  questions: [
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
    }
  ]
});
