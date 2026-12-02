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
    }
  ]
});
