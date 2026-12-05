// 作業系統題庫 — 第 5 章：執行緒與多執行緒（Threads & Multithreading）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "os-ch05",
  "course": "作業系統",
  "name": "第 5 章：執行緒與多執行緒",
  "questions": [
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列關於平行性（Parallelism）與並行性（Concurrency）的敘述，哪些是正確的？",
      "options": [
        "平行性意指一個系統可以同時執行多個任務",
        "多核心系統可以提供平行性",
        "單核心系統可以提供並行性",
        "並行性意指一個系統可以支援多個任務同時進展"
      ],
      "answers": [
        "平行性意指一個系統可以同時執行多個任務",
        "多核心系統可以提供平行性",
        "單核心系統可以提供並行性",
        "並行性意指一個系統可以支援多個任務同時進展"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following statements about Parallelism and Concurrency are correct?",
      "options": [
        "Parallelism means a system can execute more than one task simultaneously",
        "A multicore system can provide parallelism",
        "A single-core system can provide concurrency",
        "Concurrency means a system can support the progression of more than one task at the same time"
      ],
      "answers": [
        "Parallelism means a system can execute more than one task simultaneously",
        "A multicore system can provide parallelism",
        "A single-core system can provide concurrency",
        "Concurrency means a system can support the progression of more than one task at the same time"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "單執行緒程序和多執行緒程序共享哪些資源？",
      "options": [
        "檔案",
        "資料",
        "堆疊（Stack）",
        "程式碼"
      ],
      "answers": [
        "檔案",
        "資料",
        "程式碼"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是指一個系統可以同時執行一個以上的任務。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "parallelism"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] refers to a system's ability to execute more than one task simultaneously. (Please answer in lowercase English)",
      "options": [],
      "answers": [
        "parallelism"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 指系統能真正同時執行多個任務。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "parallelism"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是指一個系統可以支援一個以上的任務同時取得進展。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "concurrency"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] refers to a system's ability to support the progression of more than one task at the same time. (Please answer in lowercase English)",
      "options": [],
      "answers": [
        "concurrency"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 指系統能支援多個任務在同一段時間內持續取得進展。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "concurrency"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "由於執行緒共用程序的資源，因此 [__1__] 比共享記憶體或訊息傳遞更容易實現。（請用英文小寫回答，單字間留一空白）",
      "options": [],
      "answers": [
        "resource sharing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Because threads share a process's resources, [__1__] is easier to achieve than shared memory or message passing. (Please answer in lowercase English, leaving a space between each word.)",
      "options": [],
      "answers": [
        "resource sharing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是 CPU 利用率的基本單位，也是多執行緒電腦系統的基礎。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "thread"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is the basic unit of CPU utilization and the foundation of multithreaded computer systems.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "thread"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在多處理器架構中，可利用多個處理器核心優勢的優點是？",
      "options": [
        "響應性",
        "經濟性",
        "資源共享",
        "可擴展性"
      ],
      "answers": [
        "可擴展性"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a multiprocessor architecture, what is the advantage of utilizing multiple processor cores?",
      "options": [
        "Responsiveness",
        "Economy",
        "Resource sharing",
        "Scalability"
      ],
      "answers": [
        "Scalability"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列何者是多執行緒程式設計的一個優點？",
      "options": [
        "降低資源共享",
        "增加程序創建的開銷",
        "增加程式碼複雜度",
        "簡化程式碼並提高效率"
      ],
      "answers": [
        "簡化程式碼並提高效率"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "多執行緒程式設計的好處中，下列哪一項與使用者介面特別相關？",
      "options": [
        "響應性",
        "可擴展性",
        "資源共享",
        "經濟性"
      ],
      "answers": [
        "響應性"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "執行緒（Thread）與程序（Process）相比，其創建成本有何不同？",
      "options": [
        "執行緒創建是重量級的",
        "執行緒創建是輕量級的",
        "程序創建是輕量級的",
        "兩者創建成本相同"
      ],
      "answers": [
        "執行緒創建是輕量級的"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "How does the creation cost of a thread compare to that of a process?",
      "options": [
        "Thread creation is heavyweight",
        "Thread creation is lightweight",
        "Process creation is lightweight",
        "The creation cost for both is the same"
      ],
      "answers": [
        "Thread creation is lightweight"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "多執行緒程式設計的好處包括？",
      "options": [
        "資源共享",
        "可擴展性",
        "經濟性",
        "響應性"
      ],
      "answers": [
        "資源共享",
        "可擴展性",
        "經濟性",
        "響應性"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the benefits of multithreaded programming?",
      "options": [
        "Resource sharing",
        "Scalability",
        "Economy",
        "Responsiveness"
      ],
      "answers": [
        "Resource sharing",
        "Scalability",
        "Economy",
        "Responsiveness"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "多執行緒應用程式的優點之一是 [__1__]，因為即使程序的一部分被阻塞，程式碼也能繼續執行。（請用小寫英文回答）",
      "options": [],
      "answers": [
        "responsiveness"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "One of the advantages of multithreaded applications is [__1__], as code can continue to run even if part of the process is blocked. (Please answer in lowercase English.)",
      "options": [],
      "answers": [
        "responsiveness"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "創建執行緒的成本比程序(process)少，且執行緒切換的開銷也低於[__1__]。 (請用小寫英文回答 文字間留一個空白)",
      "options": [],
      "answers": [
        "context switch"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The cost of creating a thread is less than a process, and the overhead of a thread switch is also lower than a [__1__]. (Please answer in lowercase English with a blank between words)",
      "options": [],
      "answers": [
        "context switch"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在多核心程式設計中，將相同資料集的子集分配到多個核心上，並在每個核心上執行相同的操作，這屬於哪種類型的平行處理？",
      "options": [
        "系統平行",
        "程式平行",
        "任務平行（Task parallelism）",
        "資料平行（Data parallelism）"
      ],
      "answers": [
        "資料平行（Data parallelism）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In multicore programming, what type of parallelism involves distributing subsets of the same data set to multiple cores and performing the same operation on each core?",
      "options": [
        "System parallelism",
        "Program parallelism",
        "Task parallelism",
        "Data parallelism"
      ],
      "answers": [
        "Data parallelism"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在多核心系統中進行程式設計時，可能遇到的挑戰包括？",
      "options": [
        "資料相依性（Data dependency）",
        "硬體成本",
        "測試與除錯",
        "分割活動（Dividing activities）"
      ],
      "answers": [
        "資料相依性（Data dependency）",
        "測試與除錯",
        "分割活動（Dividing activities）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are some of the challenges you might encounter when programming for multicore systems?",
      "options": [
        "Dividing activities",
        "Testing and debugging",
        "Data dependency",
        "Hardware cost"
      ],
      "answers": [
        "Dividing activities",
        "Testing and debugging",
        "Data dependency"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 指將執行緒分配到不同的核心上，每個執行緒執行獨特的任務。（請用英文小寫回答，單字間留一空白）",
      "options": [],
      "answers": [
        "task parallelism"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] refers to the distribution of threads to different cores, with each thread performing a unique task.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "task parallelism"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 指將相同資料集的子集分配到多個核心上，並在每個核心上執行相同的操作。（請用英文小寫回答，單字間留一空白）",
      "options": [],
      "answers": [
        "data parallelism"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] refers to the distribution of subsets of the same data set to multiple cores, with the same operation being performed on each core.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "data parallelism"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What kind of performance gain is Amdahl's Law primarily used to identify?",
      "options": [
        "Performance gain from reducing I/O operations",
        "Performance gain from optimizing code",
        "Performance gain from increasing memory",
        "Performance gain from adding extra cores"
      ],
      "answers": [
        "Performance gain from adding extra cores"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Amdahl's Law 的公式為 speedup = 1/(S+(1-S)/N)，其中 S 代表應用程式的 [__1__] 部分。（請用英文小寫回答，單字間留一空白）",
      "options": [],
      "answers": [
        "serial portion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Amdahl's Law is formulated as: speedup = 1/(S+(1-S)/N), where S represents the [__1__] of the application.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "serial portion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Amdahl's Law 的公式為：speedup? (1/(S+(1-S)/N)) ，其中 S 代表應用程式的[__1__]部分。(請用英文小寫回答，單字間留一空白)",
      "options": [],
      "answers": [
        "serial portion"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Amdahl's Law 的公式為 speedup = 1/(S+(1-S)/N)，N 代表 [__1__] 的數量。（請用英文小寫回答，單字間留一空白）",
      "options": [],
      "answers": [
        "processing cores"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Amdahl's Law is formulated as: speedup = 1/(S+(1-S)/N), where N represents the number of [__1__].(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "processing cores"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Amdahl's Law 的公式為：speedup? (1/(S+(1-S)/N)) ，N 代表[__1__]的數量。(請用英文小寫回答，單字間留一空白)",
      "options": [],
      "answers": [
        "processing cores"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一種多執行緒模型為每個使用者層級執行緒映射一個核心執行緒？",
      "options": [
        "一對一",
        "多對多",
        "多對一",
        "兩層式"
      ],
      "answers": [
        "一對一"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which multithreading model maps one kernel thread for each user-level thread?",
      "options": [
        "One-to-One",
        "Many-to-Many",
        "Many-to-One",
        "Two-level"
      ],
      "answers": [
        "One-to-One"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪一種多執行緒模型允許一個核心執行緒與一個使用者執行緒綁定？",
      "options": [
        "一對一",
        "多對多",
        "多對一",
        "兩層式"
      ],
      "answers": [
        "一對一",
        "多對多",
        "多對一",
        "兩層式"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which multithreading model allows a single kernel thread to be bound to a single user thread?",
      "options": [
        "One-to-One",
        "Many-to-Many",
        "Many-to-One",
        "Two-level"
      ],
      "answers": [
        "One-to-One",
        "Many-to-Many",
        "Many-to-One",
        "Two-level"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪一種多執行緒模型允許一個核心執行緒與一個使用者執行緒綁定？",
      "options": [
        "One-to-One",
        "Many-to-Many",
        "Many-to-One",
        "Two-level"
      ],
      "answers": [
        "One-to-One",
        "Many-to-Many",
        "Many-to-One",
        "Two-level"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪一個作業系統的執行緒實作採用 One-to-One 模型？",
      "options": [
        "Solaris Green Threads",
        "GNU Portable Threads",
        "Windows NT/XP/2000",
        "Solaris prior to version 9"
      ],
      "answers": [
        "Windows NT/XP/2000"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following operating systems implements the One-to-One model for threads?",
      "options": [
        "Solaris 綠執行緒",
        "GNU 可攜式執行緒",
        "Windows NT/XP/2000",
        "Solaris 9 以前的版本"
      ],
      "answers": [
        "Windows NT/XP/2000"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following operating systems implements the One-to-One model for threads?",
      "options": [
        "GNU Portable Threads",
        "Windows NT/XP/2000",
        "Solaris Green Threads",
        "Solaris prior to version 9"
      ],
      "answers": [
        "Windows NT/XP/2000"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪一種多執行緒模型將多個使用者層級執行緒映射到單一核心執行緒？",
      "options": [
        "Many-to-Many",
        "Many-to-One",
        "Two-level",
        "One-to-One"
      ],
      "answers": [
        "Many-to-One"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "One-to-One 模型有何特性？",
      "options": [
        "每個使用者層級執行緒映射到一個核心執行緒",
        "創建使用者層級執行緒會創建一個核心執行緒",
        "程序中執行緒數量有時會因為開銷而受限",
        "比 Many-to-One 模型提供更多的並行性"
      ],
      "answers": [
        "每個使用者層級執行緒映射到一個核心執行緒",
        "創建使用者層級執行緒會創建一個核心執行緒",
        "程序中執行緒數量有時會因為開銷而受限",
        "比 Many-to-One 模型提供更多的並行性"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of the One-to-One model?",
      "options": [
        "Each user-level thread maps to one kernel thread",
        "Creating a user-level thread creates a kernel thread",
        "The number of threads in a process can sometimes be limited by overhead",
        "Provides more concurrency than the Many-to-One model"
      ],
      "answers": [
        "Each user-level thread maps to one kernel thread",
        "Creating a user-level thread creates a kernel thread",
        "The number of threads in a process can sometimes be limited by overhead",
        "Provides more concurrency than the Many-to-One model"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些作業系統採用 One-to-One 模型？",
      "options": [
        "Windows NT/XP/2000",
        "Solaris Green Threads",
        "Linux",
        "Solaris 9 和更高版本"
      ],
      "answers": [
        "Windows NT/XP/2000",
        "Linux",
        "Solaris 9 和更高版本"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Many-to-One 模型有何特性？",
      "options": [
        "多個使用者層級執行緒映射到單一核心執行緒",
        "每個使用者執行緒創建一個核心執行緒",
        "一個執行緒阻塞會導致所有執行緒阻塞",
        "在多核心系統上無法平行執行多個執行緒"
      ],
      "answers": [
        "多個使用者層級執行緒映射到單一核心執行緒",
        "一個執行緒阻塞會導致所有執行緒阻塞",
        "在多核心系統上無法平行執行多個執行緒"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of the Many-to-One model?",
      "options": [
        "Multiple user-level threads are mapped to a single kernel thread",
        "Each user thread creates a kernel thread",
        "The blocking of one thread blocks all threads",
        "Multiple threads cannot run in parallel on a multicore system"
      ],
      "answers": [
        "Multiple user-level threads are mapped to a single kernel thread",
        "The blocking of one thread blocks all threads",
        "Multiple threads cannot run in parallel on a multicore system"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 [__1__] 模型中，許多使用者層級執行緒可以被映射到許多核心執行緒。（請用小寫英文回答，字母間用-連接）",
      "options": [],
      "answers": [
        "many-to-many"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the [__1__] model, many user-level threads can be mapped to many kernel threads. (Please answer in lowercase English, connecting letters with hyphens)",
      "options": [],
      "answers": [
        "many-to-many"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 [__1__] 模型中，每個使用者層級執行緒映射到一個核心執行緒。（請用小寫英文回答，字母間用-連接）",
      "options": [],
      "answers": [
        "one-to-one"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the [__1__] model, each user-level thread is mapped to one kernel thread. (Please answer in lowercase English, connecting letters with hyphens)",
      "options": [],
      "answers": [
        "one-to-one"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 [__1__] 模型中，每個使用者層級執行緒映射到一個核心執行緒。（請用小寫英文回答，以連字號連接單字）",
      "options": [],
      "answers": [
        "one-to-one"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 [__1__] 模型中，多個使用者層級執行緒映射到單一核心執行緒。（請用小寫英文回答，字母間用-連接）",
      "options": [],
      "answers": [
        "many-to-one"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Which multithreading model maps many user-level threads to a single kernel thread?",
      "options": [],
      "answers": [
        "many-to-one"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which multithreading model maps many user-level threads to a single kernel thread?",
      "options": [
        "Many-to-One",
        "One-to-One"
      ],
      "answers": [
        "Many-to-One"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪一個不是主要的使用者層級執行緒函式庫？",
      "options": [
        "Android threads",
        "Java threads",
        "Win32 threads",
        "POSIX Pthreads"
      ],
      "answers": [
        "Android threads"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following is not a major user-level thread library?",
      "options": [
        "Android 執行緒",
        "Java 執行緒",
        "Win32 執行緒",
        "POSIX Pthreads"
      ],
      "answers": [
        "Android 執行緒"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following is not a major user-level thread library?",
      "options": [
        "Java threads",
        "Android threads",
        "Win32 threads",
        "POSIX Pthreads"
      ],
      "answers": [
        "Android threads"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "使用者層級執行緒（User-level threads）的管理主要由誰負責？",
      "options": [
        "應用程式",
        "核心（Kernel）",
        "硬體",
        "使用者層級執行緒函式庫"
      ],
      "answers": [
        "使用者層級執行緒函式庫"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is POSIX Pthreads?",
      "options": [
        "一個用於執行緒創建和同步的 API 標準",
        "一個特定的執行緒實作",
        "一個 Windows 專用的執行緒函式庫",
        "一個只在 Java 虛擬機中使用的函式庫"
      ],
      "answers": [
        "一個用於執行緒創建和同步的 API 標準"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "POSIX Pthreads 是什麼？",
      "options": [
        "An API standard for thread creation and synchronization",
        "A specific thread implementation",
        "A Windows-specific thread library",
        "A library used only in the Java Virtual Machine"
      ],
      "answers": [
        "An API standard for thread creation and synchronization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "POSIX Pthreads 是什麼？",
      "options": [
        "一個用於執行緒創建和同步的 API 標準",
        "一個只在 Java 虛擬機中使用的函式庫",
        "一個 Windows 專用的執行緒函式庫",
        "一個特定的執行緒實作"
      ],
      "answers": [
        "一個用於執行緒創建和同步的 API 標準"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些屬於使用者層級執行緒函式庫？",
      "options": [
        "Win32 threads",
        "Linux threads",
        "Java threads",
        "POSIX Pthreads"
      ],
      "answers": [
        "Win32 threads",
        "Java threads",
        "POSIX Pthreads"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are considered user-level thread libraries?",
      "options": [
        "Win32 執行緒",
        "Linux 執行緒",
        "Java 執行緒",
        "POSIX Pthreads"
      ],
      "answers": [
        "Win32 執行緒",
        "Java 執行緒",
        "POSIX Pthreads"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following are considered user-level thread libraries?",
      "options": [
        "POSIX Pthreads",
        "Win32 threads",
        "Java threads",
        "Linux threads"
      ],
      "answers": [
        "POSIX Pthreads",
        "Win32 threads",
        "Java threads"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "有三種主要的使用者層級執行緒函式庫：POSIX Pthreads、Win32 threads 和 [__1__]。（請用小寫英文回答，字母間留一個空白）",
      "options": [],
      "answers": [
        "java threads"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "There are three major user-level thread libraries: POSIX Pthreads, Win32 threads, and [__1__].(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "java threads"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Java 執行緒通常由誰管理？",
      "options": [
        "作業系統",
        "Java 虛擬機（JVM）",
        "程式設計師",
        "編譯器"
      ],
      "answers": [
        "Java 虛擬機（JVM）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Who typically manages Java threads?",
      "options": [
        "Operating system",
        "Java Virtual Machine (JVM)",
        "Programmer",
        "Compiler"
      ],
      "answers": [
        "Java Virtual Machine (JVM)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在 Java 中，創建執行緒的方法有哪兩種？",
      "options": [
        "繼承 Thread 類別",
        "創建一個新的程序",
        "實作 Runnable 介面",
        "使用 Runnable 類別"
      ],
      "answers": [
        "繼承 Thread 類別",
        "實作 Runnable 介面"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "OpenMP 主要提供在哪種環境下進行平行程式設計的支援？",
      "options": [
        "分散式記憶體環境",
        "共享記憶體環境",
        "雲端運算環境",
        "僅限於單核心系統"
      ],
      "answers": [
        "共享記憶體環境"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "OpenMP primarily provides support for parallel programming in what kind of environment?",
      "options": [
        "Distributed memory environment",
        "Shared memory environment",
        "Cloud computing environment",
        "Limited to single-core systems"
      ],
      "answers": [
        "Shared memory environment"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "下列哪一個不是隱式執行緒（Implicit Threading）的方法？",
      "options": [
        "OpenMP",
        "Thread Pools",
        "pthread_create()",
        "Grand Central Dispatch"
      ],
      "answers": [
        "pthread_create()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "隱式執行緒（Implicit Threading）的優勢在於？",
      "options": [
        "減少程式設計師管理執行緒的負擔",
        "創建和管理執行緒由編譯器和執行時期函式庫完成",
        "有助於解決執行緒數量增加時的程式正確性問題",
        "增加了對執行緒創建過程的控制"
      ],
      "answers": [
        "減少程式設計師管理執行緒的負擔",
        "創建和管理執行緒由編譯器和執行時期函式庫完成",
        "有助於解決執行緒數量增加時的程式正確性問題"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "OpenMP 提供哪些特性來支援平行程式設計？",
      "options": [
        "只能在 Apple 系統上使用",
        "允許程式設計師明確標識平行區域",
        "在共享記憶體環境中支援平行程式設計",
        "一組編譯器指令和 API"
      ],
      "answers": [
        "允許程式設計師明確標識平行區域",
        "在共享記憶體環境中支援平行程式設計",
        "一組編譯器指令和 API"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What characteristics does OpenMP provide to support parallel programming?",
      "options": [
        "Can only be used on Apple systems",
        "Allows programmers to explicitly identify parallel regions",
        "Supports parallel programming in a shared-memory environment",
        "A set of compiler directives and APIs"
      ],
      "answers": [
        "Allows programmers to explicitly identify parallel regions",
        "Supports parallel programming in a shared-memory environment",
        "A set of compiler directives and APIs"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 技術的流行，是因為當執行緒數量增加時，程式的正確性變得更難以確保。（請用小寫英文回答，字母間留一個空白）",
      "options": [],
      "answers": [
        "implicit threading"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The popularity of [__1__] techniques is due to the difficulty of ensuring program correctness as the number of threads increases. (Please answer in lowercase English.)",
      "options": [],
      "answers": [
        "implicit threading"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The popularity of [__1__] techniques is due to the difficulty of ensuring program correctness as the number of threads increases. (請用英文小寫回答，單字間留一空白)",
      "options": [],
      "answers": [
        "implicit threading"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Grand Central Dispatch 是由哪家公司開發的技術？",
      "options": [
        "IBM",
        "Apple",
        "Microsoft",
        "Google"
      ],
      "answers": [
        "Apple"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是一個 Apple 的技術，用於 Mac OS X 和 iOS 作業系統，允許識別平行區域並管理執行緒的細節。（請用小寫英文回答，字母間留一個空白）",
      "options": [],
      "answers": [
        "grand central dispatch"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is an Apple technology used in the Mac OS X and iOS operating systems that allows for the identification of parallel regions and management of thread details.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "grand central dispatch"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "多執行緒伺服器架構中，當一個客戶端請求到達時，伺服器會做什麼？",
      "options": [
        "終止現有程序",
        "創建一個新執行緒來服務請求",
        "立即關閉連線",
        "等待現有請求完成"
      ],
      "answers": [
        "創建一個新執行緒來服務請求"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In a multithreaded server architecture, what does the server do when a client request arrives?",
      "options": [
        "Terminates the existing process",
        "Creates a new thread to service the request",
        "Immediately closes the connection",
        "Waits for existing requests to complete"
      ],
      "answers": [
        "Creates a new thread to service the request"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "執行緒池（Thread Pools）的優點包括？",
      "options": [
        "使用現有執行緒服務請求比創建新執行緒更快",
        "允許應用程式中的執行緒數量被限制在池的大小",
        "能夠確保每個請求都使用一個新的執行緒",
        "將任務與創建任務的機制分離"
      ],
      "answers": [
        "使用現有執行緒服務請求比創建新執行緒更快",
        "允許應用程式中的執行緒數量被限制在池的大小",
        "將任務與創建任務的機制分離"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the advantages of Thread Pools?",
      "options": [
        "Using existing threads to service requests is faster than creating new threads",
        "Allows the number of threads in the application to be limited to the size of the pool",
        "Ensures that each request uses a new thread",
        "Separates the task from the mechanism that creates the task"
      ],
      "answers": [
        "Using existing threads to service requests is faster than creating new threads",
        "Allows the number of threads in the application to be limited to the size of the pool",
        "Separates the task from the mechanism that creates the task"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "多執行緒伺服器架構的優點包含？",
      "options": [
        "執行緒創建比程序創建更輕量級",
        "當一個執行緒被阻塞時，其他執行緒可以繼續執行",
        "程式碼更難以理解",
        "伺服器可以同時服務多個客戶端請求"
      ],
      "answers": [
        "執行緒創建比程序創建更輕量級",
        "當一個執行緒被阻塞時，其他執行緒可以繼續執行",
        "伺服器可以同時服務多個客戶端請求"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 [__1__] 模型中，會創建一定數量的執行緒，並將其放置在池中等待工作。（請用小寫英文回答，字母間留一個空白）",
      "options": [],
      "answers": [
        "thread pools"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the [__1__] model, a number of threads are created and placed in a pool to await work. (Please answer in lowercase English, leaving a space between each word.)",
      "options": [],
      "answers": [
        "thread pools"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列關於 fork() 和 exec() 系統呼叫在多執行緒環境下的語義描述，哪些是正確的？",
      "options": [
        "fork() 有時會複製所有執行緒",
        "fork() 有時只複製呼叫執行緒",
        "exec() 通常會替換整個正在運行的程序，包括所有執行緒",
        "exec() 會創建新的執行緒"
      ],
      "answers": [
        "fork() 有時會複製所有執行緒",
        "fork() 有時只複製呼叫執行緒",
        "exec() 通常會替換整個正在運行的程序，包括所有執行緒"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在多執行緒環境中，處理信號的方式可以有哪些種？",
      "options": [
        "將信號傳遞給程序中的每個執行緒",
        "將信號傳遞給程序中的某些特定執行緒",
        "指定一個特定執行緒來接收所有信號",
        "將信號傳遞給應用該信號的特定執行緒"
      ],
      "answers": [
        "將信號傳遞給程序中的每個執行緒",
        "將信號傳遞給程序中的某些特定執行緒",
        "指定一個特定執行緒來接收所有信號",
        "將信號傳遞給應用該信號的特定執行緒"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 用於在 UNIX 系統中通知程序發生特定事件。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "signals"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] are used in UNIX systems to notify a process that a specific event has occurred. (Please answer in lowercase English)",
      "options": [],
      "answers": [
        "signals"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Of the two methods of thread cancellation, which one immediately terminates the target thread?",
      "options": [
        "Automatic cancellation",
        "Cooperative cancellation",
        "Asynchronous cancellation",
        "Deferred cancellation"
      ],
      "answers": [
        "Asynchronous cancellation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of deferred cancellation?",
      "options": [
        "Immediately terminates the target thread",
        "It is the default cancellation type for Pthreads",
        "Allows the target thread to periodically check if it should be canceled",
        "Cancellation only occurs when the thread reaches a cancellation point"
      ],
      "answers": [
        "It is the default cancellation type for Pthreads",
        "Allows the target thread to periodically check if it should be canceled",
        "Cancellation only occurs when the thread reaches a cancellation point"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是一種終止執行緒的方法，它允許目標執行緒定期檢查是否應被取消。（請用小寫英文回答，字母間留一個空白）",
      "options": [],
      "answers": [
        "deferred cancellation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is a method for terminating a thread that allows the target thread to periodically check whether it should be canceled.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "deferred cancellation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "執行緒本地儲存（Thread-local storage TLS）有何用途？",
      "options": [
        "儲存全域變數",
        "允許每個執行緒擁有自己的資料副本",
        "儲存只在單一函式調用中可見的變數",
        "讓所有執行緒共享相同的資料"
      ],
      "answers": [
        "允許每個執行緒擁有自己的資料副本"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the purpose of Thread-local storage (TLS)?",
      "options": [
        "To store global variables",
        "To allow each thread to have its own copy of data",
        "To store variables visible only within a single function call",
        "To allow all threads to share the same data"
      ],
      "answers": [
        "To allow each thread to have its own copy of data"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "執行緒本地儲存（Thread-local storage TLS）與區域變數有何不同？",
      "options": [
        "TLS 在所有執行緒中共享",
        "TLS 在多次函式呼叫中可見",
        "區域變數在不同執行緒中是獨特的",
        "區域變數只在單次函式呼叫中可見"
      ],
      "answers": [
        "TLS 在多次函式呼叫中可見",
        "區域變數只在單次函式呼叫中可見"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 允許每個執行緒擁有自己的資料副本。（請用小寫英文回答，字母間留一個空白）",
      "options": [],
      "answers": [
        "thread local storage"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] allows each thread to have its own copy of the data.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "thread local storage"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在 Windows 系統中，每個執行緒的「上下文（context）」不包含下列哪一項？",
      "options": [
        "堆疊（Stacks）",
        "私有資料儲存區域",
        "其他程序執行緒的ID",
        "暫存器集合（Register set）"
      ],
      "answers": [
        "其他程序執行緒的ID"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在 Windows 執行緒的資料結構中，使用者空間（user space）包含哪些區塊？",
      "options": [
        "執行緒本地儲存",
        "KTHREAD",
        "TEB",
        "ETHREAD"
      ],
      "answers": [
        "執行緒本地儲存",
        "TEB"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In the Windows thread data structure, what blocks are contained in user space?",
      "options": [
        "Thread-local storage",
        "KTHREAD",
        "TEB",
        "ETHREAD"
      ],
      "answers": [
        "Thread-local storage",
        "TEB"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在 Windows 執行緒的資料結構中，核心空間（kernel space）包含哪些區塊？",
      "options": [
        "TEB",
        "ETHREAD",
        "執行緒 ID",
        "KTHREAD"
      ],
      "answers": [
        "ETHREAD",
        "KTHREAD"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Windows 執行緒實作了 [__1__] 模型。（請用小寫英文回答，字母間用-連接）",
      "options": [],
      "answers": [
        "one-to-one"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Windows threads implement the [__1__] model. (Please answer in lowercase English, connecting letters with hyphens.)",
      "options": [],
      "answers": [
        "one-to-one"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Linux 創建執行緒的系統呼叫是什麼？",
      "options": [
        "clone()",
        "exec()",
        "create_thread()",
        "fork()"
      ],
      "answers": [
        "clone()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the Linux system call for creating a thread?",
      "options": [
        "create_thread()",
        "fork()",
        "clone()",
        "exec()"
      ],
      "answers": [
        "clone()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在 Linux 系統中，關於執行緒的敘述哪些是正確的？",
      "options": [
        "clone() 總是創建一個與父程序完全獨立的子程序",
        "clone() 允許子任務與父任務共享位址空間",
        "Linux 將執行緒稱為任務（tasks）",
        "執行緒創建是透過 clone() 系統呼叫完成"
      ],
      "answers": [
        "clone() 允許子任務與父任務共享位址空間",
        "Linux 將執行緒稱為任務（tasks）",
        "執行緒創建是透過 clone() 系統呼叫完成"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following statements about threads in the Linux system are correct?",
      "options": [
        "clone() always creates a child process that is completely independent of the parent",
        "clone() allows child tasks to share the parent's address space",
        "Linux refers to threads as tasks",
        "Thread creation is done via the clone() system call"
      ],
      "answers": [
        "clone() allows child tasks to share the parent's address space",
        "Linux refers to threads as tasks",
        "Thread creation is done via the clone() system call"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the [__1__] model, many user-level threads are mapped to a single kernel thread.(Please answer in lowercase English, connecting letters with hyphens)",
      "options": [],
      "answers": [
        "many-to-one"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "延遲取消（Deferred cancellation）有何特性？",
      "options": [
        "允許目標執行緒定期檢查是否應被取消",
        "只有當執行緒到達取消點時才會發生取消",
        "會立即終止目標執行緒",
        "屬於 Pthread 的預設取消類型"
      ],
      "answers": [
        "允許目標執行緒定期檢查是否應被取消",
        "只有當執行緒到達取消點時才會發生取消",
        "屬於 Pthread 的預設取消類型"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In a multithreaded environment, what are the ways to handle signals?",
      "options": [
        "Delivers the signal to certain specific threads in the process",
        "Delivers the signal to every thread in the process",
        "Delivers the signal to a specific thread to which the signal applies",
        "Designates a specific thread to receive all signals"
      ],
      "answers": [
        "Delivers the signal to certain specific threads in the process",
        "Delivers the signal to every thread in the process",
        "Delivers the signal to a specific thread to which the signal applies",
        "Designates a specific thread to receive all signals"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following is not a method of implicit threading?",
      "options": [
        "Thread Pools",
        "pthread_create()",
        "Grand Central Dispatch",
        "OpenMP"
      ],
      "answers": [
        "pthread_create()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Who is primarily responsible for the management of user-level threads?",
      "options": [
        "Application",
        "Hardware",
        "User-level thread library",
        "Kernel"
      ],
      "answers": [
        "User-level thread library"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which multithreading model maps many user-level threads to a single kernel thread?",
      "options": [
        "Many-to-Many",
        "Two-level",
        "Many-to-One",
        "One-to-One"
      ],
      "answers": [
        "Many-to-One"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the advantages of Implicit Threading?",
      "options": [
        "Helps solve the issue of program correctness as the number of threads increases",
        "Thread creation and management are done by the compiler and runtime libraries",
        "Increases control over the thread creation process",
        "Reduces the programmer's burden of managing threads"
      ],
      "answers": [
        "Helps solve the issue of program correctness as the number of threads increases",
        "Thread creation and management are done by the compiler and runtime libraries",
        "Reduces the programmer's burden of managing threads"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which of the following operating systems use the One-to-One model?",
      "options": [
        "Linux",
        "Windows NT/XP/2000",
        "Solaris 9 and higher",
        "Solaris Green Threads"
      ],
      "answers": [
        "Linux",
        "Windows NT/XP/2000",
        "Solaris 9 and higher"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "執行緒取消（Thread Cancellation）的兩種方法中，哪一種會立即終止目標執行緒？",
      "options": [
        "自動取消（Automatic cancellation）",
        "異步取消（Asynchronous cancellation）",
        "協作取消（Cooperative cancellation）",
        "延遲取消（Deferred cancellation）"
      ],
      "answers": [
        "異步取消（Asynchronous cancellation）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In the Windows thread data structure, what blocks are contained in kernel space?",
      "options": [
        "KTHREAD",
        "Thread ID",
        "ETHREAD",
        "TEB"
      ],
      "answers": [
        "KTHREAD",
        "ETHREAD"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "How is Thread-local storage (TLS) different from local variables?",
      "options": [
        "TLS is visible across multiple function calls",
        "TLS is shared among all threads",
        "Local variables are only visible within a single function call",
        "Local variables are unique across different threads"
      ],
      "answers": [
        "TLS is visible across multiple function calls",
        "Local variables are only visible within a single function call"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Amdahl's Law 主要用來識別什麼樣的效能提升？",
      "options": [
        "增加額外核心所帶來的效能提升",
        "增加記憶體所帶來的效能提升",
        "優化程式碼所帶來的效能提升",
        "減少 I/O 操作所帶來的效能提升"
      ],
      "answers": [
        "增加額外核心所帶來的效能提升"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What company developed Grand Central Dispatch?",
      "options": [
        "Microsoft",
        "IBM",
        "Apple",
        "Google"
      ],
      "answers": [
        "Apple"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在多執行緒環境中，處理信號的方式可以有哪幾種？",
      "options": [
        "將信號傳遞給程序中的每個執行緒",
        "將信號傳遞給應用該信號的特定執行緒",
        "指定一個特定執行緒來接收所有信號",
        "將信號傳遞給程序中的某些特定執行緒"
      ],
      "answers": [
        "將信號傳遞給程序中的每個執行緒",
        "將信號傳遞給應用該信號的特定執行緒",
        "指定一個特定執行緒來接收所有信號",
        "將信號傳遞給程序中的某些特定執行緒"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "使用者層級執行緒（User-levelr threads）的管理主要由誰負責？",
      "options": [
        "使用者層級執行緒函式庫",
        "核心（Kernel）",
        "應用程式",
        "硬體"
      ],
      "answers": [
        "使用者層級執行緒函式庫"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What resources are shared by single-threaded processes and multithreaded processes?",
      "options": [
        "Files",
        "Data",
        "Stack",
        "Program code"
      ],
      "answers": [
        "Files",
        "Data",
        "Program code"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Among the benefits of multithreaded programming, which one is particularly relevant to user interfaces?",
      "options": [
        "Responsiveness",
        "Resource sharing",
        "Economy",
        "Scalability"
      ],
      "answers": [
        "Responsiveness"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the advantages of a multithreaded server architecture?",
      "options": [
        "The code is more difficult to understand",
        "The server can service multiple client requests simultaneously",
        "Thread creation is more lightweight than process creation",
        "When one thread is blocked, other threads can continue to run"
      ],
      "answers": [
        "The server can service multiple client requests simultaneously",
        "Thread creation is more lightweight than process creation",
        "When one thread is blocked, other threads can continue to run"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 5 章：執行緒與多執行緒",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which of the following is an advantage of multithreaded programming?",
      "options": [
        "Simplifies code and improves efficiency",
        "Increases the overhead of process creation",
        "Reduces resource sharing",
        "Increases code complexity"
      ],
      "answers": [
        "Simplifies code and improves efficiency"
      ]
    }
  ]
});
