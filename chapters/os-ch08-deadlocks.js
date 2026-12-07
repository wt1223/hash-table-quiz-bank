// 作業系統題庫 — 第 8 章：死結（Deadlocks）
// 後續新增其他章節時，可複製此檔結構並於 index.html 引入 <script src="chapters/os-chXX-xxx.js"></script>
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "os-ch08",
  "course": "作業系統",
  "name": "第 8 章：死結",
  "questions": [
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結處理的四種主要方法是：預防、避免、偵測和[__1__]。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "recovery"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "If a system can find a sequence in which resources can be allocated to all processes without causing a deadlock what is this state called?",
      "options": [
        "Safe state",
        "Unsafe state",
        "Invalid state",
        "Deadlock state"
      ],
      "answers": [
        "Safe state"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following is NOT a method for deadlock recovery?",
      "options": [
        "Deadlock prevention",
        "Process termination",
        "All of the above",
        "Resource preemption"
      ],
      "answers": [
        "Deadlock prevention"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "如果一個系統無法找到一個安全序列，則其狀態為？",
      "options": [
        "不安全狀態",
        "已終止",
        "安全狀態",
        "死結狀態"
      ],
      "answers": [
        "不安全狀態"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是死結處理方法中最為靈活的一種，因為它不需要對資源使用做出任何假設。(請用小寫英文回答 單字間留一個空白)",
      "options": [],
      "answers": [
        "deadlock detection"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A major disadvantage of deadlock detection algorithms is the potential for high [__1__].(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "overhead"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the disadvantages of Deadlock Prevention?",
      "options": [
        "It can lead to starvation",
        "It can lead to low resource utilization",
        "It is complex to implement",
        "It can lead to a decrease in system performance"
      ],
      "answers": [
        "It can lead to low resource utilization",
        "It can lead to starvation",
        "It can lead to a decrease in system performance"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a resource-allocation graph what does an edge between a process and a resource represent?",
      "options": [
        "A resource is released",
        "A resource is held or requested",
        "A resource is locked",
        "A resource is being used"
      ],
      "answers": [
        "A resource is held or requested"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "為了打破[__1__]，可以實施一個嚴格的資源排序，並要求程序按照該順序請求資源。(請用小寫英文回答 單字間留一個空白)",
      "options": [],
      "answers": [
        "circular wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是死結偵測演算法的一部分，它會定期運行來檢查系統中是否存在死結。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "detection"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結恢復的一種方法是[__1__]，這包括將死結進程的資源強制從其手中取回。(請用小寫英文回答,單字間留一個空白)",
      "options": [],
      "answers": [
        "resource preemption"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following is NOT one of the four necessary conditions for a deadlock to occur?",
      "options": [
        "Hold and Wait",
        "Mutual Exclusion",
        "Resource Priority",
        "Circular Wait"
      ],
      "answers": [
        "Resource Priority"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]問題是一個經典的死結範例，其中五位哲學家共用五支叉子。(請用小寫英文回答 單字間用-連接)",
      "options": [],
      "answers": [
        "dining-philosophers"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following can cause a system to go from a safe state to an unsafe state?",
      "options": [
        "A process releases a resource",
        "A process terminates",
        "A process requests a resource while in an unsafe state",
        "A process requests a new resource"
      ],
      "answers": [
        "A process requests a new resource"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是死結處理的方法？",
      "options": [
        "鎖定,釋放,重新啟動",
        "預防,避免,偵測",
        "等待,通知,終止",
        "偵測,恢復,終止"
      ],
      "answers": [
        "預防,避免,偵測",
        "偵測,恢復,終止"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結避免演算法中，如果一個程序P請求一個資源，這個請求會被拒絕，除非滿足什麼條件？",
      "options": [
        "P是唯一的程序",
        "滿足請求後系統仍處於安全狀態",
        "P已經終止",
        "P的所有資源都已被分配"
      ],
      "answers": [
        "滿足請求後系統仍處於安全狀態"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is a disadvantage of deadlock prevention?",
      "options": [
        "It is complex to implement",
        "It can lead to low resource utilization",
        "It cannot guarantee no deadlocks",
        "It increases system overhead"
      ],
      "answers": [
        "It can lead to low resource utilization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種死結處理方法是最簡單但可能導致最低資源利用率的？",
      "options": [
        "預防",
        "偵測",
        "恢復",
        "避免"
      ],
      "answers": [
        "預防"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In deadlock detection when there is only a single instance of each resource type what graph is typically used to detect deadlocks?",
      "options": [
        "Resource-allocation graph",
        "Flowchart",
        "State transition diagram",
        "Wait-for graph"
      ],
      "answers": [
        "Wait-for graph"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪一個死結的必要條件與互斥鎖（mutex locks）最相關？",
      "options": [
        "無搶佔",
        "佔用與等待",
        "循環等待",
        "互斥"
      ],
      "answers": [
        "互斥"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪兩種死結處理方法是基於「在死結發生前」的考量？",
      "options": [
        "死結恢復",
        "死結預防",
        "死結避免",
        "死結偵測"
      ],
      "answers": [
        "死結預防",
        "死結避免"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A disadvantage of deadlock prevention is that it can lead to low [__1__].((Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "resource utilization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "銀行家演算法（Banker's Algorithm）是一種死結避免方法，它的目標是確保系統始終處於何種狀態？",
      "options": [
        "穩定狀態",
        "安全狀態",
        "不安全狀態",
        "資源充足狀態"
      ],
      "answers": [
        "安全狀態"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are implementation methods for Deadlock Prevention?",
      "options": [
        "Requiring a process to request all resources at once or none at all",
        "Using a single mutex lock to protect all resources",
        "Implementing a strict resource ordering",
        "Requiring all resources to be shareable"
      ],
      "answers": [
        "Requiring a process to request all resources at once or none at all",
        "Implementing a strict resource ordering"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are the main advantages of deadlock avoidance?",
      "options": [
        "Guaranteed no deadlock",
        "Lower overhead",
        "Dynamic state checking",
        "High resource utilization"
      ],
      "answers": [
        "High resource utilization",
        "Guaranteed no deadlock",
        "Dynamic state checking"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪兩種方法通常被視為死結處理的「非結構化」方法？",
      "options": [
        "終止程序",
        "死結預防",
        "死結避免",
        "死結偵測與恢復"
      ],
      "answers": [
        "死結偵測與恢復",
        "終止程序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是指當一個或多個程序在等待一個事件，而這個事件永遠不會發生時，所處的狀態。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "deadlock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在死結恢復中，資源搶佔（Resource Preemption）策略可能需要解決哪些問題？",
      "options": [
        "如何回滾程序",
        "如何選擇受害者",
        "如何避免飢餓",
        "如何避免活鎖"
      ],
      "answers": [
        "如何選擇受害者",
        "如何回滾程序",
        "如何避免活鎖",
        "如何避免飢餓"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In deadlock recovery to avoid [__1__] care must be taken to ensure that the same victim process is not always chosen.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "starvation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結偵測和死結恢復的組合方法，其優點有哪些？",
      "options": [
        "不需要預先的資源使用資訊",
        "可以處理多種資源類型",
        "簡單且實用",
        "可以確保系統始終在安全狀態"
      ],
      "answers": [
        "簡單且實用",
        "不需要預先的資源使用資訊",
        "可以處理多種資源類型"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結偵測演算法的開銷取決於哪些因素？",
      "options": [
        "資源數量",
        "圖的複雜度",
        "系統狀態",
        "程序數量"
      ],
      "answers": [
        "資源數量",
        "程序數量",
        "圖的複雜度",
        "系統狀態"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結預防的缺點是什麼？",
      "options": [
        "可能導致資源利用率低",
        "無法保證沒有死結",
        "實作複雜",
        "會增加系統開銷"
      ],
      "answers": [
        "可能導致資源利用率低"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In a resource-allocation graph an edge from a process P to a resource R is called a [__1__] while an edge from a resource R to a process P is called an [__2__].(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "request edge/assign edge"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是一種死結恢復的策略，它涉及將一個程序從其死結狀態回滾到一個安全狀態，並從該點重新啟動。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "rollback"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結避免的主要優點是什麼？",
      "options": [
        "可以避免死結發生",
        "確保所有請求都得到滿足",
        "不需要任何額外的資訊",
        "資源利用率較高"
      ],
      "answers": [
        "資源利用率較高"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "When a system is in an unsafe state what can happen?",
      "options": [
        "All resources are locked",
        "All processes are unable to complete",
        "The system might enter a deadlocked state",
        "An unsatisfied resource request exists"
      ],
      "answers": [
        "The system might enter a deadlocked state",
        "An unsatisfied resource request exists"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which two methods are often considered \"unstructured\" approaches to deadlock handling?",
      "options": [
        "Process termination",
        "Deadlock prevention",
        "Deadlock detection and recovery",
        "Deadlock avoidance"
      ],
      "answers": [
        "Deadlock detection and recovery",
        "Process termination"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結偵測中，當資源類型有多個實例時，需要使用一種更複雜的演算法，而不是簡單地檢查[__1__]圖。(請用小寫英文回答 需要做字母連接的兩個文字用 -)",
      "options": [],
      "answers": [
        "wait-for"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Banker's algorithm a process's \"Need\" matrix is the [__1__] between its \"Max\" matrix and its \"Allocation\" matrix.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "difference"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "銀行家演算法可以處理哪些情況？",
      "options": [
        "單個資源類型",
        "多個資源類型",
        "多個程序",
        "單個程序"
      ],
      "answers": [
        "多個資源類型",
        "單個資源類型",
        "多個程序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In a resource-allocation graph a circle represents a [__1__], while a square represents a [__2__].(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "process/resource"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following conditions can a deadlock prevention strategy break?",
      "options": [
        "Hold and wait, No preemption, Circular wait",
        "Mutual exclusion, No preemption, Circular wait",
        "None of the above",
        "Mutual exclusion, Hold and wait, No preemption"
      ],
      "answers": [
        "Mutual exclusion, No preemption, Circular wait",
        "Hold and wait, No preemption, Circular wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是死結避免的主要優點？",
      "options": [
        "保證無死結",
        "動態檢查狀態",
        "高資源利用率",
        "較低的開銷"
      ],
      "answers": [
        "高資源利用率",
        "保證無死結",
        "動態檢查狀態"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "要預防死結，打破哪個條件沒有用？",
      "options": [
        "去除臨界區",
        "佔用與等待",
        "無搶佔",
        "互斥"
      ],
      "answers": [
        "去除臨界區"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "以下哪一種死結處理方法在死結發生時讓系統進入不安全狀態？",
      "options": [
        "死結避免",
        "死結偵測與恢復",
        "死結控制",
        "死結預防"
      ],
      "answers": [
        "死結偵測與恢復"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在死結恢復中，資源搶佔（Resource Preemption）策略的挑戰包括哪些？",
      "options": [
        "如何確定回滾的程度",
        "如何選擇被搶佔的資源",
        "避免飢餓",
        "如何保證程序的公平性"
      ],
      "answers": [
        "如何選擇被搶佔的資源",
        "如何確定回滾的程度",
        "避免飢餓",
        "如何保證程序的公平性"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is one of the four necessary conditions for a deadlock meaning a process is holding at least one resource and is waiting to acquire additional resources held by other processes.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "hold and wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "銀行家演算法（Banker's Algorithm）是一種用於什麼的死結演算法？",
      "options": [
        "恢復",
        "預防",
        "偵測",
        "避免"
      ],
      "answers": [
        "避免"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following conditions is the most difficult to address in deadlock prevention?",
      "options": [
        "Hold and Wait",
        "Circular Wait",
        "No Preemption",
        "Mutual Exclusion"
      ],
      "answers": [
        "Mutual Exclusion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "銀行家演算法（Banker's Algorithm）屬於哪種死結處理方法？",
      "options": [
        "預防",
        "避免",
        "恢復",
        "偵測"
      ],
      "answers": [
        "避免"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Deadlock Prevention can usually be achieved by breaking one of the four necessary conditions for a deadlock. For example by forcing all resources to be shareable you break [__1__].(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "mutual exclusion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結的一個必要條件是[__1__]，指資源不能從其使用者手中被強制取回。(請用小寫英文回答 單字間留一個空白)",
      "options": [],
      "answers": [
        "no preemption"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Deadlock prevention strategies such as breaking the Hold and Wait condition can be implemented by which methods?",
      "options": [
        "When a process requests a new resource, it must release all resources it currently holds",
        "Requiring processes to request all resources at once",
        "Ordering resources and requesting them in a specific order",
        "Allowing processes to request new resources at any time"
      ],
      "answers": [
        "Requiring processes to request all resources at once",
        "When a process requests a new resource, it must release all resources it currently holds"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在死結避免中，最常見的演算法是？",
      "options": [
        "銀行家演算法",
        "資源分配圖演算法",
        "等待圖演算法",
        "Dijkstra's 演算法"
      ],
      "answers": [
        "銀行家演算法"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結偵測中，當資源類型只有單一實例時，通常使用什麼圖來偵測死結？",
      "options": [
        "狀態轉換圖",
        "等待圖",
        "流程圖",
        "資源分配圖"
      ],
      "answers": [
        "等待圖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些情況可能會導致一個系統從安全狀態進入不安全狀態？",
      "options": [
        "一個程序終止了",
        "一個程序釋放了一個資源",
        "一個程序請求了一個新資源",
        "一個程序在不安全狀態下請求資源"
      ],
      "answers": [
        "一個程序請求了一個新資源"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結偵測演算法的一個主要缺點是可能產生較高的[__1__]。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "overhead"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "If a system cannot find a safe sequence its state is [__1__].(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "unsafe"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "銀行家演算法（Banker's Algorithm）是一種死結[__1__]方法。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "avoidance"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "以下哪一項與死結避免（Deadlock Avoidance）方法有關？",
      "options": [
        "它不需要任何關於資源使用的預先資訊",
        "它與死結預防是相同的概念",
        "需要每個程序預先聲明其最大資源需求量",
        "它在系統運行時動態檢查死結"
      ],
      "answers": [
        "需要每個程序預先聲明其最大資源需求量"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A necessary condition for a deadlock is [__1__] which states that a resource cannot be forcibly taken away from its user.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "no preemption"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "When do deadlock detection algorithms run?",
      "options": [
        "When the system is in a safe state",
        "When the system load reaches a certain threshold",
        "Periodically",
        "When a resource request fails"
      ],
      "answers": [
        "Periodically",
        "When a resource request fails",
        "When the system load reaches a certain threshold"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結[__1__]是一種在死結發生時，允許系統進入不安全狀態，並在之後進行處理的方法。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "detection"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "資源分配圖（Resource-Allocation Graph）中，哪些邊表示程序和資源之間的關係？",
      "options": [
        "資源邊",
        "分配邊",
        "請求邊",
        "程序邊"
      ],
      "answers": [
        "請求邊",
        "分配邊"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在資源分配圖中，一個從資源類型R指向程序P的邊代表什麼？",
      "options": [
        "程序P釋放資源R的實例",
        "資源R的實例被程序P佔用",
        "程序P請求資源R的實例",
        "程序P正在使用資源R的實例"
      ],
      "answers": [
        "資源R的實例被程序P佔用"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一種死結恢復方法涉及中斷一個或多個死結進程以打破循環？",
      "options": [
        "資源搶佔",
        "程序終止",
        "資源釋放",
        "資源終止"
      ],
      "answers": [
        "程序終止"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is a common example of a deadlock?",
      "options": [
        "A process requesting memory",
        "A process waiting for an I/O operation to complete",
        "The Dining Philosophers problem",
        "File locking"
      ],
      "answers": [
        "The Dining Philosophers problem"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Deadlock Avoidance algorithms work by checking if each resource allocation would lead the system into an [__1__] state.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "unsafe"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "If a system cannot find a safe sequence its state is?",
      "options": [
        "Unsafe state",
        "Deadlock state",
        "Terminated",
        "Safe state"
      ],
      "answers": [
        "Unsafe state"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is the state when one or more processes are waiting for an event that will never occur.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "deadlock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which deadlock handling method is the simplest but can lead to the lowest resource utilization?",
      "options": [
        "Prevention",
        "Detection",
        "Avoidance",
        "Recovery"
      ],
      "answers": [
        "Prevention"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是死結發生後可能導致的系統行為？",
      "options": [
        "系統停滯",
        "所有程序終止",
        "系統崩潰",
        "資源利用率下降"
      ],
      "answers": [
        "系統停滯",
        "資源利用率下降",
        "系統崩潰"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the goals of Deadlock Recovery?",
      "options": [
        "Breaking the deadlock",
        "Reducing resource utilization",
        "Restoring the system to a safe state",
        "Avoiding future deadlocks"
      ],
      "answers": [
        "Breaking the deadlock",
        "Restoring the system to a safe state"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結避免演算法如何處理對新資源的請求？",
      "options": [
        "延遲所有請求",
        "檢查滿足請求後系統是否仍在安全狀態，若是則滿足請求",
        "立即滿足所有請求",
        "拒絕所有可能導致不安全狀態的請求"
      ],
      "answers": [
        "檢查滿足請求後系統是否仍在安全狀態，若是則滿足請求",
        "拒絕所有可能導致不安全狀態的請求"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following necessary conditions for a deadlock is most closely related to mutex locks?",
      "options": [
        "No preemption",
        "Circular wait",
        "Mutual exclusion",
        "Hold and wait"
      ],
      "answers": [
        "Mutual exclusion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "以下哪一項不是死結發生的四個必要條件之一？",
      "options": [
        "循環等待",
        "資源優先順序",
        "佔用與等待",
        "互斥"
      ],
      "answers": [
        "資源優先順序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is one of the two main methods for deadlock detection which simplifies a resource-allocation graph into a wait-for graph to check for cycles.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "wait for graph"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在死結恢復中，為了避免[__1__]，必須確保同一個犧牲程序不會被一次又一次地選擇。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "starvation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following is a typical application of a deadlock detection algorithm?",
      "options": [
        "Checking if any circular wait has occurred",
        "Checking if the system is in a safe state",
        "Checking if any process has terminated",
        "Checking if an edge exists in the resource-allocation graph"
      ],
      "answers": [
        "Checking if any circular wait has occurred"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當一個系統可以找到一個序列，按照該序列為所有程序分配資源，並且不導致死結，這個狀態被稱為[__1__]狀態。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "safe"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The four necessary conditions for deadlock are: mutual exclusion hold and wait no preemption and [__1__].(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "circular wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在死結避免中，銀行家演算法可以處理多個資源實例，而資源分配圖演算法只能處理？",
      "options": [
        "單個資源實例",
        "不可分享的資源實例",
        "可分享的資源實例",
        "多個資源實例"
      ],
      "answers": [
        "單個資源實例"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__]是死結發生的四個必要條件之一，指一個程序至少佔用一個資源，同時又在等待獲取被其他程序佔用的額外資源。(請用小寫英文回答 單字間留一個空白)",
      "options": [],
      "answers": [
        "hold and wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a resource-allocation graph what does a directed edge from process P to resource type R signify?",
      "options": [
        "Resource R has been released by process P",
        "Resource R is being used by process P",
        "Process P holds an instance of resource R",
        "Process P is requesting an instance of resource R"
      ],
      "answers": [
        "Process P is requesting an instance of resource R"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Among the four necessary conditions for deadlock which ones are related to the type and usage of resources?",
      "options": [
        "Process request, Process termination",
        "No preemption, Circular wait",
        "Resource allocation, Resource release",
        "Mutual exclusion, Hold and wait"
      ],
      "answers": [
        "Mutual exclusion, Hold and wait",
        "No preemption, Circular wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是死結處理的常用方法？",
      "options": [
        "死結恢復（Deadlock recovery）",
        "死結避免（Deadlock avoidance）",
        "死結預防（Deadlock prevention）",
        "死結偵測（Deadlock detection）"
      ],
      "answers": [
        "死結預防（Deadlock prevention）",
        "死結避免（Deadlock avoidance）",
        "死結偵測（Deadlock detection）",
        "死結恢復（Deadlock recovery）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在銀行家演算法中，一個程序的「需要」（Need）矩陣是其「最大」（Max）矩陣與其「分配」（Allocation）矩陣的[__1__]。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "difference"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結避免（Deadlock Avoidance）演算法在運行時需要哪些資訊？",
      "options": [
        "系統中可用的資源總量",
        "每個程序當前佔用的資源",
        "系統中所有程序的當前狀態",
        "每個程序的最大資源需求"
      ],
      "answers": [
        "每個程序當前佔用的資源",
        "每個程序的最大資源需求",
        "系統中可用的資源總量",
        "系統中所有程序的當前狀態"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What is the definition of the Circular Wait condition?",
      "options": [
        "A process being held by more than one process",
        "A set of processes {P0, P1, ..., Pn} where P0 is waiting for a resource held by P1, P1 is waiting for a resource held by P2, ..., Pn-1 is waiting for a resource held by Pn, and Pn is waiting for a resource held by P0",
        "A process requesting multiple resources",
        "A set of processes {P0, P1, ..., Pn} where P0 is waiting for a resource held by P1"
      ],
      "answers": [
        "A set of processes {P0, P1, ..., Pn} where P0 is waiting for a resource held by P1, P1 is waiting for a resource held by P2, ..., Pn-1 is waiting for a resource held by Pn, and Pn is waiting for a resource held by P0"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a deadlock avoidance algorithm specifically for situations where there is only a single instance of each resource type.(Please answer in lowercase English; use a hyphen (-) to connect words that need to be linked, and leave a space between individual words.)",
      "options": [],
      "answers": [
        "resource-allocation graph algorithm"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在死結恢復中，以下哪些因素可能會影響選擇被終止的犧牲程序？",
      "options": [
        "程序已使用的資源數量",
        "程序優先順序",
        "程序已運行時間",
        "終止程序所需的開銷"
      ],
      "answers": [
        "程序優先順序",
        "程序已運行時間",
        "程序已使用的資源數量",
        "終止程序所需的開銷"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which problem does the \"resource preemption\" strategy in deadlock recovery typically need to solve?",
      "options": [
        "How to select the locked resource",
        "How to select the terminated process",
        "How to select the preempted process",
        "How to select the allocated resource"
      ],
      "answers": [
        "How to select the preempted process"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are methods for handling deadlocks?",
      "options": [
        "Detection, recovery, termination",
        "Prevention, avoidance, detection",
        "Waiting, notifying, terminating",
        "Locking, releasing, restarting"
      ],
      "answers": [
        "Prevention, avoidance, detection",
        "Detection, recovery, termination"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "當一個程序終止時，哪些資源會被釋放？",
      "options": [
        "它目前佔用的所有資源",
        "它已釋放的資源",
        "它請求但未獲得的資源",
        "它在未來可能需要的資源"
      ],
      "answers": [
        "它目前佔用的所有資源"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "無搶佔（No Preemption）條件可以透過以下哪種方式來打破？",
      "options": [
        "允許程序隨時中斷並釋放資源",
        "將所有資源標記為可搶佔",
        "當程序請求新資源時，它必須釋放其當前持有的所有資源",
        "實施資源優先順序"
      ],
      "answers": [
        "當程序請求新資源時，它必須釋放其當前持有的所有資源",
        "允許程序隨時中斷並釋放資源"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些資源是可搶佔資源？",
      "options": [
        "CPU",
        "印表機",
        "檔案",
        "記憶體"
      ],
      "answers": [
        "CPU",
        "記憶體"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "當死結偵測演算法發現一個死結時，以下哪些方法可以作為後續的恢復步驟？",
      "options": [
        "資源搶佔",
        "重新啟動系統",
        "忽略死結",
        "程序終止"
      ],
      "answers": [
        "程序終止",
        "資源搶佔"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is another method in Deadlock Prevention to break the Hold and Wait condition requiring a process to release all its current resources when requesting a new one.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "release"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following deadlock handling methods allows the system to enter an unsafe state when a deadlock occurs?",
      "options": [
        "Deadlock detection and recovery",
        "None of the above",
        "Deadlock prevention",
        "Deadlock avoidance"
      ],
      "answers": [
        "Deadlock detection and recovery"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "如果一個系統無法找到一個安全序列，其狀態是[__1__]。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "unsafe"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "When a process terminates which resources are released?",
      "options": [
        "Resources it has already released",
        "Resources it requested but did not get",
        "All resources it currently holds",
        "Resources it may need in the future"
      ],
      "answers": [
        "All resources it currently holds"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The Banker's Algorithm belongs to which deadlock handling method?",
      "options": [
        "Prevention",
        "Avoidance",
        "Detection",
        "Recovery"
      ],
      "answers": [
        "Avoidance"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "One method of deadlock recovery is [__1__] which involves forcibly taking resources away from deadlocked processes.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "resource preemption"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are deadlock avoidance algorithms?",
      "options": [
        "Banker's algorithm, Resource-allocation graph algorithm",
        "All of the above",
        "Banker's algorithm, Wait-for graph algorithm",
        "Wait-for graph algorithm, Resource-allocation graph algorithm"
      ],
      "answers": [
        "Banker's algorithm, Resource-allocation graph algorithm",
        "Wait-for graph algorithm, Resource-allocation graph algorithm"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What data structures are needed for the Banker's algorithm to operate?",
      "options": [
        "Requested resources",
        "Available resources",
        "Allocated resources",
        "Maximum needs"
      ],
      "answers": [
        "Available resources",
        "Maximum needs",
        "Allocated resources",
        "Requested resources"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "為了實施佔用與等待（Hold and Wait）的死結預防，以下哪一項是不可能的策略？",
      "options": [
        "要求程序在啟動前釋放所有需要的資源",
        "做到資源全拿或全不拿",
        "在程序請求資源時，釋放它當前持有的所有資源",
        "要求程序在啟動前請求所有需要的資源"
      ],
      "answers": [
        "要求程序在啟動前釋放所有需要的資源"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the Safety Algorithm of the Banker's algorithm it is necessary to check if the [__1__] resources are sufficient to satisfy any process's \"Need\".(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "available"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "以下哪一個條件在死結預防中是最難解決的？",
      "options": [
        "循環等待",
        "佔用與等待",
        "無搶佔",
        "互斥"
      ],
      "answers": [
        "互斥"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "If a resource-allocation graph contains a cycle a potential for deadlock exists. When there is only one instance of each resource type the existence of a cycle means that [__1__] has occurred.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "deadlock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是死結預防（Deadlock Prevention）的實作方法？",
      "options": [
        "實施一個嚴格的資源排序",
        "要求所有資源都可分享",
        "使用一個單一的互斥鎖來保護所有資源",
        "要求程序一次請求所有資源或不請求任何資源"
      ],
      "answers": [
        "要求程序一次請求所有資源或不請求任何資源",
        "實施一個嚴格的資源排序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結偵測演算法在什麼時候運行？",
      "options": [
        "當系統處於安全狀態時",
        "當資源請求失敗時",
        "當系統負載達到某個閾值時",
        "定期運行"
      ],
      "answers": [
        "定期運行",
        "當資源請求失敗時",
        "當系統負載達到某個閾值時"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "為了防止死結，[__1__]條件可以被打破，方法是要求程序在啟動前請求所有其所需的資源。(請用小寫英文回答 單字間留一個空白)",
      "options": [],
      "answers": [
        "hold and wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Deadlock avoidance algorithms can ensure that the system does not enter an [__1__] state.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "unsafe"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "以下哪個死結必要條件與互斥鎖最相關？",
      "options": [
        "循環等待",
        "互斥",
        "佔用與等待",
        "無搶佔"
      ],
      "answers": [
        "互斥"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "互斥 (Mutual Exclusion) 條件適用於哪一類型的資源？",
      "options": [
        "非共享資源",
        "可搶佔資源",
        "可重複使用資源",
        "共享資源"
      ],
      "answers": [
        "非共享資源"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "無搶佔 (No Preemption) 條件指出什麼？",
      "options": [
        "資源可以隨時被搶佔",
        "程序可以被隨時終止",
        "資源不能從其佔用的程序中被搶佔",
        "程序不能被搶佔"
      ],
      "answers": [
        "資源不能從其佔用的程序中被搶佔"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What does the No Preemption condition state?",
      "options": [
        "A resource can be preempted at any time",
        "A process can be terminated at any time",
        "A resource cannot be preempted from the process that holds it",
        "A process cannot be preempted"
      ],
      "answers": [
        "A resource cannot be preempted from the process that holds it"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "無搶佔（No Preemption）條件表示什麼？",
      "options": [
        "資源隨時都能被搶佔",
        "資源不能從持有它的程序中被強制取走",
        "程序隨時都能被終止",
        "程序不能被搶佔"
      ],
      "answers": [
        "資源不能從持有它的程序中被強制取走"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the four necessary conditions for a deadlock to occur?",
      "options": [
        "Resource-allocation graph, Resource request graph",
        "No preemption, Circular wait",
        "Mutual exclusion, Hold and Wait",
        "Safe state, Unsafe state"
      ],
      "answers": [
        "No preemption, Circular wait",
        "Mutual exclusion, Hold and Wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結的四個必要條件中，哪些與資源的類型和使用方式有關？",
      "options": [
        "無搶佔,循環等待",
        "程序請求,程序終止",
        "互斥,佔用與等待",
        "資源分配,資源釋放"
      ],
      "answers": [
        "無搶佔,循環等待",
        "互斥,佔用與等待"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "四個死結必要條件中，哪些與資源的類型和使用方式有關？",
      "options": [
        "互斥、佔用與等待",
        "無搶佔、循環等待",
        "資源分配、資源釋放",
        "程序請求、程序終止"
      ],
      "answers": [
        "互斥、佔用與等待",
        "無搶佔、循環等待"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "當一個系統發生死結時，以下哪些必要條件是同時成立的？",
      "options": [
        "佔用與等待",
        "無搶佔",
        "互斥",
        "循環等待"
      ],
      "answers": [
        "佔用與等待",
        "無搶佔",
        "互斥",
        "循環等待"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "When a system experiences a deadlock which of the following necessary conditions are simultaneously true?",
      "options": [
        "Hold and wait",
        "No preemption",
        "Mutual exclusion",
        "Circular wait"
      ],
      "answers": [
        "Hold and wait",
        "No preemption",
        "Mutual exclusion",
        "Circular wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "系統發生死結時，下列哪些必要條件會同時成立？",
      "options": [
        "佔用與等待",
        "互斥",
        "無搶佔",
        "循環等待"
      ],
      "answers": [
        "佔用與等待",
        "互斥",
        "無搶佔",
        "循環等待"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結 (Deadlock) 發生的四個必要條件包括哪些？",
      "options": [
        "互斥, 佔用與等待",
        "安全狀態, 不安全狀態",
        "無搶佔, 循環等待",
        "資源分配圖, 資源請求邊"
      ],
      "answers": [
        "互斥, 佔用與等待",
        "無搶佔, 循環等待"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結的四個必要條件是：互斥、佔用與等待、無搶佔和 [__1__]。（請用小寫英文回答 單字間留一個空白）",
      "options": [],
      "answers": [
        "circular wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] condition means that a process is already holding one or more resources and is waiting for others.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "hold and wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結的一個必要條件是 [__1__]，表示不能從使用者手中強制取回資源。（請用小寫英文回答，單字間留一個空白）",
      "options": [],
      "answers": [
        "no preemption"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 條件是指一個程序已經佔用一個或多個資源，並正在等待其他資源。(請用小寫英文回答 單字間留一個空白)",
      "options": [],
      "answers": [
        "hold and wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In deadlock avoidance what is the most common algorithm used?",
      "options": [
        "Banker's algorithm",
        "Resource-allocation graph algorithm",
        "Wait-for graph algorithm",
        "Dijkstra's algorithm"
      ],
      "answers": [
        "Banker's algorithm"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The Banker's Algorithm is a deadlock avoidance method and its goal is to ensure that the system is always in what state?",
      "options": [
        "Unsafe state",
        "Resource-sufficient state",
        "Stable state",
        "Safe state"
      ],
      "answers": [
        "Safe state"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The Banker's Algorithm is a deadlock algorithm used for what?",
      "options": [
        "Recovery",
        "Avoidance",
        "Detection",
        "Prevention"
      ],
      "answers": [
        "Avoidance"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What situations can the Banker's algorithm handle?",
      "options": [
        "A single process",
        "Multiple resource types",
        "Single resource type",
        "Multiple processes"
      ],
      "answers": [
        "Multiple resource types",
        "Single resource type",
        "Multiple processes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "銀行家演算法中需要哪些數據結構來運作？",
      "options": [
        "分配資源 (Allocation)",
        "可用資源 (Available)",
        "請求資源 (Request)",
        "最大需求 (Max)"
      ],
      "answers": [
        "分配資源 (Allocation)",
        "可用資源 (Available)",
        "請求資源 (Request)",
        "最大需求 (Max)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The Banker's Algorithm is a deadlock [__1__] method.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "avoidance"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是死結避免的一種方法，透過仔細的資源分配來確保系統不會進入不安全狀態。(請用小寫英文回答 單字間留一個空白)",
      "options": [],
      "answers": [
        "banker's algorithm"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在銀行家演算法的安全性演算法（Safety Algorithm）中，需要檢查 [__1__] 資源是否足以滿足任何一個程序的「需求」（Need）。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "available"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "To implement deadlock prevention for Hold and Wait which of the following is a possible strategy?",
      "options": [
        "Require a process to release or or request all its resources everytime",
        "Require a process to request all its resources before it starts",
        "Require a process to release all its resources before it starts",
        "When a process requests a resource it must release all resources it currently holds"
      ],
      "answers": [
        "Require a process to release all its resources before it starts"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "以下哪一個條件在死結預防中最難解決的？",
      "options": [
        "互斥",
        "循環等待",
        "無搶佔",
        "佔用與等待"
      ],
      "answers": [
        "互斥"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "為了預防死結，必須打破哪個條件？",
      "options": [
        "無搶佔",
        "互斥",
        "佔用與等待",
        "去除臨界區"
      ],
      "answers": [
        "去除臨界區"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "To prevent deadlocks which condition must be broken?",
      "options": [
        "No preemption",
        "Mutual exclusion",
        "Hold and wait",
        "Remove the critical section"
      ],
      "answers": [
        "Remove the critical section"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結預防 (Deadlock Prevention) 的缺點是什麼？",
      "options": [
        "可能導致飢餓",
        "可能導致資源利用率低",
        "實作複雜",
        "可能導致系統效能下降"
      ],
      "answers": [
        "可能導致飢餓",
        "可能導致資源利用率低",
        "可能導致系統效能下降"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結預防策略，如打破佔用與等待（Hold and Wait）條件，可以透過哪些方法實現？",
      "options": [
        "要求程序一次請求所有資源",
        "當程序請求新資源時，它必須釋放所有當前佔用的資源",
        "將資源排序並按照順序請求",
        "允許程序隨時請求新資源"
      ],
      "answers": [
        "要求程序一次請求所有資源",
        "當程序請求新資源時，它必須釋放所有當前佔用的資源"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結預防的策略可以打破以下哪些條件？",
      "options": [
        "互斥, 無搶佔, 循環等待",
        "臨界區",
        "佔用與等待, 無搶佔, 循環等待",
        "互斥, 佔用與等待, 無搶佔"
      ],
      "answers": [
        "互斥, 無搶佔, 循環等待",
        "佔用與等待, 無搶佔, 循環等待"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "The No Preemption condition can be broken by which of the following methods?",
      "options": [
        "Allowing processes to be interrupted and release resources at any time",
        "Making all resources preemptable",
        "When a process requests a new resource, it must release all its currently held resources",
        "Implementing a resource priority scheme"
      ],
      "answers": [
        "Allowing processes to be interrupted and release resources at any time",
        "When a process requests a new resource, it must release all its currently held resources"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "To break the [__1__] a strict resource ordering can be implemented and processes are required to request resources in that order.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "circular wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是死結預防 (Deadlock Prevention) 中打破佔用與等待 (Hold and Wait) 條件的另一種方法，它要求程序在請求新資源時釋放其當前所有資源。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "release"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結預防 (Deadlock Prevention) 通常可以透過打破死結的四個必要條件之一來實現。例如，透過強制將所有資源標記為可分享來打破 [__1__] 。(請用小寫英文回答 單字間留一個空白)",
      "options": [],
      "answers": [
        "mutual exclusion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "以下哪一個是死結偵測演算法的典型應用？",
      "options": [
        "檢查是否有任何程序終止",
        "檢查是否有任何循環等待發生",
        "檢查系統是否處於安全狀態",
        "檢查資源分配圖中是否存在邊"
      ],
      "answers": [
        "檢查是否有任何循環等待發生"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者是死結偵測演算法的典型應用？",
      "options": [
        "檢查系統是否處於安全狀態",
        "檢查是否發生循環等待",
        "檢查是否有程序終止",
        "檢查資源分配圖中是否有邊"
      ],
      "answers": [
        "檢查是否發生循環等待"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結偵測 (Deadlock Detection) 的缺點是什麼？",
      "options": [
        "無法解決死結問題",
        "需要預先知道所有程序的最大資源需求",
        "系統可能會有較高的系統開銷",
        "可能導致不必要的程序終止"
      ],
      "answers": [
        "系統可能會有較高的系統開銷"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結偵測中，每種資源只有單一實例時，通常使用什麼圖偵測死結？",
      "options": [
        "等待圖",
        "資源分配圖",
        "流程圖",
        "狀態轉移圖"
      ],
      "answers": [
        "等待圖"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "The overhead of a deadlock detection algorithm depends on which factors?",
      "options": [
        "Complexity of the graph",
        "System state",
        "Number of processes",
        "Number of resources"
      ],
      "answers": [
        "Complexity of the graph",
        "System state",
        "Number of processes",
        "Number of resources"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結偵測 (Deadlock Detection) 的優點是什麼？",
      "options": [
        "不需要預先知道資源需求",
        "不需要額外的系統開銷",
        "可以處理單一和多個實例的資源",
        "可以動態地發現死結"
      ],
      "answers": [
        "不需要預先知道資源需求",
        "可以處理單一和多個實例的資源",
        "可以動態地發現死結"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the advantages of Deadlock Detection?",
      "options": [
        "It does not require prior knowledge of resource needs",
        "It does not require additional system overhead",
        "It can handle single and multiple instance resources",
        "It can dynamically discover deadlocks"
      ],
      "answers": [
        "It does not require prior knowledge of resource needs",
        "It can handle single and multiple instance resources",
        "It can dynamically discover deadlocks"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在死結偵測中，資源分配圖的簡化流程（簡化圖）通常涉及哪些步驟？",
      "options": [
        "移除所有請求邊",
        "移除那些能夠完成的程序與資源",
        "移除所有已分配邊",
        "移除那些無循環的程序與資源"
      ],
      "answers": [
        "移除所有請求邊",
        "移除那些能夠完成的程序與資源"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In deadlock detection which steps are typically involved in the simplification process of a resource-allocation graph?",
      "options": [
        "Removing all request edges",
        "Removing processes and resources that can complete their execution",
        "Removing all allocated edges",
        "Removing processes and resources that have no cycles"
      ],
      "answers": [
        "Removing all request edges",
        "Removing processes and resources that can complete their execution"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is the most flexible of the deadlock handling methods because it does not require any assumptions about resource usage.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "deadlock detection"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是死結偵測的兩種主要方法之一，它將資源分配圖簡化為一個等待圖來檢測循環。(請用小寫英文回答 字母間留一個空白)",
      "options": [],
      "answers": [
        "wait for graph"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結偵測中，每種資源有多個實例時，需要較複雜的演算法，不能只檢查 [__1__] 圖。（請用小寫英文回答，以連字號連接單字）",
      "options": [],
      "answers": [
        "wait-for"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In deadlock detection when there are multiple instances of a resource type a more complex algorithm is needed rather than simply checking the [__1__] graph.(Please answer in lowercase English, connecting words with hyphens)",
      "options": [],
      "answers": [
        "wait-for"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在資源分配圖中，一個程序和一個資源之間的邊代表什麼？",
      "options": [
        "資源被使用",
        "資源被鎖定",
        "資源被釋放",
        "資源被佔用或請求"
      ],
      "answers": [
        "資源被佔用或請求"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a resource-allocation graph what does a directed edge from a resource type R to a process P signify?",
      "options": [
        "An instance of resource R is held by process P",
        "Process P is releasing an instance of resource R",
        "Process P is requesting an instance of resource R",
        "Process P is using an instance of resource R"
      ],
      "answers": [
        "An instance of resource R is held by process P"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "資源分配圖中，從資源類型 R 指向程序 P 的有向邊代表什麼？",
      "options": [
        "資源 R 的一個實例由程序 P 持有",
        "程序 P 正在使用資源 R 的一個實例",
        "程序 P 正在請求資源 R 的一個實例",
        "程序 P 正在釋放資源 R 的一個實例"
      ],
      "answers": [
        "資源 R 的一個實例由程序 P 持有"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在資源分配圖中，一個從程序P指向資源類型R的邊代表什麼？",
      "options": [
        "程序P請求資源R的實例",
        "資源R已被程序P釋放",
        "資源R正在被程序P使用",
        "程序P持有資源R的實例"
      ],
      "answers": [
        "程序P請求資源R的實例"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "資源分配圖 (Resource-Allocation Graph) 可以處理哪些類型的資源？",
      "options": [
        "不可搶佔資源",
        "多實例資源",
        "單一實例資源",
        "可搶佔資源"
      ],
      "answers": [
        "不可搶佔資源",
        "多實例資源",
        "單一實例資源"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What types of resources can a Resource-Allocation Graph handle?",
      "options": [
        "Non-preemptable resources",
        "Multiple instance resources",
        "Single instance resources",
        "Preemptable resources"
      ],
      "answers": [
        "Non-preemptable resources",
        "Multiple instance resources",
        "Single instance resources"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "資源分配圖可以描述哪些類型的資源？",
      "options": [
        "多實例資源",
        "可搶佔資源",
        "不可搶佔資源",
        "單一實例資源"
      ],
      "answers": [
        "多實例資源",
        "不可搶佔資源",
        "單一實例資源"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In a resource-allocation graph which conditions can indicate a potential deadlock?",
      "options": [
        "There are no cycles in the graph",
        "There is a cycle in the graph",
        "There are no edges from processes to resources",
        "There are multiple cycles in the graph"
      ],
      "answers": [
        "There is a cycle in the graph",
        "There are multiple cycles in the graph"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "資源分配圖 (Resource-Allocation Graph) 包含了哪些元素？",
      "options": [
        "資源節點",
        "請求邊",
        "程序節點",
        "分配邊"
      ],
      "answers": [
        "資源節點",
        "請求邊",
        "程序節點",
        "分配邊"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In a Resource-Allocation Graph which edges represent the relationship between processes and resources?",
      "options": [
        "Request edges",
        "Assignment edges",
        "Resource edges",
        "Process edges"
      ],
      "answers": [
        "Request edges",
        "Assignment edges"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "資源分配圖中，哪些邊表示程序與資源之間的關係？",
      "options": [
        "請求邊",
        "分配邊",
        "資源邊",
        "程序邊"
      ],
      "answers": [
        "請求邊",
        "分配邊"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在資源分配圖中，一個從程序P到資源R的邊被稱為 [__1__]，而一個從資源R到程序P的邊被稱為 [__2__]。(請用小寫英文回答 單字間留一個空白)",
      "options": [],
      "answers": [
        "request edge/assign edge"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "如果資源分配圖中存在循環，則可能發生死結。當每種資源類型只有一個實例時，循環的存在意味著 [__1__] 發生。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "deadlock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在資源分配圖中，一個圓圈代表一個 [__1__]，而一個方塊代表一個 [__2__]。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "process/resource"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "資源分配圖中，圓圈代表 [__1__]，方塊代表 [__2__]。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "process/resource"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結避免演算法如何確保系統維持在安全狀態？",
      "options": [
        "透過限制每個程序一次只能請求一個資源",
        "透過拒絕所有新的資源請求",
        "透過允許所有請求並在死結發生後恢復",
        "透過只滿足那些能讓系統保持安全狀態的請求"
      ],
      "answers": [
        "透過只滿足那些能讓系統保持安全狀態的請求"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "How does a deadlock avoidance algorithm ensure the system stays in a safe state?",
      "options": [
        "By limiting each process to requesting only one resource at a time",
        "By denying all new resource requests",
        "By allowing all requests and recovering after a deadlock occurs",
        "By satisfying only those requests that keep the system in a safe state"
      ],
      "answers": [
        "By satisfying only those requests that keep the system in a safe state"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結避免演算法如何確保系統維持安全狀態？",
      "options": [
        "拒絕所有新的資源請求",
        "限制每個程序每次只能請求一項資源",
        "允許所有請求，死結後再恢復",
        "只核准分配後仍使系統維持安全的請求"
      ],
      "answers": [
        "只核准分配後仍使系統維持安全的請求"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In deadlock avoidance the Banker's algorithm can handle multiple instances of resources while the resource-allocation graph algorithm can handle only?",
      "options": [
        "Shareable instances of resources",
        "Single instances of resources",
        "Non-shareable instances of resources",
        "Multiple instances of resources"
      ],
      "answers": [
        "Single instances of resources"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the main advantage of deadlock avoidance?",
      "options": [
        "It does not require any additional information",
        "It has higher resource utilization",
        "It ensures all requests are satisfied",
        "It can prevent deadlocks from occurring"
      ],
      "answers": [
        "It has higher resource utilization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結避免的主要優點是什麼？",
      "options": [
        "資源利用率較高",
        "確保所有請求都會被滿足",
        "能防止死結發生",
        "不需要任何額外資訊"
      ],
      "answers": [
        "資源利用率較高"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following is related to the Deadlock Avoidance method?",
      "options": [
        "It requires each process to declare its maximum resource needs in advance",
        "It dynamically checks for deadlocks during system runtime",
        "It is the same concept as deadlock prevention",
        "It does not require any prior information about resource usage"
      ],
      "answers": [
        "It requires each process to declare its maximum resource needs in advance"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a deadlock avoidance algorithm if a process P requests a resource the request is denied unless what condition is met?",
      "options": [
        "All of P's resources have been allocated",
        "P is the only process",
        "P has terminated",
        "The system remains in a safe state after satisfying the request"
      ],
      "answers": [
        "The system remains in a safe state after satisfying the request"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結避免演算法中，程序 P 的資源請求會被拒絕，除非滿足哪個條件？",
      "options": [
        "滿足請求後系統仍處於安全狀態",
        "P 已終止",
        "P 是唯一的程序",
        "P 的所有資源都已分配"
      ],
      "answers": [
        "滿足請求後系統仍處於安全狀態"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結避免演算法需要哪些資源請求資訊？",
      "options": [
        "所有程序的最大請求數量",
        "所有程序的總請求數量",
        "所有程序的最小請求數量",
        "所有程序目前持有的資源數量"
      ],
      "answers": [
        "所有程序的最大請求數量"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What information about resource requests do deadlock avoidance algorithms require?",
      "options": [
        "The maximum number of requests from all processes",
        "The total number of requests from all processes",
        "The minimum number of requests from all processes",
        "The number of resources currently held by all processes"
      ],
      "answers": [
        "The maximum number of requests from all processes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結避免演算法需要哪些關於資源請求的資訊？",
      "options": [
        "所有程序的最大請求數量",
        "所有程序的總請求數量",
        "所有程序的最小請求數量",
        "所有程序當前持有的資源數量"
      ],
      "answers": [
        "所有程序的最大請求數量"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是死結避免演算法？",
      "options": [
        "銀行家演算法,資源分配圖演算法",
        "臨界區",
        "等待圖演算法,資源分配圖演算法",
        "銀行家演算法,等待圖演算法"
      ],
      "answers": [
        "銀行家演算法,資源分配圖演算法",
        "等待圖演算法,資源分配圖演算法"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What information do Deadlock Avoidance algorithms need at runtime?",
      "options": [
        "The current state of all processes in the system",
        "The maximum resource needs of each process",
        "The resources currently held by each process",
        "The total amount of available resources in the system"
      ],
      "answers": [
        "The current state of all processes in the system",
        "The maximum resource needs of each process",
        "The resources currently held by each process",
        "The total amount of available resources in the system"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "How do deadlock avoidance algorithms handle requests for new resources?",
      "options": [
        "Deny all requests that could lead to an unsafe state",
        "Immediately satisfy all requests",
        "Check if the system will remain in a safe state after satisfying the request; if so, satisfy it",
        "Delay all requests"
      ],
      "answers": [
        "Deny all requests that could lead to an unsafe state",
        "Check if the system will remain in a safe state after satisfying the request; if so, satisfy it"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結避免 (Deadlock Avoidance) 演算法可以透過檢查每一次資源分配是否會導致系統進入 [__1__] 狀態來工作。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "unsafe"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結避免演算法會檢查每次資源分配是否讓系統進入 [__1__] 狀態。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "unsafe"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結避免演算法可確保系統不會進入 [__1__] 狀態。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "unsafe"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結恢復中的「程序終止」策略，通常會優先選擇哪一類型的程序終止？",
      "options": [
        "最先開始的程序",
        "擁有最多開銷的程序",
        "最晚開始的程序",
        "消耗最多資源的程序"
      ],
      "answers": [
        "擁有最多開銷的程序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當一個程序終止時，它會釋放其所有資源。這是哪一種死結恢復策略的一部分？",
      "options": [
        "資源釋放",
        "資源搶佔",
        "程序終止",
        "資源回收"
      ],
      "answers": [
        "程序終止"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "When a process terminates it releases all its resources. Which deadlock recovery strategy is this a part of?",
      "options": [
        "Resource release",
        "Resource preemption",
        "Process termination",
        "Resource reclamation"
      ],
      "answers": [
        "Process termination"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結恢復中的「資源搶佔」策略通常需要解決哪一個問題？",
      "options": [
        "如何選擇被鎖定的資源",
        "如何選擇被搶佔的程序",
        "如何選擇被分配的資源",
        "如何選擇被終止的程序"
      ],
      "answers": [
        "如何選擇被搶佔的程序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In deadlock recovery what are the challenges of the Resource Preemption strategy?",
      "options": [
        "Avoiding starvation",
        "How to ensure fairness for processes",
        "How to select the resource to be preempted",
        "How to determine the extent of rollback"
      ],
      "answers": [
        "Avoiding starvation",
        "How to ensure fairness for processes",
        "How to select the resource to be preempted",
        "How to determine the extent of rollback"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In deadlock recovery what problems might the Resource Preemption strategy need to solve?",
      "options": [
        "How to avoid livelock",
        "How to roll back a process",
        "How to avoid starvation",
        "How to select a victim"
      ],
      "answers": [
        "How to avoid livelock",
        "How to roll back a process",
        "How to avoid starvation",
        "How to select a victim"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在死結恢復中，以下哪些因素可能會影響選擇被終止的犧牲程序？",
      "options": [
        "程序已使用的資源數量",
        "程序已執行時間",
        "終止程序所需的開銷",
        "程序優先順序"
      ],
      "answers": [
        "程序已使用的資源數量",
        "程序已執行時間",
        "終止程序所需的開銷",
        "程序優先順序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在死結恢復中，以下哪些是終止程序的策略？",
      "options": [
        "終止所有非死結程序",
        "一次終止一個程序，直到死結循環被打破",
        "終止那些佔用最多資源的程序",
        "終止所有死結程序"
      ],
      "answers": [
        "一次終止一個程序，直到死結循環被打破",
        "終止那些佔用最多資源的程序",
        "終止所有死結程序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In deadlock recovery which of the following are strategies for terminating processes?",
      "options": [
        "Terminate all non-deadlocked processes",
        "Terminate one process at a time until the deadlock is broken",
        "Terminate the processes that hold the most resources",
        "Terminate all deadlocked processes"
      ],
      "answers": [
        "Terminate one process at a time until the deadlock is broken",
        "Terminate the processes that hold the most resources",
        "Terminate all deadlocked processes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結恢復中，下列哪些是終止程序的策略？",
      "options": [
        "逐一終止程序直到死結解除",
        "終止所有未死結的程序",
        "終止持有最多資源的程序",
        "終止所有死結程序"
      ],
      "answers": [
        "逐一終止程序直到死結解除",
        "終止持有最多資源的程序",
        "終止所有死結程序"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結恢復 (Deadlock Recovery) 的目標是什麼？",
      "options": [
        "將系統恢復到安全狀態",
        "打破死結",
        "避免死結再次發生",
        "減少資源利用率"
      ],
      "answers": [
        "將系統恢復到安全狀態",
        "打破死結"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在死結恢復中，以下哪些策略可能導致飢餓 (starvation) 問題？",
      "options": [
        "回滾",
        "程序終止",
        "資源釋放",
        "資源搶佔"
      ],
      "answers": [
        "回滾",
        "程序終止",
        "資源搶佔"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在死結恢復中，[__1__] 是選擇一個或多個死結進程並將其終止以打破死結的策略。(請用小寫英文回答 單字間留一個空白)",
      "options": [],
      "answers": [
        "process termination"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a deadlock recovery strategy that involves rolling a process back to a safe state from its deadlocked state and restarting it from that point.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "rollback"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是一種死結恢復策略，將程序退回先前安全狀態，再從該點重新啟動。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "rollback"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "為了打破死結，可以透過 [__1__] 終止一個或多個程序。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "preemption"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "To break a deadlock one method is to terminate one or more processes through [__1__] .(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "preemption"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "如果一個系統可以找到一個序列，按照該序列為所有程序分配資源，並且不導致死結，這個系統狀態被稱為？",
      "options": [
        "非安全狀態",
        "無效狀態",
        "安全狀態",
        "死結狀態"
      ],
      "answers": [
        "安全狀態"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "系統處於不安全狀態時，一定會發生死結嗎？",
      "options": [
        "是",
        "取決於程序數量",
        "否",
        "取決於資源請求順序"
      ],
      "answers": [
        "否"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "If a system is in an unsafe state will a deadlock necessarily occur?",
      "options": [
        "Yes",
        "Depends on the number of processes",
        "No",
        "Depends on the order of resource requests"
      ],
      "answers": [
        "No"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "如果一個系統處於不安全狀態，它是否一定會發生死結？",
      "options": [
        "是",
        "否",
        "取決於資源請求的順序",
        "取決於程序的數量"
      ],
      "answers": [
        "否"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "一個系統處於安全狀態的條件是什麼？",
      "options": [
        "沒有程序處於死結狀態",
        "所有程序都可以完成執行",
        "存在一個安全序列",
        "所有資源都已分配"
      ],
      "answers": [
        "所有程序都可以完成執行",
        "存在一個安全序列"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the conditions for a system to be in a safe state?",
      "options": [
        "No process is in a deadlocked state",
        "All processes can complete their execution",
        "There exists a safe sequence",
        "All resources have been allocated"
      ],
      "answers": [
        "All processes can complete their execution",
        "There exists a safe sequence"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在資源分配圖演算法中，以下哪些情況會導致一個系統進入不安全狀態？",
      "options": [
        "一個程序釋放了資源",
        "新增了一個新的程序",
        "圖中形成了一個新的循環",
        "一個程序請求了它未聲明的資源"
      ],
      "answers": [
        "圖中形成了一個新的循環",
        "一個程序請求了它未聲明的資源"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In the resource-allocation graph algorithm which of the following can lead a system to enter an unsafe state?",
      "options": [
        "A process releases a resource",
        "A new process is added",
        "A new cycle is formed in the graph",
        "A process requests a resource it has not declared"
      ],
      "answers": [
        "A new cycle is formed in the graph",
        "A process requests a resource it has not declared"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "一個系統處於不安全狀態時，可能會發生哪些情況？",
      "options": [
        "存在一個無法滿足的資源請求",
        "所有程序都無法完成",
        "所有資源都被鎖定",
        "系統可能會進入死結狀態"
      ],
      "answers": [
        "存在一個無法滿足的資源請求",
        "系統可能會進入死結狀態"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "When a system can find a sequence in which resources can be allocated to all processes without causing a deadlock this state is called a [__1__] state.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "safe"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "若系統能找到一個序列，依該序列將資源分配給所有程序而不造成死結，此狀態稱為 [__1__] 狀態。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "safe"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當一個系統從一個不安全狀態進入死結狀態，這個過程被稱為 [__1__] 。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "livelock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "When a system transitions from an unsafe state to a deadlocked state this process is known as [__1__] .(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "livelock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "系統從不安全狀態轉為死結狀態的過程，稱為 [__1__]。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "livelock"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the advantages of a combined deadlock detection and recovery method?",
      "options": [
        "It is simple and practical",
        "It can handle multiple resource types",
        "It does not require prior information on resource usage",
        "It ensures the system is always in a safe state"
      ],
      "answers": [
        "It is simple and practical",
        "It can handle multiple resource types",
        "It does not require prior information on resource usage"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是死結處理方法的優點？",
      "options": [
        "死結避免：可以處理多個資源實例",
        "死結偵測與恢復：實用且不需要預先資訊",
        "死結避免：高資源利用率",
        "死結預防：實作簡單"
      ],
      "answers": [
        "死結避免：可以處理多個資源實例",
        "死結偵測與恢復：實用且不需要預先資訊",
        "死結避免：高資源利用率"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which two deadlock handling methods are based on considerations \"before a deadlock occurs\"?",
      "options": [
        "Deadlock recovery",
        "Deadlock avoidance",
        "Deadlock detection",
        "Deadlock prevention"
      ],
      "answers": [
        "Deadlock avoidance",
        "Deadlock prevention"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些是處理死結的常用方法？",
      "options": [
        "死結避免",
        "死結預防",
        "死結偵測",
        "死結恢復"
      ],
      "answers": [
        "死結避免",
        "死結預防",
        "死結偵測",
        "死結恢復"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are common methods for handling deadlocks?",
      "options": [
        "Deadlock avoidance",
        "Deadlock prevention",
        "Deadlock detection",
        "Deadlock recovery"
      ],
      "answers": [
        "Deadlock avoidance",
        "Deadlock prevention",
        "Deadlock detection",
        "Deadlock recovery"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The four main methods for handling deadlocks are: prevention avoidance detection and [__1__].(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "recovery"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當一個系統發生死結，下列哪個情況一定會成立？",
      "options": [
        "所有資源都已被分配",
        "系統處於安全狀態",
        "互斥條件被違反",
        "有程序無限等待"
      ],
      "answers": [
        "有程序無限等待"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "When a system experiences a deadlock which of the following is definitely true?",
      "options": [
        "All resources have been allocated",
        "The system is in a safe state",
        "The mutual exclusion condition is violated",
        "There are processes waiting indefinitely"
      ],
      "answers": [
        "There are processes waiting indefinitely"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are possible system behaviors after a deadlock occurs?",
      "options": [
        "System stagnation",
        "System crash",
        "Decreased resource utilization",
        "All processes terminate"
      ],
      "answers": [
        "System stagnation",
        "System crash",
        "Decreased resource utilization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結發生後，系統可能出現哪些行為？",
      "options": [
        "系統崩潰",
        "資源利用率下降",
        "所有程序終止",
        "系統停滯"
      ],
      "answers": [
        "系統崩潰",
        "資源利用率下降",
        "系統停滯"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結最常見的例子是什麼？",
      "options": [
        "文件鎖定",
        "程序請求記憶體",
        "哲學家進餐問題",
        "程序等待I/O操作完成"
      ],
      "answers": [
        "哲學家進餐問題"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "以下哪些是死結發生的典型場景？",
      "options": [
        "哲學家進餐問題",
        "文件鎖定",
        "讀者-寫者問題",
        "生產者-消費者問題"
      ],
      "answers": [
        "哲學家進餐問題",
        "文件鎖定"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are typical scenarios where deadlocks occur?",
      "options": [
        "The Dining Philosophers problem",
        "The Producer-Consumer problem",
        "The Readers-Writers problem",
        "File locking"
      ],
      "answers": [
        "The Dining Philosophers problem",
        "File locking"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] problem is a classic example of deadlock where five philosophers share five forks.(Please answer in lowercase English, connecting words with hyphens)",
      "options": [],
      "answers": [
        "dining-philosophers"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "為了打破死結,一種方法是通過 [__1__] 來終止一個或多個進程。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "preemption"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a method of deadlock avoidance that ensures the system will not enter an unsafe state by carefully allocating resources.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "banker's algorithm"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are advantages of deadlock handling methods?",
      "options": [
        "Deadlock prevention: simple to implement",
        "Deadlock detection and recovery: practical and no prior information needed",
        "Deadlock avoidance: can handle multiple resource instances",
        "Deadlock avoidance: high resource utilization"
      ],
      "answers": [
        "Deadlock detection and recovery: practical and no prior information needed",
        "Deadlock avoidance: can handle multiple resource instances",
        "Deadlock avoidance: high resource utilization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the \"process termination\" strategy for deadlock recovery which type of process is usually prioritized for termination?",
      "options": [
        "The process that started most recently",
        "The process that started first",
        "The process that has the most overhead",
        "The process that consumes the most resources"
      ],
      "answers": [
        "The process that has the most overhead"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "死結偵測（Deadlock Detection）的缺點是什麼？",
      "options": [
        "可能導致不必要的程序終止",
        "可能會有較高的系統開銷",
        "需要預先知道所有程序的最大資源需求",
        "無法解決死結問題"
      ],
      "answers": [
        "可能會有較高的系統開銷"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "資源分配圖中，哪些條件可以指示潛在的死結？",
      "options": [
        "沒有任何邊從程序指向資源",
        "圖中存在循環",
        "圖中沒有循環",
        "圖中存在多個循環"
      ],
      "answers": [
        "圖中存在循環",
        "圖中存在多個循環"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In deadlock recovery which of the following strategies might lead to starvation?",
      "options": [
        "Process termination",
        "Resource preemption",
        "Resource release",
        "Rollback"
      ],
      "answers": [
        "Process termination",
        "Resource preemption",
        "Rollback"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In deadlock recovery , [__1__] is the strategy of selecting and aborting one or more deadlocked processes to break the deadlock.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "process termination"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "循環等待（Circular Wait）條件的定義是什麼？",
      "options": [
        "一個程序集合{P0, P1, ..., Pn}，其中P0等待P1佔用的資源",
        "一個程序請求多個資源",
        "一個程序集合{P0, P1, ..., Pn}，其中P0等待P1佔用的資源，P1等待P2佔用的資源，...，Pn-1等待Pn佔用的資源，Pn等待P0佔用的資源",
        "一個程序被一個以上程序佔用"
      ],
      "answers": [
        "一個程序集合{P0, P1, ..., Pn}，其中P0等待P1佔用的資源，P1等待P2佔用的資源，...，Pn-1等待Pn佔用的資源，Pn等待P0佔用的資源"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "以下哪一項不是死結恢復的方法？",
      "options": [
        "獲取更多資源",
        "全部程序終止",
        "部分程序終止",
        "釋放搶佔資源"
      ],
      "answers": [
        "獲取更多資源"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "死結（Deadlock）發生的四個必要條件包括哪些？",
      "options": [
        "資源分配圖,資源請求圖",
        "互斥,佔用與等待",
        "安全狀態,不安全狀態",
        "無搶佔,循環等待"
      ],
      "answers": [
        "互斥,佔用與等待",
        "無搶佔,循環等待"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "When a deadlock detection algorithm finds a deadlock which of the following can be used as subsequent recovery steps?",
      "options": [
        "Restarting the system",
        "Resource preemption",
        "Process termination",
        "Ignoring the deadlock"
      ],
      "answers": [
        "Resource preemption",
        "Process termination"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是死結避免演算法的一種，專門用於處理每種資源類型只有單一實例的情況。(請用小寫英文回答 需要做字母連接的兩個文字用 - ,單字間留一個空白)",
      "options": [],
      "answers": [
        "resource-allocation graph algorithm"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is a disadvantage of Deadlock Detection?",
      "options": [
        "It may lead to unnecessary process terminations",
        "It cannot solve the deadlock problem",
        "It requires prior knowledge of maximum resource needs",
        "It can have a high system overhead"
      ],
      "answers": [
        "It can have a high system overhead"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "To prevent deadlocks the [__1__] condition can be broken by requiring a process to request all its resources before it starts.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "hold and wait"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a part of the deadlock detection algorithm that runs periodically to check for deadlocks in the system.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "detection"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which type of resources does the Mutual Exclusion condition apply to?",
      "options": [
        "Reusable resources",
        "Non-shared resources",
        "Shared resources",
        "Preemptable resources"
      ],
      "answers": [
        "Non-shared resources"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Deadlock [__1__] is a method that allows a system to enter an unsafe state when a deadlock occurs and handles it afterwards.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "detection"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結預防的一個缺點是可能會導致低 [__1__] 。(請用小寫英文回答 單字間留一個空白)",
      "options": [],
      "answers": [
        "resource utilization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are preemptable resources?",
      "options": [
        "Printer",
        "CPU",
        "Memory",
        "File"
      ],
      "answers": [
        "CPU",
        "Memory"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In deadlock recovery which factors might influence the choice of a victim process to terminate?",
      "options": [
        "Process priority",
        "Time the process has been running",
        "Overhead of terminating the process",
        "Number of resources the process has used"
      ],
      "answers": [
        "Process priority",
        "Time the process has been running",
        "Overhead of terminating the process",
        "Number of resources the process has used"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "死結避免(Deadlock Avoidance)演算法可以確保系統不會進入 [__1__] 狀態。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "unsafe"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which deadlock recovery method involves aborting one or more deadlocked processes to break the cycle?",
      "options": [
        "Resource release",
        "Resource termination",
        "Process termination",
        "Resource preemption"
      ],
      "answers": [
        "Process termination"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 8 章：死結",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What elements does a Resource-Allocation Graph include?",
      "options": [
        "Request edges",
        "Process nodes",
        "Assignment edges",
        "Resource nodes"
      ],
      "answers": [
        "Request edges",
        "Process nodes",
        "Assignment edges",
        "Resource nodes"
      ]
    }
  ]
});
