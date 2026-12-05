// 作業系統題庫 — 第 7 章：程序同步（Process Synchronization）
// 後續新增其他章節時，可複製此檔結構並於 index.html 引入 <script src="chapters/os-chXX-xxx.js"></script>
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "os-ch07",
  "course": "作業系統",
  "name": "第 7 章：程序同步",
  "questions": [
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
      "options": [
        "It refers to a low-priority process that may never run",
        "It can occur in systems using semaphores",
        "It can occur in preemptive scheduling",
        "It refers to a process being indefinitely blocked"
      ],
      "answers": [
        "It refers to a process being indefinitely blocked",
        "It can occur in systems using semaphores",
        "It refers to a low-priority process that may never run"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which synchronization tool provides two atomic operations, wait() and signal()?",
      "options": [
        "Semaphore",
        "Monitor",
        "Mutex Lock",
        "Spinlock"
      ],
      "answers": [
        "Semaphore"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the semaphore solution to the Dining Philosophers Problem, how many chopsticks does each philosopher need to pick up to start eating?",
      "options": [
        "four",
        "one",
        "two",
        "three"
      ],
      "answers": [
        "two"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The signal(full) operation is used in which process of the Bounded-Buffer Problem?",
      "options": [
        "Producer",
        "Neither uses it",
        "Both use it",
        "Consumer"
      ],
      "answers": [
        "Producer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the solution to the Readers-Writers Problem, the read_count variable is used to track how many [__1__] are currently reading.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "readers"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪幾種同步工具可以透過忙碌等待（busy waiting）或阻塞（blocking）來實現？",
      "options": [
        "Semaphores",
        "Mutexes",
        "Spinlocks",
        "Monitors"
      ],
      "answers": [
        "Semaphores",
        "Mutexes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在哲學家進餐問題的信號量解決方案中，每個哲學家在嘗試進食時會執行哪些 wait 操作？",
      "options": [
        "wait(chopstick[i]);",
        "wait(full);",
        "wait(mutex);",
        "wait(chopstick[(i + 1) % 5]);"
      ],
      "answers": [
        "wait(chopstick[i]);",
        "wait(chopstick[(i + 1) % 5]);"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於「餓死」（starvation），以下哪些陳述是正確的？",
      "options": [
        "可能發生在使用信號量的系統中",
        "可能發生在搶佔式排程中",
        "指的是低優先權程序永遠無法執行",
        "指的是程序被無限期地阻塞"
      ],
      "answers": [
        "指的是程序被無限期地阻塞",
        "可能發生在使用信號量的系統中",
        "指的是低優先權程序永遠無法執行"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些情況可能導致死鎖？",
      "options": [
        "兩個程序互相等待對方釋放鎖",
        "多個程序競爭同一個資源",
        "一個程序在等待一個永不發生的事件",
        "只有一個程序在等待"
      ],
      "answers": [
        "兩個程序互相等待對方釋放鎖",
        "一個程序在等待一個永不發生的事件"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the Windows operating system, which synchronization mechanism uses an integer counter?",
      "options": [
        "Event",
        "Spinlock",
        "Mutex",
        "Semaphore"
      ],
      "answers": [
        "Semaphore"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在test_and_set 指令中，*target 的新值總是會被設定為[__1__]。(請用數字回答)",
      "options": [],
      "answers": [
        "1"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "一個二元信號量的值只能在[__1__]和[__2__]之間變化。(數字請用\"\" 包起來 如 \"9\")",
      "options": [],
      "answers": [
        "\"0\"/\"1\""
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "臨界區問題的軟體解決方案之一是哪種演算法？",
      "options": [
        "Banker's Algorithm",
        "Priority Scheduling",
        "Round Robin",
        "Peterson's Solution"
      ],
      "answers": [
        "Peterson's Solution"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Peterson's Solution, what is the purpose of the turn variable and flag array?",
      "options": [
        "To ensure progress only",
        "To collectively solve the mutual exclusion problem",
        "To handle busy waiting only",
        "To handle starvation only"
      ],
      "answers": [
        "To collectively solve the mutual exclusion problem"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which synchronization tool can be used to solve various synchronization problems, not just mutual exclusion?",
      "options": [
        "Binary Semaphore",
        "Spinlock",
        "Counting Semaphore",
        "Mutex Lock"
      ],
      "answers": [
        "Counting Semaphore"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當一個程序調用 wait(mutex) 且鎖不可用時，它會進入[__1__]等待。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "busy"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The Windows scheduler uses dispatcher objects such as mutexes, semaphores, and [__1__] for synchronization.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "events"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在有界緩衝區問題（Bounded-Buffer Problem）中，wait() 操作用於哪些信號量？",
      "options": [
        "synch",
        "empty",
        "full",
        "mutex"
      ],
      "answers": [
        "mutex",
        "empty"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "signal(S) 的原子性是透過以下哪種方式實施的？",
      "options": [
        "禁用中斷",
        "將 signal(S) 程式碼放在臨界區內",
        "使用軟體演算法",
        "使用硬體原子指令"
      ],
      "answers": [
        "將 signal(S) 程式碼放在臨界區內",
        "使用硬體原子指令",
        "禁用中斷"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In a preemptive kernel, in which situations can a process be preempted?",
      "options": [
        "When an interrupt occurs",
        "When it waits for an event to complete",
        "When it switches from user mode to kernel mode",
        "When it switches from kernel mode to user mode"
      ],
      "answers": [
        "When it switches from user mode to kernel mode",
        "When an interrupt occurs"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which mechanism ensures that only one process can be active inside a monitor at a time?",
      "options": [
        "Condition variables",
        "Abstract data type",
        "Mutex locks",
        "Semaphores"
      ],
      "answers": [
        "Mutex locks"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In the solution to the Readers-Writers Problem, which semaphores are used?",
      "options": [
        "rw_mutex",
        "read_count",
        "full",
        "mutex"
      ],
      "answers": [
        "mutex",
        "rw_mutex"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在哲學家進餐問題的信號量解決方案中，每個哲學家會拿取編號為 i 和 (i + 1) % 5 的[__1__]。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "chopsticks"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "wait(S) 操作的定義是 while (S <= 0) ; S--; ，這是什麼類型的等待？ [__1__](請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "busy wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the three requirements for solving the critical-section problem?",
      "options": [
        "Mutual Exclusion",
        "Bounded Waiting",
        "Starvation",
        "Progress"
      ],
      "answers": [
        "Mutual Exclusion",
        "Progress",
        "Bounded Waiting"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "signal(S) 操作的定義是？",
      "options": [
        "S++;",
        "while (S <= 0) ; S--;",
        "while (S > 0) ;",
        "S--;"
      ],
      "answers": [
        "S++;"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which synchronization mechanism is also known as a \"spinlock\"?",
      "options": [
        "Condition Variable",
        "Mutex Lock",
        "Semaphore with waiting queue",
        "Monitor"
      ],
      "answers": [
        "Mutex Lock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種方法在單處理器系統中實施臨界區時，可以透過禁用中斷來避免搶佔？",
      "options": [
        "信號量",
        "硬體方法",
        "軟體方法",
        "監視器"
      ],
      "answers": [
        "硬體方法"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Windows 核心的同步機制包括哪些？",
      "options": [
        "Spinlocks",
        "Mutexes",
        "Semaphores",
        "Events"
      ],
      "answers": [
        "Mutexes",
        "Semaphores",
        "Spinlocks",
        "Events"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In a semaphore implementation with no busy waiting, the block() operation places the process invoking the operation on the appropriate [__1__] queue.(Please answer in lowercase English)",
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
      "question": "In the semaphore solution to the Dining Philosophers Problem, which wait operations does each philosopher execute when trying to eat?",
      "options": [
        "wait(chopstick[i]);",
        "wait(mutex);",
        "wait(full);",
        "wait(chopstick[(i + 1) % 5]);"
      ],
      "answers": [
        "wait(chopstick[i]);",
        "wait(chopstick[(i + 1) % 5]);"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "volatile 關鍵字在 Java 中用於確保對變數的讀寫操作不會被[__1__]排序。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "reordered"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "互斥鎖是信號量的一種特殊情況，其值只能是[__1__]或[__2__]。(數字請用\"\" 包起來 如\"9\")",
      "options": [],
      "answers": [
        "\"0\"/\"1\""
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 test_and_set() 指令，以下哪些陳述是正確的？",
      "options": [
        "它會返回參數的原始值",
        "它會原子地執行",
        "它會返回TRUE和FALSE之間的隨機值",
        "它會將參數的新值設定為TRUE"
      ],
      "answers": [
        "它會原子地執行",
        "它會返回參數的原始值",
        "它會將參數的新值設定為TRUE"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Peterson's Solution 中，哪個變數用來指示一個程序i是否準備好進入臨界區？",
      "options": [
        "flag[i]",
        "lock",
        "turn",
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
      "question": "哪兩種同步工具通常會導致忙碌等待（busy waiting）？",
      "options": [
        "Semaphore with a waiting queue",
        "Monitor",
        "Mutex Lock",
        "Spinlock"
      ],
      "answers": [
        "Mutex Lock",
        "Spinlock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "compare_and_swap 指令在什麼情況下會返回與預期值不同的值？",
      "options": [
        "當值等於預期值時",
        "當值不等於預期值時",
        "當交換失敗時",
        "當交換成功時"
      ],
      "answers": [
        "當值不等於預期值時",
        "當交換失敗時"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在Reader-Writer問題的解決方案中，read_count 變數的作用是什麼？",
      "options": [
        "追蹤已完成的任務數量",
        "追蹤寫者的數量",
        "追蹤讀者的數量",
        "追蹤等待的程序數量"
      ],
      "answers": [
        "追蹤讀者的數量"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "監視器中的條件變數（condition variable）允許程序在滿足特定[__1__]之前暫停執行。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "condition"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是一種排程問題，發生在低優先權程序持有所需鎖時，高優先權程序無法執行。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "priority inversion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Peterson's Solution 使用哪些共享變數？",
      "options": [
        "int lock;",
        "int value;",
        "int turn;",
        "boolean flag;"
      ],
      "answers": [
        "int turn;",
        "boolean flag;"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "One of the software solutions to the critical-section problem is [__1__].(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "peterson's solution"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "如果程序Pi正在其[__1__]中執行，則沒有其他程序可以在其[__2__]中執行。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "critical section/critical section"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In the solution to the Dining Philosophers Problem, which methods can be adopted to prevent deadlock?",
      "options": [
        "Odd-numbered philosophers pick up the left chopstick first, and even-numbered philosophers pick up the right chopstick first",
        "A philosopher always eats only after all their neighbors have finished eating",
        "Allow at most four philosophers to try to eat at the same time",
        "A philosopher cannot pick up any chopstick unless they have both chopsticks"
      ],
      "answers": [
        "Allow at most four philosophers to try to eat at the same time",
        "Odd-numbered philosophers pick up the left chopstick first, and even-numbered philosophers pick up the right chopstick first"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "一個記憶體事務（memory transaction）是一個對記憶體的讀寫操作序列，這些操作會被以什麼方式執行？",
      "options": [
        "原子地",
        "循序地",
        "並行地",
        "隨機地"
      ],
      "answers": [
        "原子地"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Process execution consists of a cycle of CPU execution and [__1__] waiting.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "io"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Pthreads 提供了用於同步的 API，包括互斥鎖和[__1__]。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "semaphores"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在單處理器系統中，哪一種方法能透過停用中斷，防止程序在臨界區內被搶佔？",
      "options": [
        "硬體方法",
        "信號量",
        "監視器",
        "軟體方法"
      ],
      "answers": [
        "硬體方法"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a uniprocessor system, which method can be used to prevent preemption by disabling interrupts when implementing a critical section?",
      "options": [
        "Hardware method",
        "Semaphore",
        "Monitor",
        "Software method"
      ],
      "answers": [
        "Hardware method"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在一個非搶佔式核心（non-preemptive kernel）中，臨界區的問題會變得如何？",
      "options": [
        "僅在多處理器系統中發生",
        "幾乎不存在",
        "更頻繁",
        "保持不變"
      ],
      "answers": [
        "幾乎不存在"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a non-preemptive kernel, what happens to the critical-section problem?",
      "options": [
        "It only occurs in multiprocessor systems",
        "It is essentially free of race conditions",
        "It becomes more frequent",
        "It remains unchanged"
      ],
      "answers": [
        "It is essentially free of race conditions"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一項是解決臨界區問題的三個基本要求之一？",
      "options": [
        "活鎖",
        "護航效應",
        "優先權反轉",
        "互斥"
      ],
      "answers": [
        "互斥"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which is one of the three basic requirements for solving the critical-section problem?",
      "options": [
        "Livelock",
        "Convoy effect",
        "Priority inversion",
        "Mutual exclusion"
      ],
      "answers": [
        "Mutual exclusion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當一個程序正在臨界區執行時，其他程序都不能進入臨界區，這描述的是哪個要求？",
      "options": [
        "原子性",
        "進度",
        "互斥",
        "有限等待"
      ],
      "answers": [
        "互斥"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "When a process is executing in its critical section, no other process can be in its critical section. This describes which requirement for solving the critical-section problem?",
      "options": [
        "Atomicity",
        "Progress",
        "Mutual exclusion",
        "Bounded waiting"
      ],
      "answers": [
        "Mutual exclusion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "臨界區是指程序程式碼中的哪個部分？",
      "options": [
        "執行輸入輸出的程式碼區段",
        "修改共享變數的程式碼區段",
        "建立新程序的程式碼區段",
        "呼叫系統服務的程式碼區段"
      ],
      "answers": [
        "修改共享變數的程式碼區段"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The critical-section refers to which part of a process's code?",
      "options": [
        "The section for performing I/O operations",
        "The section for changing shared variables",
        "The section for creating new processes",
        "The section for calling system services"
      ],
      "answers": [
        "The section for changing shared variables"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "臨界區問題的「進度」要求指的是什麼？",
      "options": [
        "程序在臨界區內的等待時間有限",
        "請求進入臨界區的程序不能被無限期推遲",
        "只有一個程序可以進入臨界區",
        "每個程序都必須按照特定順序進入"
      ],
      "answers": [
        "請求進入臨界區的程序不能被無限期推遲"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What does the \"Progress\" requirement of the critical-section problem refer to?",
      "options": [
        "The waiting time for a process in the critical section is bounded",
        "The selection of a process that wishes to enter the critical section cannot be postponed indefinitely",
        "Only one process can enter the critical section",
        "Every process must enter in a specific order"
      ],
      "answers": [
        "The selection of a process that wishes to enter the critical section cannot be postponed indefinitely"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "解決臨界區問題的三個要求是什麼？",
      "options": [
        "互斥",
        "飢餓（無限期等待）",
        "有限等待",
        "進度"
      ],
      "answers": [
        "互斥",
        "有限等待",
        "進度"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "解決臨界區問題的三個要求是什麼？",
      "options": [
        "互斥",
        "Starvation",
        "Bounded Waiting",
        "進度"
      ],
      "answers": [
        "互斥",
        "Bounded Waiting",
        "進度"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在搶佔式核心中，程序可能在什麼情況下被搶佔？",
      "options": [
        "從使用者模式切換到核心模式時",
        "從核心模式切換到使用者模式時",
        "等待事件完成時",
        "當中斷發生時"
      ],
      "answers": [
        "從使用者模式切換到核心模式時",
        "當中斷發生時"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "臨界區是程序中改變共同變數、更新表格或寫入檔案的 [__1__] 段程式碼。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "section"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The critical section is a [__1__] of code in a process that changes common variables, updates tables, or writes to a file.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "section"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "程序的執行由一個CPU執行和一個 [__1__] 等待的週期組成。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "io"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在非搶佔式核心中，由於程序會執行直到它 [__1__] 或 [__2__] ，所以臨界區問題不會發生。（請用小寫英文回答 字母間留一個空白）",
      "options": [],
      "answers": [
        "exits kernel mode/blocks"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In a non-preemptive kernel, the critical-section problem does not occur because a process will run until it [__1__] or [__2__] .(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "exits kernel mode/blocks"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "若程序 Pi 正在自己的 [__1__] 執行，其他程序就不能在自己的 [__2__] 執行。（請用小寫英文回答，單字間留一個空白）",
      "options": [],
      "answers": [
        "critical section/critical section"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "If process Pi is executing in its [__1__] , then no other processes can be executing in their [__2__] .(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "critical section/critical section"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "許多系統提供硬體 [__1__] 以實作臨界區程式碼。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "support"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Many systems provide hardware [__1__] for implementing critical section code.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "support"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一種問題描述了當低優先權程序持有所需的鎖定時，高優先權程序無法執行的排程問題？",
      "options": [
        "優先權反轉",
        "競爭條件",
        "護航效應",
        "餓死"
      ],
      "answers": [
        "優先權反轉"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which problem describes a scheduling issue where a high-priority process cannot run because a lower-priority process holds a required lock?",
      "options": [
        "Priority inversion",
        "Race condition",
        "Convoy effect",
        "Starvation"
      ],
      "answers": [
        "Priority inversion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪種情況不會導致競爭條件（race condition）？",
      "options": [
        "多個程序同時寫入共享資料",
        "多個程序同時執行無關的程式碼",
        "多個程序同時讀取共享資料",
        "一個程序讀取和另一個程序寫入共享資料"
      ],
      "answers": [
        "多個程序同時執行無關的程式碼"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following situations will NOT result in a race condition?",
      "options": [
        "Multiple processes writing to shared data simultaneously",
        "Multiple processes executing unrelated code simultaneously",
        "Multiple processes reading shared data simultaneously",
        "One process reading and another process writing to shared data"
      ],
      "answers": [
        "Multiple processes executing unrelated code simultaneously"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the challenges of synchronized programming?",
      "options": [
        "Livelock",
        "Deadlock",
        "Starvation",
        "Priority inversion"
      ],
      "answers": [
        "Livelock",
        "Deadlock",
        "Starvation",
        "Priority inversion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "解決優先權反轉（priority inversion）問題的方法有哪些？",
      "options": [
        "減少高優先權程序的優先權",
        "優先權繼承協定",
        "忙碌等待",
        "增加低優先權程序的優先權"
      ],
      "answers": [
        "優先權繼承協定",
        "增加低優先權程序的優先權"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the ways to solve the priority inversion problem?",
      "options": [
        "Decreasing the priority of high-priority processes",
        "Priority-inheritance protocol",
        "Busy waiting",
        "Increasing the priority of low-priority processes"
      ],
      "answers": [
        "Priority-inheritance protocol",
        "Increasing the priority of low-priority processes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which situations can lead to a deadlock?",
      "options": [
        "Multiple processes are competing for the same resource",
        "Two processes waiting for each other to release a lock",
        "Only one process is waiting",
        "A process is waiting for an event that will never happen"
      ],
      "answers": [
        "Two processes waiting for each other to release a lock",
        "A process is waiting for an event that will never happen"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些陳述是關於「競爭條件」（race condition）的？",
      "options": [
        "它只會發生在多處理器系統中",
        "結果取決於執行緒執行的特定順序",
        "多個行程或執行緒同時存取共享資料",
        "它可能導致資料不一致"
      ],
      "answers": [
        "結果取決於執行緒執行的特定順序",
        "多個行程或執行緒同時存取共享資料",
        "它可能導致資料不一致"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which statements are about a \"race condition\"?",
      "options": [
        "It only occurs in multiprocessor systems",
        "The outcome depends on the particular order of execution of the threads",
        "Multiple processes or threads access shared data at the same time",
        "It can lead to data inconsistency"
      ],
      "answers": [
        "The outcome depends on the particular order of execution of the threads",
        "Multiple processes or threads access shared data at the same time",
        "It can lead to data inconsistency"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a scheduling problem that occurs when a low-priority process holds a lock needed by a higher-priority process.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "priority inversion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A [__1__] is a competitive situation that can result in data inconsistency and occurs when multiple processes access and manipulate shared data at the same time.(Please answer in lowercase English, leaving a space between each word)",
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
      "question": "compare_and_swap 指令在成功交換時會返回什麼？",
      "options": [
        "整數 1",
        "預期值",
        "整數 0",
        "原始值"
      ],
      "answers": [
        "原始值"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What does the compare_and_swap instruction return on a successful swap?",
      "options": [
        "integer 1",
        "The expected value",
        "integer 0",
        "The original value"
      ],
      "answers": [
        "The original value"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "compare_and_swap 指令在成功交換時會返回什麼？",
      "options": [
        "integer 1",
        "預期值",
        "integer 0",
        "原始值"
      ],
      "answers": [
        "原始值"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種硬體指令可以原子地（atomically）測試一個記憶體字並設定其值？",
      "options": [
        "test_and_set()",
        "signal()",
        "wait()",
        "compare_and_swap()"
      ],
      "answers": [
        "test_and_set()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "When does the compare_and_swap instruction return a value different from the expected value?",
      "options": [
        "When the swap fails",
        "When the value is not equal to the expected value",
        "When the swap succeeds",
        "When the value is equal to the expected value"
      ],
      "answers": [
        "When the swap fails",
        "When the value is not equal to the expected value"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是使用硬體原子指令實現的同步機制？",
      "options": [
        "比較並交換指令",
        "信號量",
        "互斥鎖",
        "Test-and-Set"
      ],
      "answers": [
        "比較並交換指令",
        "互斥鎖",
        "Test-and-Set"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是使用硬體原子指令實現的同步機制？",
      "options": [
        "Compare-and-Swap",
        "Semaphore",
        "Mutex Lock",
        "Test-and-Set"
      ],
      "answers": [
        "Compare-and-Swap",
        "Mutex Lock",
        "Test-and-Set"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪兩種硬體指令可用於實作臨界區？",
      "options": [
        "wait()",
        "test_and_set()",
        "acquire()",
        "compare_and_swap()"
      ],
      "answers": [
        "test_and_set()",
        "compare_and_swap()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which two hardware instructions can be used to implement a critical section?",
      "options": [
        "wait()",
        "acquire()",
        "test_and_set()",
        "compare_and_swap()"
      ],
      "answers": [
        "test_and_set()",
        "compare_and_swap()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the test_and_set instruction, the new value of *target is always set to [__1__] .(Please answer in Number)",
      "options": [],
      "answers": [
        "1"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Peterson's Solution, which variable is used to indicate whose turn it is to enter the critical section?",
      "options": [
        "turn",
        "flag[]",
        "available",
        "lock"
      ],
      "answers": [
        "turn"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Peterson's Solution 中，兩個共享變數分別是什麼？",
      "options": [
        "flag 和 key",
        "turn 和 flag",
        "lock 和 available",
        "turn 和 lock"
      ],
      "answers": [
        "turn 和 flag"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Peterson's Solution, what are the two shared variables?",
      "options": [
        "flag and key",
        "turn and flag",
        "lock and available",
        "turn and lock"
      ],
      "answers": [
        "turn and flag"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一個演算法是解決臨界區問題的軟體解法？",
      "options": [
        "Peterson's Solution",
        "優先權排程",
        "銀行家演算法",
        "循環排程"
      ],
      "answers": [
        "Peterson's Solution"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which algorithm is one of the software solutions to the critical-section problem?",
      "options": [
        "Peterson 解法",
        "Priority Scheduling",
        "Banker's Algorithm",
        "Round Robin"
      ],
      "answers": [
        "Peterson 解法"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which algorithm is one of the software solutions to the critical-section problem?",
      "options": [
        "Peterson's Solution",
        "Priority Scheduling",
        "Banker's Algorithm",
        "Round Robin"
      ],
      "answers": [
        "Peterson's Solution"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Peterson's Solution 中，哪個變數用來指示一個程序是否準備好進入臨界區？",
      "options": [
        "mutex",
        "turn",
        "lock",
        "flag[i]"
      ],
      "answers": [
        "flag[i]"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Peterson's Solution 中，turn 變數和 flag 陣列有什麼用途？",
      "options": [
        "僅用於確保進度",
        "共同解決互斥問題",
        "僅用於處理忙碌等待",
        "僅用於處理餓死問題"
      ],
      "answers": [
        "共同解決互斥問題"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which shared variables does Peterson's Solution use?",
      "options": [
        "int value;",
        "boolean flag;",
        "int lock;",
        "int turn;"
      ],
      "answers": [
        "boolean flag;",
        "int turn;"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是 Peterson's Solution 的優點？",
      "options": [
        "適用於多於兩個程序",
        "不會導致忙碌等待",
        "滿足互斥、進度和有限等待要求",
        "實作簡單"
      ],
      "answers": [
        "滿足互斥、進度和有限等待要求",
        "實作簡單"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the advantages of Peterson's Solution?",
      "options": [
        "It is applicable to more than two processes",
        "It does not lead to busy waiting",
        "It satisfies the mutual exclusion, progress, and bounded-waiting requirements",
        "It is simple to implement"
      ],
      "answers": [
        "It satisfies the mutual exclusion, progress, and bounded-waiting requirements",
        "It is simple to implement"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "解決臨界區問題的軟體解決方案之一是 [__1__] 。（請用小寫英文回答 字母間留一個空白）",
      "options": [],
      "answers": [
        "peterson's solution"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Peterson's Solution 是一種針對兩個程序解決臨界區問題的 [__1__] 解決方案。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "software"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Peterson's Solution is a [__1__] solution to the critical-section problem for two processes.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "software"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In busy waiting, what does a process do to wait for a lock?",
      "options": [
        "Voluntarily yields the CPU to other processes",
        "Sends a signal",
        "Continuously tests the availability of the lock",
        "Enters a sleep state"
      ],
      "answers": [
        "Continuously tests the availability of the lock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在忙碌等待（busy waiting）中，一個程序會做什麼來等待鎖定？",
      "options": [
        "發送信號",
        "不斷地測試鎖的可用性",
        "釋放CPU給其他程序",
        "進入休眠狀態"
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
      "question": "下列哪種同步工具屬於一種忙碌等待（busy waiting）的鎖定機制？",
      "options": [
        "具有等待佇列的信號量",
        "監視器",
        "條件變數",
        "互斥鎖"
      ],
      "answers": [
        "互斥鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪種同步工具屬於一種忙碌等待（busy waiting）的鎖定機制？",
      "options": [
        "Semaphore with waiting queue",
        "Monitor",
        "Condition Variable",
        "Mutex Lock"
      ],
      "answers": [
        "Mutex Lock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是可以用於實現臨界區的鎖定技術？",
      "options": [
        "自旋鎖",
        "監視器",
        "信號量",
        "互斥鎖"
      ],
      "answers": [
        "自旋鎖",
        "信號量",
        "互斥鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are locking techniques that can be used to implement a critical section?",
      "options": [
        "Spinlocks",
        "Monitors",
        "Semaphores",
        "Mutexes"
      ],
      "answers": [
        "Spinlocks",
        "Semaphores",
        "Mutexes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是可以用於實現臨界區的鎖定技術？",
      "options": [
        "Spinlocks",
        "Monitors",
        "Semaphores",
        "Mutexes"
      ],
      "answers": [
        "Spinlocks",
        "Semaphores",
        "Mutexes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪種鎖定機制使用硬體原子指令來實施？",
      "options": [
        "自旋鎖",
        "讀寫鎖",
        "信號量",
        "互斥鎖"
      ],
      "answers": [
        "自旋鎖",
        "互斥鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪種鎖定機制使用硬體原子指令來實施？",
      "options": [
        "Spinlocks",
        "Read-write locks",
        "Semaphores",
        "Mutexes"
      ],
      "answers": [
        "Spinlocks",
        "Mutexes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪兩種同步工具通常會導致忙碌等待（busy waiting）？",
      "options": [
        "具有等待佇列的信號量",
        "監視器",
        "自旋鎖",
        "互斥鎖"
      ],
      "answers": [
        "自旋鎖",
        "互斥鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which two synchronization tools typically lead to busy waiting?",
      "options": [
        "Semaphore with a waiting queue",
        "Monitor",
        "Spinlock",
        "Mutex Lock"
      ],
      "answers": [
        "Spinlock",
        "Mutex Lock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "acquire() 和 release() 都是在哪些同步工具中使用的操作？",
      "options": [
        "信號量",
        "互斥鎖",
        "自旋鎖",
        "監視器"
      ],
      "answers": [
        "互斥鎖",
        "自旋鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "acquire() and release() are operations used in which synchronization tools?",
      "options": [
        "Semaphores",
        "Mutex Locks",
        "Spinlocks",
        "Monitors"
      ],
      "answers": [
        "Mutex Locks",
        "Spinlocks"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "acquire() 和 release() 都是在哪些同步工具中使用的操作？",
      "options": [
        "Semaphores",
        "Mutex Locks",
        "Spinlocks",
        "Monitors"
      ],
      "answers": [
        "Mutex Locks",
        "Spinlocks"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪幾種同步工具可以透過忙碌等待（busy waiting）或阻塞（blocking）來實現？",
      "options": [
        "信號量",
        "監視器",
        "自旋鎖",
        "互斥鎖"
      ],
      "answers": [
        "信號量",
        "互斥鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "When a process calls wait(mutex) and the lock is not available, it enters [__1__] waiting.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "busy"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "acquire() 和 release() 操作必須是 [__1__] 的，以避免競爭條件。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "atomic"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "互斥鎖（Mutex Lock）是一種保護臨界區的簡單工具，透過先 [__1__] 鎖然後 [__2__] 鎖來實現。（請用英文小寫回答）",
      "options": [],
      "answers": [
        "acquire/release"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種同步工具可用於解決多種同步問題，而不僅僅是互斥？",
      "options": [
        "互斥鎖",
        "二元信號量",
        "自旋鎖",
        "計數信號量"
      ],
      "answers": [
        "計數信號量"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種同步工具可用於解決多種同步問題，而不僅僅是互斥？",
      "options": [
        "Mutex Lock",
        "Binary Semaphore",
        "Spinlock",
        "Counting Semaphore"
      ],
      "answers": [
        "Counting Semaphore"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "信號（Semaphore）的 wait() 和 signal() 操作必須是不可分割的（indivisible），這是為了什麼？",
      "options": [
        "確保公平性",
        "防止競爭條件",
        "增加吞吐量",
        "提高效率"
      ],
      "answers": [
        "防止競爭條件"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "一個二元信號（binary semaphore）的值只能在什麼範圍內變動？",
      "options": [
        "1到n",
        "0到1",
        "負無限大到正無限大",
        "0到n"
      ],
      "answers": [
        "0到1"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "A binary semaphore's value can only range between what values?",
      "options": [
        "1 and n",
        "0 and 1",
        "Negative infinity to positive infinity",
        "0 and n"
      ],
      "answers": [
        "0 and 1"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the definition of the signal(S) operation?",
      "options": [
        "while (S <= 0) ; S--;",
        "S++;",
        "while (S > 0) ;",
        "S--;"
      ],
      "answers": [
        "S++;"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "信號（Semaphore）的 wait() 操作在信號量值小於或等於零時，會導致程序進入什麼狀態？",
      "options": [
        "等待",
        "就緒",
        "運行",
        "終止"
      ],
      "answers": [
        "等待"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The wait() operation of a semaphore, when the semaphore value is less than or equal to zero, causes the process to enter what state?",
      "options": [
        "Waiting",
        "Ready",
        "Running",
        "Terminated"
      ],
      "answers": [
        "Waiting"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些問題可能在使用信號量（Semaphore）時發生？",
      "options": [
        "護航效應",
        "餓死",
        "死鎖",
        "優先權反轉"
      ],
      "answers": [
        "餓死",
        "死鎖",
        "優先權反轉"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於信號量（Semaphore），以下哪些陳述是正確的？",
      "options": [
        "它是一個整數變數",
        "可以解決各種同步問題",
        "它的操作是原子的",
        "它是一個高階抽象概念"
      ],
      "answers": [
        "它是一個整數變數",
        "可以解決各種同步問題",
        "它的操作是原子的"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於無忙碌等待的信號量（Semaphore），以下哪些陳述是正確的？",
      "options": [
        "S->value 的值可以小於0",
        "block() 操作會將程序放入等待佇列",
        "wakeup() 操作會將程序從等待佇列移到就緒佇列",
        "它有一個關聯的等待佇列"
      ],
      "answers": [
        "S->value 的值可以小於0",
        "block() 操作會將程序放入等待佇列",
        "wakeup() 操作會將程序從等待佇列移到就緒佇列",
        "它有一個關聯的等待佇列"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "The atomicity of signal(S) is implemented by which of the following?",
      "options": [
        "Disabling interrupts",
        "Using a software algorithm",
        "Using atomic hardware instructions",
        "Placing the signal(S) code within a critical section"
      ],
      "answers": [
        "Disabling interrupts",
        "Using atomic hardware instructions",
        "Placing the signal(S) code within a critical section"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The value of a binary semaphore can only range between [__1__] and [__2__] .(Please enclose numbers in quotation marks, e.g., \"9\")",
      "options": [],
      "answers": [
        "\"0\"/\"1\""
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "One way to implement a semaphore is to use a [__1__] queue where each entry contains a value and a pointer to the next record in the list.(Please answer in lowercase English)",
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
      "question": "A semaphore is a synchronization tool that provides more [__1__] ways than mutex locks for processes to synchronize their activities.(Please answer in lowercase English)",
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
      "question": "The definition of the wait(S) operation is while (S <= 0) ; S--; What type of waiting is this? [__1__] (Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "busy wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 信號量的值可以是一個不受限制的整數。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "counting"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The value of a [__1__] semaphore can range over an unrestricted integer domain.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "counting"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "監視器中的條件變數（condition variable）主要用於什麼目的？",
      "options": [
        "執行互斥",
        "實作原子操作",
        "追蹤鎖的可用性",
        "讓程序等待特定條件"
      ],
      "answers": [
        "讓程序等待特定條件"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the main purpose of a condition variable in a monitor?",
      "options": [
        "To enforce mutual exclusion",
        "To implement atomic operations",
        "To track the availability of a lock",
        "To allow processes to wait for a specific condition"
      ],
      "answers": [
        "To allow processes to wait for a specific condition"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪種機制確保只有一個程序可以同時在監視器（monitor）內活躍？",
      "options": [
        "抽象資料型別",
        "網絡量",
        "互斥鎖",
        "條件變數"
      ],
      "answers": [
        "互斥鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "監視器（Monitor）中的 x.wait() 操作會將程序掛起直到什麼情況發生？",
      "options": [
        "直到所有其他程序都進入臨界區",
        "直到另一個程序呼叫 x.signal()",
        "直到程序被排程器喚醒",
        "直到定時器過期"
      ],
      "answers": [
        "直到另一個程序呼叫 x.signal()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種同步工具被視為一種高階的抽象概念，提供便利且有效的程序同步機制？",
      "options": [
        "自旋鎖",
        "互斥鎖",
        "信號量",
        "監視器"
      ],
      "answers": [
        "監視器"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪種同步工具提供了 wait() 和 signal() 操作？",
      "options": [
        "監視器",
        "信號量",
        "條件變數",
        "互斥鎖"
      ],
      "answers": [
        "信號量",
        "條件變數"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which synchronization tools provide wait() and signal() operations?",
      "options": [
        "Monitors",
        "Semaphores",
        "Condition variables",
        "Mutex locks"
      ],
      "answers": [
        "Semaphores",
        "Condition variables"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪種同步工具提供了 wait() 和 signal() 操作？",
      "options": [
        "Monitors",
        "Semaphores",
        "Condition variables",
        "Mutex locks"
      ],
      "answers": [
        "Semaphores",
        "Condition variables"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Regarding Monitors, which of the following statements are correct?",
      "options": [
        "It is a high-level abstraction",
        "Internal variables are only accessible by code within the monitor",
        "Only one process can be active within the monitor at a time",
        "It can solve all synchronization problems"
      ],
      "answers": [
        "It is a high-level abstraction",
        "Internal variables are only accessible by code within the monitor",
        "Only one process can be active within the monitor at a time"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "監視器中條件變數的兩個主要操作是什麼？",
      "options": [
        "release()",
        "acquire()",
        "wait()",
        "signal()"
      ],
      "answers": [
        "wait()",
        "signal()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the two main operations of a condition variable in a monitor?",
      "options": [
        "release()",
        "acquire()",
        "wait()",
        "signal()"
      ],
      "answers": [
        "wait()",
        "signal()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當一個程序調用 x.wait() 操作時，它會被掛起直到另一個程序調用 x.[__1__]()。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "signal"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A condition variable in a monitor allows a process to suspend its execution until a specific [__1__] is met.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "condition"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪個不是作業系統的經典同步問題？",
      "options": [
        "銀行家演算法",
        "哲學家進餐問題",
        "讀者－寫者問題",
        "生產者－消費者問題"
      ],
      "answers": [
        "銀行家演算法"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following is not a classic synchronization problem in operating systems?",
      "options": [
        "Banker's Algorithm",
        "Dining-Philosophers Problem",
        "Readers-Writers Problem",
        "Producer-Consumer Problem"
      ],
      "answers": [
        "Banker's Algorithm"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是作業系統中用來解決同步問題的經典範例？",
      "options": [
        "銀行家演算法",
        "讀者－寫者問題",
        "哲學家進餐問題",
        "有界緩衝區問題"
      ],
      "answers": [
        "讀者－寫者問題",
        "哲學家進餐問題",
        "有界緩衝區問題"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which are classic examples used to solve synchronization problems in operating systems?",
      "options": [
        "Banker's Algorithm",
        "Readers and Writers Problem",
        "Dining-Philosophers Problem",
        "Bounded-Buffer Problem"
      ],
      "answers": [
        "Readers and Writers Problem",
        "Dining-Philosophers Problem",
        "Bounded-Buffer Problem"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是作業系統中用來解決同步問題的經典範例？",
      "options": [
        "Banker's Algorithm",
        "Readers and Writers Problem",
        "Dining-Philosophers Problem",
        "Bounded-Buffer Problem"
      ],
      "answers": [
        "Readers and Writers Problem",
        "Dining-Philosophers Problem",
        "Bounded-Buffer Problem"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "signal(mutex) 和 signal(full) 都是在有界緩衝區問題的哪一個程序中使用的？",
      "options": [
        "兩者都使用",
        "都不使用",
        "生產者",
        "消費者"
      ],
      "answers": [
        "生產者"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "signal(mutex) and signal(full) are both used in which process of the Bounded-Buffer Problem?",
      "options": [
        "Both use it",
        "Neither uses it",
        "Producer",
        "Consumer"
      ],
      "answers": [
        "Producer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "wait(full) 和 signal(empty) 是在有界緩衝區問題的哪一個程序中使用的？",
      "options": [
        "消費者",
        "都不使用",
        "兩者都使用",
        "生產者"
      ],
      "answers": [
        "消費者"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Bounded-buffer problem（有界緩衝區問題）中，mutex semaphore的初始值是多少？",
      "options": [
        "是 n-1",
        "是 1",
        "是 0",
        "是 n"
      ],
      "answers": [
        "是 1"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在有界緩衝區問題中，消費者等待哪一個信號量？",
      "options": [
        "mutex",
        "empty",
        "buffer",
        "full"
      ],
      "answers": [
        "full"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the Bounded-Buffer Problem, which semaphore does the consumer wait on?",
      "options": [
        "mutex",
        "empty",
        "buffer",
        "full"
      ],
      "answers": [
        "full"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "wait(empty) 和 wait(mutex) 都是在有界緩衝區問題的哪一個程序中使用的？",
      "options": [
        "都不使用",
        "生產者",
        "消費者",
        "兩者都使用"
      ],
      "answers": [
        "生產者"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "wait(empty) and wait(mutex) are both used in which process of the Bounded-Buffer Problem?",
      "options": [
        "Neither uses it",
        "Producer",
        "Consumer",
        "Both use it"
      ],
      "answers": [
        "Producer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "signal(full) 是在有界緩衝區問題的哪一個程序中使用的？",
      "options": [
        "兩者都使用",
        "消費者",
        "都不使用",
        "生產者"
      ],
      "answers": [
        "生產者"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在界限緩衝區問題（Bounded-Buffer Problem）中，empty 信號量的初始值是多少？",
      "options": [
        "是 n",
        "是 0",
        "是 -1",
        "是 1"
      ],
      "answers": [
        "是 n"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在使用semaphore解決 Bounded-Buffer Problem 時，生產者在將項目加入緩衝區前會執行哪一個操作？",
      "options": [
        "wait(empty)",
        "wait(full)",
        "signal(empty)",
        "signal(full)"
      ],
      "answers": [
        "wait(empty)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在有界緩衝區問題中，哪些信號量被初始化為非零值？",
      "options": [
        "full",
        "empty",
        "wait",
        "mutex"
      ],
      "answers": [
        "empty",
        "mutex"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In the Bounded-Buffer Problem, which semaphores are initialized to a non-zero value?",
      "options": [
        "wait",
        "full",
        "mutex",
        "empty"
      ],
      "answers": [
        "mutex",
        "empty"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The signal(empty) operation is used in the [__1__] process of the Bounded-Buffer Problem.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "consumer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "signal(full) 是在 [__1__] 之後執行的操作，用於通知消費者可以從緩衝區中取出一個項目。",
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
      "question": "The signal(full) operation is executed after [__1__] to notify the consumer that an item can be removed from the buffer.",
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
      "question": "在有界緩衝區問題中，wait(empty) 和 wait(mutex) 都是在 [__1__] 程序中使用的。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "producer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一種同步問題允許多個讀者同時存取共享資料集，但只允許一個寫者存取？",
      "options": [
        "有界緩衝區問題",
        "讀者－寫者問題",
        "生產者－消費者問題",
        "哲學家進餐問題"
      ],
      "answers": [
        "讀者－寫者問題"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which synchronization problem allows multiple readers to access a shared dataset at the same time, but only one writer?",
      "options": [
        "Bounded-Buffer Problem",
        "Readers-Writers Problem",
        "Producer-Consumer Problem",
        "Dining-Philosophers Problem"
      ],
      "answers": [
        "Readers-Writers Problem"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一種同步問題允許多個讀者同時存取共享資料集，但只允許一個寫者存取？",
      "options": [
        "Bounded-Buffer Problem",
        "Readers-Writers Problem",
        "Producer-Consumer Problem",
        "Dining-Philosophers Problem"
      ],
      "answers": [
        "Readers-Writers Problem"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the solution to the Readers-Writers Problem, what is the purpose of the read_count variable?",
      "options": [
        "To track the number of writers",
        "To track the number of readers",
        "To track the number of completed tasks",
        "To track the number of waiting processes"
      ],
      "answers": [
        "To track the number of readers"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在Reader-Writer問題中，允許多個Reader同時存取共享資料集，但Writer則如何？",
      "options": [
        "優先於讀者存取",
        "必須與其他讀者競爭",
        "隨時可以存取",
        "只能在沒有讀者或其他寫者時存取"
      ],
      "answers": [
        "只能在沒有讀者或其他寫者時存取"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "共享資料一次只允許一個寫者存取；寫者寫入時不能有讀者或其他寫者存取。這是哪個同步問題？",
      "options": [
        "哲學家進餐問題",
        "生產者－消費者問題",
        "讀者－寫者問題",
        "銀行家演算法"
      ],
      "answers": [
        "讀者－寫者問題"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "A single writer can access the shared dataset, and when the writer is writing, no readers or writers are allowed to access it. Which synchronization problem does this describe?",
      "options": [
        "Dining-Philosophers Problem",
        "Producer-Consumer Problem",
        "Readers-Writers Problem",
        "Banker's Algorithm"
      ],
      "answers": [
        "Readers-Writers Problem"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在Reader-Writer問題的解決方案中，哪些Semaphores被使用？",
      "options": [
        "full",
        "read_count",
        "rw_mutex",
        "mutex"
      ],
      "answers": [
        "rw_mutex",
        "mutex"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Reader-Writer問題的解決方案可能會影響什麼問題？",
      "options": [
        "餓死",
        "死鎖",
        "活鎖",
        "優先權反轉"
      ],
      "answers": [
        "餓死",
        "死鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "讀者-寫者問題（Readers-Writers Problem）允許 [__1__] 個讀者同時存取共享資料集，但只允許 [__2__] 個寫者存取。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "multiple/single"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The Readers-Writers Problem allows [__1__] readers to access the shared dataset at the same time, but only a [__2__] writer.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "multiple/single"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在讀者-寫者問題的解決方案中，read_count 變數用來追蹤有多少個 [__1__] 正在讀取。",
      "options": [],
      "answers": [
        "readers"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪一項是哲學家進餐問題的解決方法？",
      "options": [
        "使用監視器",
        "使用單一信號量",
        "使用自旋鎖",
        "停用中斷"
      ],
      "answers": [
        "使用監視器"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which is one of the solutions to the Dining Philosophers Problem?",
      "options": [
        "Using a monitor",
        "Using a single semaphore",
        "Using spinlocks",
        "Disabling interrupts"
      ],
      "answers": [
        "Using a monitor"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哲學家進餐問題（Dining-Philosophers Problem）是用來測試什麼的經典同步問題？",
      "options": [
        "網路傳遞機制",
        "新的同步方案",
        "資源分配演算法",
        "鎖定效能"
      ],
      "answers": [
        "新的同步方案"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哲學家進餐問題（Dining-Philosophers Problem）是用來測試什麼的經典同步問題？",
      "options": [
        "資源分配演算法",
        "訊號傳遞機制",
        "鎖定效能",
        "新的同步方案"
      ],
      "answers": [
        "新的同步方案"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在哲學家進餐問題的Semaphore解決方案中，每個哲學家需要取得幾根筷子才能開始進食？",
      "options": [
        "兩根",
        "四根",
        "三根",
        "一根"
      ],
      "answers": [
        "兩根"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在哲學家進餐問題的Semaphore解決方案中，每個哲學家需要取得幾根筷子才能開始進食？",
      "options": [
        "two",
        "four",
        "three",
        "one"
      ],
      "answers": [
        "two"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在哲學家進餐問題中，共享的資料集是什麼？",
      "options": [
        "刀子",
        "叉子",
        "麵包",
        "米飯"
      ],
      "answers": [
        "米飯"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哲學家進餐問題的semaphore解決方案中，可能導致什麼問題？",
      "options": [
        "餓死",
        "死鎖",
        "優先權反轉",
        "活鎖"
      ],
      "answers": [
        "死鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The semaphore solution to the Dining Philosophers Problem can lead to what issue?",
      "options": [
        "Starvation",
        "Deadlock",
        "Priority inversion",
        "Livelock"
      ],
      "answers": [
        "Deadlock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在哲學家進餐問題的監視器解決方案中，每個哲學家在嘗試進食時會呼叫哪些方法？",
      "options": [
        "putdown(i)",
        "test(i)",
        "pickup(i)",
        "eat()"
      ],
      "answers": [
        "putdown(i)",
        "pickup(i)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在哲學家進餐問題的解決方案中，為了避免死鎖，可以採取哪些方法？",
      "options": [
        "讓一個哲學家總是在他所有鄰居都吃飽後才吃",
        "一個哲學家不能在沒有拿到兩根筷子的情況下拿任何一根",
        "讓最多四個哲學家同時嘗試進食",
        "奇數號哲學家先拿左邊筷子，偶數號哲學家先拿右邊筷子"
      ],
      "answers": [
        "讓最多四個哲學家同時嘗試進食",
        "奇數號哲學家先拿左邊筷子，偶數號哲學家先拿右邊筷子"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在哲學家進餐問題中，每個哲學家會交替地進行 [__1__] 和 [__2__] 的動作。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "thinking/eating"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Dining Philosophers Problem, each philosopher spends their life alternating between [__1__] and [__2__].(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "thinking/eating"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "哲學家進餐問題的一個監視器解決方案，雖然沒有死鎖，但可能會導致 [__1__] 。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "starvation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A monitor solution to the dining philosophers problem, while deadlock-free, may lead to [__1__] .(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "starvation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "哲學家進餐問題的一個簡單信號量解決方案可能導致 [__1__] 。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "deadlock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the semaphore solution to the Dining Philosophers Problem, each philosopher picks up the [__1__] with indices i and (i + 1) % 5.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "chopsticks"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "哲學家進餐問題中的共享資料集是 [__1__] 。（請用小寫英文回答 字母間留一個空白）",
      "options": [],
      "answers": [
        "bowl of rice"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The shared dataset in the Dining-Philosophers Problem is the [__1__] .(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "bowl of rice"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Windows 作業系統中，哪種同步機制使用了一個整數的計數器？",
      "options": [
        "互斥鎖",
        "信號量",
        "自旋鎖",
        "事件"
      ],
      "answers": [
        "信號量"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Windows 作業系統中，哪種同步機制使用了一個整數的計數器？",
      "options": [
        "Mutex",
        "Semaphore",
        "Spinlock",
        "Event"
      ],
      "answers": [
        "Semaphore"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Solaris 的同步機制，例如自適應互斥鎖，主要是為了解決什麼問題？",
      "options": [
        "記憶體管理",
        "忙碌等待",
        "程式碼複雜性",
        "效能和效率"
      ],
      "answers": [
        "效能和效率"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Solaris 作業系統中的自適應互斥鎖（adaptive mutex）在什麼情況下會從忙碌等待轉換為阻塞？",
      "options": [
        "鎖被另一顆CPU上的執行緒持有",
        "鎖被短暫持有",
        "鎖被非運行狀態的執行緒持有",
        "鎖沒有被持有"
      ],
      "answers": [
        "鎖被非運行狀態的執行緒持有"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Linux 的 futex 是一種什麼機制？",
      "options": [
        "使用者空間的同步工具",
        "混合的同步工具",
        "純粹的忙碌等待",
        "核心級別的同步工具"
      ],
      "answers": [
        "混合的同步工具"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What kind of mechanism is Linux's futex?",
      "options": [
        "A user-space synchronization tool",
        "A hybrid synchronization tool",
        "Pure busy waiting",
        "A kernel-level synchronization tool"
      ],
      "answers": [
        "A hybrid synchronization tool"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪個是 Windows 核心使用的同步原語？",
      "options": [
        "事件物件",
        "信號量",
        "監視器",
        "test_and_set"
      ],
      "answers": [
        "事件物件"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following is a synchronization primitive used in the Windows kernel?",
      "options": [
        "Event object",
        "Semaphore",
        "Monitor",
        "test_and_set"
      ],
      "answers": [
        "Event object"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 Linux 核心中的同步，以下哪些陳述是正確的？",
      "options": [
        "核心程式碼不會有競爭條件",
        "Linux 核心使用信號量",
        "Linux 核心是搶佔式的",
        "futexes 是一種混合的同步機制"
      ],
      "answers": [
        "Linux 核心使用信號量",
        "Linux 核心是搶佔式的",
        "futexes 是一種混合的同步機制"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Regarding synchronization in the Linux kernel, which of the following statements are correct?",
      "options": [
        "The kernel code is free of race conditions",
        "The Linux kernel uses semaphores",
        "The Linux kernel is preemptive",
        "futexes are a hybrid synchronization mechanism"
      ],
      "answers": [
        "The Linux kernel uses semaphores",
        "The Linux kernel is preemptive",
        "futexes are a hybrid synchronization mechanism"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是 Solaris 作業系統中實施的同步機制？",
      "options": [
        "自旋鎖",
        "條件變數",
        "讀寫鎖",
        "自適應互斥鎖"
      ],
      "answers": [
        "條件變數",
        "讀寫鎖",
        "自適應互斥鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which synchronization mechanisms are implemented in the Solaris operating system?",
      "options": [
        "Spinlocks",
        "Condition variables",
        "Reader-writer locks",
        "Adaptive mutexes"
      ],
      "answers": [
        "Condition variables",
        "Reader-writer locks",
        "Adaptive mutexes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是 POSIX 標準中定義的同步機制？",
      "options": [
        "信號量",
        "條件變數",
        "互斥鎖",
        "監視器"
      ],
      "answers": [
        "信號量",
        "條件變數",
        "互斥鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are synchronization mechanisms defined in the POSIX standard?",
      "options": [
        "Semaphores",
        "Condition variables",
        "Mutexes",
        "Monitors"
      ],
      "answers": [
        "Semaphores",
        "Condition variables",
        "Mutexes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是 POSIX 標準中定義的同步機制？",
      "options": [
        "Semaphores",
        "Condition variables",
        "Mutexes",
        "Monitors"
      ],
      "answers": [
        "Semaphores",
        "Condition variables",
        "Mutexes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Windows 核心的同步機制包括哪些？",
      "options": [
        "信號量",
        "自旋鎖",
        "互斥鎖",
        "事件"
      ],
      "answers": [
        "信號量",
        "自旋鎖",
        "互斥鎖",
        "事件"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are synchronization mechanisms of the Windows kernel?",
      "options": [
        "Semaphores",
        "Spinlocks",
        "Mutexes",
        "Events"
      ],
      "answers": [
        "Semaphores",
        "Spinlocks",
        "Mutexes",
        "Events"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是屬於作業系統核心的同步機制？",
      "options": [
        "信號量",
        "自旋鎖",
        "條件變數",
        "互斥鎖"
      ],
      "answers": [
        "信號量",
        "自旋鎖",
        "條件變數",
        "互斥鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是屬於作業系統核心的同步機制？",
      "options": [
        "Semaphores",
        "Spinlocks",
        "Condition variables",
        "Mutexes"
      ],
      "answers": [
        "Semaphores",
        "Spinlocks",
        "Condition variables",
        "Mutexes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些機制在 Java 中用於同步？",
      "options": [
        "ReentrantLock 類別",
        "synchronized 關鍵字",
        "Semaphore 類別",
        "事務記憶體"
      ],
      "answers": [
        "ReentrantLock 類別",
        "synchronized 關鍵字",
        "Semaphore 類別"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Solaris 使用一種名為 [__1__] 的互斥鎖來提高效率，它會先作為自旋鎖，如果鎖被另一顆CPU上的執行緒持有，則會自旋。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "adaptive"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Solaris uses a type of mutex called an [__1__] mutex for efficiency, which starts as a spinlock and spins if the lock is held by a thread on another CPU.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "adaptive"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 Linux 中， [__1__] 是一種混合的同步機制，它在使用者空間和核心之間提供高效的互斥。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "futex"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Windows 排程器使用了 dispatcher 物件，例如 mutexes、semaphores 和 [__1__] 來進行同步。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "events"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Pthreads provides an API for synchronization, including mutexes and [__1__] .(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "semaphores"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The volatile keyword in Java is used to ensure that read and write operations to a variable are not [__1__] .(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "reordered"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Java 中，哪一個關鍵字可以用來確保方法或程式碼區塊的原子性？",
      "options": [
        "volatile",
        "atomic",
        "synchronized",
        "transient"
      ],
      "answers": [
        "synchronized"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種程式設計語言的變數是不可變的（immutable），有助於避免資料競爭？",
      "options": [
        "Java",
        "C++",
        "功能性程式設計語言",
        "Python"
      ],
      "answers": [
        "功能性程式設計語言"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which type of programming language's variables are immutable, helping to avoid data races?",
      "options": [
        "Functional Programming Languages",
        "Python",
        "Java",
        "C++"
      ],
      "answers": [
        "Functional Programming Languages"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種程式設計語言的變數是不可變的（immutable），有助於避免資料競爭？",
      "options": [
        "Java",
        "C++",
        "Functional Programming Languages",
        "Python"
      ],
      "answers": [
        "Functional Programming Languages"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "記憶體交易（memory transaction）中的讀寫操作序列，是以何種方式執行？",
      "options": [
        "（選項因遮罩未能完整辨識）",
        "並行地",
        "循序地",
        "以原子方式"
      ],
      "answers": [
        "以原子方式"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "A memory transaction is a sequence of read-write operations to memory that are performed in what way?",
      "options": [
        "（選項因遮罩未能完整辨識）",
        "Concurrently",
        "Sequentially",
        "Atomically"
      ],
      "answers": [
        "Atomically"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是解決同步問題的替代方法？",
      "options": [
        "OpenMP",
        "功能性程式設計語言",
        "事務記憶體",
        "忙碌等待"
      ],
      "answers": [
        "OpenMP",
        "功能性程式設計語言",
        "事務記憶體"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which are alternative approaches to solving synchronization problems?",
      "options": [
        "OpenMP",
        "Functional Programming Languages",
        "Transactional Memory",
        "Busy waiting"
      ],
      "answers": [
        "OpenMP",
        "Functional Programming Languages",
        "Transactional Memory"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於功能性程式設計語言，以下哪些陳述是正確的？",
      "options": [
        "變數是不可變的",
        "Erlang 和 Scala 是此類語言的例子",
        "它們不維護狀態",
        "它們可以避免資料競爭"
      ],
      "answers": [
        "變數是不可變的",
        "Erlang 和 Scala 是此類語言的例子",
        "它們不維護狀態",
        "它們可以避免資料競爭"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "功能性程式設計語言的變數是 [__1__] 的，這意味著它們一旦被賦值就不能改變狀態。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "immutable"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Variables in functional programming languages are [__1__] , which means they cannot change state once they have been assigned a value.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "immutable"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "事務記憶體（Transactional Memory）中的讀寫操作序列會以 [__1__] 方式執行。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "atomically"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是一個高階的平行程式設計API，它使用編譯器指令來處理臨界區。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "openmp"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a high-level parallel programming API that uses compiler directives to handle critical sections.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "openmp"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Starvation refers to a process being indefinitely [__1__] .(Please answer in lowercase English)",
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
      "question": "Which mechanisms are used for synchronization in Java?",
      "options": [
        "The Semaphore class",
        "The ReentrantLock class",
        "The synchronized keyword",
        "Transactional memory"
      ],
      "answers": [
        "The Semaphore class",
        "The ReentrantLock class",
        "The synchronized keyword"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪項不屬於操作系統的經典同步問題？",
      "options": [
        "讀者-寫者問題",
        "銀行家演算法",
        "哲學家進餐問題",
        "生產者-消費者問題"
      ],
      "answers": [
        "銀行家演算法"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Regarding semaphores without busy waiting, which of the following statements are correct?",
      "options": [
        "The block() operation places the process on the waiting queue",
        "The wakeup() operation moves a process from the waiting queue to the ready queue",
        "The value of S->value can be less than 0",
        "It has an associated waiting queue"
      ],
      "answers": [
        "The block() operation places the process on the waiting queue",
        "The wakeup() operation moves a process from the waiting queue to the ready queue",
        "The value of S->value can be less than 0",
        "It has an associated waiting queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following synchronization mechanisms are implemented using atomic hardware instructions?",
      "options": [
        "Semaphore",
        "Compare-and-Swap",
        "Mutex Lock",
        "Test-and-Set"
      ],
      "answers": [
        "Compare-and-Swap",
        "Mutex Lock",
        "Test-and-Set"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What problem do Solaris synchronization mechanisms, such as adaptive mutexes, primarily aim to solve?",
      "options": [
        "Performance and efficiency",
        "Busy waiting",
        "Memory management",
        "Code complexity"
      ],
      "answers": [
        "Performance and efficiency"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種同步工具提供了 wait() 和 signal() 兩個原子操作？",
      "options": [
        "Mutex Lock",
        "Spinlock",
        "Semaphore",
        "Monitor"
      ],
      "answers": [
        "Semaphore"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The acquire() and release() operations must be [__1__] to avoid race conditions.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "atomic"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 要求，一個程序請求進入其臨界區後，在該請求被授予之前，其他程序被允許進入其臨界區的次數必須有一個界限。(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "bounded waiting"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Java, which keyword can be used to ensure the atomicity of a method or code block?",
      "options": [
        "atomic",
        "volatile",
        "synchronized",
        "transient"
      ],
      "answers": [
        "synchronized"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在一個搶佔式核心（preemptive kernel）中，哪些情況可能導致程序被搶佔？",
      "options": [
        "當它等待事件完成時",
        "當它從核心模式切換到用戶模式",
        "當它從用戶模式切換到核心模式",
        "當中斷發生時"
      ],
      "answers": [
        "當它從用戶模式切換到核心模式",
        "當中斷發生時"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Solaris 作業系統中的自適應互斥鎖（adaptive mutex）在什麼情況下會從忙碌等待轉換為阻塞？",
      "options": [
        "鎖被短暫持有",
        "鎖被另一個CPU上的執行緒持有",
        "鎖被非運行狀態的執行緒持有",
        "鎖沒有被持有"
      ],
      "answers": [
        "鎖被非運行狀態的執行緒持有"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當一個程序在臨界區內執行時，沒有其他程序可以進入其臨界區。這描述了哪一個解決臨界區問題的要求？",
      "options": [
        "互斥",
        "進度",
        "原子性",
        "有限等待"
      ],
      "answers": [
        "互斥"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "許多系統提供對實現臨界區程式碼的硬體 [__1__] 。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "support"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Regarding a Semaphore, which of the following statements are correct?",
      "options": [
        "It is a high-level abstraction",
        "Its operations are atomic",
        "It is an integer variable",
        "It can solve various synchronization problems"
      ],
      "answers": [
        "Its operations are atomic",
        "It is an integer variable",
        "It can solve various synchronization problems"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are synchronization mechanisms belonging to the operating system kernel?",
      "options": [
        "Condition variables",
        "Spinlocks",
        "Semaphores",
        "Mutexes"
      ],
      "answers": [
        "Condition variables",
        "Spinlocks",
        "Semaphores",
        "Mutexes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which hardware instruction can atomically test a memory word and set its value?",
      "options": [
        "wait()",
        "compare_and_swap()",
        "test_and_set()",
        "signal()"
      ],
      "answers": [
        "test_and_set()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "When a process invokes the x.wait() operation, it is suspended until another process invokes x. [__1__] .(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "signal"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the bounded-buffer problem, wait(empty) and wait(mutex) are both used in the [__1__] process.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "producer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一個是哲學家進餐問題的解決方案之一？",
      "options": [
        "使用一個信號量",
        "使用自旋鎖",
        "使用一個監視器",
        "禁用中斷"
      ],
      "answers": [
        "使用一個監視器"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the Readers-Writers problem, multiple readers can access the shared dataset at the same time, but how about a writer?",
      "options": [
        "Can only access when there are no readers or writers",
        "Has priority over readers",
        "Can access at any time",
        "Must compete with other readers"
      ],
      "answers": [
        "Can only access when there are no readers or writers"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A monitor is a high-level abstraction that is an [__1__] data type, and its internal variables are only accessible by code within the monitor.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "abstract"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A simple semaphore solution to the Dining Philosophers Problem can lead to a [__1__] .(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "deadlock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What problems can the solution to the Readers-Writers Problem have?",
      "options": [
        "Starvation",
        "Livelock",
        "Deadlock",
        "Priority inversion"
      ],
      "answers": [
        "Starvation",
        "Deadlock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] requirement states that a bound must exist on the number of times that other processes are allowed to enter their critical sections after a process has made a request to enter its critical section and before that request is granted.(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "bounded waiting"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當一個程序從等待佇列中被喚醒時，它會被放入哪一個佇列？",
      "options": [
        "阻塞佇列",
        "就緒佇列",
        "運行佇列",
        "終止佇列"
      ],
      "answers": [
        "就緒佇列"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "臨界區（Critical-section）是指程序中哪一部分的程式碼？",
      "options": [
        "呼叫系統服務的區段",
        "執行I/O操作的區段",
        "產生新行程的區段",
        "改變共享變數的區段"
      ],
      "answers": [
        "改變共享變數的區段"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In Linux, a [__1__] is a hybrid synchronization mechanism that provides efficient mutex between user space and the kernel.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "futex"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "監視器是一種高階抽象概念，它是一個 [__1__] 資料型別，其內部變數只能被監視器內的程式碼存取。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "abstract"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the Solaris operating system, when does an adaptive mutex switch from busy waiting to blocking?",
      "options": [
        "When the lock is held by a non-run-state thread",
        "When the lock is held by a thread on another CPU",
        "When the lock is held for a short period",
        "When the lock is not held"
      ],
      "answers": [
        "When the lock is held by a non-run-state thread"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which locking mechanisms are implemented using atomic hardware instructions?",
      "options": [
        "Read-write locks",
        "Spinlocks",
        "Mutexes",
        "Semaphores"
      ],
      "answers": [
        "Spinlocks",
        "Mutexes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In the Bounded-Buffer Problem, the wait() operation is used for which semaphores?",
      "options": [
        "empty",
        "full",
        "mutex",
        "synch"
      ],
      "answers": [
        "empty",
        "mutex"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "When a process is woken up from a waiting queue, which queue is it placed in?",
      "options": [
        "The terminated queue",
        "The blocked queue",
        "The running queue",
        "The ready queue"
      ],
      "answers": [
        "The ready queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在Reader-Writer問題中，允許多個Reader同時存取共享資料集，但Writer則如何？",
      "options": [
        "必須與其他讀者競爭",
        "優先於讀者存取",
        "只能在沒有讀者或寫者時存取",
        "隨時可以存取"
      ],
      "answers": [
        "只能在沒有讀者或寫者時存取"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the Dining Philosophers Problem, what is the shared dataset?",
      "options": [
        "Forks",
        "Knives",
        "Bread",
        "Rice"
      ],
      "answers": [
        "Rice"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The Dining-Philosophers Problem is a classic synchronization problem used to test what?",
      "options": [
        "Message passing mechanisms",
        "New synchronization schemes",
        "Resource allocation algorithms",
        "Locking performance"
      ],
      "answers": [
        "New synchronization schemes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following synchronization tools is a busy-waiting lock mechanism?",
      "options": [
        "Mutex Lock",
        "Monitor",
        "Condition Variable",
        "Semaphore with waiting queue"
      ],
      "answers": [
        "Mutex Lock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The sequence of read-write operations in transactional memory are performed [__1__] .(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "atomically"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪種機制確保只有一個程序可以同時在監視器（monitor）內活躍？",
      "options": [
        "抽象資料型別",
        "互斥鎖",
        "訊號量",
        "條件變數"
      ],
      "answers": [
        "互斥鎖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 7 章：程序同步",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Regarding functional programming languages, which of the following statements are correct?",
      "options": [
        "Variables are immutable",
        "Erlang and Scala are examples of such languages",
        "They can avoid data races",
        "They do not maintain state"
      ],
      "answers": [
        "Variables are immutable",
        "Erlang and Scala are examples of such languages",
        "They can avoid data races",
        "They do not maintain state"
      ]
    }
  ]
});
