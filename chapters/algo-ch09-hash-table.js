// 演算法題庫 — 第 9 章：雜湊表（Hash Table）
// 後續新增其他課程或章節時，可複製此檔結構並於 index.html 引入 <script src="chapters/xxx.js"></script>
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "algo-ch09",
  "course": "演算法",
  "name": "第 9 章：雜湊表",
  "questions": [
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "雙重雜湊（Double hashing）的探測函數形式為？",
      "options": [
        "(h1(k) + i*h²(k)) mod m",
        "(h1(k) + i²) mod m",
        "h1(k*i)",
        "(h1(k) + i) mod m"
      ],
      "answers": [
        "(h1(k) + i*h²(k)) mod m"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "雜湊函數輸入的鍵值空間稱為 [1] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "universe"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "雜湊函數 h(k) = floor(m(kA mod 1)) 屬於哪種方法？",
      "options": [
        "全域雜湊法 (Universal hashing)",
        "直接定址法 (Direct addressing)",
        "乘法雜湊法 (Multiplication method)",
        "除法雜湊法 (Division method)"
      ],
      "answers": [
        "乘法雜湊法 (Multiplication method)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "雜湊技術中，常用的碰撞處理策略比較？",
      "options": [
        "開放定址法適合空間受限應用",
        "開放定址法支援刪除操作較簡單",
        "鏈結法需要額外指標空間",
        "鏈結法適合處理高負載因子"
      ],
      "answers": [
        "鏈結法適合處理高負載因子",
        "開放定址法適合空間受限應用",
        "鏈結法需要額外指標空間"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": true,
      "probeTag": "線性探測",
      "keysTag": "10, 22, 31, 4, 15, 28, 17, 88, 59",
      "question": "考慮將鍵值 10、22、31、4、15、28、17、88、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用線性探測（linear probing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "",
      "options": [
        "A[8] = 59",
        "A[6] = 28",
        "A[9] = 10",
        "A[4] = 15"
      ],
      "answers": [
        "A[8] = 59",
        "A[6] = 28"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者是解決雜湊衝突（Collision）的方法？",
      "options": [
        "快速排序 (Quicksort)",
        "動態規劃 (Dynamic programming)",
        "鏈結法 (Chaining)",
        "二元搜尋 (Binary search)"
      ],
      "answers": [
        "鏈結法 (Chaining)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "雜湊函數 h(k) = k mod m 中的 m ？",
      "options": [
        "是雜湊表的大小",
        "可以選擇質數",
        "必須大於鍵值範圍",
        "影響分布效果"
      ],
      "answers": [
        "可以選擇質數",
        "影響分布效果",
        "是雜湊表的大小"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "二次探測 (c1=1, c2=3)",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 c1 = 1 與 c2 = 3 的二次探測（quadratic probing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "A[4] = [__1__]　｜　A[9] = [__2__]",
      "options": [],
      "answers": [
        "15/31"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": true,
      "probeTag": "雙重雜湊 (h2 = 1 + k mod 10)",
      "keysTag": "10, 22, 31, 4, 15, 28, 17, 88, 59",
      "question": "考慮將鍵值 10、22、31、4、15、28、17、88、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 h1(k) = k 和 h2(k) = 1 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "",
      "options": [
        "A[7]=88",
        "A[9]=10",
        "A[2]=59",
        "A[4]=4"
      ],
      "answers": [
        "A[2]=59",
        "A[4]=4",
        "A[7]=88"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "二次探測 (c1=1, c2=3)",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 c1 = 1 與 c2 = 3 的二次探測（quadratic probing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "A[1] = [__1__]　｜　A[8] = [__2__]",
      "options": [],
      "answers": [
        "59/28"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "雙重雜湊 (h2 = 1 + k mod 10)",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 h1(k) = k 和 h2(k) = 1 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "A[4] = [__1__]　｜　A[9] = [__2__]",
      "options": [],
      "answers": [
        "15/31"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者最常被選作乘法雜湊法中的常數 A？",
      "options": [
        "(sqrt(5)-1)/2",
        "0 zero",
        "2 two",
        "1 one"
      ],
      "answers": [
        "(sqrt(5)-1)/2"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "雙重雜湊 (h2 = 3 + k mod 10)",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 h1(k) = k 和 h2(k) = 3 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "A[4] = [__1__]　｜　A[9] = [__2__]",
      "options": [],
      "answers": [
        "15/31"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些應用場景適合使用雜湊表？",
      "options": [
        "快取系統 (Caching)",
        "符號表 (Symbol tables)",
        "編譯器的變數儲存",
        "二維陣列排序"
      ],
      "answers": [
        "符號表 (Symbol tables)",
        "快取系統 (Caching)",
        "編譯器的變數儲存"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "雜湊表（Hash Table）的主要目的是為了實現什麼操作的平均 O(1) 效能？",
      "options": [
        "字典運算 (Dictionary operations)",
        "圖形搜尋 (Graph searching)",
        "排序 (Sorting)",
        "樹狀遍歷 (Tree traversal)"
      ],
      "answers": [
        "字典運算 (Dictionary operations)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列關於線性探測的敘述，正確的有？",
      "options": [
        "在 α 接近 1 時效能急劇下降",
        "是一種開放定址法",
        "容易發生群聚效應 (Primary clustering)",
        "探測序列與關鍵字有關"
      ],
      "answers": [
        "容易發生群聚效應 (Primary clustering)",
        "是一種開放定址法",
        "在 α 接近 1 時效能急劇下降"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "雜湊表的負載因子（Load factor, α）定義為？",
      "options": [
        "m/n",
        "n/m",
        "n+m",
        "n*m"
      ],
      "answers": [
        "n/m"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "線性探測",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n線性探測（Linear Probing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "A[5] = [__1__]　｜　A[9] = [__2__]",
      "options": [],
      "answers": [
        "59/31"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "雙重雜湊 (h2 = 1 + k mod 10)",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 h1(k) = k 和 h2(k) = 1 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "A[1] = [__1__]　｜　A[6] = [__2__]",
      "options": [],
      "answers": [
        "59/17"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "為什麼 m 選擇質數對除法雜湊法很重要？",
      "options": [
        "沒有任何幫助",
        "避免數值上的對稱性",
        "提高運算效率",
        "減少衝突"
      ],
      "answers": [
        "減少衝突",
        "避免數值上的對稱性"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "完全雜湊（Perfect hashing）的特點是？",
      "options": [
        "僅支援插入",
        "僅適用於小資料集",
        "最差情況搜尋時間為 O(1)",
        "需要大量記憶體"
      ],
      "answers": [
        "最差情況搜尋時間為 O(1)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "線性探測",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n線性探測（Linear Probing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "A[3] = [__1__]　｜　A[4] = [__2__]",
      "options": [],
      "answers": [
        "14/15"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": true,
      "probeTag": "二次探測 (c1=1, c2=3)",
      "keysTag": "10, 22, 31, 4, 15, 28, 17, 88, 59",
      "question": "考慮將鍵值 10、22、31、4、15、28、17、88、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 c1 = 1 與 c2 = 3 的二次探測（quadratic probing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "",
      "options": [
        "A[10]=10",
        "A[7]=59",
        "A[9]=15",
        "A[5]=4"
      ],
      "answers": [
        "A[10]=10",
        "A[7]=59"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "線性探測",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n線性探測（Linear Probing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "A[6] = [__1__]　｜　A[10] = [__2__]",
      "options": [],
      "answers": [
        "17/10"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在雜湊表中，鍵值（Key）到表索引（Index）的對應關係稱為？",
      "options": [
        "排序法則",
        "探測序列",
        "鏈結串列",
        "雜湊函數 (Hash function)"
      ],
      "answers": [
        "雜湊函數 (Hash function)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在開放定址法中，負載因子 α 必須滿足什麼條件？",
      "options": [
        "α < 0",
        "α > 1",
        "α = 0",
        "α <= 1"
      ],
      "answers": [
        "α <= 1"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "除法雜湊法的計算公式為 h(k) = k [__1__] m (請用小寫英文回答)",
      "options": [],
      "answers": [
        "mod"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": true,
      "probeTag": "線性探測",
      "keysTag": "10, 22, 31, 4, 15, 28, 17, 88, 59",
      "question": "考慮將鍵值 10、22、31、4、15、28、17、88、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用線性探測（linear probing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "",
      "options": [
        "A[3]=4",
        "A[8]=59",
        "A[0]=22",
        "A[6]=28"
      ],
      "answers": [
        "A[8]=59",
        "A[0]=22",
        "A[6]=28"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "全域雜湊法（Universal hashing）的主要優點是？",
      "options": [
        "不需要雜湊函數",
        "減少衝突發生的機率",
        "空間複雜度為 O(1)",
        "保證沒有衝突"
      ],
      "answers": [
        "減少衝突發生的機率"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "完全雜湊的搜尋時間在最壞情況下為 [__1__] (請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "O(1)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "雜湊表的大小 m 若為質數，通常有助於？",
      "options": [
        "增加記憶體",
        "降低搜尋速度",
        "提高雜湊函數複雜度",
        "減少衝突"
      ],
      "answers": [
        "減少衝突"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在鏈結法中，若所有鍵值都雜湊到同一個位置，搜尋時間複雜度為？",
      "options": [
        "Θ(n²)",
        "Θ(n)",
        "Θ(1)",
        "Θ(log n)"
      ],
      "answers": [
        "Θ(n)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "二次探測的缺點？",
      "options": [
        "計算成本高",
        "探測序列選擇受限",
        "會發生二次群聚效應 (Secondary clustering)",
        "容易溢位"
      ],
      "answers": [
        "會發生二次群聚效應 (Secondary clustering)",
        "探測序列選擇受限"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者屬於開放定址法（Open addressing）？",
      "options": [
        "線性探測 (Linear probing)",
        "桶排序 (Bucket sort)",
        "二元樹 (Binary tree)",
        "連結串列 (Linked list)"
      ],
      "answers": [
        "線性探測 (Linear probing)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "若雜湊函數為 h(k) = k mod m ，其中 m 為雜湊表大小，這種方法稱為？",
      "options": [
        "乘法雜湊法 (Multiplication method)",
        "開放定址法 (Open addressing)",
        "除法雜湊法 (Division method)",
        "全域雜湊法 (Universal hashing)"
      ],
      "answers": [
        "除法雜湊法 (Division method)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "開放定址法中的「二次探測（Quadratic probing）」的探測序列函數包含？",
      "options": [
        "i",
        "i³",
        "log i",
        "i²"
      ],
      "answers": [
        "i²"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": true,
      "probeTag": "二次探測 (c1=1, c2=3)",
      "keysTag": "10, 22, 31, 4, 15, 28, 17, 88, 59",
      "question": "考慮將鍵值 10、22、31、4、15、28、17、88、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 c1 = 1 與 c2 = 3 的二次探測（quadratic probing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "",
      "options": [
        "A[8]=15",
        "A[2]=88",
        "A[4]=10",
        "A[6]=28"
      ],
      "answers": [
        "A[2]=88",
        "A[8]=15",
        "A[6]=28"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "二次探測 (c1=1, c2=3)",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 c1 = 1 與 c2 = 3 的二次探測（quadratic probing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "A[3] = [__1__]　｜　A[4] = [__2__]",
      "options": [],
      "answers": [
        "88/15"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "雜湊衝突是不可避免的，因為 [__1__] 空間大於雜湊表大小 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "key"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "開放定址法的探測策略包含？",
      "options": [
        "線性探測 (Linear probing)",
        "二次探測 (Quadratic probing)",
        "雙重雜湊 (Double hashing)",
        "鏈結探測(Linked probing)"
      ],
      "answers": [
        "線性探測 (Linear probing)",
        "二次探測 (Quadratic probing)",
        "雙重雜湊 (Double hashing)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "解決雜湊衝突的技術有哪些？",
      "options": [
        "鏈結法 (Chaining)",
        "直接定址法 (Direct addressing)",
        "完全雜湊 (Perfect hashing)",
        "開放定址法 (Open addressing)"
      ],
      "answers": [
        "鏈結法 (Chaining)",
        "開放定址法 (Open addressing)",
        "完全雜湊 (Perfect hashing)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "開放定址法中的探測次數與什麼有關？",
      "options": [
        "搜尋結果 (成功/失敗)",
        "雜湊策略",
        "鍵值分布",
        "負載因子 α"
      ],
      "answers": [
        "負載因子 α",
        "雜湊策略",
        "鍵值分布",
        "搜尋結果 (成功/失敗)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "雜湊表的效能很大程度上依賴於？",
      "options": [
        "雜湊函數的均勻性",
        "探測的次數",
        "鏈結串列長度",
        "記憶體大小"
      ],
      "answers": [
        "雜湊函數的均勻性"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "雜湊表搜尋的平均複雜度為 [__1__] (請用英文回答，表示形式為 請用log，不可用lg替代log，上標請用^，符號請用 {big-theta, theta, big-omega, omega, O, o,})",
      "options": [],
      "answers": [
        "O(1)"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於雜湊表的負載因子 α ，正確的有？",
      "options": [
        "α 代表每個位置平均儲存的元素個數",
        "開放定址法 α 必須小於 1",
        "鏈結法 α 可以大於 1",
        "α = n/m"
      ],
      "answers": [
        "鏈結法 α 可以大於 1",
        "開放定址法 α 必須小於 1",
        "α = n/m",
        "α 代表每個位置平均儲存的元素個數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "全域雜湊法（Universal hashing）具有什麼特徵？",
      "options": [
        "需要儲存所有鍵值",
        "對任意一組輸入都能達到平均效果",
        "從函數族中隨機選擇雜湊函數",
        "降低特定惡意輸入造成大量衝突的風險"
      ],
      "answers": [
        "從函數族中隨機選擇雜湊函數",
        "對任意一組輸入都能達到平均效果",
        "降低特定惡意輸入造成大量衝突的風險"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "雙重雜湊 (h2 = 3 + k mod 10)",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 h1(k) = k 和 h2(k) = 3 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確\n無法藉此公式找到合法位置 的數（先填小的值再填大的值）",
      "blanks": "[__1__]　｜　[__2__]",
      "options": [],
      "answers": [
        "28/88"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在線性探測中，若發生衝突，下一個檢查的位置是？",
      "options": [
        "h(k, i) + i²",
        "h(k, i) + i*h²(k)",
        "h(k, i+1) = (h(k, i) + 1) mod m",
        "隨機位置"
      ],
      "answers": [
        "h(k, i+1) = (h(k, i) + 1) mod m"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於雜湊表的平均效能，正確的有？",
      "options": [
        "與衝突解決機制有關",
        "INSERT 預期為 O(1)",
        "SEARCH 預期為 O(1+α)",
        "完全不依賴輸入分布"
      ],
      "answers": [
        "SEARCH 預期為 O(1+α)",
        "INSERT 預期為 O(1)",
        "與衝突解決機制有關"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "雙重雜湊 (h2 = 1 + k mod 10)",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 h1(k) = k 和 h2(k) = 1 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "A[3] = [__1__]　｜　A[7] = [__2__]",
      "options": [],
      "answers": [
        "14/88"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 探測序列函數是 i^2 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "quadratic"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "雜湊函數的設計原則包含？",
      "options": [
        "分布均勻",
        "減少衝突",
        "僅使用加法",
        "計算快速"
      ],
      "answers": [
        "分布均勻",
        "計算快速",
        "減少衝突"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "假設雜湊表長度為 m ，直接定址法（Direct addressing）適用於？",
      "options": [
        "鍵值空間 U 極大",
        "資料無序",
        "資料均勻分佈",
        "鍵值空間 U 很小"
      ],
      "answers": [
        "鍵值空間 U 很小"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "雙重雜湊的探測序列優點？",
      "options": [
        "能產生較長的探測序列",
        "使用兩個雜湊函數",
        "需要更多計算資源",
        "減少二次群聚效應"
      ],
      "answers": [
        "能產生較長的探測序列",
        "減少二次群聚效應",
        "使用兩個雜湊函數"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": true,
      "probeTag": "雙重雜湊 (h2 = 1 + k mod 10)",
      "keysTag": "10, 22, 31, 4, 15, 28, 17, 88, 59",
      "question": "考慮將鍵值 10、22、31、4、15、28、17、88、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 h1(k) = k 和 h2(k) = 1 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "",
      "options": [
        "A[3]=59",
        "A[7]=88",
        "A[6]=28",
        "A[9]=17"
      ],
      "answers": [
        "A[7]=88",
        "A[6]=28"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者是雜湊表刪除（Delete）操作的潛在問題？",
      "options": [
        "開放定址法需標記已刪除位置",
        "鏈結法會導致無窮迴圈",
        "排序陣列無法運作",
        "需要額外空間"
      ],
      "answers": [
        "開放定址法需標記已刪除位置"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "雙重雜湊 (h2 = 3 + k mod 10)",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 h1(k) = k 和 h2(k) = 3 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "無法藉此公式找到合法位置 的數 (先填小的值再填大的值) [__1__][__2__]",
      "options": [],
      "answers": [
        "28/88"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "線性探測",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n線性探測（Linear Probing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "A[1] = [__1__]　｜　A[7] = [__2__]",
      "options": [],
      "answers": [
        "88/28"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": true,
      "probeTag": "二次探測 (c1=1, c2=5)",
      "keysTag": "10, 31, 22, 15, 17, 88, 14, 28, 59",
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k 。\n使用 c_1 = 1 與 c_2 = 5 的二次探測（quadratic probing） 請問陣列A[0] - A[10] 的內容哪些正確",
      "blanks": "A[4] = [__1__]　｜　A[7] = [__2__]",
      "options": [],
      "answers": [
        "15/88"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用 h1(k) = k 和 h2(k) = 1 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |\nA[1] = [__1__]\nA[6] = [__2__]",
      "options": [],
      "answers": [
        "59/17"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用 h1(k) = k 和 h2(k) = 3 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |\n無法藉此公式找到合法位置 的數 (先填小的值再填大的值)\n[__1__] [__2__]",
      "options": [],
      "answers": [
        "28/88"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、22、31、4、15、28、17、88、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用線性探測（linear probing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |",
      "options": [
        "A[8]=59",
        "A[0]=22",
        "A[6]=28",
        "A[3]=4"
      ],
      "answers": [
        "A[8]=59",
        "A[0]=22",
        "A[6]=28"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "負載因子 α 定義為 [__1__] 除以 m (請用小寫英文回答)",
      "options": [],
      "answers": [
        "n"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、22、31、4、15、28、17、88、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用 h1(k) = k 和 h2(k) = 1 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |",
      "options": [
        "A[4]=4",
        "A[9]=10",
        "A[7]=88",
        "A[2]=59"
      ],
      "answers": [
        "A[4]=4",
        "A[7]=88",
        "A[2]=59"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、22、31、4、15、28、17、88、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用線性探測（linear probing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |",
      "options": [
        "A[9] = 10",
        "A[8] = 59",
        "A[4] = 15",
        "A[6] = 28"
      ],
      "answers": [
        "A[8] = 59",
        "A[6] = 28"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用 c1 = 1 與 c2 = 3 的二次探測（quadratic probing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |\nA[3] = [__1__]\nA[4] = [__2__]",
      "options": [],
      "answers": [
        "88/15"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "什麼是「衝突」（Collision）？",
      "options": [
        "雜湊表已滿",
        "兩個不同的鍵值雜湊到相同位置",
        "雜湊函數失效",
        "兩個相同的鍵值"
      ],
      "answers": [
        "兩個不同的鍵值雜湊到相同位置"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、22、31、4、15、28、17、88、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用 c1 = 1 與 c2 = 3 的二次探測（quadratic probing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |",
      "options": [
        "A[10]=10",
        "A[5]=4",
        "A[7]=59",
        "A[9]=15"
      ],
      "answers": [
        "A[10]=10",
        "A[7]=59"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用 h1(k) = k 和 h2(k) = 1 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |\nA[3] = [__1__]\nA[7] = [__2__]",
      "options": [],
      "answers": [
        "14/88"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用 c1 = 1 與 c2 = 3 的二次探測（quadratic probing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |\nA[4] = [__1__]\nA[9] = [__2__]",
      "options": [],
      "answers": [
        "15/31"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用 h1(k) = k 和 h2(k) = 3 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |\nA[4] = [__1__]\nA[9] = [__2__]",
      "options": [],
      "answers": [
        "15/31"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n線性探測（Linear Probing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |\nA[1] = [__1__]\nA[7] = [__2__]",
      "options": [],
      "answers": [
        "88/28"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用 h1(k) = k 和 h2(k) = 1 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |\nA[4] = [__1__]\nA[9] = [__2__]",
      "options": [],
      "answers": [
        "15/31"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、22、31、4、15、28、17、88、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用 h1(k) = k 和 h2(k) = 1 + (k mod (m - 1)) 的雙重雜湊（double hashing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |",
      "options": [
        "A[3]=59",
        "A[9]=17",
        "A[6]=28",
        "A[7]=88"
      ],
      "answers": [
        "A[6]=28",
        "A[7]=88"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "雜湊函數輸入的鍵值空間稱為 [__1__] (請用小寫英文回答)",
      "options": [],
      "answers": [
        "universe"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n線性探測（Linear Probing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |\nA[3] = [__1__]\nA[4] = [__2__]",
      "options": [],
      "answers": [
        "14/15"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n線性探測（Linear Probing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |\nA[5] = [__1__]\nA[9] = [__2__]",
      "options": [],
      "answers": [
        "59/31"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用 c1 = 1 與 c2 = 3 的二次探測（quadratic probing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |\nA[1] = [__1__]\nA[8] = [__2__]",
      "options": [],
      "answers": [
        "59/28"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n線性探測（Linear Probing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |\nA[6] = [__1__]\nA[10] = [__2__]",
      "options": [],
      "answers": [
        "17/10"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、31、22、15、17、88、14、28、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用 c_1 = 1 與 c_2 = 5 的二次探測（quadratic probing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |\nA[4] = [__1__]\nA[7] = [__2__]",
      "options": [],
      "answers": [
        "15/88"
      ]
    },
    {
      "course": "演算法",
      "chapter": "第 9 章：雜湊表",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "考慮將鍵值 10、22、31、4、15、28、17、88、59 插入長度 m = 11 的雜湊表A中，使用開放定址法（open addressing）與輔助雜湊函數 h'(k) = k。\n使用 c1 = 1 與 c2 = 3 的二次探測（quadratic probing） 請問陣列A[0] - A[10] 的內容哪些正確\n| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| | | | | | | | | | | |",
      "options": [
        "A[4]=10",
        "A[6]=28",
        "A[2]=88",
        "A[8]=15"
      ],
      "answers": [
        "A[6]=28",
        "A[2]=88",
        "A[8]=15"
      ]
    }
  ]
});
