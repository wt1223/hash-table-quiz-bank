// 作業系統題庫 — 第 7 章：程序同步（Process Synchronization）
// 後續新增其他章節時，可複製此檔結構並於 index.html 引入 <script src="chapters/os-chXX-xxx.js"></script>
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: "os-ch07",
  course: "作業系統",
  name: "第 7 章：程序同步",
  questions: [
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In the monitor solution to the Dining Philosophers Problem, which methods does each philosopher call when trying to eat?",
      "options": [
        "putdown(i)",
        "test(i)",
        "eat()",
        "pickup(i)"
      ],
      "answers": [
        "pickup(i)",
        "putdown(i)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "compare_and_swap 硬體指令在什麼條件下才會進行交換？",
      "options": [
        "永遠進行交換",
        "當值等於預期值時",
        "當值不等於預期值時",
        "當值等於新值時"
      ],
      "answers": [
        "當值等於預期值時"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "When solving the Bounded-Buffer Problem with semaphores, which operation does the producer execute before adding an item to the buffer?",
      "options": [
        "wait(full)",
        "signal(empty)",
        "wait(empty)",
        "signal(full)"
      ],
      "answers": [
        "wait(empty)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種同步工具被視為一種高階的抽象概念，提供便利且有效的程序同步機制？",
      "options": [
        "Semaphore",
        "Spinlock",
        "Monitor",
        "Mutex"
      ],
      "answers": [
        "Monitor"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "一個單一的寫者可以存取共享資料集，並且在寫者寫入時，不允許任何讀者或寫者存取，這描述了哪一個同步問題？",
      "options": [
        "讀者-寫者問題",
        "哲學家進餐問題",
        "銀行家演算法",
        "生產者-消費者問題"
      ],
      "answers": [
        "讀者-寫者問題"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 要求，如果沒有程序在臨界區內執行，且有些程序希望進入，那麼選擇下一個進入臨界區的程序不能被無限期推遲。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "progress"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "信號量實施的一種方式是使用一個 [__1__] 佇列，其中每個項目包含一個值和一個指向列表中下一個記錄的指標。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "waiting"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "signal(full) 是在 [__1__] 之後執行的操作，用於通知消費者可以從緩衝區中取出一個項目。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "adding a new item"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "compare_and_swap 指令會原子地比較一個值和 [__1__] ，如果它們相等，則將該值設定為一個新值。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "expected value"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Peterson's Solution, which variable is used to indicate if a process is ready to enter the critical section?",
      "options": [
        "turn",
        "flag[i]",
        "lock",
        "mutex"
      ],
      "answers": [
        "flag[i]"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於監視器（Monitors），以下哪些陳述是正確的？",
      "options": [
        "它可以解決所有同步問題",
        "一次只能有一個程序在監視器內活躍",
        "它是高階的抽象概念",
        "內部變數只能被監視器內的程式碼存取"
      ],
      "answers": [
        "它是高階的抽象概念",
        "一次只能有一個程序在監視器內活躍",
        "內部變數只能被監視器內的程式碼存取"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A Mutex Lock is a simple tool to protect a critical section by first [__1__]ing a lock then [__2__]ing the lock.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "acquire/release"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "wait(full) and signal(empty) are used in which process of the Bounded-Buffer Problem?",
      "options": [
        "Both use it",
        "Producer",
        "Consumer",
        "Neither uses it"
      ],
      "answers": [
        "Consumer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "信號量是一種同步工具，它提供了比互斥鎖更 [__1__] 的方式來同步程序的活動。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "sophisticated"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "飢餓（Starvation）指的是程序被無限期地 [__1__] 。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "blocking"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Regarding the test_and_set() instruction, which of the following statements are correct?",
      "options": [
        "It sets the new value of the parameter to TRUE",
        "It returns a random value between TRUE and FALSE",
        "It is executed atomically",
        "It returns the original value of the passed parameter"
      ],
      "answers": [
        "It is executed atomically",
        "It returns the original value of the passed parameter",
        "It sets the new value of the parameter to TRUE"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在無忙碌等待的信號量實施中，block() 操作會將調用它的程序放入一個適當的 [__1__] 佇列。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "waiting"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是 Solaris 作業系統中實施的同步機制？",
      "options": [
        "Reader-writer locks",
        "Spinlocks",
        "Adaptive mutexes",
        "Condition variables"
      ],
      "answers": [
        "Adaptive mutexes",
        "Reader-writer locks",
        "Condition variables"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Reader-Writer問題的解決方案可能會有什麼問題？",
      "options": [
        "餓死",
        "優先權反轉",
        "死鎖",
        "活鎖"
      ],
      "answers": [
        "餓死",
        "死鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which synchronization tools can be implemented with either busy waiting or blocking?",
      "options": [
        "Monitors",
        "Spinlocks",
        "Mutexes",
        "Semaphores"
      ],
      "answers": [
        "Semaphores",
        "Mutexes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Peterson's Solution 中，哪個變數用來指示輪到哪個程序進入臨界區？",
      "options": [
        "lock",
        "turn",
        "flag[]",
        "available"
      ],
      "answers": [
        "turn"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是一種可能導致資料不一致的競爭情況，它發生在多個程序同時存取和操作共享資料時。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "race condition"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The wait() and signal() operations of a semaphore must be indivisible. Why?",
      "options": [
        "To ensure fairness",
        "To improve efficiency",
        "To prevent race conditions",
        "To increase throughput"
      ],
      "answers": [
        "To prevent race conditions"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是同步化程式設計的挑戰？",
      "options": [
        "餓死",
        "死鎖",
        "優先權反轉",
        "活鎖"
      ],
      "answers": [
        "死鎖",
        "餓死",
        "優先權反轉",
        "活鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在忙碌等待（busy waiting）中，一個程序會做什麼來等待鎖定？",
      "options": [
        "進入休眠狀態",
        "不斷地測試鎖的可用性",
        "發送訊號",
        "釋放CPU給其他程序"
      ],
      "answers": [
        "不斷地測試鎖的可用性"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the Bounded-buffer problem, what is the initial value of the mutex semaphore?",
      "options": [
        "is 1",
        "is n",
        "is 0",
        "is n-1"
      ],
      "answers": [
        "is 1"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which problems can occur when using semaphores?",
      "options": [
        "Starvation",
        "Convoy effect",
        "Deadlock",
        "Priority inversion"
      ],
      "answers": [
        "Deadlock",
        "Starvation",
        "Priority inversion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "signal(empty) 是在有界緩衝區問題的 [__1__] 程序中使用的。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "consumer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The x.wait() operation in a monitor suspends a process until what happens?",
      "options": [
        "Until all other processes enter the critical section",
        "Until another process calls x.signal()",
        "Until the process is woken up by the scheduler",
        "Until a timer expires"
      ],
      "answers": [
        "Until another process calls x.signal()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Regarding \"starvation\", which of the following statements are correct?",
      "options": [],
      "answers": []
    }
  ]
});
