// 作業系統題庫 — 第 8 章：死結（Deadlocks）
// 後續新增其他章節時，可複製此檔結構並於 index.html 引入 <script src="chapters/os-chXX-xxx.js"></script>
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: "os-ch08",
  course: "作業系統",
  name: "第 8 章：死結",
  questions: [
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
    }
  ]
});
