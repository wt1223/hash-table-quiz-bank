// 作業系統題庫 — 第 6 章：CPU 排程（CPU Scheduling）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "os-ch06",
  "course": "作業系統",
  "name": "第 6 章：CPU 排程",
  "questions": [
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "CPU排程器是哪一種類型的排程器？",
      "options": [
        "中程排程器",
        "巨集排程器",
        "短程排程器",
        "長程排程器"
      ],
      "answers": [
        "短程排程器"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What type of scheduler is the CPU scheduler?",
      "options": [
        "Medium-term scheduler",
        "Macro scheduler",
        "Short-term scheduler",
        "Long-term scheduler"
      ],
      "answers": [
        "Short-term scheduler"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "CPU排程器是哪一種類型的排程器？\nWhat type of scheduler is the CPU scheduler?",
      "options": [
        "中程排程器",
        "巨集排程器",
        "短程排程器",
        "長程排程器"
      ],
      "answers": [
        "短程排程器"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在CPU-I/O週期中，程式的執行由什麼組成？",
      "options": [
        "僅CPU爆發",
        "CPU爆發和I/O爆發的交替",
        "連續存取資料塊",
        "僅I/O等待"
      ],
      "answers": [
        "CPU爆發和I/O爆發的交替"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a CPU-I/O cycle, what does process execution consist of?",
      "options": [
        "An alternating cycle of CPU bursts and I/O bursts",
        "Continuous access to data blocks",
        "Only I/O waits",
        "Only CPU bursts"
      ],
      "answers": [
        "An alternating cycle of CPU bursts and I/O bursts"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當一個程序從「執行中」狀態切換到「等待中」狀態時，排程決策屬於哪種類型？",
      "options": [
        "非搶佔式",
        "搶佔式",
        "中斷驅動",
        "無關"
      ],
      "answers": [
        "非搶佔式"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "When a process switches from a 'running' to a 'waiting' state, what type of scheduling decision is it?",
      "options": [
        "Nonpreemptive",
        "Preemptive",
        "Interrupt-driven",
        "Irrelevant"
      ],
      "answers": [
        "Nonpreemptive"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "When a process switches from a 'running' to a 'waiting' state, what type of scheduling decision is it?\n當一個程序從「執行中」狀態切換到「等待中」狀態時，排程決策屬於哪種類型？",
      "options": [
        "Nonpreemptive",
        "Preemptive",
        "Interrupt-driven",
        "Irrelevant"
      ],
      "answers": [
        "Nonpreemptive"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當一個程序從「執行中」狀態切換到「等待中」狀態時，排程決策屬於哪種類型？",
      "options": [
        "無關",
        "搶佔式",
        "中斷式",
        "非搶佔式"
      ],
      "answers": [
        "非搶佔式"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪一項是分派器 (Dispatcher) 的工作？",
      "options": [
        "將行程從等待狀態轉換為就緒狀態",
        "將程序從就緒佇列中移除",
        "將中斷發送給程序",
        "將CPU控制權交給排程器選擇的程序"
      ],
      "answers": [
        "將CPU控制權交給排程器選擇的程序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following is a task of the Dispatcher?",
      "options": [
        "Moving a process from waiting to ready",
        "Removing a process from the ready queue",
        "Sending interrupts to a process",
        "Giving CPU control to the process selected by the scheduler"
      ],
      "answers": [
        "Giving CPU control to the process selected by the scheduler"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪一項是分派器（Dispatcher）的工作？\nWhich of the following is a task of the Dispatcher?",
      "options": [
        "將行程從等待狀態轉換為就緒狀態",
        "將程序從就緒佇列中移除",
        "將中斷發送給程序",
        "將CPU控制權交給排程器選擇的程序"
      ],
      "answers": [
        "將CPU控制權交給排程器選擇的程序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following is a task of the Dispatcher?",
      "options": [
        "Giving control of the CPU to the process selected by the scheduler",
        "Transitioning a process from a waiting to a ready state",
        "Removing a process from the ready queue",
        "Sending an interrupt to a process"
      ],
      "answers": [
        "Giving control of the CPU to the process selected by the scheduler"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "分派延遲 (Dispatch latency) 指的是什麼？",
      "options": [
        "中斷處理所需的時間",
        "將一個程序停止並啟動另一個程序所需的時間",
        "完成 I/O 作業所需的時間",
        "排程器做出決策所需的時間"
      ],
      "answers": [
        "將一個程序停止並啟動另一個程序所需的時間"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "What is Dispatch latency?",
      "options": [],
      "answers": [
        "The time it takes to stop one process and start another running"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is Dispatch latency?",
      "options": [
        "The time it takes to stop one process and start another running",
        "The time required for interrupt handling",
        "The time required for an I/O operation to complete",
        "The time required for the scheduler to make a decision"
      ],
      "answers": [
        "The time it takes to stop one process and start another running"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些排程決策屬於非搶佔式？",
      "options": [
        "行程終止",
        "程序從執行中狀態切換到就緒狀態",
        "程序從執行中狀態切換到等待中狀態",
        "程序從等待中狀態切換到就緒狀態"
      ],
      "answers": [
        "行程終止",
        "程序從執行中狀態切換到等待中狀態"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些排程決策屬於非搶佔式？",
      "options": [
        "程序從等待狀態切換到就緒狀態",
        "程序從執行中狀態切換到就緒狀態",
        "行程終止",
        "程序從執行中狀態切換到等待中狀態"
      ],
      "answers": [
        "行程終止",
        "程序從執行中狀態切換到等待中狀態"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following scheduling decisions are nonpreemptive?",
      "options": [
        "A process switches from the running to the waiting state",
        "A process terminates",
        "A process switches from the running to the ready state",
        "A process switches from the waiting to the ready state"
      ],
      "answers": [
        "A process switches from the running to the waiting state",
        "A process terminates"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "分派器 (Dispatcher) 模組的工作包含哪些項目？",
      "options": [
        "切換到使用者模式",
        "選擇下一個要運行的行程",
        "切換上下文 (context switch)",
        "跳轉到使用者程式中的正確位置以重新啟動該程式"
      ],
      "answers": [
        "切換到使用者模式",
        "切換上下文 (context switch)",
        "跳轉到使用者程式中的正確位置以重新啟動該程式"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following tasks are involved in the Dispatcher module?",
      "options": [
        "Switching to user mode",
        "Selecting the next process to run",
        "Switching context",
        "Jumping to the proper location in the user program to restart that program"
      ],
      "answers": [
        "Switching to user mode",
        "Switching context",
        "Jumping to the proper location in the user program to restart that program"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "CPU排程的決策通常發生在下列哪些情況？",
      "options": [
        "程序從執行中狀態切換到等待中狀態",
        "程序從執行中狀態切換到就緒狀態",
        "程序從等待中狀態切換到就緒狀態",
        "行程終止"
      ],
      "answers": [
        "程序從執行中狀態切換到等待中狀態",
        "程序從執行中狀態切換到就緒狀態",
        "程序從等待中狀態切換到就緒狀態",
        "行程終止"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "CPU scheduling decisions typically take place under which of the following circumstances?",
      "options": [
        "A process terminates",
        "A process switches from the waiting to the ready state",
        "A process switches from the running to the waiting state",
        "A process switches from the running to the ready state"
      ],
      "answers": [
        "A process terminates",
        "A process switches from the waiting to the ready state",
        "A process switches from the running to the waiting state",
        "A process switches from the running to the ready state"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "一個程序的執行由CPU執行和I/O等待的交替週期組成，這被稱為 cpu-i/o [__1__]。",
      "options": [],
      "answers": [
        "burst cycle"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "一個程序的執行由CPU執行和I/O等待的交替週期組成，這被稱為 cpu-i/o [__1__]。(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "burst cycle"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Process execution consists of a cycle of CPU execution and I/O wait, which is known as a cpu-i/o [__1__] .(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "burst cycle"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在非搶佔式排程(no-preemption)中，一旦CPU被分配給一個程序，該程序會持續運行直到它 [__1__] 或 [__2__] 。",
      "options": [],
      "answers": [
        "terminated/released"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In non-preemptive scheduling, once the CPU has been allocated to a process, the process keeps the CPU until it [__1__] or [__2__].(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "terminated/released"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在非搶佔式排程(no-preemption)中，一旦CPU被分配給一個程序，該程序會持續運行直到它[__1__]或[__2__]。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "terminated/released"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當一個程序從運行狀態切換到等待狀態時，CPU排程器會被[__1__]。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "wakeup"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "When a process switches from the running to the waiting state, the CPU scheduler is [__1__].",
      "options": [],
      "answers": [
        "wakeup"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "When a process switches from the running to the waiting state, the CPU scheduler is [__1__].(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "wakeup"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "分派器 (Dispatcher) 模組的工作包含將CPU控制權交給排程器所選擇的程序，這涉及 [__1__]、切換到使用者模式，以及跳轉到使用者程式的適當位置。",
      "options": [],
      "answers": [
        "context switch"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The dispatcher module gives control of the CPU to the process selected by the scheduler, which involves [__1__], switching to user mode, and jumping to the proper location in the user program.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "context switch"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "分派器（Dispatcher）模組的工作包含將CPU控制權交給排程器所選擇的程序，這涉及[__1__]、切換到使用者模式，以及跳轉到使用者程式的適當位置。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "context switch"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當一個程序從執行中狀態切換到就緒狀態時，排程是屬於 [__1__] 類型。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "preemptive"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "When a process switches from a running to a ready state, the scheduling is of the [__1__] type.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "preemptive"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是在即時系統中，排程器將當前程序從CPU上移除並切換到另一個程序所需的時間。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "dispatch latency"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is the time it takes for the scheduler in a real-time system to take the current process off the CPU and switch to another.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "dispatch latency"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "CPU-I/O 連發週期是程序執行中，CPU 連發接著 [__1__] 連發的循環。\n（請用英文大寫字母）",
      "options": [],
      "answers": [
        "I/O"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The CPU-I/O burst cycle is a cycle of process execution where a CPU burst is followed by an [__1__] burst. (Please use uppercase English letters.)",
      "options": [],
      "answers": [
        "I/O"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "CPU-I/O 連發週期是程序執行中，CPU連發後接著 [__1__] 連發的循環。（請用英文大寫字母）",
      "options": [],
      "answers": [
        "I/O"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "什麼是 Little's Formula (n = λ x W) 中的 n？",
      "options": [
        "平均服務時間(Average service time)",
        "平均到達率",
        "平均佇列長度",
        "平均等待時間"
      ],
      "answers": [
        "平均佇列長度"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Little's Formula (n = λ x W), what does n represent?",
      "options": [
        "Average service time",
        "Average arrival rate",
        "Average queue length",
        "Average waiting time"
      ],
      "answers": [
        "Average queue length"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "什麼是 Little's Formula (n = λ x W) 中的 n？\nIn Little's Formula (n = λ x W), what does n represent?",
      "options": [
        "平均服務時間(Average service time)",
        "平均到達率",
        "平均佇列長度",
        "平均等待時間"
      ],
      "answers": [
        "平均佇列長度"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "衡量排程演算法的吞吐量（Throughput）是指什麼？",
      "options": [
        "從請求提交到首次產生回應的時間",
        "The percentage of time the CPU is busy",
        "每單位時間完成執行的程序數量",
        "程序在就緒佇列中等待的時間"
      ],
      "answers": [
        "每單位時間完成執行的程序數量"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is throughput as a measure of a scheduling algorithm?",
      "options": [
        "The time from when a request was submitted until the first response is produced",
        "CPU 忙碌時間所占的比例",
        "The number of processes that complete their execution per time unit",
        "The time a process has been waiting in the ready queue"
      ],
      "answers": [
        "The number of processes that complete their execution per time unit"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is throughput as a measure of a scheduling algorithm?",
      "options": [
        "The time from when a request was submitted until the first response is produced",
        "The percentage of time the CPU is busy",
        "The number of processes that complete their execution per time unit",
        "The time a process has been waiting in the ready queue"
      ],
      "answers": [
        "The number of processes that complete their execution per time unit"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is throughput as a measure of a scheduling algorithm?\n衡量排程演算法的吞吐量（Throughput）是指什麼？",
      "options": [
        "The time from when a request was submitted until the first response is produced",
        "The percentage of time the CPU is busy",
        "The number of processes that complete their execution per time unit",
        "The time a process has been waiting in the ready queue"
      ],
      "answers": [
        "The number of processes that complete their execution per time unit"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是每單位時間完成執行的程序數量，用於衡量排程演算法的效率。",
      "options": [],
      "answers": [
        "throughput"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is the number of processes that complete their execution per time unit, used to measure the efficiency of a scheduling algorithm.",
      "options": [],
      "answers": [
        "throughput"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是每單位時間完成執行的程序數量，用於衡量排程演算法的效率。(請用小寫英文回答)\n[__2__] is the number of processes that complete their execution per time unit, used to measure the efficiency of a scheduling algorithm.",
      "options": [],
      "answers": [
        "throughput"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是每單位時間完成執行的程序數量，用於衡量排程演算法的效率。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "throughput"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is the number of processes that complete their execution per time unit, used to measure the efficiency of a scheduling algorithm.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "throughput"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "衡量排程演算法的吞吐量（Throughput）是指什麼？",
      "options": [
        "每單位時間完成執行的程序數量",
        "CPU保持忙碌的時間百分比",
        "從提交請求到產生首次回應的時間",
        "行程在就緒佇列中等待的時間"
      ],
      "answers": [
        "每單位時間完成執行的程序數量"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "CPU排程的核心目標是什麼？",
      "options": [
        "降低CPU使用率",
        "最大化CPU利用率",
        "最大化I/O等待時間",
        "最小化程式碼複雜度"
      ],
      "answers": [
        "最大化CPU利用率"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些是衡量 CPU 排程演算法的準則？",
      "options": [
        "吞吐量",
        "CPU利用率",
        "周轉時間",
        "等待時間"
      ],
      "answers": [
        "吞吐量",
        "CPU利用率",
        "周轉時間",
        "等待時間"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are criteria for evaluating CPU scheduling algorithms?",
      "options": [
        "Throughput",
        "Waiting time",
        "Turnaround time",
        "CPU utilization"
      ],
      "answers": [
        "Throughput",
        "Waiting time",
        "Turnaround time",
        "CPU utilization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些是排程演算法的優化目標？",
      "options": [
        "最大化吞吐量",
        "最小化周轉時間",
        "最大化 CPU 利用率",
        "最小化回應時間"
      ],
      "answers": [
        "最大化吞吐量",
        "最小化周轉時間",
        "最大化 CPU 利用率",
        "最小化回應時間"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are optimization goals for scheduling algorithms?",
      "options": [
        "Maximize throughput",
        "Minimize turnaround time",
        "Maximize CPU utilization",
        "Minimize response time"
      ],
      "answers": [
        "Maximize throughput",
        "Minimize turnaround time",
        "Maximize CPU utilization",
        "Minimize response time"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are optimization goals for scheduling algorithms?\n下列哪些是排程演算法的優化目標？",
      "options": [
        "Maximize throughput",
        "Minimize turnaround time",
        "Maximize CPU utilization",
        "Minimize response time"
      ],
      "answers": [
        "Maximize throughput",
        "Minimize turnaround time",
        "Maximize CPU utilization",
        "Minimize response time"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是 Little's Formula (n = λ x W) 中的λ，代表進入佇列的平均到達率。",
      "options": [],
      "answers": [
        "average arrival rate"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is the λ in Little's Formula (n = λ x W), representing the average arrival rate into the queue.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "average arrival rate"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是 Little's Formula (n = λ x W) 中的λ，代表進入佇列的平均到達率。(請用英文小寫回答，單字間留一空白)",
      "options": [],
      "answers": [
        "average arrival rate"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is the \\lambda in Little's Formula (n = \\lambda \\times W), representing the average arrival rate into the queue.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "average arrival rate"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "吞吐量是單位時間內完成的 [__1__] 數量。",
      "options": [],
      "answers": [
        "process"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Throughput is the number of [__1__] completed per time unit.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "process"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "吞吐量是單位時間內完成的[__1__]數量。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "process"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "周轉時間是從程序提交到 [__1__] 的總時間。",
      "options": [],
      "answers": [
        "terminated"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Turnaround time is the total time from process submission to [__1__].(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "terminated"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "周轉時間是從程序提交到[__1__]的總時間。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "terminated"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 時間是從提交請求到產生第一個回應所需的時間，而不是完整的輸出。",
      "options": [],
      "answers": [
        "response"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] time is the amount of time it takes from when a request was submitted until the first response is produced, not the output. (Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "response"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]時間是從提交請求到產生第一個回應所需的時間，而不是完整的輸出。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "response"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "響應時間是從提交請求到第一次 [__1__] 產生的時間。",
      "options": [],
      "answers": [
        "response"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "回應時間是從提交請求到第一次[__1__]產生的時間。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "response"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Response time is the time from request submission to the first [__1__] produced.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "response"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Criteria for CPU scheduling include CPU utilization, throughput, [__1__] time, [__2__] time, and [__3__] time.",
      "options": [],
      "answers": [
        "turnaround/waiting/response"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "CPU排程的準則包括CPU利用率、吞吐量、[__1__]時間、[__2__]時間和[__3__]時間。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "turnaround/waiting/response"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Criteria for CPU scheduling include CPU utilization, throughput, [__1__] time, [__2__] time, and [__3__] time.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "turnaround/waiting/response"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "CPU 排程的目的是在 [__1__] 系統中最大化CPU利用率。",
      "options": [],
      "answers": [
        "multiprogramming"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The goal of CPU scheduling is to maximize CPU utilization in a [__1__] system.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "multiprogramming"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "CPU 排程的目的是在[__1__]系統中最大化CPU利用率。(請用小寫英文回答)\nThe goal of CPU scheduling is to maximize CPU utilization in a [__1__] system.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "multiprogramming"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是排程演算法每單位時間完成的程序數量，用來衡量其效率。",
      "options": [],
      "answers": [
        "throughput"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "回應時間是從提交請求到第一次 [__1__] 產生的時間。",
      "options": [],
      "answers": [
        "response"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Response time is the time from request submission to the first [__1__] produced.",
      "options": [],
      "answers": [
        "response"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "響應時間是從提交請求到第一次 [__1__] 產生的時間。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "response"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一個排程演算法會導致「護航效應」(convoy effect) ？",
      "options": [
        "先到先服務 (FCFS)",
        "輪轉 (RR)",
        "短工作優先 (SJF)",
        "優先權排程"
      ],
      "answers": [
        "先到先服務 (FCFS)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which scheduling algorithm can lead to the 'convoy effect'?",
      "options": [
        "First-Come, First-Served (FCFS)",
        "Round Robin (RR)",
        "Shortest-Job-First (SJF)",
        "Priority scheduling"
      ],
      "answers": [
        "First-Come, First-Served (FCFS)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which scheduling algorithm can lead to the 'convoy effect'?\n哪一個排程演算法會導致「護航效應」(convoy effect) ？",
      "options": [
        "First-Come, First-Served (FCFS)",
        "Round Robin (RR)",
        "Shortest-Job-First (SJF)",
        "Priority scheduling"
      ],
      "answers": [
        "First-Come, First-Served (FCFS)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 排程演算法可能導致護航效應，即所有其他程序都等待一個長程序完成。",
      "options": [],
      "answers": [
        "FCFS"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] scheduling can lead to the convoy effect, where all other processes wait for one long process to finish.(Please answer using English abbreviations and uppercase letters.)",
      "options": [],
      "answers": [
        "FCFS"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]排程演算法可能導致護航效應，即所有其他程序都等待一個長程序完成。(請用英文縮寫回答 且用大寫字母)\n[__2__] scheduling can lead to the convoy effect, where all other processes wait for one long process to finish.",
      "options": [],
      "answers": [
        "FCFS"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]排程演算法可能導致護航效應，即所有其他程序都等待一個長程序完成。(請用英文縮寫回答 且用大寫字母)",
      "options": [],
      "answers": [
        "FCFS"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] scheduling algorithm is widely used for its simplicity but can lead to the \"convoy effect.\"",
      "options": [],
      "answers": [
        "first-come first-served"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] scheduling algorithm is widely used for its simplicity but can lead to the \"convoy effect.\" (Please answer in lowercase English with full name, connecting letters with hyphens)",
      "options": [],
      "answers": [
        "first-come first-served"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 排程演算法因為其簡潔性而被廣泛使用，但可能導致「護航效應」。\n（請用小寫英文回答全名，字母間用 - 連接）",
      "options": [],
      "answers": [
        "first-come first-served"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一個排程演算法被認為是最佳的，因為它能提供給定程序集的最小平均等待時間？",
      "options": [
        "短工作優先 (SJF)",
        "先到先服務 (FCFS)",
        "輪轉 (RR)",
        "優先權排程"
      ],
      "answers": [
        "短工作優先 (SJF)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which scheduling algorithm is considered optimal because it provides the minimum average waiting time for a given set of processes?",
      "options": [
        "Shortest-Job-First (SJF)",
        "First-Come, First-Served (FCFS)",
        "Round Robin (RR)",
        "Priority scheduling"
      ],
      "answers": [
        "Shortest-Job-First (SJF)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which scheduling algorithm is considered optimal because it provides the minimum average waiting time for a given set of processes?\n哪一個排程演算法被認為是最佳的，因為它能提供給定程序集的最小平均等待時間？",
      "options": [
        "Shortest-Job-First (SJF)",
        "First-Come, First-Served (FCFS)",
        "Round Robin (RR)",
        "Priority scheduling"
      ],
      "answers": [
        "Shortest-Job-First (SJF)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] scheduling algorithm is optimal because it provides the minimum average waiting time for a given set of processes.",
      "options": [],
      "answers": [
        "shortest-job-first"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 排程演算法是最佳的，因為它能給定程序集提供最小的平均等待時間。(請用小寫英文回答 字母間用 - 連接)",
      "options": [],
      "answers": [
        "shortest-job-first"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] scheduling algorithm is optimal because it provides the minimum average waiting time for a given set of processes.(Please answer in lowercase English, connecting letters with hyphens)",
      "options": [],
      "answers": [
        "shortest-job-first"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "短工作優先 (SJF) 排程的優點包含哪些？",
      "options": [
        "易於實現",
        "適合即時系統",
        "給定程序集的最小平均等待時間",
        "可以預測下一個 CPU burst 的長度"
      ],
      "answers": [
        "給定程序集的最小平均等待時間"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What are the advantages of Shortest-Job-First (SJF) scheduling?",
      "options": [
        "Can predict the length of the next CPU burst",
        "Minimum average waiting time for a given set of processes",
        "Suitable for real-time systems",
        "Easy to implement"
      ],
      "answers": [
        "Minimum average waiting time for a given set of processes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "短剩餘時間優先 (SRTF) 是哪一種排程演算法的搶佔式版本？",
      "options": [
        "先到先服務 (FCFS)",
        "短工作優先 (SJF)",
        "輪轉 (RR)",
        "優先權排程"
      ],
      "answers": [
        "短工作優先 (SJF)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Shortest-remaining-time-first (SRTF) is the preemptive version of which scheduling algorithm?",
      "options": [
        "Round Robin (RR)",
        "First-Come, First-Served (FCFS)",
        "Priority scheduling",
        "Shortest-Job-First (SJF)"
      ],
      "answers": [
        "Shortest-Job-First (SJF)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "先到先服務 (FCFS) 排程的特性是什麼？",
      "options": [
        "簡單且易於理解",
        "可能導致「護航效應」",
        "適用於即時系統",
        "等待時間總是最小的"
      ],
      "answers": [
        "簡單且易於理解",
        "可能導致「護航效應」"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of First-Come, First-Served (FCFS) scheduling?",
      "options": [
        "Simple and easy to understand",
        "May cause the convoy effect",
        "Suitable for real-time systems",
        "Waiting time is always minimal"
      ],
      "answers": [
        "Simple and easy to understand",
        "May cause the convoy effect"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "先到先服務（FCFS）排程的特性是什麼？\nWhat are the characteristics of First-Come, First-Served (FCFS) scheduling?",
      "options": [
        "簡單且易於理解",
        "可能導致「護航效應」",
        "適用於即時系統",
        "等待時間總是最小的"
      ],
      "answers": [
        "簡單且易於理解",
        "可能導致「護航效應」"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of First-Come, First-Served (FCFS) scheduling?",
      "options": [
        "Simple and easy to understand",
        "It can lead to the 'convoy effect'",
        "The waiting time is always minimal",
        "It is suitable for real-time systems"
      ],
      "answers": [
        "Simple and easy to understand",
        "It can lead to the 'convoy effect'"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於估計下一個CPU爆發長度，可以採用哪些方法？",
      "options": [
        "使用過去CPU爆發長度的指數平均",
        "設定 α=1 表示只考慮最後一個 burst",
        "詢問使用者",
        "使用恆定值"
      ],
      "answers": [
        "使用過去CPU爆發長度的指數平均",
        "設定 α=1 表示只考慮最後一個 burst",
        "詢問使用者"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 效應是指一個短程序被一個或多個長程序阻塞。",
      "options": [],
      "answers": [
        "convoy"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] effect occurs when a short process is blocked by one or more long processes.",
      "options": [],
      "answers": [
        "convoy"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] effect occurs when a short process is blocked by one or more long processes.(Please answer in lowercase English)\n[__2__] 效應是指一個短程序被一個或多個長程序阻塞。",
      "options": [],
      "answers": [
        "convoy"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]效應是指一個短程序被一個或多個長程序阻塞。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "convoy"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] effect occurs when a short process is blocked by one or more long processes.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "convoy"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "最短工作優先 (SJF) 排程演算法的優點是它能最小化平均 [__1__] 時間。",
      "options": [],
      "answers": [
        "waiting"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The advantage of the Shortest-Job-First (SJF) scheduling algorithm is that it minimizes the average [__1__] time.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "waiting"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "最短工作優先（SJF）排程演算法的優點是它能最小化平均[__1__]時間。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "waiting"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Which preemptive scheduling algorithm is the preemptive version of SJF?",
      "options": [],
      "answers": [
        "Shortest Remaining Time First (SRTF)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "短剩餘時間優先 (SRTF) 是 [__1__] 排程演算法的搶佔式版本。(請用小寫英文回答 字母間用 - 連接)",
      "options": [],
      "answers": [
        "shortest-job-first"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Shortest-remaining-time-first (SRTF) is the preemptive version of the [__1__] scheduling algorithm.(Please answer in lowercase English, connecting letters with hyphens)",
      "options": [],
      "answers": [
        "shortest-job-first"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "最短剩餘時間優先（SRTF）是 [__1__] 演算法的搶佔式版本。(請用英文縮寫回答 且用大寫字母)",
      "options": [],
      "answers": [
        "SJF"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Shortest-remaining-time-first (SRTF) is the preemptive version of the [__1__] algorithm.\n(Please answer using English abbreviations and uppercase letters.)",
      "options": [],
      "answers": [
        "SJF"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 排程可能導致護航效應，使其他程序都要等待一個長程序完成。（請填英文縮寫）",
      "options": [],
      "answers": [
        "FCFS"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] scheduling can lead to the convoy effect, where other processes wait for one long process to finish.",
      "options": [],
      "answers": [
        "FCFS"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 排程演算法因其簡潔而廣泛使用，但可能導致護航效應。",
      "options": [],
      "answers": [
        "first-come first-served"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 排程演算法是最佳的，因為它能為一組程序提供最小平均等待時間。",
      "options": [],
      "answers": [
        "shortest-job-first"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "迴圈排程 (RR) 演算法中，每個程序獲得一小段CPU時間的單位稱為？",
      "options": [
        "時間單位",
        "時間區塊",
        "時間片 (Time quantum)",
        "時間週期"
      ],
      "answers": [
        "時間片 (Time quantum)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the Round Robin (RR) scheduling algorithm, what is the unit of a small amount of CPU time given to each process?",
      "options": [
        "Time unit",
        "Time block",
        "Time quantum",
        "Time period"
      ],
      "answers": [
        "Time quantum"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "迴圈排程（RR）演算法中，每個程序獲得一小段CPU時間的單位稱為？\nIn the Round Robin (RR) scheduling algorithm, what is the unit of a small amount of CPU time given to each process?",
      "options": [
        "時間單位",
        "時間區塊",
        "時間片 (Time quantum)",
        "時間週期"
      ],
      "answers": [
        "時間片 (Time quantum)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Round Robin scheduling algorithm, the [__1__] determines the length of CPU time each process gets.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "time quantum"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在輪循 (Round Robin) 排程演算法中，[__1__] 決定了每個程序可以獲得的 CPU 時間長度。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "time quantum"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Round Robin (RR) algorithm, the unit of a small amount of CPU time given to each process is called a [__1__].(Please answer in lowercase English, leaving a space between each word)\n迴圈排程 (RR) 演算法中，每個程序獲得一小段CPU時間的單位稱為 [__2__]。",
      "options": [],
      "answers": [
        "time quantum"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "迴圈排程（RR）演算法中，每個程序獲得一小段CPU時間的單位稱為 [__1__] 。（請用小寫英文回答，單字間留一個空白）",
      "options": [],
      "answers": [
        "time quantum"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當迴圈排程（RR）中的時間片 (q) 非常大時，該演算法的行為會趨近於哪種排程？",
      "options": [
        "多級隊列(Multilevel queue)",
        "先到先服務 (FCFS)",
        "短工作優先 (SJF)",
        "優先權排程"
      ],
      "answers": [
        "先到先服務 (FCFS)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "When the time quantum (q) is very large relative to the context switch time, the Round Robin (RR) algorithm approaches which scheduling algorithm?",
      "options": [
        "Multilevel queue",
        "First-Come, First-Served (FCFS)",
        "Shortest-Job-First (SJF)",
        "Priority scheduling"
      ],
      "answers": [
        "First-Come, First-Served (FCFS)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "When the time quantum (q) is very large relative to the context switch time, the Round Robin (RR) algorithm's behavior approaches [__1__].(Please answer using lowercase English letters; connect related letters with a hyphen and separate unrelated letters with a space.)",
      "options": [],
      "answers": [
        "first-come first-served"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當時間片（q）相對於上下文切換時間非常大時，迴圈排程（RR）演算法的行為會趨近於 [__1__]。（請用小寫英文回答 關聯字母間用-連接 非關聯字母間用 空白）",
      "options": [],
      "answers": [
        "first-come first-served"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "When the time quantum (q) in Round Robin (RR) is very large, the algorithm's behavior approaches which scheduling type?",
      "options": [
        "First-Come, First-Served (FCFS)",
        "Shortest-Job-First (SJF)",
        "Priority scheduling",
        "Multilevel queue"
      ],
      "answers": [
        "First-Come, First-Served (FCFS)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "迴圈排程 (RR) 的性能與哪些因素相關？",
      "options": [
        "行程類型 (CPU 密集型或 I/O 密集型)",
        "上下文切換（context switch）的時間",
        "程序在就緒佇列中的數量",
        "時間片（q）的大小"
      ],
      "answers": [
        "上下文切換（context switch）的時間",
        "程序在就緒佇列中的數量",
        "時間片（q）的大小"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "The performance of Round Robin (RR) scheduling is related to which factors?",
      "options": [
        "Process type (CPU-bound or I/O-bound)",
        "Context switch time",
        "Number of processes in the ready queue",
        "Time quantum (q) size"
      ],
      "answers": [
        "Context switch time",
        "Number of processes in the ready queue",
        "Time quantum (q) size"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "迴圈排程（RR）的性能與哪些因素相關？\nThe performance of Round Robin (RR) scheduling is related to which factors?",
      "options": [
        "行程類型 (CPU 密集型或 I/O 密集型)",
        "上下文切換（context switch）的時間",
        "程序在就緒佇列中的數量",
        "時間片（q）的大小"
      ],
      "answers": [
        "上下文切換（context switch）的時間",
        "程序在就緒佇列中的數量",
        "時間片（q）的大小"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "The performance of Round Robin (RR) scheduling is related to which factors?",
      "options": [
        "The size of the time quantum (q)",
        "The time of a context switch",
        "The number of processes in the ready queue",
        "The type of process (CPU-bound or I/O-bound)"
      ],
      "answers": [
        "The size of the time quantum (q)",
        "The time of a context switch",
        "The number of processes in the ready queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "當時間片（TQ）相對於上下文切換時間非常小時，迴圈排程（RR）的缺點是什麼？",
      "options": [
        "CPU utilization will decrease",
        "周轉時間會變得非常長",
        "回應時間會變差",
        "系統額外開銷會很高"
      ],
      "answers": [
        "CPU utilization will decrease",
        "系統額外開銷會很高"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "When the time quantum (TQ) is very small relative to the context switch time, what are the disadvantages of Round Robin (RR) scheduling?",
      "options": [
        "CPU 利用率會下降",
        "Turnaround time will become extremely long",
        "Response time will worsen",
        "System overhead will be very high"
      ],
      "answers": [
        "CPU 利用率會下降",
        "System overhead will be very high"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "When the time quantum (TQ) is very small relative to the context switch time, what are the disadvantages of Round Robin (RR) scheduling?",
      "options": [
        "CPU utilization will decrease",
        "Turnaround time will become extremely long",
        "Response time will worsen",
        "System overhead will be very high"
      ],
      "answers": [
        "CPU utilization will decrease",
        "System overhead will be very high"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "When the time quantum (TQ) is very small relative to the context switch time, what are the disadvantages of Round Robin (RR) scheduling?\n當時間片（TQ）相對於上下文切換時間非常小時，迴圈排程（RR）的缺點是什麼？",
      "options": [
        "CPU utilization will decrease",
        "Turnaround time will become extremely long",
        "Response time will worsen",
        "System overhead will be very high"
      ],
      "answers": [
        "CPU utilization will decrease",
        "System overhead will be very high"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "當時間片（TQ）相對於上下文切換時間非常小時，迴圈排程（RR）的缺點是什麼？",
      "options": [
        "迴轉時間會變得分非常長",
        "系統開銷會很高",
        "CPU利用率會降低",
        "響應時間會變差"
      ],
      "answers": [
        "系統開銷會很高",
        "CPU利用率會降低"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "當時間片（TQ）相對於上下文切換時間非常小時，迴圈排程（RR）的缺點是什麼？",
      "options": [
        "CPU利用率會降低",
        "系統開銷會很高",
        "響應時間會變差",
        "迴轉時間會變得非常長"
      ],
      "answers": [
        "CPU利用率會降低",
        "系統開銷會很高"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Process Burst Time P1 20 P2 3 P3 7 Use Round Robin (RR) to schedule the above process. The following is the process of scheduling time from left to right (A to H represent the processed block H. There may be a schedule after the block, which is ignored because it is not in the question to be asked. Do not show)\nA B C D E F G H\nI J K L M N O P Q\nIf TQ = 4, what is the order of A~H? Answer format: P0->P2->P4->P6->P5->P6 Format errors do not count",
      "options": [],
      "answers": [
        "P1->P2->P3->P1->P3->P1->P1->P1"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "RR 排程：P1 的 CPU burst 為 20、P2 為 3、P3 為 7，時間片 TQ = 4。請依序填出 A～H 八個執行區段的程序；H 之後的區段不需作答。",
      "options": [],
      "answers": [
        "P1->P2->P3->P1->P3->P1->P1->P1"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "RR 排程：P1 的 CPU burst 為 20、P2 為 3、P3 為 7，時間片 TQ = 4。請依序填出 A～H 八個執行區段的程序；H 之後的區段不需作答。\nRound Robin (RR): burst times P1 = 20, P2 = 3, P3 = 7; time quantum = 4. What is the execution order for blocks A–H? Ignore blocks after H. Answer format: P0->P2->P4 (no spaces).",
      "options": [],
      "answers": [
        "P1->P2->P3->P1->P3->P1->P1->P1"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 Round Robin（RR）排程中，分配給每個程序的一小段 CPU 時間稱為 [__1__]。",
      "options": [],
      "answers": [
        "time quantum"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Round Robin (RR) algorithm, the unit of a small amount of CPU time given to each process is called a [__1__].",
      "options": [],
      "answers": [
        "time quantum"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Round Robin (RR) algorithm, the unit of a small amount of CPU time given to each process is called a [__1__] .(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "time quantum"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "迴圈排程（RR）演算法中，每個程序獲得一小段CPU時間的單位稱為[__1__]。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "time quantum"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當 Round Robin（RR）的時間片相較於上下文切換時間非常大時，其行為會趨近於 [__1__]。",
      "options": [],
      "answers": [
        "first-come first-served"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "When the Round Robin (RR) time quantum is very large relative to context-switch time, its behavior approaches [__1__].",
      "options": [],
      "answers": [
        "first-come first-served"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 Round Robin 排程中，[__1__] 決定每個程序可以獲得的 CPU 時間長度。",
      "options": [],
      "answers": [
        "time quantum"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Round Robin scheduling algorithm, the [__1__] determines the length of CPU time each process gets.",
      "options": [],
      "answers": [
        "time quantum"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在優先權排程中，什麼問題可能導致低優先權程序永遠無法執行？",
      "options": [
        "護航效應",
        "活鎖",
        "飢餓（Starvation）",
        "死鎖（Deadlock）"
      ],
      "answers": [
        "飢餓（Starvation）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In priority scheduling, what problem may cause low-priority processes to never execute?",
      "options": [
        "Convoy effect",
        "Livelock",
        "Starvation",
        "Deadlock"
      ],
      "answers": [
        "Starvation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "優先權排程可能會導致 [__1__]，即低優先權程序永遠無法執行。",
      "options": [],
      "answers": [
        "starvation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Priority scheduling can lead to [__1__], where low-priority processes may never run.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "starvation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "優先權排程可能會導致[__1__]，即低優先權程序永遠無法執行。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "starvation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In priority scheduling, what problem can cause low-priority processes to never execute?",
      "options": [
        "死鎖 (Deadlock)",
        "護航效應",
        "飢餓 (Starvation)",
        "活鎖"
      ],
      "answers": [
        "飢餓 (Starvation)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In priority scheduling, what problem can cause low-priority processes to never execute?",
      "options": [
        "Starvation",
        "Deadlock",
        "Convoy effect",
        "Livelock"
      ],
      "answers": [
        "Starvation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在優先權排程中，解決「飢餓」問題的方法是什麼？",
      "options": [
        "增加時間量",
        "將所有優先權設定為相同",
        "老化 (Aging)",
        "使用迴圈排程"
      ],
      "answers": [
        "老化 (Aging)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In priority scheduling, what is the solution to the problem of 'starvation'?",
      "options": [
        "Increasing the time quantum",
        "Setting all priorities to the same value",
        "Aging",
        "Using round-robin scheduling"
      ],
      "answers": [
        "Aging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在優先權排程中，解決「飢餓」問題的方法是什麼？\nIn priority scheduling, what is the solution to the problem of 'starvation'?",
      "options": [
        "增加時間量",
        "將所有優先權設定為相同",
        "老化 (Aging)",
        "使用迴圈排程"
      ],
      "answers": [
        "老化 (Aging)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In priority scheduling, the solution to the \"starvation\" problem where a low-priority process might never execute is [__1__].(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "aging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在優先權排程中，解決低優先權程序可能永遠無法執行的「飢餓」問題的方法是[__1__]。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "aging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在多層級佇列（Multilevel Queue）排程中，下列哪一項敘述是正確的？",
      "options": [
        "程序可以在佇列之間移動",
        "所有佇列都使用相同的排程演算法",
        "前景佇列通常使用迴圈排程",
        "背景佇列的優先權始終高於前景佇列"
      ],
      "answers": [
        "前景佇列通常使用迴圈排程"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Multilevel Queue scheduling, which of the following statements is correct?",
      "options": [
        "The foreground queue typically uses Round Robin scheduling",
        "A process can move between the queues",
        "The background queue always has a higher priority than the foreground queue",
        "All queues use the same scheduling algorithm"
      ],
      "answers": [
        "The foreground queue typically uses Round Robin scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Multilevel Queue scheduling, which of the following statements is correct?",
      "options": [
        "Processes can move between queues",
        "All queues use the same scheduling algorithm",
        "The background queue always has higher priority than the foreground queue",
        "The foreground queue typically uses Round Robin scheduling"
      ],
      "answers": [
        "The foreground queue typically uses Round Robin scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在多層級回饋佇列 (Multilevel Feedback Queue) 排程中，老化 (aging) 是如何實現的？",
      "options": [
        "透過讓程序在佇列之間移動",
        "透過增加等待時間",
        "透過減少程序的佇列數量",
        "透過為每個行程分配固定的時間量"
      ],
      "answers": [
        "透過讓程序在佇列之間移動"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在多層級回饋佇列 (Multilevel Feedback Queue) 排程中，老化 (aging) 是如何實現的？",
      "options": [
        "通過讓程序在佇列之間移動",
        "通過減少程序的佇列數量",
        "透過為每個行程分配固定的時間量",
        "通過增加等待時間"
      ],
      "answers": [
        "通過讓程序在佇列之間移動"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "優先權排程的優缺點包含哪些？",
      "options": [
        "優先權較高的程序會先執行",
        "可能導致飢餓問題",
        "解決飢餓問題的方法是老化",
        "最短作業優先 (SJF) 是優先權排程的特殊情況"
      ],
      "answers": [
        "優先權較高的程序會先執行",
        "可能導致飢餓問題",
        "解決飢餓問題的方法是老化",
        "最短作業優先 (SJF) 是優先權排程的特殊情況"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the pros and cons of priority scheduling?",
      "options": [
        "Higher-priority processes will execute first",
        "The solution to starvation is aging",
        "SJF is a special case of priority scheduling",
        "It can lead to the starvation problem"
      ],
      "answers": [
        "Higher-priority processes will execute first",
        "The solution to starvation is aging",
        "SJF is a special case of priority scheduling",
        "It can lead to the starvation problem"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following scheduling algorithms can lead to starvation?",
      "options": [
        "Priority scheduling",
        "Shortest-Job-First (SJF)",
        "First-Come, First-Served (FCFS)",
        "Round Robin (RR)"
      ],
      "answers": [
        "Priority scheduling",
        "Shortest-Job-First (SJF)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些排程演算法可以導致飢餓？",
      "options": [
        "迴圈排程（RR）",
        "先到先服務（FCFS）",
        "最短工作優先（SJF）",
        "優先權排程"
      ],
      "answers": [
        "最短工作優先（SJF）",
        "優先權排程"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "多層級佇列（Multilevel Queue）排程的特性包含哪些？",
      "options": [
        "每個佇列可以有自己的排程演算法",
        "可能導致低優先權隊列的飢餓問題",
        "程序通常永久地固定在一個佇列中",
        "就緒佇列被劃分為獨立的佇列"
      ],
      "answers": [
        "每個佇列可以有自己的排程演算法",
        "可能導致低優先權隊列的飢餓問題",
        "程序通常永久地固定在一個佇列中",
        "就緒佇列被劃分為獨立的佇列"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of Multilevel Queue scheduling?",
      "options": [
        "Each queue can have its own scheduling algorithm",
        "May cause starvation of lower-priority queues",
        "Processes are usually permanently assigned to one queue",
        "The ready queue is partitioned into separate queues"
      ],
      "answers": [
        "Each queue can have its own scheduling algorithm",
        "May cause starvation of lower-priority queues",
        "Processes are usually permanently assigned to one queue",
        "The ready queue is partitioned into separate queues"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "多層級佇列（Multilevel Queue）排程的特性包含哪些？\nWhat are the characteristics of Multilevel Queue scheduling?",
      "options": [
        "每個佇列可以有自己的排程演算法",
        "可能導致低優先權隊列的飢餓問題",
        "程序通常永久地固定在一個佇列中",
        "就緒佇列被劃分為獨立的佇列"
      ],
      "answers": [
        "每個佇列可以有自己的排程演算法",
        "可能導致低優先權隊列的飢餓問題",
        "程序通常永久地固定在一個佇列中",
        "就緒佇列被劃分為獨立的佇列"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of Multilevel Queue scheduling?",
      "options": [
        "A process is typically permanently in a given queue",
        "Each queue can have its own scheduling algorithm",
        "It can lead to the starvation problem for lower-priority queues",
        "The ready queue is partitioned into separate queues"
      ],
      "answers": [
        "A process is typically permanently in a given queue",
        "Each queue can have its own scheduling algorithm",
        "It can lead to the starvation problem for lower-priority queues",
        "The ready queue is partitioned into separate queues"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "多層級回饋佇列 (Multilevel Feedback Queue) 排程的定義參數包含哪些？",
      "options": [
        "行列的數量",
        "升級和降級程序的方法",
        "每個行列的排程演算法",
        "用於確定行程進入哪個行列的方法"
      ],
      "answers": [
        "行列的數量",
        "升級和降級程序的方法",
        "每個行列的排程演算法",
        "用於確定行程進入哪個行列的方法"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the defining parameters of a Multilevel Feedback Queue scheduler?",
      "options": [
        "Number of queues",
        "Methods for upgrading and downgrading processes",
        "Scheduling algorithm for each queue",
        "Method used to determine which queue a process enters"
      ],
      "answers": [
        "Number of queues",
        "Methods for upgrading and downgrading processes",
        "Scheduling algorithm for each queue",
        "Method used to determine which queue a process enters"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "多層級回饋佇列（Multilevel Feedback Queue）排程的定義參數包含哪些？\nWhat are the defining parameters of a Multilevel Feedback Queue scheduler?",
      "options": [
        "用於確定行程進入哪個佇列的方法",
        "佇列的數量",
        "每個佇列的排程演算法",
        "升級和降級程序的方法"
      ],
      "answers": [
        "用於確定行程進入哪個佇列的方法",
        "佇列的數量",
        "每個佇列的排程演算法",
        "升級和降級程序的方法"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the defining parameters of a Multilevel Feedback Queue scheduler?",
      "options": [
        "The method used to determine which queue a process will enter",
        "The number of queues",
        "The scheduling algorithm for each queue",
        "The method used to upgrade and demote a process"
      ],
      "answers": [
        "The method used to determine which queue a process will enter",
        "The number of queues",
        "The scheduling algorithm for each queue",
        "The method used to upgrade and demote a process"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 [__1__] 佇列排程中，就緒佇列被劃分為多個獨立的佇列，且程序通常永久地固定在一個佇列中。",
      "options": [],
      "answers": [
        "multilevel queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In a [__1__] scheduling, the ready queue is partitioned into several separate queues, and a process is typically permanently in a given queue.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "multilevel queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在[__1__]佇列排程中，就緒佇列被劃分為多個獨立的佇列，且程序通常永久地固定在一個佇列中。(請用小寫英文回答 字母間用空白)",
      "options": [],
      "answers": [
        "multilevel queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 允許程序根據其服務的時間長短在不同佇列之間移動。",
      "options": [],
      "answers": [
        "multilevel feedback queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] allows processes to move between different queues based on the length of time for which they have been serviced.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "multilevel feedback queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]允許程序根據其服務的時間長短在不同佇列之間移動。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "multilevel feedback queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In a [__1__] scheduling, a process can move between the various queues, which helps to implement aging.",
      "options": [],
      "answers": [
        "multilevel feedback queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 [__1__] 排程中，程序可以在不同的佇列之間移動，這有助於實現老化。",
      "options": [],
      "answers": [
        "multilevel feedback queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In a [__1__] scheduling, a process can move between the various queues, which helps to implement aging.(Please answer in lowercase English, leaving a space between each word)\n在 [__2__] 排程中，程序可以在不同的佇列之間移動，這有助於實現老化。",
      "options": [],
      "answers": [
        "multilevel feedback queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "優先權排程可能導致 [__1__]，使低優先權程序一直無法執行。",
      "options": [],
      "answers": [
        "starvation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Priority scheduling can lead to [__1__], where low-priority processes may never run.",
      "options": [],
      "answers": [
        "starvation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 [__1__] 排程中，程序可在不同佇列間移動，這有助於實現老化（aging）。",
      "options": [],
      "answers": [
        "multilevel feedback queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In a [__1__] scheduling, a process can move between the various queues, which helps to implement aging.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "multilevel feedback queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 [__1__] 排程中，程序可以在不同的佇列之間移動，這有助於實現老化。（請用小寫英文回答 字母間留一個空白）",
      "options": [],
      "answers": [
        "multilevel feedback queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在優先權排程中，解決「飢餓」問題的方法是什麼？",
      "options": [],
      "answers": [
        "aging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In priority scheduling, the solution to the \"starvation\" problem is [__1__].",
      "options": [],
      "answers": [
        "aging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在多處理器系統中，哪種方法僅有一個處理器負責存取系統資料結構？",
      "options": [
        "對稱多處理（SMP）",
        "非對稱多處理",
        "負載平衡",
        "處理器親和性(Processor affinity)"
      ],
      "answers": [
        "非對稱多處理"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a multiprocessor system, which approach involves only one processor accessing the system data structures?",
      "options": [
        "Asymmetric multiprocessing",
        "Load balancing",
        "Symmetric multiprocessing (SMP)",
        "Processor affinity"
      ],
      "answers": [
        "Asymmetric multiprocessing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a symmetric multiprocessing (SMP) system where each processor is self-scheduling, what is this scheduling method?",
      "options": [
        "Push migration",
        "Pull migration",
        "None of answer",
        "Load balancing"
      ],
      "answers": [
        "None of answer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在對稱多處理（SMP）系統中，每個處理器都自我排程，這是哪種排程方法？",
      "options": [
        "拉取式遷移 (Pull migration)",
        "推動式遷移 (Push migration)",
        "都不是",
        "負載平衡"
      ],
      "answers": [
        "都不是"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在多核心處理器中，利用記憶體停頓時間來推進另一個執行緒的技術是什麼？",
      "options": [
        "核心親和性",
        "搶佔式調度",
        "負載平衡",
        "多執行緒多核心系統"
      ],
      "answers": [
        "多執行緒多核心系統"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In multicore processors, what technique takes advantage of memory stall to make progress on another thread?",
      "options": [
        "Core affinity",
        "Load balancing",
        "Preemptive scheduling",
        "Multithreaded multicore system"
      ],
      "answers": [
        "Multithreaded multicore system"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在多處理器系統中，下列哪些排程方法屬於負荷平衡？",
      "options": [
        "處理器親和性 (Processor affinity)",
        "拉取式遷移 (Pull migration)",
        "對稱多處理 (SMP)",
        "推動式遷移 (Push migration)"
      ],
      "answers": [
        "拉取式遷移 (Pull migration)",
        "推動式遷移 (Push migration)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In a multiprocessor system, which of the following scheduling methods are part of load balancing?",
      "options": [
        "Processor affinity",
        "Pull migration",
        "Symmetric multiprocessing (SMP)",
        "Push migration"
      ],
      "answers": [
        "Pull migration",
        "Push migration"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在多處理器系統中，下列哪些排程方法屬於負載平衡？\nIn a multiprocessor system, which of the following scheduling methods are part of load balancing?",
      "options": [
        "處理器親和性 (Processor affinity)",
        "拉取式遷移 (Pull migration)",
        "對稱多處理 (SMP)",
        "推動式遷移 (Push migration)"
      ],
      "answers": [
        "拉取式遷移 (Pull migration)",
        "推動式遷移 (Push migration)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "多核心處理器的優點是什麼？",
      "options": [
        "更快",
        "可以利用記憶體停頓來進行多執行緒",
        "消耗更少電力",
        "每個核心都有自己的專用內存"
      ],
      "answers": [
        "更快",
        "可以利用記憶體停頓來進行多執行緒",
        "消耗更少電力"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the advantages of multicore processors?",
      "options": [
        "They are faster",
        "They consume less power",
        "They can leverage memory stalls for multithreading",
        "Each core has its own dedicated memory"
      ],
      "answers": [
        "They are faster",
        "They consume less power",
        "They can leverage memory stalls for multithreading"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在對稱多處理 (SMP) 中，每個處理器都 [__1__] 地進行排程。",
      "options": [],
      "answers": [
        "independent"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In Symmetric Multiprocessing (SMP), each processor [__1__] schedules itself.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "independent"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在對稱多處理（SMP）中，每個處理器都[__1__]地進行排程。(請用小寫英文回答)\nIn Symmetric Multiprocessing (SMP), each processor [__1__] schedules itself.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "independent"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在對稱多處理（SMP）中，每個處理器都[__1__]地進行排程。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "independent"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "CPU [__1__] 是指將一個程序保持在同一處理器上執行的傾向。",
      "options": [],
      "answers": [
        "affinity"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "CPU [__1__] is the tendency of a process to run on the same processor.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "affinity"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "CPU[__1__]是指將一個程序保持在同一處理器上執行的傾向。(請用小寫英文回答)\nCPU [__1__] is the tendency of a process to run on the same processor.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "affinity"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "CPU[__1__]是指將一個程序保持在同一處理器上執行的傾向。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "affinity"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在對稱多處理（SMP）系統中，[__1__]是一種週期性任務，檢查每個處理器的負載，並將任務從過載的CPU推送到其他CPU。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "push migration"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In a symmetric multiprocessing (SMP) system, [__1__] is a periodic task that checks the load on each processor and pushes tasks from overloaded CPUs to other CPUs.",
      "options": [],
      "answers": [
        "push migration"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In a symmetric multiprocessing (SMP) system, [__1__] is a periodic task that checks the load on each processor and pushes tasks from overloaded CPUs to other CPUs.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "push migration"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在多處理器排程中，[__1__] 是指只有一個處理器存取系統資料結構，從而避免了資料共享的需求。",
      "options": [],
      "answers": [
        "asymmetric multiprocessing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In multiple-processor scheduling, [__1__] is where only one processor accesses the system data structures, alleviating the need for data sharing.",
      "options": [],
      "answers": [
        "asymmetric multiprocessing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在多處理器排程中，[__1__] 是指只有一個處理器存取系統資料結構，從而避免了資料共享的需求。\nIn multiple-processor scheduling, [__2__] is where only one processor accesses the system data structures, alleviating the need for data sharing.",
      "options": [],
      "answers": [
        "asymmetric multiprocessing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is a key characteristic of hard real-time systems?",
      "options": [
        "A task must be serviced by its deadline",
        "They do not guarantee scheduling time",
        "They provide guarantees for scheduling",
        "A task can be interrupted"
      ],
      "answers": [
        "A task must be serviced by its deadline"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Hard real-time systems require a task to be serviced by its [__1__].",
      "options": [],
      "answers": [
        "deadline"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "硬即時系統服務完成與什麼有關？",
      "options": [],
      "answers": [
        "deadline"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Hard real-time systems require a task to be serviced by its [__1__].\n硬即時系統服務完成與什麼有關？",
      "options": [],
      "answers": [
        "deadline"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "硬即時系統（Hard real-time systems）要求任務必須在 [__1__] 內完成。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "deadline"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "硬即時系統(hard realtime syste,)的排程必須保證在 [__1__] 時間內完成任務。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "deadline"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "從中斷到達的時間到服務該中斷的函式(ISR)開始執行的時間，這段時間被稱為？",
      "options": [
        "分派延遲",
        "等待時間",
        "中斷延遲",
        "回應時間"
      ],
      "answers": [
        "中斷延遲"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The time from the arrival of an interrupt to the start of the routine that services the interrupt is called?",
      "options": [
        "Dispatch latency",
        "Waiting time",
        "Interrupt latency",
        "Response time"
      ],
      "answers": [
        "Interrupt latency"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "從中斷到達的時間到服務該中斷的函式(ISR)開始執行的時間，這段時間被稱為？\nThe time from the arrival of an interrupt to the start of the routine that services the interrupt is called?",
      "options": [
        "分派延遲",
        "等待時間",
        "中斷延遲",
        "回應時間"
      ],
      "answers": [
        "中斷延遲"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 POSIX 即時排程中，SCHED_FIFO 的特點是什麼？",
      "options": [
        "沒有時間分片",
        "提供時間分片",
        "僅限於單核心系統",
        "提供優先提升"
      ],
      "answers": [
        "沒有時間分片"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is a characteristic of SCHED_FIFO in POSIX real-time scheduling?",
      "options": [
        "There is no time-slicing",
        "It provides time-slicing",
        "It is limited to single-core systems",
        "It provides priority boosting"
      ],
      "answers": [
        "There is no time-slicing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In POSIX real-time scheduling, which scheduling policy is similar to SCHED_FIFO but includes time-slicing for threads of equal priority?",
      "options": [
        "SCHED_OTHER",
        "SCHED_REALTIME",
        "SCHED_BATCH",
        "SCHED_RR"
      ],
      "answers": [
        "SCHED_RR"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在POSIX即時排程中，哪種排程策略與SCHED_FIFO相似，但對相同優先權的執行緒有時間分片？",
      "options": [
        "SCHED_REALTIME",
        "SCHED_BATCH",
        "SCHED_OTHER",
        "SCHED_RR"
      ],
      "answers": [
        "SCHED_RR"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "最早截止時間優先排程 (Earliest Deadline First Scheduling) 的特性是什麼？",
      "options": [
        "是一種靜態優先權演算法",
        "是一種動態優先權演算法",
        "截止時間越晚的優先權越低",
        "截止時間越早的優先權越高"
      ],
      "answers": [
        "是一種動態優先權演算法",
        "截止時間越晚的優先權越低",
        "截止時間越早的優先權越高"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of Earliest Deadline First (EDF) Scheduling?",
      "options": [
        "A static-priority algorithm",
        "A dynamic-priority algorithm",
        "The later the deadline, the lower the priority",
        "The earlier the deadline, the higher the priority"
      ],
      "answers": [
        "A dynamic-priority algorithm",
        "The later the deadline, the lower the priority",
        "The earlier the deadline, the higher the priority"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of Earliest Deadline First (EDF) Scheduling?",
      "options": [
        "The earlier the deadline, the higher the priority",
        "The later the deadline, the lower the priority",
        "It is a dynamic priority algorithm",
        "It is a static priority algorithm"
      ],
      "answers": [
        "The earlier the deadline, the higher the priority",
        "The later the deadline, the lower the priority",
        "It is a dynamic priority algorithm"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following statements about real-time scheduling are correct?",
      "options": [
        "The rate of a periodic task is the inverse of its period",
        "SCHED_FIFO performs time-slicing for threads of equal priority",
        "Hard real-time systems must provide the ability to meet deadlines",
        "The scheduler must support preemptive, priority-based scheduling"
      ],
      "answers": [
        "The rate of a periodic task is the inverse of its period",
        "Hard real-time systems must provide the ability to meet deadlines",
        "The scheduler must support preemptive, priority-based scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些關於即時排程的敘述是正確的？",
      "options": [
        "週期性任務的速率是其週期的倒數",
        "硬即時系統必須提供滿足截止日期的能力",
        "排程器必須支援搶佔式、基於優先權的排程",
        "SCHED_FIFO 對相同優先權的執行緒進行時間片分配"
      ],
      "answers": [
        "週期性任務的速率是其週期的倒數",
        "硬即時系統必須提供滿足截止日期的能力",
        "排程器必須支援搶佔式、基於優先權的排程"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "即時CPU排程面臨哪些挑戰？",
      "options": [
        "分派延遲會影響效能",
        "中斷延遲會影響效能",
        "硬即時系統的任務必須在截止時間內完成",
        "軟即時系統不保證每項任務都準時完成"
      ],
      "answers": [
        "分派延遲會影響效能",
        "中斷延遲會影響效能",
        "硬即時系統的任務必須在截止時間內完成",
        "軟即時系統不保證每項任務都準時完成"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What challenges does real-time CPU scheduling face?",
      "options": [
        "Dispatch latency can affect performance",
        "Interrupt latency can affect performance",
        "Tasks in hard real-time systems must be completed within their deadline",
        "Soft real-time systems have no scheduling guarantee"
      ],
      "answers": [
        "Dispatch latency can affect performance",
        "Interrupt latency can affect performance",
        "Tasks in hard real-time systems must be completed within their deadline",
        "Soft real-time systems have no scheduling guarantee"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What challenges does real-time CPU scheduling face?\n即時CPU排程面臨哪些挑戰？",
      "options": [
        "Dispatch latency can affect performance",
        "Interrupt latency can affect performance",
        "Tasks in hard real-time systems must be completed within their deadline",
        "Soft real-time systems have no scheduling guarantee"
      ],
      "answers": [
        "Dispatch latency can affect performance",
        "Interrupt latency can affect performance",
        "Tasks in hard real-time systems must be completed within their deadline",
        "Soft real-time systems have no scheduling guarantee"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "即時CPU排程面臨哪些挑戰？",
      "options": [
        "硬即時系統的任務必須在截止時間內完成",
        "中斷延遲會影響性能",
        "配置(Dispatch)延遲會影響效能",
        "軟體實時系統沒有排程保證"
      ],
      "answers": [
        "硬即時系統的任務必須在截止時間內完成",
        "中斷延遲會影響性能",
        "配置(Dispatch)延遲會影響效能",
        "軟體實時系統沒有排程保證"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "即時CPU排程面臨哪些挑戰？",
      "options": [
        "硬即時系統的任務必須在截止時間內完成",
        "中斷延遲會影響性能",
        "軟體即時系統沒有排程保證",
        "配置(Dispatch)延遲會影響效能"
      ],
      "answers": [
        "硬即時系統的任務必須在截止時間內完成",
        "中斷延遲會影響性能",
        "軟體即時系統沒有排程保證",
        "配置(Dispatch)延遲會影響效能"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "POSIX即時排程標準中定義了哪些排程類別？",
      "options": [
        "SCHED_OTHER",
        "SCHED_FIFO",
        "SCHED_RR",
        "SCHED_NORMAL"
      ],
      "answers": [
        "SCHED_FIFO",
        "SCHED_RR"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which scheduling classes are defined in the POSIX real-time scheduling standard?",
      "options": [
        "SCHED_OTHER",
        "SCHED_FIFO",
        "SCHED_RR",
        "SCHED_NORMAL"
      ],
      "answers": [
        "SCHED_FIFO",
        "SCHED_RR"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of Rate Monotonic Scheduling?",
      "options": [
        "根據週期的倒數來分配優先權",
        "週期越長的任務優先權越低",
        "週期越短的任務優先權越高",
        "僅適用於硬即時系統"
      ],
      "answers": [
        "根據週期的倒數來分配優先權",
        "週期越長的任務優先權越低",
        "週期越短的任務優先權越高"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Rate Monotonic Scheduling 關於週期與優先權的關係？",
      "options": [
        "Priority is assigned based on the inverse of the period",
        "Tasks with longer periods have lower priority",
        "Tasks with shorter periods have higher priority",
        "It is only suitable for hard real-time systems"
      ],
      "answers": [
        "Priority is assigned based on the inverse of the period",
        "Tasks with longer periods have lower priority",
        "Tasks with shorter periods have higher priority"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of Rate Monotonic Scheduling?",
      "options": [
        "Priority is assigned based on the inverse of the period",
        "Tasks with longer periods have lower priority",
        "Tasks with shorter periods have higher priority",
        "It is only suitable for hard real-time systems"
      ],
      "answers": [
        "Priority is assigned based on the inverse of the period",
        "Tasks with longer periods have lower priority",
        "Tasks with shorter periods have higher priority"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of Rate Monotonic Scheduling?\nRate Monotonic Scheduling 關於週期與優先權的關係？",
      "options": [
        "Priority is assigned based on the inverse of the period",
        "Tasks with longer periods have lower priority",
        "Tasks with shorter periods have higher priority",
        "It is only suitable for hard real-time systems"
      ],
      "answers": [
        "Priority is assigned based on the inverse of the period",
        "Tasks with longer periods have lower priority",
        "Tasks with shorter periods have higher priority"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "速率單調排程（Rate Monotonic Scheduling）的特性是什麼？",
      "options": [
        "根據週期的倒數來分配優先權",
        "週期越短的任務優先權越高",
        "週期越長的任務優先權越低",
        "僅適用於硬即時系統"
      ],
      "answers": [
        "根據週期的倒數來分配優先權",
        "週期越短的任務優先權越高",
        "週期越長的任務優先權越低"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 排程是根據週期的倒數來分配優先權的演算法。",
      "options": [],
      "answers": [
        "rate monotonic scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a scheduling algorithm where a priority is assigned based on the inverse of its period.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "rate monotonic scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]排程是根據週期的倒數來分配優先權的演算法。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "rate monotonic scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The POSIX.1b standard defines two scheduling classes for real-time threads: SCHED_FIFO and [__1__].",
      "options": [],
      "answers": [
        "sched_rr"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "POSIX.1b標準定義了兩種即時排程類別：SCHED_FIFO和 [__1__]。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "sched_rr"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The POSIX.1b standard defines two scheduling classes for real-time threads: SCHED_FIFO and [__1__].(Please answer in lowercase English)\nPOSIX.1b標準定義了兩種即時排程類別：SCHED_FIFO和 [__2__]。",
      "options": [],
      "answers": [
        "sched_rr"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The POSIX.1b standard defines two scheduling classes for real-time threads: SCHED_FIFO and [__1__].(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "sched_rr"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是根據截止時間分配優先權的演算法：截止時間越早，優先權越高。",
      "options": [],
      "answers": [
        "earliest deadline first scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a scheduling algorithm where priorities are assigned according to deadlines: the earlier the deadline, the higher the priority.",
      "options": [],
      "answers": [
        "earliest deadline first scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a scheduling algorithm where priorities are assigned according to deadlines: the earlier the deadline, the higher the priority.\n[__2__] 是根據截止時間分配優先權的演算法：截止時間越早，優先權越高。",
      "options": [],
      "answers": [
        "earliest deadline first scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是根據截止時間分配優先權的演算法：截止時間越早，優先權越高。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "earliest deadline first scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a scheduling algorithm where priorities are assigned according to deadlines: the earlier the deadline, the higher the priority.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "earliest deadline first scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] scheduling algorithm in real-time scheduling assigns priorities based on the expiration time of the data.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "earliest deadline first"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "即時排程中的[__1__]排程演算法 其的優先順序是根據資料的到期時間。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "earliest deadline first"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "硬即時系統要求每個任務都必須在其 [__1__] 前完成。",
      "options": [],
      "answers": [
        "deadline"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Hard real-time systems require a task to be serviced by its [__1__].(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "deadline"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "硬即時系統的排程必須保證任務在 [__1__] 前完成。",
      "options": [],
      "answers": [
        "deadline"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Hard real-time scheduling must guarantee that each task is completed before its [__1__].",
      "options": [],
      "answers": [
        "deadline"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "即時排程中的[__1__]排程演算法，會依任務截止時間分配優先權。",
      "options": [],
      "answers": [
        "earliest deadline first"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] scheduling algorithm assigns priorities according to task deadlines in real-time scheduling.",
      "options": [],
      "answers": [
        "earliest deadline first"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "After Linux kernel version 2.6.23, what is the main scheduling algorithm?",
      "options": [
        "O(1) scheduler",
        "Completely Fair Scheduler (CFS)",
        "Priority scheduler",
        "Standard UNIX scheduler"
      ],
      "answers": [
        "Completely Fair Scheduler (CFS)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在Linux核心版本2.6.23之後，主要的排程器演算法是什麼？",
      "options": [
        "標準UNIX排程器",
        "完全公平排程器 (CFS)",
        "優先權排程器",
        "O(1)排程器"
      ],
      "answers": [
        "完全公平排程器 (CFS)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在Windows排程中，哪個優先權類別的程序不能被提升優先權？",
      "options": [
        "HIGH_PRIORITY_CLASS",
        "REALTIME_PRIORITY_CLASS",
        "IDLE_PRIORITY_CLASS",
        "NORMAL_PRIORITY_CLASS"
      ],
      "answers": [
        "REALTIME_PRIORITY_CLASS"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the Windows system, threads in the ________ priority class cannot have their priority boosted.",
      "options": [
        "HIGH_PRIORITY_CLASS",
        "REALTIME_PRIORITY_CLASS",
        "IDLE_PRIORITY_CLASS",
        "NORMAL_PRIORITY_CLASS"
      ],
      "answers": [
        "REALTIME_PRIORITY_CLASS"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Windows system, threads in the [__1__] priority class cannot have their priority boosted.",
      "options": [],
      "answers": [
        "realtime_priority_class"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在Windows系統中，[__1__] 優先權類別的執行緒無法被提升優先權。(請用小寫英文回答 字母間用_連接)",
      "options": [],
      "answers": [
        "realtime_priority_class"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Windows system, threads in the [__1__] priority class cannot have their priority boosted.(Please answer in lowercase English, connecting letters with underscores)\n在Windows系統中，[__1__] 優先權類別的執行緒無法被提升優先權。(請用小寫英文回答 字母間用_連接)",
      "options": [],
      "answers": [
        "realtime_priority_class"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Windows system, threads in the [__1__] priority class cannot have their priority boosted.(Please answer in lowercase English, connecting letters with underscores)",
      "options": [],
      "answers": [
        "realtime_priority_class"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Windows scheduling, which priority class of processes cannot have its priority boosted?",
      "options": [
        "IDLE_PRIORITY_CLASS",
        "REALTIME_PRIORITY_CLASS",
        "NORMAL_PRIORITY_CLASS",
        "HIGH_PRIORITY_CLASS"
      ],
      "answers": [
        "REALTIME_PRIORITY_CLASS"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Windows 排程中，哪個功能允許應用程式獨立於核心來創建和管理執行緒？",
      "options": [
        "使用者模式排程 (UMS)",
        "多層級行列",
        "處理器親和性",
        "完全公平排程器"
      ],
      "answers": [
        "使用者模式排程 (UMS)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Windows scheduling, what feature allows applications to create and manage threads independently of the kernel?",
      "options": [
        "User-mode scheduling (UMS)",
        "Multilevel queue",
        "Processor affinity",
        "Completely Fair Scheduler"
      ],
      "answers": [
        "User-mode scheduling (UMS)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Windows scheduling, what feature allows applications to create and manage threads independently of the kernel?\n在Windows排程中，哪個功能允許應用程式獨立於核心來創建和管理執行緒？",
      "options": [
        "User-mode scheduling (UMS)",
        "Multilevel queue",
        "Processor affinity",
        "Completely Fair Scheduler"
      ],
      "answers": [
        "User-mode scheduling (UMS)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是 Windows 7 中引入的一項功能，允許應用程式獨立於核心來創建和管理執行緒。",
      "options": [],
      "answers": [
        "user mode scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a feature introduced in Windows 7 that allows applications to create and manage threads independently of the kernel.",
      "options": [],
      "answers": [
        "user mode scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是 Windows 7 中引入的一項功能，允許應用程式獨立於核心來創建和管理執行緒。(請用小寫英文回答 字母間留一個空白)\n[__2__] is a feature introduced in Windows 7 that allows applications to create and manage threads independently of the kernel.",
      "options": [],
      "answers": [
        "user mode scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是 Windows 7 中引入的一項功能，允許應用程式獨立於核心來創建和管理執行緒。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "user mode scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a feature introduced in Windows 7 that allows applications to create and manage threads independently of the kernel.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "user mode scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在Windows排程中，哪個功能允許應用程式獨立於核心來創建和管理執行緒？",
      "options": [
        "處理器親和性",
        "多層級佇列",
        "完全公平排程器",
        "使用者模式排程 (UMS)"
      ],
      "answers": [
        "使用者模式排程 (UMS)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在Solaris作業系統中，預設的排程類別是什麼？",
      "options": [
        "系統(System)",
        "即時 (Real Time)",
        "互動式 (Interactive)",
        "時程共享 (Time Sharing)"
      ],
      "answers": [
        "時程共享 (Time Sharing)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the Solaris operating system, what is the default scheduling class?",
      "options": [
        "System",
        "Real Time",
        "Interactive",
        "Time Sharing"
      ],
      "answers": [
        "Time Sharing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在Solaris作業系統中，預設的排程類別是什麼？\nIn the Solaris operating system, what is the default scheduling class?",
      "options": [
        "系統(System)",
        "即時 (Real Time)",
        "互動式 (Interactive)",
        "時程共享 (Time Sharing)"
      ],
      "answers": [
        "時程共享 (Time Sharing)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在Solaris排程中，當多個執行緒具有相同的最高優先權時，排程器會如何處理？",
      "options": [
        "採用搶佔式排程",
        "採用迴圈排程",
        "根據執行緒創建時間進行選擇",
        "隨機選擇一個"
      ],
      "answers": [
        "採用迴圈排程"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Solaris scheduling, how does the scheduler handle multiple threads with the same highest priority?",
      "options": [
        "It uses Round Robin scheduling",
        "It uses preemptive scheduling",
        "It selects one randomly",
        "It selects based on their creation time"
      ],
      "answers": [
        "It uses Round Robin scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在Windows系統中，當一個執行緒的時限（quantum）用完後，它的優先權會如何？",
      "options": [
        "提升",
        "降低",
        "隨機變化",
        "保持不變"
      ],
      "answers": [
        "降低"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the Windows system, what happens to a thread's priority when its quantum expires?",
      "options": [
        "It is boosted",
        "It is lowered",
        "It changes randomly",
        "It remains unchanged"
      ],
      "answers": [
        "It is lowered"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在Windows系統中，當一個執行緒的時限（quantum）用完後，它的優先權會如何？\nIn the Windows system, what happens to a thread's priority when its quantum expires?",
      "options": [
        "提升",
        "降低",
        "隨機變化",
        "保持不變"
      ],
      "answers": [
        "降低"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "完全公平排程器（CFS）有哪些特性？",
      "options": [
        "維護一個每任務的虛擬運行時間 (vruntime)",
        "選擇虛擬運行時間最短的任務運行",
        "優先權基於nice值",
        "基於固定的時間片分配"
      ],
      "answers": [
        "維護一個每任務的虛擬運行時間 (vruntime)",
        "選擇虛擬運行時間最短的任務運行",
        "優先權基於nice值"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of the Completely Fair Scheduler (CFS)?",
      "options": [
        "Maintains a per-task virtual runtime (vruntime)",
        "Selects the task with the shortest virtual runtime",
        "Priority is based on the nice value",
        "Allocates fixed time slices"
      ],
      "answers": [
        "Maintains a per-task virtual runtime (vruntime)",
        "Selects the task with the shortest virtual runtime",
        "Priority is based on the nice value"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "完全公平排程器（CFS）有哪些特性？\nWhat are the characteristics of the Completely Fair Scheduler (CFS)?",
      "options": [
        "選擇虛擬運行時間最短的任務運行",
        "優先權基於nice值",
        "維護一個每個任務的虛擬運行時間（vruntime）",
        "基於固定的時間片分配"
      ],
      "answers": [
        "選擇虛擬運行時間最短的任務運行",
        "優先權基於nice值",
        "維護一個每個任務的虛擬運行時間（vruntime）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of the Completely Fair Scheduler (CFS)?",
      "options": [
        "Priority is based on the nice value",
        "It maintains a per-task virtual run time (vruntime)",
        "It is based on fixed time-quantum allotments",
        "It selects the task with the lowest virtual run time to run"
      ],
      "answers": [
        "Priority is based on the nice value",
        "It maintains a per-task virtual run time (vruntime)",
        "It selects the task with the lowest virtual run time to run"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Windows排程有哪些特性？",
      "options": [
        "使用基於優先權的搶佔式排程",
        "有32個優先權等級",
        "可以提升執行緒優先權",
        "對應每個優先權等級有一個佇列"
      ],
      "answers": [
        "使用基於優先權的搶佔式排程",
        "有32個優先權等級",
        "可以提升執行緒優先權",
        "對應每個優先權等級有一個佇列"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在Windows系統中，什麼是「執行緒」終止運行的原因？",
      "options": [
        "執行緒被阻塞",
        "執行緒會被核心踢出",
        "執行緒被更高優先權的執行緒搶佔",
        "執行緒用完其時間片"
      ],
      "answers": [
        "執行緒被阻塞",
        "執行緒被更高優先權的執行緒搶佔",
        "執行緒用完其時間片"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In Windows scheduling, what are the reasons for a thread to stop running?",
      "options": [
        "The thread is preempted by a higher-priority thread",
        "The thread blocks",
        "The thread is evicted by the kernel",
        "The thread uses up its time slice"
      ],
      "answers": [
        "The thread is preempted by a higher-priority thread",
        "The thread blocks",
        "The thread uses up its time slice"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Windows中，一個執行緒的優先權會被提升的情況有哪些？",
      "options": [
        "當它處於前景視窗時",
        "當它從等待狀態返回時",
        "當被更高優先權的執行緒搶佔時",
        "時限（quantum）用完時"
      ],
      "answers": [
        "當它處於前景視窗時",
        "當它從等待狀態返回時"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In Windows, under what circumstances is a thread's priority boosted?",
      "options": [
        "When it returns from a waiting state",
        "When it is in the foreground window",
        "When its quantum expires",
        "When it is preempted by a higher-priority thread"
      ],
      "answers": [
        "When it returns from a waiting state",
        "When it is in the foreground window"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Windows 中，下列哪些是可變 (Variable) 優先權類別？",
      "options": [
        "REALTIME_PRIORITY_CLASS",
        "NORMAL_PRIORITY_CLASS",
        "IDLE_PRIORITY_CLASS",
        "HIGH_PRIORITY_CLASS"
      ],
      "answers": [
        "NORMAL_PRIORITY_CLASS",
        "IDLE_PRIORITY_CLASS",
        "HIGH_PRIORITY_CLASS"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In Windows, which of the following are Variable priority classes?",
      "options": [
        "REALTIME_PRIORITY_CLASS",
        "NORMAL_PRIORITY_CLASS",
        "IDLE_PRIORITY_CLASS",
        "HIGH_PRIORITY_CLASS"
      ],
      "answers": [
        "NORMAL_PRIORITY_CLASS",
        "IDLE_PRIORITY_CLASS",
        "HIGH_PRIORITY_CLASS"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Windows中，下列哪些是可變（Variable）優先權類別？\nIn Windows, which of the following are Variable priority classes?",
      "options": [
        "REALTIME_PRIORITY_CLASS",
        "NORMAL_PRIORITY_CLASS",
        "IDLE_PRIORITY_CLASS",
        "HIGH_PRIORITY_CLASS"
      ],
      "answers": [
        "NORMAL_PRIORITY_CLASS",
        "IDLE_PRIORITY_CLASS",
        "HIGH_PRIORITY_CLASS"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the six classes of scheduling in the Solaris operating system?",
      "options": [
        "系統",
        "即時",
        "分時",
        "互動式"
      ],
      "answers": [
        "系統",
        "即時",
        "分時",
        "互動式"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Solaris作業系統的排程有哪六個類別？",
      "options": [
        "System",
        "Real time",
        "Time sharing",
        "Interactive"
      ],
      "answers": [
        "System",
        "Real time",
        "Time sharing",
        "Interactive"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the six classes of scheduling in the Solaris operating system?",
      "options": [
        "System",
        "Real time",
        "Time sharing",
        "Interactive"
      ],
      "answers": [
        "System",
        "Real time",
        "Time sharing",
        "Interactive"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the six classes of scheduling in the Solaris operating system?\nSolaris作業系統的排程有哪六個類別？",
      "options": [
        "System",
        "Real time",
        "Time sharing",
        "Interactive"
      ],
      "answers": [
        "System",
        "Real time",
        "Time sharing",
        "Interactive"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Solaris作業系統的排程有哪些六個類別？",
      "options": [
        "時程共享（Time sharing）",
        "系統(System)",
        "即時（Real time）",
        "互動式（Interactive）"
      ],
      "answers": [
        "時程共享（Time sharing）",
        "系統(System)",
        "即時（Real time）",
        "互動式（Interactive）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在Linux系統中，nice 值如何影響排程？",
      "options": [
        "數值越低，優先權越高",
        "數值越高，優先權越高",
        "A nice value of -20 corresponds to the highest priority",
        "A nice value of +19 corresponds to the lowest priority"
      ],
      "answers": [
        "數值越低，優先權越高",
        "A nice value of -20 corresponds to the highest priority",
        "A nice value of +19 corresponds to the lowest priority"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In the Linux system, how does the nice value affect scheduling?",
      "options": [
        "A lower value means a higher priority",
        "A higher value means a higher priority",
        "nice 值 -20 對應最高優先權",
        "nice 值 +19 對應最低優先權"
      ],
      "answers": [
        "A lower value means a higher priority",
        "nice 值 -20 對應最高優先權",
        "nice 值 +19 對應最低優先權"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In the Linux system, how does the nice value affect scheduling?",
      "options": [
        "A lower value means a higher priority",
        "A higher value means a higher priority",
        "A nice value of -20 corresponds to the highest priority",
        "A nice value of +19 corresponds to the lowest priority"
      ],
      "answers": [
        "A lower value means a higher priority",
        "A nice value of -20 corresponds to the highest priority",
        "A nice value of +19 corresponds to the lowest priority"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In the Linux system, how does the nice value affect scheduling?\n在Linux系統中，nice 值如何影響排程？",
      "options": [
        "A lower value means a higher priority",
        "A higher value means a higher priority",
        "A nice value of -20 corresponds to the highest priority",
        "A nice value of +19 corresponds to the lowest priority"
      ],
      "answers": [
        "A lower value means a higher priority",
        "A nice value of -20 corresponds to the highest priority",
        "A nice value of +19 corresponds to the lowest priority"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在 Linux 系統中，nice 值如何影響排程？",
      "options": [
        "數值越低代表優先權越高",
        "-20的nice值對應最高的優先權",
        "nice 值 +19 對應最低優先權",
        "數值越高代表優先權越高"
      ],
      "answers": [
        "數值越低代表優先權越高",
        "-20的nice值對應最高的優先權",
        "nice 值 +19 對應最低優先權"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Linux在核心版本2.5中採用的O(1)排程器有哪些特性？",
      "options": [
        "搶佔式",
        "基於優先權",
        "有兩個優先權範圍:時程共享和即時",
        "所有任務都放在一個佇列中"
      ],
      "answers": [
        "搶佔式",
        "基於優先權",
        "有兩個優先權範圍:時程共享和即時"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of the O(1) scheduler adopted by Linux in kernel version 2.5?",
      "options": [
        "Preemptive",
        "Priority-based",
        "It has two priority ranges: time-sharing and real-time",
        "All tasks are placed in a single queue"
      ],
      "answers": [
        "Preemptive",
        "Priority-based",
        "It has two priority ranges: time-sharing and real-time"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Linux的CFS（Completely Fair Scheduler）的目標是提供完全 [__1__] 的CPU分配。",
      "options": [],
      "answers": [
        "fair"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The goal of Linux's CFS (Completely Fair Scheduler) is to provide a completely [__1__] CPU allocation.",
      "options": [],
      "answers": [
        "fair"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Linux的CFS（Completely Fair Scheduler）的目標是提供完全[__1__]的CPU分配。(請用小寫英文回答)\nThe goal of Linux's CFS (Completely Fair Scheduler) is to provide a completely [__2__] CPU allocation.",
      "options": [],
      "answers": [
        "fair"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Linux的CFS（Completely Fair Scheduler）的目標是提供完全[__1__]的CPU分配。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "fair"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The goal of Linux's CFS (Completely Fair Scheduler) is to provide a completely [__1__] CPU allocation.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "fair"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在Linux核心版本2.6.23之後，排程器選擇下一個要執行的任務是基於最低的 [__1__] 值。",
      "options": [],
      "answers": [
        "vruntime"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "After Linux kernel version 2.6.23, the scheduler picks the next task to run based on the lowest [__1__] value.",
      "options": [],
      "answers": [
        "vruntime"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在Linux核心版本2.6.23之後，排程器選擇下一個要執行的任務是基於最低的[__1__]值。(請用小寫英文回答 字母間留一個空白)\nAfter Linux kernel version 2.6.23, the scheduler picks the next task to run based on the lowest [__2__] value.",
      "options": [],
      "answers": [
        "vruntime"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在Linux核心版本2.6.23之後，排程器選擇下一個要執行的任務是基於最低的[__1__]值。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "vruntime"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "After Linux kernel version 2.6.23, the scheduler picks the next task to run based on the lowest [__1__] value.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "vruntime"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Windows排程器使用了 [__1__] 個優先級層級。(fill a number)",
      "options": [],
      "answers": [
        "32"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The Windows scheduler uses [__1__] priority levels.",
      "options": [],
      "answers": [
        "32"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Windows排程器使用了[__1__]個優先級層級。(fill a number)\nThe Windows scheduler uses [__2__] priority levels.",
      "options": [],
      "answers": [
        "32"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The Windows scheduler uses [__1__] priority levels. (fill a number)",
      "options": [],
      "answers": [
        "32"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 Windows 系統中，當一個執行緒從等待狀態返回時，它的優先權會被 [__1__]。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "boosted"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Windows system, a thread's priority is [__1__] when it returns from a waiting state.",
      "options": [],
      "answers": [
        "boosted"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Windows system, a thread's priority is [__1__] when it returns from a waiting state.(Please answer in lowercase English)\n在Windows系統中，當一個執行緒從等待狀態返回時，它的優先權會被 [__2__]。",
      "options": [],
      "answers": [
        "boosted"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Windows system, a thread's priority is [__1__] when it returns from a waiting state.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "boosted"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是一個可以被系統管理員載入和設定的表格，用於管理Solaris中的多層級回饋佇列。",
      "options": [],
      "answers": [
        "dispatch table"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A [__1__] is a loadable table in Solaris that can be configured by a system administrator to manage the multilevel feedback queue.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "dispatch table"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是一個可以被系統管理員載入和設定的表格，用於管理Solaris中的多層級回饋佇列。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "dispatch table"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 Windows 系統中，[__1__] 優先權類別的執行緒無法獲得優先權提升。",
      "options": [],
      "answers": [
        "realtime_priority_class"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In Windows, threads in the [__1__] priority class cannot have their priority boosted.",
      "options": [],
      "answers": [
        "realtime_priority_class"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是 Windows 7 引入的功能，讓應用程式能獨立於核心建立與管理執行緒。",
      "options": [],
      "answers": [
        "user mode scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a Windows 7 feature that lets applications create and manage threads independently of the kernel.",
      "options": [],
      "answers": [
        "user mode scheduling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在排程演算法評估中，什麼方法使用預先確定的工作負載來評估每個演算法的性能？",
      "options": [
        "模擬",
        "實作",
        "佇列模型",
        "確定性建模"
      ],
      "answers": [
        "確定性建模"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "佇列模型 (Queueing models) 通常用來計算哪些平均值？",
      "options": [
        "平均等待時間",
        "平均利用率",
        "平均 CPU 突發時間",
        "平均吞吐量"
      ],
      "answers": [
        "平均等待時間",
        "平均利用率",
        "平均吞吐量"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What averages are typically computed using queueing models?",
      "options": [
        "Average waiting time",
        "Average utilization",
        "Average CPU burst time",
        "Average throughput"
      ],
      "answers": [
        "Average waiting time",
        "Average utilization",
        "Average throughput"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "佇列模型（Queueing models）通常用來計算哪些平均值？\nWhat averages are typically computed using queueing models?",
      "options": [
        "平均等待時間",
        "平均利用率",
        "平均 CPU 突發時間",
        "平均吞吐量"
      ],
      "answers": [
        "平均等待時間",
        "平均利用率",
        "平均吞吐量"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在模擬 (Simulations) 中，用於驅動模擬的資料來源可以是哪些？",
      "options": [
        "由數學或實測定義的分佈",
        "真實系統中事件序列的追蹤紀錄",
        "使用者輸入的固定值",
        "亂數產生器"
      ],
      "answers": [
        "由數學或實測定義的分佈",
        "真實系統中事件序列的追蹤紀錄",
        "亂數產生器"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In simulations, what can be the sources of data used to drive the simulation?",
      "options": [
        "Mathematically or empirically defined distributions",
        "Trace tapes of real event sequences in real systems",
        "Fixed values input by the user",
        "Random number generator"
      ],
      "answers": [
        "Mathematically or empirically defined distributions",
        "Trace tapes of real event sequences in real systems",
        "Random number generator"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In simulations, what can be the sources of data used to drive the simulation?\n在模擬 (Simulations) 中，用於驅動模擬的資料來源可以是哪些？",
      "options": [
        "Mathematically or empirically defined distributions",
        "Trace tapes of real event sequences in real systems",
        "Fixed values input by the user",
        "Random number generator"
      ],
      "answers": [
        "Mathematically or empirically defined distributions",
        "Trace tapes of real event sequences in real systems",
        "Random number generator"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在模擬（Simulations）中，用於驅動模擬的資料來源可以是哪些？",
      "options": [
        "使用者輸入固定值",
        "隨機數產生器",
        "真實系統中事件序列的追蹤帶",
        "數學或經驗定義的分佈"
      ],
      "answers": [
        "隨機數產生器",
        "真實系統中事件序列的追蹤帶",
        "數學或經驗定義的分佈"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "實作新排程器的缺點是什麼？",
      "options": [
        "在不同環境中結果可能不同",
        "高成本",
        "缺乏靈活性",
        "高風險"
      ],
      "answers": [
        "在不同環境中結果可能不同",
        "高成本",
        "高風險"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the disadvantages of implementing a new scheduler?",
      "options": [
        "Results may vary across environments",
        "High cost",
        "Lack of flexibility",
        "High risk"
      ],
      "answers": [
        "Results may vary across environments",
        "High cost",
        "High risk"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "實作新排程器的缺點是什麼？\nWhat are the disadvantages of implementing a new scheduler?",
      "options": [
        "在不同環境中結果可能不同",
        "高成本",
        "缺乏靈活性",
        "高風險"
      ],
      "answers": [
        "在不同環境中結果可能不同",
        "高成本",
        "高風險"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the disadvantages of implementing a new scheduler?",
      "options": [
        "Results may vary in different environments",
        "Lack of flexibility",
        "High cost",
        "High risk"
      ],
      "answers": [
        "Results may vary in different environments",
        "High cost",
        "High risk"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In scheduling algorithm evaluation, what methods can be used to evaluate an algorithm?",
      "options": [
        "Deterministic modeling",
        "Queueing models",
        "Implementation",
        "Simulations"
      ],
      "answers": [
        "Deterministic modeling",
        "Queueing models",
        "Implementation",
        "Simulations"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在排程演算法評估中，有哪些方法可以被用來評估演算法？",
      "options": [
        "佇列模型",
        "模擬",
        "確定性建模",
        "實作"
      ],
      "answers": [
        "佇列模型",
        "模擬",
        "確定性建模",
        "實作"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Little's Formula (n = λ x W) 的特性是什麼？",
      "options": [
        "在穩態下，離開佇列的程序數等於到達的程序數",
        "可以計算 CPU 使用率",
        "適用於任何排程演算法",
        "適用於任何到達分佈"
      ],
      "answers": [
        "在穩態下，離開佇列的程序數等於到達的程序數",
        "適用於任何排程演算法",
        "適用於任何到達分佈"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Little's Formula (n = \\lambda x W) 的特性是什麼？",
      "options": [
        "在穩態下，離開佇列的程序數等於到達的程序數",
        "可以計算 CPU 使用率",
        "適用於任何排程演算法",
        "適用於任何到達分佈"
      ],
      "answers": [
        "在穩態下，離開佇列的程序數等於到達的程序數",
        "適用於任何排程演算法",
        "適用於任何到達分佈"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of Little's Formula (n = λ x W)?",
      "options": [
        "In steady state, the number of processes leaving the queue equals the number of processes arriving",
        "It is valid for any scheduling algorithm",
        "It is valid for any arrival distribution",
        "It can calculate CPU utilization"
      ],
      "answers": [
        "In steady state, the number of processes leaving the queue equals the number of processes arriving",
        "It is valid for any scheduling algorithm",
        "It is valid for any arrival distribution"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 模型是數學分析的工具，通常假設已知的到達和服務時間分佈。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "queueing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] models are a mathematical analysis tool that usually assume known arrival and service time distributions.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "queueing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]模型是數學分析的工具，通常假設已知的到達和服務時間分佈。(請用小寫英文回答)\n[__1__] models are a mathematical analysis tool that usually assume known arrival and service time distributions.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "queueing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在排程演算法評估中， [__1__] 模型通過使用概率來描述程序的到來和CPU爆發。",
      "options": [],
      "answers": [
        "queueing models"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In scheduling algorithm evaluation, [__1__] describe the arrival of processes and CPU bursts probabilistically.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "queueing models"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在排程演算法評估中，[__1__]模型通過使用概率來描述程序的到來和CPU爆發。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "queueing models"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a method for evaluating schedulers that involves creating a programmed model of a computer system and is more accurate than queueing models.",
      "options": [],
      "answers": [
        "simulations"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a method for evaluating schedulers that involves creating a programmed model of a computer system and is more accurate than queueing models.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "simulations"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是一種評估排程器的方法，它透過建立一個電腦系統的程式化模型來進行，比佇列模型更準確。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "simulations"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Proportional Share Scheduling (比例共享排程) 的特性包含什麼？",
      "options": [
        "這是一種動態優先權演算法",
        "每個應用程式接收N份，其中N < T",
        "將T份CPU時間分配給所有程序",
        "確保每個應用程式接收到總處理器時間的N/T"
      ],
      "answers": [
        "這是一種動態優先權演算法",
        "每個應用程式接收N份，其中N < T",
        "將T份CPU時間分配給所有程序",
        "確保每個應用程式接收到總處理器時間的N/T"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of Proportional Share Scheduling?",
      "options": [
        "T shares of CPU time are allocated among all processes",
        "It is a dynamic priority algorithm",
        "It ensures each application receives N / T of the total processor time",
        "Each application receives N shares where N < T"
      ],
      "answers": [
        "T shares of CPU time are allocated among all processes",
        "It is a dynamic priority algorithm",
        "It ensures each application receives N / T of the total processor time",
        "Each application receives N shares where N < T"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "虛擬化 (Virtualization) 環境中的排程有什麼潛在問題？",
      "options": [
        "可能抵消客戶端良好排程演算法的努力",
        "可能導致不良的響應時間",
        "可能影響客戶端 (guests) 中的時鐘",
        "虛擬機器無法執行 CPU 密集型任務"
      ],
      "answers": [
        "可能抵消客戶端良好排程演算法的努力",
        "可能導致不良的響應時間",
        "可能影響客戶端 (guests) 中的時鐘"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "虛擬化（Virtualization）環境中的排程有什麼潛在問題？",
      "options": [
        "可能導致不良的回應時間",
        "可能抵消客戶端良好排程演算法的努力",
        "虛擬機無法執行 CPU 密集型任務",
        "可能影響客戶端 (guests) 中的時鐘"
      ],
      "answers": [
        "可能導致不良的回應時間",
        "可能抵消客戶端良好排程演算法的努力",
        "可能影響客戶端 (guests) 中的時鐘"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the potential problems with scheduling in a virtualization environment?",
      "options": [
        "It can lead to poor response time",
        "It can undo the efforts of a good scheduling algorithm in the guest",
        "It can affect the time-of-day clocks in guests",
        "Virtual machines cannot perform CPU-intensive tasks"
      ],
      "answers": [
        "It can lead to poor response time",
        "It can undo the efforts of a good scheduling algorithm in the guest",
        "It can affect the time-of-day clocks in guests"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the core objective of CPU scheduling?",
      "options": [
        "Minimize code complexity",
        "Maximize I/O wait time",
        "Decrease CPU utilization",
        "Maximize CPU utilization"
      ],
      "answers": [
        "Maximize CPU utilization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Process Burst Time P1 20 P2 3 P3 7 Use Round Robin (RR) to schedule the above process. The following is the process of scheduling time from left to right (A to H represent the processed block H. There may be a schedule after the block, which is ignored because it is not in the question to be asked. Do not show) If TQ = 4, what is the order of A~H? Answer format: P0->P2->P4->P6->P5->P6 Format errors do not count [__1__]",
      "options": [],
      "answers": [
        "P1->P2->P3->P1->P3->P1->P1->P1"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In priority scheduling, what is the solution to the problem of 'starvation'?",
      "options": [
        "Increasing the time quantum",
        "Setting all priorities to be the same",
        "Aging",
        "Using Round Robin scheduling"
      ],
      "answers": [
        "Aging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Hard real-time systems scheduling must guarantee that a task is completed within its [__1__] .(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "deadline"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "How is aging implemented in Multilevel Feedback Queue scheduling?",
      "options": [
        "By reducing the number of queues for a process",
        "By increasing the waiting time",
        "By giving each process a fixed time quantum",
        "By allowing a process to move between queues"
      ],
      "answers": [
        "By allowing a process to move between queues"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of Windows scheduling?",
      "options": [
        "There is a queue for each priority level",
        "It uses priority-based preemptive scheduling",
        "It has a 32-level priority scheme",
        "It can boost thread priorities"
      ],
      "answers": [
        "There is a queue for each priority level",
        "It uses priority-based preemptive scheduling",
        "It has a 32-level priority scheme",
        "It can boost thread priorities"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What methods can be used to estimate the length of the next CPU burst?",
      "options": [
        "Setting α=1 to only consider the last burst",
        "Asking the user",
        "Using exponential averaging of previous CPU bursts",
        "Using a constant value"
      ],
      "answers": [
        "Setting α=1 to only consider the last burst",
        "Asking the user",
        "Using exponential averaging of previous CPU bursts"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 6 章：CPU 排程",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In scheduling algorithm evaluation, what method uses a predetermined workload to define the performance of each algorithm?",
      "options": [
        "Implementation",
        "Simulations",
        "Deterministic modeling",
        "Queueing models"
      ],
      "answers": [
        "Deterministic modeling"
      ]
    }
  ]
});
