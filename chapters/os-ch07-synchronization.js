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
    }
  ]
});
