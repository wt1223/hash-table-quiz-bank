// 作業系統題庫 — 特別單元：挖寶單元（Treasure Hunt）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "os-treasure",
  "course": "作業系統",
  "name": "特別單元：挖寶單元",
  "questions": [
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下圖為使用 FIFO CPU 排程演算法的排程結果\n請回答以下問題\n請問平均等待時間(waiting time)是多少",
      "options": [
        "24",
        "17",
        "27"
      ],
      "answers": [
        "17"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有三個行程 進行即時排程\nPeriod CPU Deadline\nP1 50 10ms 40\nP2 60 20ms 50\nP3 30 10ms 30\n若採用 Rate Monotonic 排程法 P1的第3塊資料會由哪一個時間點 排到哪一個時間點 [__1__] 格式: 20-55",
      "options": [],
      "answers": [
        "(100-110)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有三個行程 進行即時排程\nPeriod CPU Deadline\nP1 50 10ms 40\nP2 60 20ms 50\nP3 30 10ms 30\n若採用 Rate Monotonic 排程法 由時間0ms到 70ms 行程排入的順序是甚麼(每一個連續區塊寫一次如 P1的第一塊資料 寫 P1_1，P3的第二塊資料 寫 P3_2) [__1__] 格式: P1_1,P2_1,P3_1,P2_1,P2_3,P3_1",
      "options": [],
      "answers": [
        "(P3_1),(P1_1),(P2_1),(P3_2),(P2_1),(P1_2),(P3_3)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "已知有三個行程 進行即時排程\nPeriod CPU Deadline\nP1 50 10ms 40\nP2 60 20ms 50\nP3 30 10ms 30\n若採用 Rate Monotonic 排程法 由時間0ms到 180ms 以下哪些正確",
      "options": [
        "110-120沒有排工作",
        "90-100排工作P3",
        "170-180沒有排工作",
        "40-50排工作P1"
      ],
      "answers": [
        "110-120沒有排工作",
        "90-100排工作P3",
        "170-180沒有排工作"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有三個行程 進行即時排程\nPeriod CPU Deadline\nP1 50 10ms 40\nP2 60 20ms 50\nP3 30 10ms 30\n若採用 Rate Monotonic 排程法 P2的第二塊資料會由哪一個時間點 排到哪一個時間點 [__1__] 格式: 20-55",
      "options": [],
      "answers": [
        "(70-90)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Suppose there are process A~E. Its CPU BURST time is as follows:\nProcess Burst Time Arrival Time\nA 4 1\nB 6 0\nC 2 6\nD 4 3\nE 2 9\nIf TQ = 3 when using RR scheduling method, what is the average waiting time? [__1__]",
      "options": [],
      "answers": [
        "(7.8)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Suppose there are process P1~P5. Its CPU Burst Time & Priority as follows:\nProcess Burst Time Priority\nP1 10 3\nP2 1 1\nP3 2 4\nP4 1 5\nP5 5 2\n請寫出全部的行程排程順序 *答案格式範例:P1->P2->P3->P2->P5->P9 格式錯誤不給分 [__1__]",
      "options": [],
      "answers": [
        "(P2->P5->P1->P3->P4)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "假設有行程 A~E。其CPU時間、到達時間如下\n若可搶先(preemptive)使用SJF排程法時，平均迴轉(turnaround)時間為 [__1__] ms (格式為浮點入如 1.0)",
      "options": [],
      "answers": [
        "(6.0)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "已知有兩個行程 P1 P2 要進行即時排程 分別需要的 CPU 、deladline 時間如下\nPeriod Deadline CPU\nP1 50 50 25\nP2 100 80 35\n選出 Early deadline first 排 P2 第四塊 資料的位置",
      "options": [
        "325-335",
        "240-250",
        "280-290",
        "290-300"
      ],
      "answers": [
        "240-250",
        "280-290",
        "290-300"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有兩個行程 P1 P2 要進行即時排程 分別需要的 CPU 、deladline 時間如下\nPeriod Deadline CPU\nP1 50 50 25\nP2 100 80 35\n若採用 Early deadline first 排程法 由時間50ms到 150ms 行程排入的順序是甚麼(每一個連續區塊寫一次如 P1的第一塊資料 寫 P1_1，P3的第二塊資料 寫 P3_2) [__1__] 格式: P1_1,P2_1,P3_1,P2_1,P2_3,P3_1",
      "options": [],
      "answers": [
        "(P2_1),(P1_2),(P2_2),(P1_3),(P2_2),(P3_1)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有三個行程 進行即時排程\nPeriod CPU Deadline\nP1 50 10 40\nP2 60 20 50\nP3 30 10 30\n若採用 Early deadline first 排程法 P1的第5塊資料會由哪一個時間點 排到哪一個時間點 [__1__] 格式: 20-55",
      "options": [],
      "answers": [
        "(210-220)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下圖為使用 FIFO CPU 排程演算法的排程結果\n請回答以下問題\n關於每一個行程的等待時間 選出正確的",
      "options": [
        "P1 = 0",
        "P1 = 2",
        "P2 = 24",
        "P2 = 27"
      ],
      "answers": [
        "P1 = 0",
        "P2 = 24"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有三個行程 進行即時排程\nPeriod CPU Deadline\nP1 50 10 40\nP2 60 20 50\nP3 30 10 30\n若採用 Early deadline first 排程法 P2的第二塊資料會由哪一個時間點 排到哪一個時間點 [__1__] 格式: 20-55",
      "options": [],
      "answers": [
        "(70-90)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有三個行程 進行即時排程\nPeriod CPU Deadline\nP1 50 10 40\nP2 60 20 50\nP3 30 10 30\n若採用 Early deadline first 排程法 由時間0ms到 70ms 行程排入的順序是甚麼(每一個連續區塊寫一次如 P1的第一塊資料 寫 P1_1，P3的第二塊資料 寫 P3_2) [__1__] 格式: P1_1,P2_1,P3_1,P2_1,P2_3,P3_1",
      "options": [],
      "answers": [
        "(P3_1),(P1_1),(P2_1),(P3_2),(P1_2),(P3_3)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "已知有三個行程 進行即時排程\nPeriod CPU Deadline\nP1 50 10 40\nP2 60 20 50\nP3 30 10 30\n若採用 Early deadline first 排程法 以下哪一個資料會排入CPU之後 *沒有* 被插斷",
      "options": [
        "P2 第一塊資料",
        "P2 第三塊資料",
        "P2 第四塊資料",
        "P1 第三塊資料"
      ],
      "answers": [
        "P2 第一塊資料",
        "P2 第三塊資料",
        "P2 第四塊資料",
        "P1 第三塊資料"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下的行程 與其CPU時間 與 到達時間\n在不可搶先(nonpreemptive)的情況下使用FCFS，在第一個行程載入之後，OS共執行了幾次 context switch? [__1__]",
      "options": [],
      "answers": [
        "(4)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下的行程 與其CPU時間 與 到達時間\n若在不可搶先(nonpreemptive)的情況下，SJF 的平均迴轉(turnaround)時間 是多少ms [__1__] (請用浮點數表示 如 1.2)",
      "options": [],
      "answers": [
        "(6.4)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下的行程 與其CPU時間 與 到達時間\n若在不可搶先(nonpreemptive)的情況下，SJF 的平均等待(waiting)時間 是多少ms [__1__] (請用浮點數表示 如 1.2)",
      "options": [],
      "answers": [
        "(3.4)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下的四個行程 還有他們的到達時間與 cpu 運算需求\n若採用SJF 可搶先(preemptive) 請問行程安排的順序是? [__1__] 格式 : P2_P3_P1_P4",
      "options": [],
      "answers": [
        "(P1_P2_P4_P1_P3)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "即時排程 問題\n已知有兩個行程 P1 P2 分別需要的 CPU 、deladline 時間如下\nPeriod Deadline CPU\nP1 50 50 20\nP2 100 100 35\n若採用 Rate Monotonic 排程法 以下哪一個資料會排入CPU之後有被插斷",
      "options": [
        "P1 第一塊資料",
        "P1 第二塊資料",
        "P2 第一塊資料",
        "P2 第二塊資料"
      ],
      "answers": [
        "P1 第二塊資料",
        "P2 第二塊資料"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "即時排程 問題\n已知有兩個行程 P1 P2 分別需要的 CPU 、deladline 時間如下\nPeriod Deadline CPU\nP1 50 50 20\nP2 100 100 35\n若使用 Rate Monotonic 方式 在 55-60 與 70-75 分別排入的行程是哪一個",
      "options": [
        "P1, P2",
        "P1, P1",
        "P2, P1",
        "P2, P2"
      ],
      "answers": [
        "P2, P1"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下五個PROCESSES 其到達時間與所需的CPU執行時間(ms)\nProcess Arrival TimeT Burst Time\nA 0 3\nB 1 2\nC 3 4\nD 3 3\nE 5 2\n若使用RR（TQ = 3）排程法時 又行程的執行順序為何 格式 : ABCDE [__1__]",
      "options": [],
      "answers": [
        "(ABCDEC)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下五個PROCESSES 其到達時間與所需的CPU執行時間(ms)\nProcess Arrival TimeT Burst Time\nA 0 3\nB 1 2\nC 3 4\nD 3 3\nE 5 2\n若使用RR（TQ = 3）排程法時 平均等待時間為何 格式 : 直接填數字 [__1__]",
      "options": [],
      "answers": [
        "(4)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "已知有以下四個PROCESSES 其到達時間與所需的CPU執行時間(ms)\nProcess Arrival TimeT Burst Time\nP1 0 8\nP2 1 4\nP3 2 6\nP4 3 5\n使用Preemptive Shortest-Job-First (SJF) Scheduling\n請問其Average waiting time 為多少?(ms)",
      "options": [
        "6.25",
        "6.5",
        "6.0",
        "6.75"
      ],
      "answers": [
        "6.25"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "已知有以下四個PROCESSES 其到達時間與所需的CPU執行時間(ms)\nProcess Arrival TimeT Burst Time\nP1 0 8\nP2 1 4\nP3 2 6\nP4 3 5\n使用Preemptive Shortest-Job-First (SJF) Scheduling\n請問其Average Response time 為多少?(ms)",
      "options": [
        "2.5",
        "2.6",
        "2.0",
        "2.75"
      ],
      "answers": [
        "2.5"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "已知有三個行程 進行即時排程\nPeriod CPU Deadline\nP1 50 10ms 40\nP2 60 20ms 50\nP3 30 10ms 30\n若採用 Rate Monotonic 排程法 以下哪一個資料會排入CPU之後又被插斷",
      "options": [
        "P2 第一塊資料",
        "P2 第三塊資料",
        "P2 第四塊資料",
        "P1 第三塊資料"
      ],
      "answers": [
        "P2 第一塊資料",
        "P2 第四塊資料"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有三個行程 進行即時排程\nPeriod CPU Deadline\nP1 50 10ms 40\nP2 60 20ms 50\nP3 30 10ms 30\n若採用 Rate Monotonic 排程法 由時間90ms到 150ms 行程排入的順序是甚麼(每一個連續區塊寫一次如 P1的第一塊資料 寫 P1_1，P3的第二塊資料 寫 P3_2) [__1__] 格式: P1_1,P2_1,P3_1,P2_1,P2_3,P3_1",
      "options": [],
      "answers": [
        "(P3_4),(P1_3),(P3_5),(P2_3)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下四個PROCESSES 其到達時間與所需的CPU執行時間(ms)\nProcess Arrival TimeT Burst Time\nP1 0 6\nP2 1 5\nP3 2 8\nP4 3 1\n以上行程採用First- Come, First-Served (FCFS) Scheduling\nP1 P2 P3 P4 排完之後 每個行程產生的不連續處理區塊數量分別是多少？ [__1__] *答案格式範例:1,2,3,4 格式錯誤不給分",
      "options": [],
      "answers": [
        "(1),(1),(1),(1)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "已知有三個行程 進行即時排程\nPeriod CPU Deadline\nP1 50 10 40\nP2 60 20 50\nP3 30 10 30\n若採用 Early deadline first 排程法 由時間180ms到 240ms 以下哪些正確",
      "options": [
        "230-240沒有排工作",
        "190-210排工作P2",
        "180-190排工作P3",
        "210-220排工作P3"
      ],
      "answers": [
        "230-240沒有排工作",
        "190-210排工作P2",
        "180-190排工作P3"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "已知有三個行程 進行即時排程\nPeriod CPU Deadline\nP1 50 10 40\nP2 60 20 50\nP3 30 10 30\n若採用 Early deadline first 排程法 由時間0ms到 150ms 以下哪些正確",
      "options": [
        "110-120沒有排工作",
        "90-100沒有排工作",
        "100-110排工作P1",
        "40-50排工作P2"
      ],
      "answers": [
        "110-120沒有排工作",
        "100-110排工作P1"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "已知有以下四個PROCESSES 其到達時間與所需的CPU執行時間(ms)\nProcess Arrival TimeT Burst Time\nP1 0 8\nP2 1 4\nP3 2 6\nP4 3 5\n使用Preemptive Shortest-Job-First (SJF) Scheduling\n請問其Average turnaround time 為多少?(ms)",
      "options": [
        "12",
        "13",
        "11",
        "10"
      ],
      "answers": [
        "12"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "採用 RR（Round Robin）排程\nProcess Arrival Time Burst Time\nP1 0 10\nP2 2 4\nP3 4 6\nP4 6 3\nP5 8 5\nTime Quantum = 3 ms 請寫出全部的行程排程順序 [__1__] *答案格式範例:P1->P2->P3->P2->P5->P9 格式錯誤不給分",
      "options": [],
      "answers": [
        "(P1->P2->P1->P3->P4->P2->P5->P1->P3->P5->P1)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "採用 RR（Round Robin）排程\nProcess Arrival Time Burst Time\nP1 0 10\nP2 2 4\nP3 4 6\nP4 6 3\nP5 8 5\nTime Quantum = 3 ms Average Response Time = ? [__1__]",
      "options": [],
      "answers": [
        "(4)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "即時排程 問題\n已知有兩個行程 P1 P2 分別需要的 CPU 、deladline 時間如下\nPeriod Deadline CPU\nP1 50 50 20\nP2 100 100 35\n以下哪些正確",
      "options": [
        "採用 Rate Monotonic 排程法可以排成功",
        "採用 Rate Monotonic 排程法不能排成功",
        "採用 Early deadline first 排程法可以排成功",
        "採用 Early deadline first 排程法不能排成功"
      ],
      "answers": [
        "採用 Rate Monotonic 排程法可以排成功",
        "採用 Early deadline first 排程法可以排成功"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有兩個行程 P1 P2 要進行即時排程 分別需要的 CPU 、deladline 時間如下\nPeriod Deadline CPU\nP1 50 50 25\nP2 100 80 35\nEarly deadline first 在 時間 140-145 排的是哪一個行程 [__1__]",
      "options": [],
      "answers": [
        "(P2)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "行程 CPU Burst (ms) 到達時間\nA 2 5\nB 3 1\nC 2 4\nD 4 3\nE 6 0\n若使用 SJF排程法時，且不可搶先(non-preemptive)，平均迴轉時間為何? [__1__] 格式: 1.0",
      "options": [],
      "answers": [
        "(8.2)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下的行程 與其CPU時間 與 到達時間\n若在不可搶先(nonpreemptive)的情況下，FCFS 的平均迴轉(turnaround)時間 是多少ms [__1__] (請用浮點數表示 如 1.2)",
      "options": [],
      "answers": [
        "(7.8)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下的行程 與其CPU時間 與 到達時間\n若在不可搶先(nonpreemptive)的情況下，FCFS 的平均等待(waiting)時間 是多少ms [__1__] (請用浮點數表示 如 1.2)",
      "options": [],
      "answers": [
        "(4.8)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "假設有行程 A~E。其CPU時間、到達時間如下\n若可搶先(preemptive)使用SJF排程法時，第一個行程載入之後，OS進行了幾次內文切換(context switch) [__1__]",
      "options": [],
      "answers": [
        "(5)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "假設有行程 A~E。其CPU時間、到達時間如下\n若可搶先(preemptive)使用SJF排程法時，哪一個行程被分成了兩次執行?",
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "answers": [
        "A"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下的四個行程 還有他們的到達時間與 cpu 運算需求\n若採用FCFS 可搶先(preemptive) 請問行程安排的順序是? [__1__] 格式 : P2_P3_P1_P4",
      "options": [],
      "answers": [
        "(P1_P2_P3_P4)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下四個PROCESSES 其到達時間與所需的CPU執行時間(ms)\nProcess Arrival TimeT Burst Time\nP1 0 6\nP2 1 5\nP3 2 8\nP4 3 1\n以上行程採用First- Come, First-Served (FCFS) Scheduling\n列出P1,P2,P3,P4, 每一個PROCESS最後完成的時間 [__1__] *答案格式範例:5->12->18->20->30 格式錯誤不給分",
      "options": [],
      "answers": [
        "(6->11->19->20)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "已知有以下四個PROCESSES 其到達時間與所需的CPU執行時間(ms)\nProcess Arrival TimeT Burst Time\nP1 0 6\nP2 1 5\nP3 2 8\nP4 3 1\n以上行程採用First- Come, First-Served (FCFS) Scheduling\n請問其Average turnaround time 為多少(ms)",
      "options": [
        "12",
        "12.5",
        "13",
        "13.5"
      ],
      "answers": [
        "12.5"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下的四個行程 還有他們的到達時間與 cpu 運算需求\n若採用SJF 可搶先(preemptive) 請問 平均等待時間是多少 [__1__]",
      "options": [],
      "answers": [
        "(6.5)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "已知有以下四個PROCESSES 其到達時間與所需的CPU執行時間(ms)\nProcess Arrival TimeT Burst Time\nP1 0 6\nP2 1 5\nP3 2 8\nP4 3 1\n以上行程採用First- Come, First-Served (FCFS) Scheduling\n請問其Average Response time 為多少?(ms)",
      "options": [
        "7.25",
        "8.0",
        "7.5",
        "8.25"
      ],
      "answers": [
        "7.5"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下四個PROCESSES 其到達時間與所需的CPU執行時間(ms)\nProcess Arrival TimeT Burst Time\nP1 0 6\nP2 1 5\nP3 2 8\nP4 3 1\n以上行程採用First- Come, First-Served (FCFS) Scheduling\n請寫出全部的行程排程順序 [__1__] *答案格式範例:P1->P2->P3->P2->P5->P9 格式錯誤不給分",
      "options": [],
      "answers": [
        "(P1->P2->P3->P4)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Suppose there are process P1~P5. Its CPU Burst Time & Priority as follows:\nProcess Burst Time Priority\nP1 10 3\nP2 1 1\nP3 2 4\nP4 1 5\nP5 5 2\n請問其Average waiting time 為多少？",
      "options": [
        "7.8",
        "8.2",
        "8.0",
        "8.4"
      ],
      "answers": [
        "8.2"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "假設有行程 A~E。其CPU BURST 與到達時間如：\n行程 CPU Burst (ms) 到達時間\nA 2 5\nB 3 1\nC 2 4\nD 4 3\nE 6 0\n若可搶先(preemptive)使用SJF排程法時，平均迴轉時間為何? [__1__] 格式 : 1.0",
      "options": [],
      "answers": [
        "(8.2)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "假設有行程 A~E。其CPU BURST 與到達時間如：\n行程 CPU Burst (ms) 到達時間\nA 2 5\nB 3 1\nC 2 4\nD 4 3\nE 6 0\n若可搶先(preemptive)使用SJF排程法時，平均等待時間為何? [__1__] 格式 : 1.0",
      "options": [],
      "answers": [
        "(3.4)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下的行程 與其CPU時間 與 到達時間\n在不可搶先(nonpreemptive)的情況下使用SJF，在第一個行程載入之後，OS共執行了幾次 context switch? [__1__]",
      "options": [],
      "answers": [
        "(4)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "下圖為使用 FIFO CPU 排程演算法的排程結果\n請回答以下問題\n請問平均回應時間(response time)是多少 [__1__] (請填數字)",
      "options": [],
      "answers": [
        "(17)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下圖為使用 FIFO CPU 排程演算法的排程結果\n請回答以下問題\n請問平均迴轉時間(turnaround time)是多少",
      "options": [
        "27",
        "24",
        "30"
      ],
      "answers": [
        "27"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "即時排程 問題\n已知有兩個行程 P1 P2 分別需要的 CPU 、deladline 時間如下\nPeriod Deadline CPU\nP1 50 50 20\nP2 100 100 35\n若使用 Rate Monotonic 方式 P2 的第一塊資料 最後完成的位置 在哪一個時間點 [__1__] 之前 (請給最接見的時間 數字)",
      "options": [],
      "answers": [
        "(80)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "採用 RR（Round Robin）排程\nProcess Arrival Time Burst Time\nP1 0 10\nP2 2 4\nP3 4 6\nP4 6 3\nP5 8 5\nTime Quantum = 3 ms Average Turnaround Time =? [__1__]",
      "options": [],
      "answers": [
        "(18.2)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "已知有以下四個PROCESSES 其到達時間與所需的CPU執行時間(ms)\nProcess Arrival TimeT Burst Time\nP1 0 6\nP2 1 5\nP3 2 8\nP4 3 1\n以上行程採用First- Come, First-Served (FCFS) Scheduling\n請問其Average waiting time 為多少?(ms)",
      "options": [
        "7.5",
        "7.25",
        "8.0",
        "8.25"
      ],
      "answers": [
        "7.5"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Suppose there are process P1~P5. Its CPU Burst Time & Priority as follows:\nProcess Burst Time Priority\nP1 10 3\nP2 1 1\nP3 2 4\nP4 1 5\nP5 5 2\n列出P1,P2,P3,P4,P5 每一個PROCESS最後完成的時間 [__1__] *答案格式範例:5->12->18->20->30 格式錯誤不給分",
      "options": [],
      "answers": [
        "(16->1->18->19->6)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "已知有兩個行程 P1 P2 要進行即時排程 分別需要的 CPU 、deladline 時間如下\nPeriod Deadline CPU\nP1 50 50 25\nP2 100 80 35\n選出對的",
      "options": [
        "Rate Monotonic 的方法不能排成功是因為第一塊資料完成時間在85",
        "Early deadline first的方法 P2第一塊資料完成時間在60",
        "Rate Monotonic 的方法不能排成功是因為第一塊資料完成時間在80",
        "Early deadline first的方法P2第二塊資料被切成兩段"
      ],
      "answers": [
        "Rate Monotonic 的方法不能排成功是因為第一塊資料完成時間在85",
        "Early deadline first的方法 P2第一塊資料完成時間在60"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "已知有兩個行程 P1 P2 要進行即時排程 分別需要的 CPU 、deladline 時間如下\nPeriod Deadline CPU\nP1 50 50 25\nP2 100 80 35\n選出錯的",
      "options": [
        "Rate Monotonic 的方法不能排成功",
        "Early deadline first 的方法不能排成功",
        "Rate Monotonic 的方法先排P1",
        "Early deadline first 的方法先排P1"
      ],
      "answers": [
        "Early deadline first 的方法不能排成功"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "已知有兩個行程 P1 P2 要進行即時排程 分別需要的 CPU 、deladline 時間如下\nPeriod Deadline CPU\nP1 50 50 25\nP2 100 80 35\n選出 Early deadline first 排 P2 第二塊 資料的位置",
      "options": [
        "85-100",
        "125-130",
        "140-145",
        "130-140"
      ],
      "answers": [
        "85-100",
        "125-130",
        "140-145",
        "130-140"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "行程 CPU Burst (ms) 到達時間\nA 2 5\nB 3 1\nC 2 4\nD 4 3\nE 6 0\n若使用 SJF排程法時，且不可搶先(non-preemptive)，行程執行的順序為何? [__1__] 格式 : ABCDE",
      "options": [],
      "answers": [
        "(ECABD)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "行程 CPU Burst (ms) 到達時間\nA 2 5\nB 3 1\nC 2 4\nD 4 3\nE 6 0\n若使用 FCFS排程法時，且不可搶先(non-preemptive)，平均迴轉時間為何? [__1__] 格式: 1.0",
      "options": [],
      "answers": [
        "(9.4)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "使用 Round Robin (RR) 進行排程\nProcess Burst Time\nP1 20\nP2 3\nP3 7\n請問其Average waiting time 為多少?",
      "options": [
        "6.25",
        "6",
        "7",
        "6.75"
      ],
      "answers": [
        "6.25"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "假設有行程 A~E。其CPU時間、到達時間如下\n若可搶先(preemptive)使用SJF排程法時，平均等待(waiting)時間為 [__1__] ms (格式為浮點入如 1.0)",
      "options": [],
      "answers": [
        "(3.0)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "已知有三個行程 進行即時排程\nPeriod CPU Deadline\nP1 50 10ms 40\nP2 60 20ms 50\nP3 30 10ms 30\n若採用 Rate Monotonic 排程法 由時間0ms到 150ms 以下哪些正確",
      "options": [
        "110-120沒有排工作",
        "90-100沒有排工作",
        "100-110排工作P1",
        "40-50排工作P2"
      ],
      "answers": [
        "110-120沒有排工作",
        "100-110排工作P1",
        "40-50排工作P2"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下四個PROCESSES 其到達時間與所需的CPU執行時間(ms)\nProcess Arrival TimeT Burst Time\nP1 0 8\nP2 1 4\nP3 2 6\nP4 3 5\n使用Preemptive Shortest-Job-First (SJF) Scheduling\n請寫出全部的行程排程順序 [__1__] *答案格式範例:P1->P2->P3->P2->P5->P9 格式錯誤不給分",
      "options": [],
      "answers": [
        "(P1->P2->P4->P3->P1)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "即時排程 問題\n已知有兩個行程 P1 P2 分別需要的 CPU 、deladline 時間如下\nPeriod Deadline CPU\nP1 50 50 20\nP2 100 100 35\n若採用 Early deadline first 排程法 以下哪一個資料會排入CPU之後 *沒有* 被插斷",
      "options": [
        "P1 第一塊資料",
        "P1 第二塊資料",
        "P2 第一塊資料",
        "P2 第二塊資料"
      ],
      "answers": [
        "P1 第一塊資料",
        "P1 第二塊資料",
        "P2 第一塊資料",
        "P2 第二塊資料"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "即時排程 問題\n已知有兩個行程 P1 P2 分別需要的 CPU 、deladline 時間如下\nPeriod Deadline CPU\nP1 50 50 20\nP2 100 100 35\n若採用 Early deadline first 排程法 由時間0ms到 80ms 行程排入的順序是甚麼(每一個連續區塊寫一次如 P1的第一塊資料 寫 P1_1，P3的第二塊資料 寫 P3_2) [__1__] 格式: P1_1,P2_1,P3_1,P2_1,P2_3,P3_1",
      "options": [],
      "answers": [
        "(P1_1),(P2_1),(P1_2)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "採用 RR（Round Robin）排程\nProcess Arrival Time Burst Time\nP1 0 10\nP2 2 4\nP3 4 6\nP4 6 3\nP5 8 5\nTime Quantum = 3 ms Average Waiting Time =? [__1__]",
      "options": [],
      "answers": [
        "(12.6)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "已知有以下的行程 與其CPU時間 與 到達時間\n若在不可搶先(nonpreemptive)的情況下，SJF 的的執行順序為合 [__1__] (格式:CDEAB)",
      "options": [],
      "answers": [
        "(ADCEB)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "特別單元：挖寶單元",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Round Robin (RR) 排程\nProcess Arrival Time Burst Time\nP1 0 8\nP2 1 4\nP3 2 6\nP4 3 1\nIf RR Scheduling is used with TQ = 3, Please write down the completed time of the processes P1, P2, P3, P4 [__1__] Answer format: 10,15,4,6",
      "options": [],
      "answers": [
        "(19),(14),(17),(10)"
      ]
    }
  ]
});
