// 作業系統題庫 — 第 10 章：虛擬記憶體（Virtual Memory）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "os-ch10",
  "course": "作業系統",
  "name": "第 10 章：虛擬記憶體",
  "questions": [
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Virtual memory can be implemented via?",
      "options": [
        "Demand paging",
        "Software only",
        "Demand segmentation",
        "Hardware only"
      ],
      "answers": [
        "Demand paging",
        "Demand segmentation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "True about Valid-Invalid bit?",
      "options": [
        "1 is in memory",
        "0 is on disk",
        "Maintained in page table",
        "CPU only"
      ],
      "answers": [
        "1 is in memory",
        "0 is on disk",
        "Maintained in page table"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "工作集模型 (Working-set model) 主要是為了防止什麼？",
      "options": [
        "死結",
        "優先權反轉",
        "分段錯誤",
        "抖動 (Thrashing)"
      ],
      "answers": [
        "抖動 (Thrashing)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當系統花費在分頁上的時間多於執行的時間時，這種現象稱為 [__1__] 。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "thrashing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which technique allows the execution of processes that are not completely in memory?",
      "options": [
        "Segmentation",
        "Virtual Memory",
        "Registers",
        "Caching"
      ],
      "answers": [
        "Virtual Memory"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What happens when physical memory is insufficient to support the set of active processes?",
      "options": [
        "Speed up execution",
        "Process merging",
        "Thrashing",
        "Automatic shutdown"
      ],
      "answers": [
        "Thrashing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 Buddy 系統中，若一個 256KB 的區塊分裂，會產生兩個 [__1__] KB 的區塊。(請用數字)",
      "options": [],
      "answers": [
        "128"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Limits of Optimal algorithm?",
      "options": [
        "Needs future knowledge",
        "Used as benchmark",
        "Worst performance",
        "Not implementable"
      ],
      "answers": [
        "Needs future knowledge",
        "Used as benchmark",
        "Not implementable"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "局部置換 (Local Replacement) 的特點？",
      "options": [
        "可能導致框架閒置",
        "會搶奪別人的框架",
        "比較公平",
        "每個程序只從自己分配到的框架中挑選"
      ],
      "answers": [
        "可能導致框架閒置",
        "比較公平",
        "每個程序只從自己分配到的框架中挑選"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "預分頁 (Prepaging) 的目的是什麼？",
      "options": [
        "增加硬碟剩餘空間",
        "防止病毒",
        "簡化編譯器",
        "減少初始頁面錯誤次數"
      ],
      "answers": [
        "減少初始頁面錯誤次數"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "常見的分頁分配演算法包括？",
      "options": [
        "比例分配",
        "固定分配",
        "優先權分配",
        "動態隨機分配"
      ],
      "answers": [
        "比例分配",
        "固定分配",
        "優先權分配"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "虛擬記憶體的主要目的是什麼？",
      "options": [
        "增加硬碟速度",
        "分離邏輯記憶體與物理記憶體",
        "減少 CPU 負載",
        "取代 L1 快取"
      ],
      "answers": [
        "分離邏輯記憶體與物理記憶體"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "只有部分加載的程式執行時， [__1__] 利用率和吞吐量可以同時提高。(請用英文簡寫並用大寫回答)",
      "options": [],
      "answers": [
        "CPU"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] bit in page replacement reduces unnecessary disk writes.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "modify"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What mainly affects page-fault latency?",
      "options": [
        "RAM bandwidth",
        "CPU clock",
        "Disk access time",
        "Bus width"
      ],
      "answers": [
        "Disk access time"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種硬體負責處理分頁中的地址轉換？",
      "options": [
        "DMA 暫存器",
        "ALU",
        "控制單元",
        "MMU"
      ],
      "answers": [
        "MMU"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "導致頁面錯誤的常見原因？",
      "options": [
        "頁面被換出",
        "程式邏輯錯誤 (無效訪問)",
        "CPU 過熱",
        "頁面不在物理記憶體"
      ],
      "answers": [
        "頁面被換出",
        "程式邏輯錯誤 (無效訪問)",
        "頁面不在物理記憶體"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "How to monitor thrashing?",
      "options": [
        "High page fault rate",
        "High disk activity",
        "Slow response",
        "Low CPU utilization"
      ],
      "answers": [
        "High page fault rate",
        "High disk activity",
        "Slow response",
        "Low CPU utilization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "A process tends to access a specific set of pages, called [__1__] .(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "locality"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些屬於核心記憶體分配技術？",
      "options": [
        "FIFO",
        "LFU",
        "Buddy System",
        "Slab Allocation"
      ],
      "answers": [
        "Buddy System",
        "Slab Allocation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "For faster translation, hardware uses [__1__] . (Please answer using English abbreviations in uppercase.)",
      "options": [],
      "answers": [
        "tlb"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "全域置換 (Global Replacement) 的特點是？",
      "options": [
        "可從所有框架中挑選",
        "不准置換",
        "只從程序自身的框架中挑選",
        "僅置換核心頁面"
      ],
      "answers": [
        "可從所有框架中挑選"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 模型基於局部性假設，定義了一個程序在特定時間內需要的頁面集合。(請用英文小寫回答，單字間留 -)",
      "options": [],
      "answers": [
        "working-set"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In Windows, low memory triggers working set [__1__] .(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "trimming"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Parts of Effective Access Time (EAT)?",
      "options": [
        "Service fault time",
        "Read page time",
        "Restart time",
        "Register access time"
      ],
      "answers": [
        "Service fault time",
        "Read page time",
        "Restart time"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種分配策略在所有程序間平均分配框架？",
      "options": [
        "固定分配",
        "比例分配",
        "動態分配",
        "優先權分配"
      ],
      "answers": [
        "固定分配"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "修改位元 (Modify bit / Dirty bit) 的主要用途是？",
      "options": [
        "減少頁面換出的寫入次數",
        "加快 CPU 運算",
        "檢查頁面權限",
        "排序頁面"
      ],
      "answers": [
        "減少頁面換出的寫入次數"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "如果一個頁面在 TLB 中找不到，則會發生[__1__]。(請用小寫英文回答字母間留一個空白)",
      "options": [],
      "answers": [
        "tlb miss"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "為什麼 Slab 分配器比 Buddy 效率高？",
      "options": [
        "物件已預先初始化",
        "減少碎片化",
        "避免頻繁的分頁操作",
        "程式碼量少"
      ],
      "answers": [
        "物件已預先初始化",
        "減少碎片化",
        "避免頻繁的分頁操作"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些屬於頁面置換演算法？",
      "options": [
        "FIFO",
        "LRU",
        "Optimal",
        "SJF"
      ],
      "answers": [
        "FIFO",
        "LRU",
        "Optimal"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] algorithm is a benchmark for lowest page faults.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "optimal"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What occurs when a process references a page that is not currently in physical memory?",
      "options": [
        "Page Fault",
        "Kernel panic",
        "System crash",
        "Segmentation fault"
      ],
      "answers": [
        "Page Fault"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "When does a sparse address space occur?",
      "options": [
        "Contains large unused holes",
        "Only one page",
        "Large physical memory",
        "Memory full"
      ],
      "answers": [
        "Contains large unused holes"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Slab 分配器利用 [__1__] 來存放相同類型的物件，如 process descriptors。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "cache"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "虛擬記憶體的大小受到 [__1__] 系統的位址限制，而非物理記憶體的限制。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "computer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The phenomenon where page fault rate increases with more frames is called [__1__] anomaly.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "belady's"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列哪些是使用虛擬記憶體的好處？",
      "options": [
        "減少載入程式所需的 I/O",
        "程式不再受限於物理記憶體",
        "更多的程式可以同時執行",
        "增加 CPU 利用率"
      ],
      "answers": [
        "減少載入程式所需的 I/O",
        "程式不再受限於物理記憶體",
        "更多的程式可以同時執行",
        "增加 CPU 利用率"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Memory-mapped file I/O is handled by [__1__].(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "demand paging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is a characteristic of Global Replacement?",
      "options": [
        "Pick from all frames",
        "No replacement allowed",
        "Pick from process's own frames",
        "Only replace kernel pages"
      ],
      "answers": [
        "Pick from all frames"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "導致抖動 (Thrashing) 的因素可能有哪些？",
      "options": [
        "多工程序程度過高",
        "頻繁的頁面置換",
        "物理記憶體嚴重不足",
        "CPU 運算太快"
      ],
      "answers": [
        "多工程序程度過高",
        "頻繁的頁面置換",
        "物理記憶體嚴重不足"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "指的是在增加框架數量時，分頁錯誤率反而上升的現象，稱為 [__1__] 異常。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "belady's"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which page-replacement algorithm tracks the count of page references?",
      "options": [
        "LFU",
        "FIFO",
        "Second-chance",
        "LRU"
      ],
      "answers": [
        "LFU"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In demand paging, what does it mean when the valid bit is 0?",
      "options": [
        "Page is invalid or on disk",
        "Page is in cache",
        "Page is protected",
        "Page is corrupted"
      ],
      "answers": [
        "Page is invalid or on disk"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "最優置換演算法 (Optimal) 的限制？",
      "options": [
        "需要預知未來",
        "無法在現實中完美實作",
        "常用作基準測試",
        "效能最差"
      ],
      "answers": [
        "需要預知未來",
        "無法在現實中完美實作",
        "常用作基準測試"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Slab 分配器中的「Slab」由什麼組成？",
      "options": [
        "物理上連續的一或多個頁面",
        "硬碟區塊",
        "虛擬位址空間",
        "暫存器"
      ],
      "answers": [
        "物理上連續的一或多個頁面"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the main use of the modify bit (dirty bit)?",
      "options": [
        "Reduce writes on page-out",
        "Check permissions",
        "Sort pages",
        "Speed up CPU"
      ],
      "answers": [
        "Reduce writes on page-out"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What factors contribute to thrashing?",
      "options": [
        "High degree of multiprogramming",
        "Frequent page replacement",
        "Insufficient physical memory",
        "CPU too fast"
      ],
      "answers": [
        "High degree of multiprogramming",
        "Frequent page replacement",
        "Insufficient physical memory"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Slab allocator uses [__1__] to store same-type objects.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "cache"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "TLB [__1__] 是指 TLB 條目數乘以頁面大小。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "reach"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What steps handle a page fault?",
      "options": [
        "Update page table",
        "Check internal table",
        "Find free frame",
        "Read page into frame"
      ],
      "answers": [
        "Update page table",
        "Check internal table",
        "Find free frame",
        "Read page into frame"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The Working-set model is primarily designed to prevent what?",
      "options": [
        "Thrashing",
        "Deadlock",
        "Segmentation fault",
        "Priority inversion"
      ],
      "answers": [
        "Thrashing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In [__1__] allocation, frames are given based on priority.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "priority"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種頁面置換演算法近似 LRU 並使用參照位？",
      "options": [
        "二次機會 (Second-chance)",
        "隨機",
        "FIFO",
        "最優 (Optimal)"
      ],
      "answers": [
        "二次機會 (Second-chance)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "If a page is not in TLB, a [__1__] occurs.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "tlb miss"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 Windows 中，當空閒記憶體低於閾值時，會觸發工作集 [__1__]。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "trimming"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在請求分頁中，當有效位為 0 時代表什麼？",
      "options": [
        "頁面無效或在磁碟上",
        "頁面已損毀",
        "頁面在快取中",
        "頁面受保護"
      ],
      "answers": [
        "頁面無效或在磁碟上"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Common frame allocation algorithms?",
      "options": [
        "Proportional",
        "Fixed",
        "Priority",
        "Dynamic random"
      ],
      "answers": [
        "Proportional",
        "Fixed",
        "Priority"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "FIFO 頁面置換演算法的主要缺點是什麼？",
      "options": [
        "貝拉迪異常 (Belady's Anomaly)",
        "需要硬體支持",
        "速度太慢",
        "實作複雜"
      ],
      "answers": [
        "貝拉迪異常 (Belady's Anomaly)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當一個程序在執行時，它傾向於訪問一組集中的頁面，這稱為 [__1__] 性。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "locality"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列關於工作集 (Working-Set) 的敘述哪些正確？",
      "options": [
        "是程序最近使用的頁面集合",
        "隨時間動態變化",
        "用於防止抖動",
        "大小是固定的"
      ],
      "answers": [
        "是程序最近使用的頁面集合",
        "隨時間動態變化",
        "用於防止抖動"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which are true about Copy-on-Write?",
      "options": [
        "Shared pages marked read-only",
        "Copy on modification",
        "Saves memory",
        "Windows only"
      ],
      "answers": [
        "Shared pages marked read-only",
        "Copy on modification",
        "Saves memory"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "「寫入時複製」(Copy-on-Write) 通常用於哪種系統調用？",
      "options": [
        "fork()",
        "exit()",
        "wait()",
        "exec()"
      ],
      "answers": [
        "fork()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種分頁方法將文件與程序位址空間關聯？",
      "options": [
        "記憶體映射文件 (Memory-mapped files)",
        "虛擬分頁",
        "二進位分頁",
        "需求分頁"
      ],
      "answers": [
        "記憶體映射文件 (Memory-mapped files)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] page replacement algorithm replaces the page that has not been used for the longest period of time. (Please answer using English abbreviations in uppercase.)",
      "options": [],
      "answers": [
        "LRU"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是 LRU 的可能實作方式？",
      "options": [
        "計數器",
        "堆疊",
        "雜湊表",
        "鏈結串列"
      ],
      "answers": [
        "計數器",
        "堆疊"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In Buddy system, if a 256KB block splits, it creates two [__1__] KB blocks.(Please answer in number)",
      "options": [],
      "answers": [
        "128"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "為了加快位址轉換，硬體使用一種特殊的快速查詢硬體快取稱為 [__1__]。(請用英文簡寫並用大寫回答)",
      "options": [],
      "answers": [
        "tlb"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種演算法置換未來最長時間內不會被使用的頁面？",
      "options": [
        "最優 (Optimal)",
        "LRU",
        "二次機會",
        "FIFO"
      ],
      "answers": [
        "最優 (Optimal)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Virtual memory size is limited by the [__1__] system's addressing.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "computer"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] model is based on locality, defining needed pages.(Please answer in lowercase English, leaving a - between each word)",
      "options": [],
      "answers": [
        "working-set"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Buddy System 的優缺點包括？",
      "options": [
        "快速合併相鄰區塊",
        "內部碎片化",
        "實作簡單",
        "外部碎片化嚴重"
      ],
      "answers": [
        "快速合併相鄰區塊",
        "內部碎片化",
        "實作簡單"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Performance of demand paging depends on [__1__] fault rate.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "page"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種核心分配器會合併相鄰的空閒區塊？",
      "options": [
        "Buddy System",
        "Slab",
        "FIFO",
        "堆疊"
      ],
      "answers": [
        "Buddy System"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is demand paging?",
      "options": [
        "Load pages only when needed",
        "Load all pages at once",
        "Load in fixed order",
        "Load randomly"
      ],
      "answers": [
        "Load pages only when needed"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "If a system supports TLB, what is affected?",
      "options": [
        "Speed up translation",
        "Increase disk capacity",
        "Increase page faults",
        "Reduce registers"
      ],
      "answers": [
        "Speed up translation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Common causes of page faults?",
      "options": [
        "Page not in RAM",
        "Invalid access",
        "Page swapped out",
        "CPU overheat"
      ],
      "answers": [
        "Page not in RAM",
        "Invalid access",
        "Page swapped out"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "處理「頁面錯誤」的步驟包括哪些？",
      "options": [
        "尋找空閒框架",
        "檢查內部表格",
        "將頁面讀入框架",
        "更新頁面表"
      ],
      "answers": [
        "尋找空閒框架",
        "檢查內部表格",
        "將頁面讀入框架",
        "更新頁面表"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 分頁是指在進程啟動前先預載入可能需要的頁面。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "prepaging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種頁面置換演算法追蹤頁面被使用的計數？",
      "options": [
        "LFU (Least Frequently Used)",
        "LRU",
        "二次機會",
        "FIFO"
      ],
      "answers": [
        "LFU (Least Frequently Used)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種技術允許執行不完全在記憶體中的程序？",
      "options": [
        "虛擬記憶體",
        "分段",
        "快取",
        "暫存器"
      ],
      "answers": [
        "虛擬記憶體"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "二次機會演算法 (Second-chance) 的組成要素？",
      "options": [
        "參照位 (Reference bit)",
        "FIFO 隊列",
        "LIFO 堆疊",
        "修改位 (Modify bit)"
      ],
      "answers": [
        "參照位 (Reference bit)",
        "FIFO 隊列"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Slab 分配器的優點有哪些？",
      "options": [
        "快速分配物件",
        "初始化只需一次",
        "僅適用於用戶態",
        "無碎片化問題"
      ],
      "answers": [
        "快速分配物件",
        "初始化只需一次"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "記憶體映射文件的 I/O 是透過 [__1__] 來處理的，而不是 read() 系統調用。(請用小寫英文回答字母間留一個空白)",
      "options": [],
      "answers": [
        "demand paging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "減少頁面錯誤率的方法有哪些？",
      "options": [
        "增加程序的局部性",
        "增加框架數量",
        "選擇更好的置換演算法",
        "關閉虛擬記憶體"
      ],
      "answers": [
        "增加程序的局部性",
        "增加框架數量",
        "選擇更好的置換演算法"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "How does virtual address space typically grow?",
      "options": [
        "Down (stack) and up (heap)",
        "Down only",
        "Up only",
        "Mid outwards"
      ],
      "answers": [
        "Down (stack) and up (heap)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "虛擬位址到物理位址的轉換是由硬體中的 [__1__] 負責。(請用英文簡寫並用大寫回答)",
      "options": [],
      "answers": [
        "MMU"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Side effects of prepaging?",
      "options": [
        "Waste RAM",
        "Waste I/O",
        "Damage disk",
        "Shorten startup"
      ],
      "answers": [
        "Waste RAM",
        "Waste I/O"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "TLB [__1__] is entries times page size.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "reach"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在需求分頁中，硬體會檢查 [__1__] 位元來判斷頁面是否在記憶體中。(請用小寫英文回答，單字間留 -)",
      "options": [],
      "answers": [
        "valid-invalid"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "什麼情況下會出現「稀疏」(Sparse) 位址空間？",
      "options": [
        "包含大量未使用的孔洞",
        "記憶體全滿",
        "物理記憶體極大",
        "只有一個頁面"
      ],
      "answers": [
        "包含大量未使用的孔洞"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "When no free frames are available, [__1__] must be performed.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "page replacement"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which method associates a file with a process's address space?",
      "options": [
        "Memory-mapped files",
        "Virtual paging",
        "Demand paging",
        "Binary paging"
      ],
      "answers": [
        "Memory-mapped files"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which are benefits of virtual memory?",
      "options": [
        "Increased CPU utilization",
        "Programs not constrained by RAM",
        "More programs can run",
        "Less I/O needed"
      ],
      "answers": [
        "Increased CPU utilization",
        "Programs not constrained by RAM",
        "More programs can run",
        "Less I/O needed"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which are page replacement algorithms?",
      "options": [
        "Optimal",
        "FIFO",
        "LRU",
        "SJF"
      ],
      "answers": [
        "Optimal",
        "FIFO",
        "LRU"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當一個程序引用尚未加載到物理記憶體的頁面時，會發生什麼？",
      "options": [
        "頁面錯誤 (Page Fault)",
        "核心恐慌",
        "分段錯誤",
        "系統當機"
      ],
      "answers": [
        "頁面錯誤 (Page Fault)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] refers to preloading pages before process start.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "prepaging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the main disadvantage of the FIFO page-replacement algorithm?",
      "options": [
        "Belady's Anomaly",
        "Too slow",
        "Complex implementation",
        "Requires hardware support"
      ],
      "answers": [
        "Belady's Anomaly"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which algorithm replaces the page that will not be used for the longest period of time in the future?",
      "options": [
        "Optimal",
        "Second-chance",
        "LRU",
        "FIFO"
      ],
      "answers": [
        "Optimal"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "TLB Reach 的定義包含哪些要素？",
      "options": [
        "頁面大小",
        "TLB 條目數量",
        "磁碟速度",
        "CPU 核心數"
      ],
      "answers": [
        "頁面大小",
        "TLB 條目數量"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 置換演算法通常作為比較的基準，因為它能產生最低的分頁錯誤率。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "optimal"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "頁面錯誤延遲 (Page-fault latency) 主要受什麼影響？",
      "options": [
        "磁碟訪問時間",
        "RAM 頻寬",
        "CPU 時脈",
        "匯流排寬度"
      ],
      "answers": [
        "磁碟訪問時間"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "分頁錯誤處理中，哪些時間屬於有效存取時間 (EAT) 的一部分？",
      "options": [
        "重新啟動指令的時間",
        "服務頁面錯誤的時間",
        "讀入頁面的時間",
        "CPU 暫存器訪問時間"
      ],
      "answers": [
        "重新啟動指令的時間",
        "服務頁面錯誤的時間",
        "讀入頁面的時間"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "虛擬記憶體可以透過哪些方式實現？",
      "options": [
        "需求分頁",
        "需求分段",
        "只有硬體",
        "只有軟體"
      ],
      "answers": [
        "需求分頁",
        "需求分段"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 演算法是 FIFO 的改良版，檢查參照位元來決定是否給予頁面第二次機會。(請用小寫英文回答 字母間留空白)",
      "options": [],
      "answers": [
        "second chance"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於「寫入時複製」(COW) 的描述哪些正確？",
      "options": [
        "共享頁面標記為唯讀",
        "修改時產生頁面副本",
        "節省記憶體空間",
        "僅適用於 Windows"
      ],
      "answers": [
        "共享頁面標記為唯讀",
        "修改時產生頁面副本",
        "節省記憶體空間"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the stack implementation of LRU, where is the most recently used page?",
      "options": [
        "Top",
        "Middle",
        "Bottom",
        "Random"
      ],
      "answers": [
        "Top"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Crucial hardware for VM?",
      "options": [
        "Page Table",
        "TLB",
        "Secondary storage",
        "Sound card"
      ],
      "answers": [
        "Page Table",
        "TLB",
        "Secondary storage"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "如何監測抖動 (Thrashing)？",
      "options": [
        "檢查 CPU 利用率下降",
        "檢查分頁錯誤率上升",
        "系統反應變慢",
        "硬碟燈狂閃"
      ],
      "answers": [
        "檢查 CPU 利用率下降",
        "檢查分頁錯誤率上升",
        "系統反應變慢",
        "硬碟燈狂閃"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "什麼是「需求分頁」？",
      "options": [
        "僅在需要時加載頁面",
        "按固定順序加載",
        "一次加載所有頁面",
        "隨機加載"
      ],
      "answers": [
        "僅在需要時加載頁面"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "下列關於「有效-無效位」的描述正確的是？",
      "options": [
        "1 代表在記憶體中",
        "0 代表在磁碟上",
        "在頁面表中維護",
        "僅由 CPU 決定"
      ],
      "answers": [
        "1 代表在記憶體中",
        "0 代表在磁碟上",
        "在頁面表中維護"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "使用 [__1__] 技術，父子進程在 fork() 後可以共享相同的物理頁面，直到其中一方修改內容。(請用小寫英文回答字母間留一個空白)",
      "options": [],
      "answers": [
        "copy on write"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Characteristics of Local Replacement?",
      "options": [
        "Pick from own frames",
        "Fairer",
        "Potential idle frames",
        "Steal from others"
      ],
      "answers": [
        "Pick from own frames",
        "Fairer",
        "Potential idle frames"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In demand paging, hardware checks the [__1__] bit to determine if a page is in memory.(Please answer in lowercase English, leaving a - between each word)",
      "options": [],
      "answers": [
        "valid-invalid"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which kernel allocator merges adjacent free blocks?",
      "options": [
        "Buddy System",
        "Slab",
        "Stack",
        "FIFO"
      ],
      "answers": [
        "Buddy System"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Copy-on-Write is typically used for which system call?",
      "options": [
        "fork()",
        "wait()",
        "exit()",
        "exec()"
      ],
      "answers": [
        "fork()"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "When a system spends more time paging than executing, it is called [__1__].(請用小寫英文回答)",
      "options": [],
      "answers": [
        "thrashing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "預分頁 (Prepaging) 可能的副作用？",
      "options": [
        "浪費記憶體（若頁面未被使用）",
        "浪費 I/O",
        "縮短程序啟動時間",
        "損壞硬碟"
      ],
      "answers": [
        "浪費記憶體（若頁面未被使用）",
        "浪費 I/O"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "虛擬位址空間通常如何增長？",
      "options": [
        "向下（堆疊）與向上（堆）",
        "僅向上",
        "從中間向兩端",
        "僅向下"
      ],
      "answers": [
        "向下（堆疊）與向上（堆）"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Kernel memory allocation techniques?",
      "options": [
        "Buddy System",
        "Slab Allocation",
        "LFU",
        "FIFO"
      ],
      "answers": [
        "Buddy System",
        "Slab Allocation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which are true about the Working-Set?",
      "options": [
        "Pages recently used",
        "Changes over time",
        "Prevents thrashing",
        "Size is fixed"
      ],
      "answers": [
        "Pages recently used",
        "Changes over time",
        "Prevents thrashing"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "如果一個系統支持 TLB，這會影響什麼？",
      "options": [
        "加快位址轉換速度",
        "減少暫存器數量",
        "增加頁面錯誤率",
        "增加磁碟容量"
      ],
      "answers": [
        "加快位址轉換速度"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Components of Second-chance algorithm?",
      "options": [
        "Reference bit",
        "FIFO queue",
        "Modify bit",
        "LIFO stack"
      ],
      "answers": [
        "Reference bit",
        "FIFO queue"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Possible implementations of LRU?",
      "options": [
        "Counters",
        "Stack",
        "Linked list",
        "Hash table"
      ],
      "answers": [
        "Counters",
        "Stack"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些硬體支持對虛擬記憶體至關重要？",
      "options": [
        "頁面表 (Page Table)",
        "TLB",
        "次級儲存 (Disk)",
        "聲卡"
      ],
      "answers": [
        "頁面表 (Page Table)",
        "TLB",
        "次級儲存 (Disk)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are benefits of the Slab allocator?",
      "options": [
        "One-time initialization",
        "Fast object allocation",
        "No fragmentation",
        "User mode only"
      ],
      "answers": [
        "One-time initialization",
        "Fast object allocation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "A Slab in the Slab allocator consists of what?",
      "options": [
        "One or more physically contiguous pages",
        "Virtual address space",
        "Registers",
        "Disk blocks"
      ],
      "answers": [
        "One or more physically contiguous pages"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which hardware unit handles address translation in paging?",
      "options": [
        "MMU",
        "DMA Register",
        "Control Unit",
        "ALU"
      ],
      "answers": [
        "MMU"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "頁面置換中的 [__1__] 位元可以減少不必要的磁碟寫入次數。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "modify"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 [__1__] 分配策略中，框架是根據程序的優先級而不是大小來分配的。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "priority"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Why Slab is more efficient than Buddy?",
      "options": [
        "Objects pre-initialized",
        "Less fragmentation",
        "Avoid paging",
        "Less code"
      ],
      "answers": [
        "Objects pre-initialized",
        "Less fragmentation",
        "Avoid paging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Virtual to physical address translation is handled by[__1__]. (Please answer using English abbreviations in uppercase.)",
      "options": [],
      "answers": [
        "MMU"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "記憶體映射文件 (Memory-mapped files) 的特點？",
      "options": [
        "將磁碟塊映射到內存頁",
        "加快文件讀寫",
        "可用於進程間通訊",
        "不佔用虛擬位址"
      ],
      "answers": [
        "將磁碟塊映射到內存頁",
        "加快文件讀寫",
        "可用於進程間通訊"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "LRU 的堆疊實作法中，最近使用的頁面在哪裡？",
      "options": [
        "堆疊頂部",
        "堆疊中間",
        "堆疊底部",
        "隨機位置"
      ],
      "answers": [
        "堆疊頂部"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Components of TLB Reach?",
      "options": [
        "TLB entries",
        "Page size",
        "CPU cores",
        "Disk speed"
      ],
      "answers": [
        "TLB entries",
        "Page size"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 頁面置換演算法會取代最近最少使用的頁面。(請用英文簡寫並用大寫回答)",
      "options": [],
      "answers": [
        "LRU"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Characteristics of Memory-mapped files?",
      "options": [
        "Inter-process communication",
        "Disk blocks to memory pages",
        "Faster file access",
        "No virtual address used"
      ],
      "answers": [
        "Inter-process communication",
        "Disk blocks to memory pages",
        "Faster file access"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "當物理記憶體不足以支撐當前活動程序的集合時，會發生什麼？",
      "options": [
        "抖動 (Thrashing)",
        "程序合併",
        "加速執行",
        "自動關機"
      ],
      "answers": [
        "抖動 (Thrashing)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the primary purpose of virtual memory?",
      "options": [
        "Separate logical memory from physical memory",
        "Replace L1 cache",
        "Reduce CPU load",
        "Increase disk speed"
      ],
      "answers": [
        "Separate logical memory from physical memory"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "請求分頁的性能主要取決於 [__1__] 錯誤率。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "page"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the purpose of prepaging?",
      "options": [
        "Reduce initial page faults",
        "Prevent viruses",
        "Simplify compiler",
        "Increase disk space"
      ],
      "answers": [
        "Reduce initial page faults"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] algorithm is a modified FIFO that checks the reference bit.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "second chance"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which allocation strategy divides frames equally among all processes?",
      "options": [
        "Equal allocation",
        "Dynamic",
        "Proportional",
        "Priority"
      ],
      "answers": [
        "Equal allocation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are pros/cons of the Buddy System?",
      "options": [
        "Fast merging",
        "Internal fragmentation",
        "Easy implementation",
        "Heavy external fragmentation"
      ],
      "answers": [
        "Fast merging",
        "Internal fragmentation",
        "Easy implementation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "With partial loading, [__1__] utilization and throughput increase. (Please answer using English abbreviations in uppercase.)",
      "options": [],
      "answers": [
        "CPU"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Ways to reduce page fault rate?",
      "options": [
        "Increase frames",
        "Better algorithm",
        "Improve locality",
        "Disable virtual memory"
      ],
      "answers": [
        "Increase frames",
        "Better algorithm",
        "Improve locality"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which page-replacement algorithm approximates LRU using a reference bit?",
      "options": [
        "Second-chance",
        "FIFO",
        "Random",
        "Optimal"
      ],
      "answers": [
        "Second-chance"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "為了處理核心記憶體分配，核心常使用 [__1__] 分配器或 [__2__] 分配器。(請用小寫英文回答)",
      "options": [],
      "answers": [
        "buddy/slab"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "For kernel memory allocation, the kernel often uses the [__1__] allocator or [__2__] allocator.(Please answer in lowercase English)",
      "options": [],
      "answers": [
        "buddy/slab"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "當一個程序需要新框架但沒有空閒框架時，必須執行 [__1__]。(請用小寫英文回答字母間留一個空白)",
      "options": [],
      "answers": [
        "page replacement"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 10 章：虛擬記憶體",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Using [__1__], parent and child share pages until modification.(Please answer in lowercase English, leaving a space between each word)",
      "options": [],
      "answers": [
        "copy on write"
      ]
    }
  ]
});
