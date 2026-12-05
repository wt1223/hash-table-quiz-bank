// 作業系統題庫 — 第 4 章：程序與 IPC（Processes & IPC）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "os-ch04",
  "course": "作業系統",
  "name": "第 4 章：程序與 IPC",
  "questions": [
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "什麼名詞指的是在單一程序中有一個以上的執行程序的分支？",
      "options": [
        "多程式處理（multiprogramming）",
        "執行緒（Thread）",
        "上下文切換（context switch）",
        "多工（multitasking）"
      ],
      "answers": [
        "執行緒（Thread）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What term refers to having more than one executing branch in a single process?",
      "options": [
        "multiprogramming",
        "thread",
        "context switch",
        "multitasking"
      ],
      "answers": [
        "thread"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在作業系統中，一個程式被載入到記憶體中後會變成什麼？",
      "options": [
        "一個資料區塊",
        "一個執行緒",
        "一個程序",
        "一個檔案"
      ],
      "answers": [
        "一個程序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In an operating system, what does a program become after it is loaded into memory?",
      "options": [
        "a data block",
        "a thread",
        "a process",
        "a file"
      ],
      "answers": [
        "a process"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In an operating system, what does a program become after it is loaded into memory?",
      "options": [],
      "answers": [
        "a process"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在作業系統中，一個程式被載入到記憶體中後會變成什麼？",
      "options": [
        "一個資料區塊",
        "一個行程",
        "一個程序",
        "一個檔案"
      ],
      "answers": [
        "一個程序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在作業系統中，一個「程序」（process）被定義為一個在執行中的什麼？",
      "options": [
        "記憶體區塊",
        "執行中的程式",
        "磁碟上的靜態檔案",
        "程式碼的複製本"
      ],
      "answers": [
        "執行中的程式"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In an operating system, a process is defined as what in execution?",
      "options": [
        "a memory block",
        "an executing program",
        "a static file on disk",
        "a copy of the code"
      ],
      "answers": [
        "an executing program"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In an operating system, what is a \"process\" defined as being in execution?",
      "options": [],
      "answers": [
        "an executing program"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "程序（Process）的哪一個部分包含用於動態記憶體分配的記憶體？",
      "options": [
        "文字區",
        "資料區",
        "堆疊",
        "堆積"
      ],
      "answers": [
        "堆積"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which part of a process's memory contains memory used for dynamic memory allocation?",
      "options": [
        "text section",
        "data section",
        "stack",
        "heap"
      ],
      "answers": [
        "heap"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一個名詞通常與「程序」（process）互換使用？",
      "options": [
        "行程（Thread）",
        "工作（Job）",
        "檔案",
        "記憶體區塊"
      ],
      "answers": [
        "工作（Job）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "一個程序（process）包含哪些多個部分？",
      "options": [
        "堆疊（stack）",
        "程式碼（text section）",
        "程式計數器和暫存器（program counter and registers）",
        "堆（heap）"
      ],
      "answers": [
        "堆疊（stack）",
        "程式碼（text section）",
        "程式計數器和暫存器（program counter and registers）",
        "堆（heap）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which parts does a process contain?",
      "options": [
        "text section",
        "program counter and registers",
        "stack",
        "heap"
      ],
      "answers": [
        "text section",
        "program counter and registers",
        "stack",
        "heap"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "一個程序在記憶體中被組織成多個部分，其中哪一部分包含暫時性資料，如函式參數、回傳位址和區域變數？",
      "options": [],
      "answers": [
        "stack（堆疊）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在程序控制區塊（PCB）中，哪一項資訊記錄了下一個要執行的指令的位置？",
      "options": [
        "I/O 狀態資訊",
        "程式計數器",
        "程序狀態",
        "CPU 暫存器"
      ],
      "answers": [
        "程式計數器"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a process control block (PCB), which piece of information records the location of the next instruction to be executed?",
      "options": [
        "I/O status information",
        "program counter",
        "process state",
        "CPU registers"
      ],
      "answers": [
        "program counter"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "上下文切換（context switch）的時間屬於什麼？",
      "options": [
        "系統的開銷",
        "系統的正常操作",
        "程序的有效時間",
        "系統的有益工作"
      ],
      "answers": [
        "系統的開銷"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些項目與程序控制區塊（PCB）相關？",
      "options": [
        "程序狀態",
        "CPU暫存器",
        "I/O狀態資訊",
        "程式計數器"
      ],
      "answers": [
        "程序狀態",
        "CPU暫存器",
        "I/O狀態資訊",
        "程式計數器"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "程序控制區塊（PCB）包含與每個程序相關的資訊，也被稱為[__1__]。(請用小寫英文回答 單字間留一個空白)",
      "options": [],
      "answers": [
        "process control block"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The process control block (PCB) contains information associated with each process, also known as the [__1__].",
      "options": [],
      "answers": [
        "process control block"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "CPU在程序之間切換時，必須儲存舊程序的狀態並載入新程序的儲存狀態，這被稱為[__1__]。",
      "options": [],
      "answers": [
        "context switch"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "When the CPU switches between processes, it must save the state of the old process and load the saved state of the new process, a procedure known as a [__1__]. (Please answer in lowercase English.)",
      "options": [],
      "answers": [
        "context switch"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "When the CPU switches between processes, it must save the state of the old process and load the saved state of the new process, a procedure known as a [__1__]. (Please answer in lowercase English and leave a blank between words)",
      "options": [],
      "answers": [
        "context switch"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在程序執行與管理中，context switch 會帶來什麼？",
      "options": [],
      "answers": [
        "系統的開銷（system overhead）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在程序狀態圖中，從「就緒」狀態轉換到「執行中」狀態是由誰完成的？",
      "options": [
        "I/O完成",
        "排程器分派",
        "事件等待",
        "中斷"
      ],
      "answers": [
        "排程器分派"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當一個程序正在等待某個事件發生時，它的狀態是什麼？",
      "options": [
        "執行中",
        "就緒",
        "新建立",
        "等待中"
      ],
      "answers": [
        "等待中"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些是程序狀態？",
      "options": [
        "new",
        "running",
        "ready",
        "waiting"
      ],
      "answers": [
        "new",
        "running",
        "ready",
        "waiting"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are process states?",
      "options": [
        "new",
        "ready",
        "running",
        "waiting"
      ],
      "answers": [
        "new",
        "ready",
        "running",
        "waiting"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "程序的五種狀態是：新建立（new）、執行中（running）、等待中（waiting）、就緒（ready）和[__1__]。",
      "options": [],
      "answers": [
        "terminated"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The five states of a process are: new, running, waiting, ready, and [__1__]. (Please answer in lowercase English.)",
      "options": [],
      "answers": [
        "terminated"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在程序狀態圖中，從「執行中」轉換到「等待中」的原因是什麼？",
      "options": [],
      "answers": [
        "I/O 或事件等待"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In a process state diagram, what causes a transition from \"running\"\nto \"waiting\"?",
      "options": [],
      "answers": [
        "I/O 或事件等待"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在程序狀態圖中，從「執行中」轉換到「等待中」的原因是什麼？",
      "options": [
        "I/O 或事件等待",
        "中斷",
        "排程器分派",
        "I/O 或事件完成"
      ],
      "answers": [
        "I/O 或事件等待"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a process state diagram, what causes a transition from \"running\"\nto \"waiting\"?",
      "options": [
        "I/O or event wait",
        "Scheduler dispatch"
      ],
      "answers": [
        "I/O or event wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種排程器負責選擇要進入就緒佇列的程序？",
      "options": [
        "中期排程器",
        "短期排程器",
        "長期排程器",
        "分派器"
      ],
      "answers": [
        "長期排程器"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which type of scheduler is responsible for selecting which processes to load into the ready queue?",
      "options": [
        "medium-term scheduler",
        "short-term scheduler",
        "long-term scheduler",
        "dispatcher"
      ],
      "answers": [
        "long-term scheduler"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一種排程器負責將程序從磁碟載入到主記憶體中，以控制多重程式化的程度？",
      "options": [
        "短期排程器",
        "中期排程器",
        "分派器",
        "長期排程器"
      ],
      "answers": [
        "長期排程器"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種排程器控制多重程式化的程度？",
      "options": [
        "長期排程器",
        "中期排程器",
        "短期排程器",
        "CPU排程器"
      ],
      "answers": [
        "長期排程器"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "一個佇列圖可以代表什麼？",
      "options": [
        "時間片",
        "流程",
        "資源",
        "佇列"
      ],
      "answers": [
        "流程"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "以下哪些是作業系統中的佇列？",
      "options": [],
      "answers": [
        "作業佇列、就緒佇列、設備佇列"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Which of the following are queues in an operating system?",
      "options": [],
      "answers": [
        "job queue、ready queue、device queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Which scheduler is responsible for loading processes from disk into main memory to control the degree of multiprogramming?",
      "options": [],
      "answers": [
        "Long-term scheduler"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "長期排程器控制[__1__]的程度，該名詞指的是在記憶體中同時存在的程序數量。",
      "options": [],
      "answers": [
        "multiprogramming"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "中期排程器可以將一個程序從記憶體中移除並存到磁碟，再把它載回的過程稱為 [__1__]。",
      "options": [],
      "answers": [
        "swapping"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The medium-term scheduler can remove a process from memory and store it on disk, then bring it back in, a process called [__1__].",
      "options": [],
      "answers": [
        "swapping"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The medium-term scheduler can remove a process from memory and store it on a disk, then bring it back in, a process called [__1__].",
      "options": [],
      "answers": [
        "swapping"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "中期排程器可以將一個程序從記憶體中移除並存儲到磁碟上，然後再將其帶回，這個過程稱為 [__1__]。",
      "options": [],
      "answers": [
        "swapping"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "CPU綁定型程序（CPU-bound process）的特徵是什麼？",
      "options": [
        "花費大部分時間進行計算",
        "花費大部分時間進行I/O操作",
        "很少進行I/O操作",
        "只有一個CPU突發"
      ],
      "answers": [
        "花費大部分時間進行計算"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is a characteristic of an CPU-bound process?",
      "options": [
        "spends most of its time computing",
        "rarely performs I/O operations",
        "has only one CPU burst",
        "spends most of its time performing I/O operations"
      ],
      "answers": [
        "spends most of its time computing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "I/O綁定型程序（I/O-bound process）的特徵是什麼？",
      "options": [
        "花費大部分時間進行 I/O 操作",
        "只有一個 CPU 突發",
        "很少進行 I/O 操作",
        "花費大部分時間進行計算"
      ],
      "answers": [
        "花費大部分時間進行 I/O 操作"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is a characteristic of an I/O-bound process?",
      "options": [
        "spends most of its time performing I/O operations",
        "has only one CPU burst",
        "rarely performs I/O operations",
        "spends most of its time computing"
      ],
      "answers": [
        "spends most of its time performing I/O operations"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "花費大部分時間進行 I/O 操作的程序被稱為哪一種類型？",
      "options": [
        "I/O綁定型程序",
        "背景程序",
        "CPU綁定型程序",
        "前景程序"
      ],
      "answers": [
        "I/O綁定型程序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "一個花費大部分時間進行計算的程序被稱為[__1__]程序。",
      "options": [],
      "answers": [
        "cpu bound"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A process that spends most of its time computing is called a [__1__] process.",
      "options": [],
      "answers": [
        "cpu bound"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一個 UNIX 系統呼叫會創建一個新的程序？",
      "options": [
        "wait()",
        "exec()",
        "fork()",
        "abort()"
      ],
      "answers": [
        "fork()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當一個程序完成其最後一個陳述後，它會呼叫哪個系統呼叫來請求作業系統刪除它？",
      "options": [
        "exec()",
        "exit()",
        "fork()",
        "abort()"
      ],
      "answers": [
        "exit()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "如果一個子程序在父程序終止後仍然存在，這會導致什麼？",
      "options": [
        "資源洩漏",
        "孤兒程序 (orphan process)",
        "殭屍程序 (zombie process)",
        "無限循環"
      ],
      "answers": [
        "孤兒程序 (orphan process)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What happens if a child process remains after its parent process has terminated?",
      "options": [
        "orphan process",
        "infinite loop",
        "zombie process",
        "resource leak"
      ],
      "answers": [
        "orphan process"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是程序的執行選項？",
      "options": [
        "子程序在父程序終止時也必須終止",
        "父子程序並行執行",
        "子程序可以繼承父程序的狀態",
        "父程序等待子程序終止"
      ],
      "answers": [
        "父子程序並行執行",
        "父程序等待子程序終止"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "父程序創建子程序時，可能的資源共享選項有哪些？",
      "options": [
        "父子程序共享所有資源",
        "子程序共享父程序資源的子集",
        "父子程序不共享資源",
        "父程序將所有資源轉移給子程序"
      ],
      "answers": [
        "父子程序共享所有資源",
        "子程序共享父程序資源的子集",
        "父子程序不共享資源"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些原因可能導致父程序終止子程序？",
      "options": [
        "子程序超出分配的資源",
        "分配給子程序的任務不再需要",
        "父程序正在退出，且作業系統不允許子程序繼續",
        "子程序陷入無限迴圈"
      ],
      "answers": [
        "子程序超出分配的資源",
        "分配給子程序的任務不再需要",
        "父程序正在退出，且作業系統不允許子程序繼續"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是作業系統提供給程序操作的機制？",
      "options": [
        "程序創建",
        "訊息傳遞",
        "I/O 管理",
        "程序終止"
      ],
      "answers": [
        "程序創建",
        "程序終止"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "UNIX系統中，哪一個系統呼叫用來替換程序的記憶體空間，載入一個新程式？",
      "options": [],
      "answers": [
        "exec()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In UNIX systems, which system call is used to replace a process's memory space and load a new program?",
      "options": [],
      "answers": [
        "exec()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 UNIX 系統中，[__1__]系統呼叫在 fork() 之後使用，用來將程序的記憶體空間替換為一個新程式。",
      "options": [],
      "answers": [
        "exec()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the UNIX system, the [__1__] system call is used after fork() to replace a process's memory space with a new program.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "exec()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 UNIX 系統中，[__1__]系統呼叫在 fork() 之後使用，用來將程序的記憶體空間替換為一個新程式。(請用英文小寫回答)",
      "options": [],
      "answers": [
        "exec()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "After a process completes its last statement, what system call does it use to request the operating system to delete it?",
      "options": [],
      "answers": [
        "exit()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Which of the following are mechanisms provided by the operating system for process manipulation?",
      "options": [],
      "answers": [
        "process creation、process termination"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Which of the following are process execution options?",
      "options": [],
      "answers": [
        "parent and child execute concurrently；parent waits for the child process to terminate"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Which of the following reasons might cause a parent process to terminate a child process?",
      "options": [],
      "answers": [
        "the child process has exceeded allocated resources；the task assigned to the child process is no longer needed；the parent process is exiting, and the operating system does not allow the child process to continue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "如果父程序沒有呼叫 wait()，終止的子程序會成為一個 [__1__] 程序。",
      "options": [],
      "answers": [
        "zombie"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "If a parent process does not call wait(), a terminated child process becomes a [__1__] process. (Please answer in lowercase English.)",
      "options": [],
      "answers": [
        "zombie"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "If a parent process does not call wait(), a terminated child process becomes a [__1__] process.",
      "options": [],
      "answers": [
        "zombie"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "如果父程序沒有呼叫 wait()，終止的子程序會成為一個 [__1__] 程序。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "zombie"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "如果一個子程序在父程序終止後仍然存在，且父程序未呼叫 wait()，這會導致該子程序成為一個 [__1__]程序。",
      "options": [],
      "answers": [
        "orphan"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是程序合作的理由？",
      "options": [
        "計算加速",
        "模組化",
        "方便性",
        "資訊共享"
      ],
      "answers": [
        "計算加速",
        "模組化",
        "方便性",
        "資訊共享"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are reasons for process cooperation?",
      "options": [
        "computation speedup",
        "modularity",
        "convenience",
        "information sharing"
      ],
      "answers": [
        "computation speedup",
        "modularity",
        "convenience",
        "information sharing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些是 Cooperating Process 的優點？",
      "options": [
        "效率",
        "資訊共享",
        "模組化",
        "計算加速"
      ],
      "answers": [
        "資訊共享",
        "模組化",
        "計算加速"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are the advantages of process cooperation?",
      "options": [
        "efficiency",
        "information sharing",
        "modularity",
        "computation speedup"
      ],
      "answers": [
        "information sharing",
        "modularity",
        "computation speedup"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些是 Cooperating Process 的優點？",
      "options": [
        "efficiency",
        "information sharing",
        "modularity",
        "computation speedup"
      ],
      "answers": [
        "information sharing",
        "modularity",
        "computation speedup"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]問題是合作程序的一種範式，其中一個程序產生資訊，而另一個程序消耗該資訊。",
      "options": [],
      "answers": [
        "producer-consumer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] problem is a paradigm for cooperating processes, where one process produces information and another process consumes it. (Please answer in lowercase English; use hyphens between words.)",
      "options": [],
      "answers": [
        "producer-consumer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] problem is a paradigm for cooperating processes, where one process produces information and another process consumes that information. (Please answer in lowercase English. Use - between words. No spaces.)",
      "options": [],
      "answers": [
        "producer-consumer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪兩種 IPC 系統是基於訊息傳遞的？",
      "options": [
        "Java 的 RMI",
        "POSIX 共享記憶體",
        "Mach",
        "Windows 的 LPC"
      ],
      "answers": [
        "Mach"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are distinctions between the shared memory and message passing models in IPC?",
      "options": [
        "one is controlled by the user program, the other by the operating system",
        "one is memory region sharing, the other is message exchange",
        "message passing mainly focuses on establishing a communication link",
        "shared memory mainly focuses on synchronization"
      ],
      "answers": [
        "one is memory region sharing, the other is message exchange",
        "message passing mainly focuses on establishing a communication link",
        "shared memory mainly focuses on synchronization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the two operations provided by the message passing facility?",
      "options": [
        "terminate link",
        "receive message",
        "create link",
        "send message"
      ],
      "answers": [
        "receive message",
        "send message"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是通訊連結的實作問題？",
      "options": [
        "如何建立連結",
        "通訊連結的容量如何",
        "訊息的大小是固定的還是變動的",
        "一個連結是否可以與多個程序相關聯"
      ],
      "answers": [
        "如何建立連結",
        "通訊連結的容量如何",
        "訊息的大小是固定的還是變動的",
        "一個連結是否可以與多個程序相關聯"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪些是程序之間通訊的兩種模型？",
      "options": [
        "管道",
        "訊息傳遞",
        "共享記憶體",
        "信箱"
      ],
      "answers": [
        "訊息傳遞"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "共享記憶體（Shared memory）通訊模型的主要問題是什麼？",
      "options": [],
      "answers": [
        "同步（synchronization）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在共享記憶體通訊中，主要的問題是為用戶程序提供一個機制，使其在存取共享記憶體時能夠[__1__]其動作。",
      "options": [],
      "answers": [
        "synchronize"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In shared-memory communication, the main issue is to provide a mechanism for user processes to [__1__] their actions when accessing shared memory. (Please answer in lowercase English.)",
      "options": [],
      "answers": [
        "synchronize"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "以下哪些是在 IPC 中，共享記憶體和訊息傳遞模型的區別？",
      "options": [],
      "answers": [
        "一個是記憶體區域共享，另一個是訊息交換；共享記憶體主要關注同步化；訊息傳遞主要關注通訊連結的建立"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "訊息傳遞設施提供的兩種操作是什麼？",
      "options": [],
      "answers": [
        "發送訊息（send message）、接收訊息（receive message）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在直接通訊（direct communication）中，鏈結是自動建立的嗎？",
      "options": [
        "不，需要手動建立",
        "僅在訊息傳送後建立",
        "僅在接收訊息後建立",
        "是的，只要程序明確命名對方"
      ],
      "answers": [
        "是的，只要程序明確命名對方"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which IPC system is described as a \"message center\" where processes can send and receive messages?",
      "options": [
        "shared memory",
        "remote procedure call",
        "pipes",
        "mailbox"
      ],
      "answers": [
        "mailbox"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在間接通訊（indirect communication）中，以下哪些敘述是正確的？",
      "options": [
        "程序只有在共享信箱時才能通訊",
        "一個連結可能與許多程序相關聯",
        "信箱有唯一的 ID",
        "程序必須明確命名對方"
      ],
      "answers": [
        "程序只有在共享信箱時才能通訊",
        "一個連結可能與許多程序相關聯",
        "信箱有唯一的 ID"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In direct communication, is a link established automatically?",
      "options": [],
      "answers": [
        "Yes, as long as processes explicitly name each other"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "哪一種 IPC 系統被描述為「訊息傳遞中心」，程序可以在其中收發訊息？",
      "options": [],
      "answers": [
        "信箱（Mailbox）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在訊息傳遞模型中，阻塞式傳送（blocking send）意味著什麼？",
      "options": [
        "接收者在接收後立即繼續執行",
        "傳送者在傳送後立即繼續執行",
        "接收者被阻塞直到訊息可用",
        "傳送者被阻塞直到訊息被接收"
      ],
      "answers": [
        "傳送者被阻塞直到訊息被接收"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是訊息傳遞中的同步化類型？",
      "options": [
        "非阻塞（非同步）",
        "阻塞（同步）",
        "有界容量",
        "無限容量"
      ],
      "answers": [
        "非阻塞（非同步）",
        "阻塞（同步）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the synchronization types in message passing?",
      "options": [
        "non-blocking (asynchronous)",
        "blocking (synchronous)",
        "bounded capacity",
        "infinite capacity"
      ],
      "answers": [
        "non-blocking (asynchronous)",
        "blocking (synchronous)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "What are the synchronization types in message passing?",
      "options": [],
      "answers": [
        "blocking (synchronous)、non-blocking (asynchronous)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "哪些是訊息傳遞中的同步化類型？",
      "options": [],
      "answers": [
        "blocking (synchronous)、non-blocking (asynchronous)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是訊息傳遞中的同步化類型？",
      "options": [
        "blocking (synchronous)",
        "non-blocking (asynchronous)",
        "infinite capacity",
        "bounded capacity"
      ],
      "answers": [
        "blocking (synchronous)",
        "non-blocking (asynchronous)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "請選出訊息傳遞的佇列有三種實作的方式",
      "options": [
        "Zero capacity",
        "Full capacity",
        "Bounded capacity",
        "Unbounded capacity"
      ],
      "answers": [
        "Zero capacity",
        "Bounded capacity",
        "Unbounded capacity"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Select the three ways to implement Queue of messages attached to the link",
      "options": [
        "Zero capacity",
        "Bounded capacity",
        "Unbounded capacity",
        "Full capacity"
      ],
      "answers": [
        "Zero capacity",
        "Bounded capacity",
        "Unbounded capacity"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "訊息傳遞中的同步化可以是 [__1__] 或 non-blocking asynchronous。(Please answer in lowercase English and leave a blank between words)",
      "options": [],
      "answers": [
        "blocking synchronous"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "訊息傳遞中的同步化可以是 [__1__] 或 non-blocking synchronous。(Please answer in lowercase English and leave a blank between words)",
      "options": [],
      "answers": [
        "blocking synchronous"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Synchronization in message passing can be [__1__] or non-blocking synchronous. (Please answer in lowercase English and leave a blank between words)",
      "options": [],
      "answers": [
        "blocking synchronous"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "連結上沒有訊息排隊，發送方必須等待接收方的這種無緩衝方式叫做[__1__]。",
      "options": [],
      "answers": [
        "rendezvous"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "For a message queue, when no messages are queued on a link and the sender must wait for the receiver, this is called [__1__].",
      "options": [],
      "answers": [
        "rendezvous"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "For a message queue, no messages are queued on a link, Sender must wait for receiver. This is called[__1__].",
      "options": [],
      "answers": [
        "rendezvous"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "連結上沒有訊息排隊。發送方必須等待接收方的這種無空間的緩衝方式叫做 [__1__]。",
      "options": [],
      "answers": [
        "rendezvous"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一種管道（Pipes），它允許沒有親屬關係的程序之間進行通信？",
      "options": [
        "普通管道",
        "具名管道",
        "匿名管道",
        "UNIX管道"
      ],
      "answers": [
        "具名管道"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are characteristics of Named Pipes?",
      "options": [
        "communication is bidirectional",
        "requires a parent-child relationship",
        "does not require a parent-child relationship",
        "communication is unidirectional"
      ],
      "answers": [
        "communication is bidirectional",
        "does not require a parent-child relationship"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]充當一個通道，允許兩個程序通訊。",
      "options": [],
      "answers": [
        "pipe"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A [__1__] acts as a conduit that allows two processes to communicate.",
      "options": [],
      "answers": [
        "pipe"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "普通管道（ordinary pipe）是[__1__]的，並且要求通訊程序之間有親子關係。",
      "options": [],
      "answers": [
        "unidirectional"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "以下哪些是普通管道（Ordinary Pipes）的特性？",
      "options": [],
      "answers": [
        "通訊是單向的；需要親子關係"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "以下哪些是命名管道（Named Pipes）的特性？",
      "options": [],
      "answers": [
        "雙向通訊；不需要有父行程與子行程關係"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "具名管道 (named pipe) 比普通管道 (ordinary pipe) 更強大，因為其通訊是[__1__]的，且不需要親子關係。",
      "options": [],
      "answers": [
        "bidirectional"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A named pipe is more powerful than an ordinary pipe because its communication is [__1__] and it does not require a parent-child relationship.",
      "options": [],
      "answers": [
        "bidirectional"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "一個[__1__]被定義為通訊的端點，由 IP 位址和連接埠的組合而成。",
      "options": [],
      "answers": [
        "socket"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A [__1__] is defined as an endpoint for communication, a combination of an IP address and a port.",
      "options": [],
      "answers": [
        "socket"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]抽象化了網路系統中程序之間的程序呼叫。(請用英文小寫回答，單字間留一空白)",
      "options": [],
      "answers": [
        "remote procedure call"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在遠端程序呼叫（RPC）中，[__1__]是伺服器上實際程序的客戶端代理。",
      "options": [],
      "answers": [
        "stubs"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "以下哪些是遠端程序呼叫（RPC）的特點？",
      "options": [],
      "answers": [
        "抽象化網路系統中的程序呼叫；使用樁（stubs）來定位伺服器並封送參數；使用外部資料表示法（XDR）格式處理資料"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Which of the following are characteristics of Remote Procedure Calls (RPC)?",
      "options": [],
      "answers": [
        "abstracts procedure calls in a network system；uses stubs to locate the server and marshal parameters；uses External Data Representation (XDR) format for data handling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 Mach IPC 系統中，訊息傳遞系統呼叫包括 msg_send()、msg_receive() 和[__1__]。",
      "options": [],
      "answers": [
        "msg_rpc()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 Windows 的 IPC 系統中，通訊是透過進階的[__1__]設施進行的。",
      "options": [],
      "answers": [
        "LPC"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Windows IPC system, communication is through an advanced [__1__] facility.",
      "options": [],
      "answers": [
        "LPC"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是 iOS 行動系統中的多工處理限制？",
      "options": [
        "僅允許一個前景程序",
        "背景程序沒有任何限制",
        "允許多個背景程序",
        "允許多個前景程序"
      ],
      "answers": [
        "僅允許一個前景程序",
        "允許多個背景程序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是 Chrome 瀏覽器的多程序架構中不同類型的程序？",
      "options": [
        "瀏覽器程序",
        "核心程序",
        "外掛程序",
        "渲染程序"
      ],
      "answers": [
        "瀏覽器程序",
        "外掛程序",
        "渲染程序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are different types of processes in the Chrome browser's multi-process architecture?",
      "options": [
        "browser process",
        "kernel process",
        "plug-in process",
        "renderer process"
      ],
      "answers": [
        "browser process",
        "plug-in process",
        "renderer process"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "iOS 行動系統提供一個單一的[__1__]程序，通過用戶介面進行控制。",
      "options": [],
      "answers": [
        "foreground"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是作業系統中的佇列？",
      "options": [
        "作業佇列",
        "交換佇列",
        "就緒佇列",
        "設備佇列"
      ],
      "answers": [
        "作業佇列",
        "就緒佇列",
        "設備佇列"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A [__1__] abstracts the procedure calls between processes in a networked system. (Please answer in lowercase English and leave a blank between words)",
      "options": [],
      "answers": [
        "remote procedure call"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the main issue with the shared memory communication model?",
      "options": [
        "finding the server",
        "synchronization",
        "message passing",
        "message capacity"
      ],
      "answers": [
        "synchronization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A process is organized into several parts in memory, where the [__1__] contains temporary data such as function parameters, return addresses, and local variables. (Please answer using English abbreviations and uppercase letters.)",
      "options": [],
      "answers": [
        "PCB"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a process state diagram, what completes the transition from the \"ready\" state to the \"running\" state?",
      "options": [
        "event wait",
        "interrupt",
        "I/O completion",
        "scheduler dispatch"
      ],
      "answers": [
        "scheduler dispatch"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In UNIX systems, which system call is used to replace a process's memory space and load a new program?",
      "options": [
        "exec()",
        "exit()",
        "wait()",
        "fork()"
      ],
      "answers": [
        "exec()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which two IPC systems are based on message passing?",
      "options": [
        "Windows's LPC",
        "Mach",
        "Java's RMI",
        "POSIX shared memory"
      ],
      "answers": [
        "Windows's LPC",
        "Mach"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are multitasking limitations in the iOS mobile system?",
      "options": [
        "allows only one foreground process",
        "background processes have no restrictions",
        "allows multiple background processes",
        "allows multiple foreground processes"
      ],
      "answers": [
        "allows only one foreground process",
        "allows multiple background processes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which term is often used interchangeably with \"process\"?",
      "options": [
        "memory block",
        "file",
        "job",
        "thread"
      ],
      "answers": [
        "job"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the two models of communication between processes?",
      "options": [
        "pipes",
        "message passing",
        "shared memory",
        "mailbox"
      ],
      "answers": [
        "message passing",
        "shared memory"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are characteristics of Remote Procedure Calls (RPC)?",
      "options": [
        "uses stubs to locate the server and marshal parameters",
        "abstracts procedure calls in a network system",
        "requires a parent-child relationship",
        "uses External Data Representation (XDR) format for data handling"
      ],
      "answers": [
        "uses stubs to locate the server and marshal parameters",
        "abstracts procedure calls in a network system",
        "uses External Data Representation (XDR) format for data handling"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are process execution options?",
      "options": [
        "parent and child execute concurrently",
        "parent waits for the child process to terminate",
        "the child process must also terminate when the parent process terminates",
        "the child process can inherit the parent's state"
      ],
      "answers": [
        "parent and child execute concurrently",
        "parent waits for the child process to terminate"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In direct communication, is a link established automatically?",
      "options": [
        "No, it needs to be established manually",
        "Only after a message is received",
        "Yes, as long as processes explicitly name each other",
        "Only after a message is sent"
      ],
      "answers": [
        "Yes, as long as processes explicitly name each other"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是遠端程序呼叫（RPC）的特點？",
      "options": [
        "使用樁（stubs）來定位伺服器並封送參數",
        "使用外部資料表示法（XDL）格式處理資料",
        "抽象化了網路系統中的程序呼叫",
        "需要親屬關係"
      ],
      "answers": [
        "使用樁（stubs）來定位伺服器並封送參數",
        "使用外部資料表示法（XDL）格式處理資料",
        "抽象化了網路系統中的程序呼叫"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the possible resource-sharing options when a parent process creates a child process?",
      "options": [
        "parent and child share all resources",
        "child process shares a subset of the parent's resources",
        "parent transfers all resources to the child process",
        "parent and child do not share resources"
      ],
      "answers": [
        "parent and child share all resources",
        "child process shares a subset of the parent's resources",
        "parent and child do not share resources"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a process state diagram, what causes a transition from \"running\" to \"waiting\"?",
      "options": [
        "I/O or event wait",
        "Scheduler dispatch",
        "An interrupt",
        "I/O or event completion"
      ],
      "answers": [
        "I/O or event wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "If a child process remains after its parent process has terminated without the parent calling wait(), the child becomes an [__1__] process. (Please answer in lowercase English)",
      "options": [],
      "answers": [
        "orphan"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The process control block (PCB) contains information associated with each process, also known as the [__1__] .(Please answer in lowercase English and leave a blank between words)",
      "options": [],
      "answers": [
        "process control block"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The long-term scheduler controls the degree of [__1__] , which refers to the number of processes existing in memory at the same time. (Please answer in lowercase English)",
      "options": [],
      "answers": [
        "multiprogramming"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "After a process completes its last statement, what system call does it use to request the operating system to delete it?",
      "options": [
        "exit()",
        "exec()",
        "fork()",
        "abort()"
      ],
      "answers": [
        "exit()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "UNIX系統中，哪一個系統呼叫用來替換程序的記憶體空間，載入一個新程式？",
      "options": [
        "fork()",
        "exit()",
        "exec()",
        "wait()"
      ],
      "answers": [
        "exec()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是命名管道（Named Pipes）的特性？",
      "options": [
        "單向通訊",
        "雙向通訊",
        "不需要有父行程與子行程關係",
        "需要有父行程與子行程關係"
      ],
      "answers": [
        "雙向通訊",
        "不需要有父行程與子行程關係"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the time for a context switch considered?",
      "options": [
        "overhead for the system",
        "effective time for the process",
        "normal system operation",
        "useful work for the system"
      ],
      "answers": [
        "overhead for the system"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 4 章：程序與 IPC",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Mach IPC system, the message passing system calls include msg_send(), msg_receive(), and [__1__] .(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "msg_rpc()"
      ]
    }
  ]
});
