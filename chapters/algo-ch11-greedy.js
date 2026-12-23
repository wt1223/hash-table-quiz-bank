// 演算法題庫 — 第 11 章：貪婪演算法（Greedy Algorithms）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "algo-ch11",
  "course": "演算法",
  "name": "第 11 章：貪婪演算法",
  "questions": [
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "活動選擇問題中，若不採取貪婪策略？",
      "options": [
        "可以使用窮舉法",
        "無法求解",
        "可能會產生次優解",
        "可以使用動態規劃"
      ],
      "answers": [
        "可以使用窮舉法",
        "可能會產生次優解",
        "可以使用動態規劃"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在活動選擇問題中，為了達到最佳解，通常應優先選擇？",
      "options": [
        "持續時間最短的活動",
        "持續時間最長的活動",
        "結束時間最早的活動",
        "開始時間最早的活動"
      ],
      "answers": [
        "結束時間最早的活動"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "完成 以下的 HUFFMAN 演算法虛擬碼 依照課本合併時頻率小的在左、大的在右\nHUFFMAN(C)\n1 n <- |C|\n2 Q <- C\n3 for i <- 1 to n - 1\n4 do allocate a new node z\n5 [__1__] <- x <- EXTRACT-MIN(Q)\n6 [__2__] <- y <- EXTRACT-MIN(Q)\n7 [__3__] <- f[x] + [__4__]\n8 INSERT(Q, z)\n9 return EXTRACT-MIN(Q)",
      "options": [],
      "answers": [
        "f[z]/f[y]/left[z]/right[z]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哈夫曼編碼生成的樹是什麼類型的樹？",
      "options": [
        "圖",
        "二元樹",
        "雜湊表",
        "B-Tree"
      ],
      "answers": [
        "二元樹"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "兩個活動 ai 和 aj 若相容，代表它們的時間區間？",
      "options": [
        "完全重疊",
        "相同",
        "部分重疊",
        "不重疊"
      ],
      "answers": [
        "不重疊"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知某檔案中僅包含 6 個字元（a 到 f），其出現頻率如下表所示（單位：百次）。\n字元 a b c d e f\n出現頻率 (hundred) 35 20 18 12 10 5\n請使用霍夫曼編碼法（Huffman Coding）構建最優前綴碼（Optimal Prefix Code）樹\n字元 bad 最終霍夫曼編碼 [__1__]\n字元 face 最終霍夫曼編碼 [__2__]\n用二進位表示",
      "options": [],
      "answers": [
        "011101/101011001011"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "貪婪演算法通常不保證能找到什麼？",
      "options": [
        "正確解",
        "全局最佳解",
        "局部最佳解",
        "可行解"
      ],
      "answers": [
        "全局最佳解"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "哈夫曼樹是一個 [__1__] 二元樹 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "full"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "哈夫曼編碼中，頻率最低的字元位於 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "leaves"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知某檔案中僅包含 6 個字元（a 到 f），其出現頻率如下表所示（單位：百次）。\n字元 a b c d e f\n出現頻率 (hundred) 35 20 18 12 10 5\n請使用霍夫曼編碼法（Huffman Coding）構建最優前綴碼（Optimal Prefix Code）樹\n字元 eaf 最終霍夫曼編碼 [__1__]\n字元 bed 最終霍夫曼編碼 [__2__]\n用二進位表示",
      "options": [],
      "answers": [
        "1011111010/0111100"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "活動選擇問題中，活動相容的條件是？",
      "options": [
        "[si, fi) 與 [sj, fj) 不重疊",
        "si = sj",
        "sj >= fi",
        "si >= fj"
      ],
      "answers": [
        "[si, fi) 與 [sj, fj) 不重疊",
        "sj >= fi",
        "si >= fj"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於貪婪選擇性質，正確的有？",
      "options": [
        "不需要回溯",
        "進行局部最佳選擇",
        "一旦決定，不再後悔",
        "只考慮下一步"
      ],
      "answers": [
        "不需要回溯",
        "進行局部最佳選擇",
        "一旦決定，不再後悔",
        "只考慮下一步"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "貪婪演算法通常需要進行多少次選擇來構建解？",
      "options": [
        "1 次",
        "log n 次",
        "無窮次",
        "n 次"
      ],
      "answers": [
        "n 次"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "貪婪演算法適用的場景？",
      "options": [
        "棋盤遊戲尋解",
        "路徑規劃",
        "資源分配",
        "編碼壓縮"
      ],
      "answers": [
        "路徑規劃",
        "資源分配",
        "編碼壓縮"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "貪婪演算法在每一步選擇中追求什麼？",
      "options": [
        "全局最佳解",
        "當前的局部最佳解",
        "隨機解",
        "最差解"
      ],
      "answers": [
        "當前的局部最佳解"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "貪婪演算法可能失敗的原因？",
      "options": [
        "不能保證包含所有可能",
        "輸入資料太大",
        "過度依賴局部特徵",
        "無法進行回溯"
      ],
      "answers": [
        "不能保證包含所有可能",
        "過度依賴局部特徵",
        "無法進行回溯"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哈夫曼編碼（Huffman code）的主要應用是？",
      "options": [
        "資料壓縮",
        "加密",
        "排序",
        "搜尋"
      ],
      "answers": [
        "資料壓縮"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於哈夫曼樹的敘述，正確的有？",
      "options": [
        "用於資料壓縮",
        "葉節點包含原字元",
        "是一個滿二元樹 (Full binary tree)",
        "頻率資訊儲存在葉節點"
      ],
      "answers": [
        "用於資料壓縮",
        "葉節點包含原字元",
        "是一個滿二元樹 (Full binary tree)",
        "頻率資訊儲存在葉節點"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "活動選擇問題中，選擇結束時間最早的活動稱為 [__1__] 選擇 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "greedy"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哈夫曼演算法的步驟包含？",
      "options": [
        "計算字元頻率",
        "合併最低頻率節點",
        "隨機分配編碼",
        "構建優先級佇列"
      ],
      "answers": [
        "計算字元頻率",
        "合併最低頻率節點",
        "構建優先級佇列"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "活動選擇問題（Activity-Selection Problem）\n項目 / 活動 (i) a1 a2 a3 a4 a5 a6 a7 a8 a9 a10 a11\n開始時間 (si) 2 1 4 3 6 5 7 9 8 11 13\n結束時間 (fi) 4 5 6 7 8 9 11 12 13 14 16\n寫出最終最優解集合 [__1__] (請由編號小的寫到大的 EX a1a2a3a10a11)",
      "options": [],
      "answers": [
        "a1a3a5a8a11"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "完成 以下的 HUFFMAN 演算法虛擬碼 合併時頻率小的在右、大的在左\nHUFFMAN(C)\n1 n <- |C|\n2 Q <- C\n3 for i <- 1 to n - 1\n4 do allocate a new node z\n5 [__1__] <- x <- EXTRACT-MIN(Q)\n6 [__2__] <- y <- EXTRACT-MIN(Q)\n7 [__3__] <- f[x] + [__4__]\n8 INSERT(Q, z)\n9 return EXTRACT-MIN(Q)",
      "options": [],
      "answers": [
        "f[z]/f[y]/right[z]/left[z]"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些編碼方式利用了字元頻率？",
      "options": [
        "ASCII",
        "哈夫曼編碼",
        "Morse Code",
        "Unicode"
      ],
      "answers": [
        "哈夫曼編碼",
        "Morse Code"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哈夫曼演算法構建的是什麼類型的編碼？",
      "options": [
        "後綴編碼",
        "不可解碼",
        "固定長度編碼",
        "前綴編碼 (Prefix code)"
      ],
      "answers": [
        "前綴編碼 (Prefix code)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "哈夫曼編碼利用字元的 [__1__] 來進行編碼優化 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "frequency"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哈夫曼演算法的時間複雜度取決於？",
      "options": [
        "系統記憶體",
        "優先佇列的操作",
        "字元數量 n",
        "樹的構建"
      ],
      "answers": [
        "優先佇列的操作",
        "字元數量 n",
        "樹的構建"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "貪婪策略中，一旦做出決定就？",
      "options": [
        "隨機調整",
        "不再改變",
        "必須等待",
        "可以回溯"
      ],
      "answers": [
        "不再改變"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "貪婪演算法通常能達到 [__1__] 時間複雜度 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "optimal"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "貪婪演算法的核心要素包含？",
      "options": [
        "動態規劃",
        "最佳子結構",
        "回溯",
        "貪婪選擇性質"
      ],
      "answers": [
        "最佳子結構",
        "貪婪選擇性質"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "哈夫曼編碼生成的編碼稱為 [__1__] 編碼 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "prefix"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知某檔案中僅包含 6 個字元（a 到 f），其出現頻率如下表所示（單位：百次）。\n字元 a b c d e f\n出現頻率 (hundred) 45 13 12 16 9 5\n請使用霍夫曼編碼法（Huffman Coding）構建最優前綴碼（Optimal Prefix Code）樹\n字元 b 最終霍夫曼編碼 [__1__]\n字元 d 最終霍夫曼編碼 [__2__]\n字元 f 最終霍夫曼編碼 [__3__]\n用二進位表示",
      "options": [],
      "answers": [
        "101/111/1100"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "貪婪選擇屬性（Greedy-choice property）是指？",
      "options": [
        "局部最佳選擇能導致全局最佳",
        "全局最佳一定包含局部最佳",
        "每步必須選擇最小",
        "隨機選擇也是好的"
      ],
      "answers": [
        "局部最佳選擇能導致全局最佳"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "貪婪演算法的解通常比動態規劃？",
      "options": [
        "更簡單快速",
        "空間需求更大",
        "更精確",
        "邏輯更複雜"
      ],
      "answers": [
        "更簡單快速"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "有一個背包最多可裝重量 W = 50 公斤的物品。\n現有 3 個物品，其重量與價值如下表所示。\n物品 (i) A B C\n價值 (vi) 60 100 120\n重量 (wi) 10 kg 20kg 30kg\n請以貪婪演算法（Greedy） 以單位價值最高策略求解 算總價值 [__1__] (填數字)，還有是拿的物品 [__2__] (格式 : ABC)\n請以動態規劃（DP） 求解 算總價值 [__3__] (填數字)，還有是拿的物品 [__4__] (格式 : ABC)",
      "options": [],
      "answers": [
        "160/AB/220/BC"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者不是貪婪演算法的特性？",
      "options": [
        "總是做出局部最佳選擇",
        "直接構建解",
        "回溯搜尋 (Backtracking)",
        "每一步不再改變"
      ],
      "answers": [
        "回溯搜尋 (Backtracking)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "活動選擇問題（Activity-Selection Problem）\n項目 / 活動 (i) a1 a2 a3 a4 a5 a6 a7 a8 a9 a10 a11\n開始時間 (si) 2 1 4 3 6 5 7 9 8 11 13\n結束時間 (fi) 4 5 6 7 8 9 11 12 13 14 16\n寫出最終最優解集合中 沒有被選中的項目 [__1__] (請由編號小的寫到大的 EX a1a2a3a10a11)",
      "options": [],
      "answers": [
        "a2a4a6a7a9a10"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "活動選擇問題（Activity-Selection Problem）\n項目 / 活動 (i) a1 a2 a3 a4 a5 a6 a7 a8 a9 a10 a11\n開始時間 (si) 1 3 0 5 3 5 6 8 8 2 12\n結束時間 (fi) 4 5 6 7 8 9 10 11 12 13 14\n寫出最終最優解集合 [__1__] (請由編號小的寫到大的 EX a1a2a3a10a11)",
      "options": [],
      "answers": [
        "a1a4a8a11"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "活動選擇問題若使用動態規劃？",
      "options": [
        "效率可能低於貪婪",
        "具有最佳子結構",
        "可以使用",
        "結果與貪婪相同"
      ],
      "answers": [
        "效率可能低於貪婪",
        "具有最佳子結構",
        "可以使用",
        "結果與貪婪相同"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哈夫曼編碼生成的碼字特性？",
      "options": [
        "頻率越低編碼越短",
        "沒有一個碼字是另一個的前綴",
        "頻率越高編碼越短",
        "總長度為最小"
      ],
      "answers": [
        "沒有一個碼字是另一個的前綴",
        "頻率越高編碼越短",
        "總長度為最小"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哈夫曼編碼中，編碼長度與什麼成反比？",
      "options": [
        "編碼字典大小",
        "字元出現頻率",
        "樹的深度",
        "字元集大小"
      ],
      "answers": [
        "字元出現頻率"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請完成 活動選擇問題（Activity-Selection Problem）虛擬碼\nGREEDY-ACTIVITY-SELECTOR(s, f)\n1 n <- length[s]\n2 A <- {a_1}\n3 i <- 1\n4 for m <- 2 to n\n5 do if [__1__] >= f_i\n6 then A <- A U { [__2__] }\n7 i <- m\n8 return A\n下標請用 _",
      "options": [],
      "answers": [
        "s_m/a_m"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "貪婪演算法設計的步驟包括？",
      "options": [
        "進行窮舉搜尋",
        "證明貪婪選擇導致全局最佳",
        "將問題轉化為選擇過程",
        "證明存在最佳子結構"
      ],
      "answers": [
        "證明貪婪選擇導致全局最佳",
        "將問題轉化為選擇過程",
        "證明存在最佳子結構"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哈夫曼樹中，出現頻率最高的字元位於樹的？",
      "options": [
        "靠近葉節點",
        "靠近根節點",
        "隨機位置",
        "樹的最底層"
      ],
      "answers": [
        "靠近根節點"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪種問題通常可用貪婪演算法求解？",
      "options": [
        "最小生成樹問題",
        "圖的顏色問題",
        "最長共同子序列問題",
        "旅行推銷員問題"
      ],
      "answers": [
        "最小生成樹問題"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "活動選擇問題目標是選出最大數量的 [__1__] 活動 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "compatible"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "貪婪演算法的時間複雜度通常比動態規劃？",
      "options": [
        "較高",
        "較低",
        "相同",
        "無法比較"
      ],
      "answers": [
        "較低"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "貪婪演算法是一種什麼樣的策略？",
      "options": [
        "無序搜尋",
        "自底向上",
        "全域搜尋",
        "自頂向下"
      ],
      "answers": [
        "自頂向下"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "有一個背包最多可裝重量 W = 40 公斤的物品。\n現有 3 個物品，其重量與價值如下表所示。\n物品 (i) A B C D\n價值 (vi) 70 120 140 60\n重量 (wi) 10 kg 20kg 25kg 15kg\n請以貪婪演算法（Greedy） 以單位價值最高策略求解 算總價值 [__1__] (填數字)，還有是拿的物品 [__2__] (格式 : ABC)\n請以動態規劃（DP） 求解 算總價值 [__3__] (填數字)，還有是拿的物品 [__4__] (格式 : ABC)",
      "options": [],
      "answers": [
        "190/AB/210/AC"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "活動選擇問題（Activity-selection problem）的目標是？",
      "options": [
        "選出時間最長的活動",
        "選出開始最早的活動",
        "選出結束最晚的活動",
        "選出最大數量的互不重疊活動"
      ],
      "answers": [
        "選出最大數量的互不重疊活動"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些問題通常具有最佳子結構？",
      "options": [
        "活動選擇問題",
        "哈夫曼編碼",
        "最小生成樹問題",
        "背包問題 (部分)"
      ],
      "answers": [
        "活動選擇問題",
        "哈夫曼編碼",
        "最小生成樹問題",
        "背包問題 (部分)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "活動選擇問題的貪婪策略，若選擇結束時間最早的活動，則？",
      "options": [
        "能確保最大化數量",
        "留下最多的空間給後續活動",
        "需要回溯",
        "時間複雜度為 O(n log n)"
      ],
      "answers": [
        "能確保最大化數量",
        "留下最多的空間給後續活動",
        "時間複雜度為 O(n log n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哈夫曼碼生成的編碼字典，正確的有？",
      "options": [
        "前綴碼",
        "長度不定",
        "用於加密",
        "頻率與編碼長度相關"
      ],
      "answers": [
        "前綴碼",
        "長度不定",
        "頻率與編碼長度相關"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "貪婪策略與動態規劃的比較，正確的有？",
      "options": [
        "貪婪策略通常更快",
        "貪婪不總是保證全局最佳",
        "動態規劃保證全局最佳",
        "動態規劃使用重疊子問題"
      ],
      "answers": [
        "貪婪策略通常更快",
        "貪婪不總是保證全局最佳",
        "動態規劃保證全局最佳",
        "動態規劃使用重疊子問題"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列關於貪婪演算法的敘述，正確的有？",
      "options": [
        "對於某些問題是最佳解",
        "通常比窮舉法快",
        "不適用於所有最佳化問題",
        "設計較為直觀"
      ],
      "answers": [
        "對於某些問題是最佳解",
        "通常比窮舉法快",
        "不適用於所有最佳化問題",
        "設計較為直觀"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於貪婪算法的設計，下列敘述正確的是？",
      "options": [
        "需證明貪婪選擇的安全性",
        "通常需要預先排序",
        "貪婪選擇後原問題規模縮小",
        "必須考慮所有可能性"
      ],
      "answers": [
        "需證明貪婪選擇的安全性",
        "通常需要預先排序",
        "貪婪選擇後原問題規模縮小"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "若貪婪演算法適用，則該問題通常具有什麼特性？",
      "options": [
        "子問題重疊",
        "沒有結構",
        "最佳子結構與貪婪選擇性質",
        "必須是 NP 問題"
      ],
      "answers": [
        "最佳子結構與貪婪選擇性質"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哈夫曼演算法使用哪些資料結構？",
      "options": [
        "堆疊",
        "二元樹",
        "優先級佇列 (Priority Queue)",
        "陣列"
      ],
      "answers": [
        "二元樹",
        "優先級佇列 (Priority Queue)",
        "陣列"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "貪婪演算法每一步做出 [__1__] 最佳選擇 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "local"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知某檔案中僅包含 6 個字元（a 到 f），其出現頻率如下表所示（單位：百次）。\n字元 a b c d e f\n出現頻率 (hundred) 45 13 12 16 9 5\n請使用霍夫曼編碼法（Huffman Coding）構建最優前綴碼（Optimal Prefix Code）樹\n字元 a 最終霍夫曼編碼 [__1__]\n字元 c 最終霍夫曼編碼 [__2__]\n字元 e 最終霍夫曼編碼 [__3__]\n用二進位表示",
      "options": [],
      "answers": [
        "0/100/1101"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在哈夫曼編碼中，字元集 C 中頻率最低的兩個字元將會？",
      "options": [
        "被丟棄",
        "作為根節點",
        "結合成一個新節點",
        "分別放在兩棵樹的根"
      ],
      "answers": [
        "結合成一個新節點"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 11 章：貪婪演算法",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知某檔案中僅包含 6 個字元（a 到 f），其出現頻率如下表所示（單位：百次）。\n字元 a b c d e f\n出現頻率 (hundred) 45 13 12 16 9 5\n請使用霍夫曼編碼法（Huffman Coding）構建最優前綴碼（Optimal Prefix Code）樹\n字元 b 最終霍夫曼編碼 [__1__]\n字元 c 最終霍夫曼編碼 [__2__]\n字元 e 最終霍夫曼編碼 [__3__]\n用二進位表示",
      "options": [],
      "answers": [
        "101/100/1101"
      ]
    }
  ]
});
