// 作業系統題庫 — 第 9 章：記憶體管理（Memory Management）
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "os-ch09",
  "course": "作業系統",
  "name": "第 9 章：記憶體管理",
  "questions": [
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Memory protection is implemented by a pair of registers: the register holds the smallest legal physical address, and the register specifies the size of the program's address range. (Please answer in English lowercase, one space between letters)",
      "options": [],
      "answers": [
        "base/limit"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "動態連結中，連結過程被延遲到時間。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "execution"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "分段 (Segmentation) 是一種記憶體管理方案，它將記憶體視為一組邏輯單元，稱為。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "segments"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是分層分頁 (Hierarchical Paging) 的特點？",
      "options": [
        "用來處理大的虛擬地址空間",
        "允許頁表本身被分頁",
        "邏輯地址被分為多個部分 (例如：兩個頁號和一個偏移量)",
        "只需要一個單一的頁表"
      ],
      "answers": [
        "用來處理大的虛擬地址空間",
        "允許頁表本身被分頁",
        "邏輯地址被分為多個部分 (例如：兩個頁號和一個偏移量)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "交換 (Swapping) 機制中，主記憶體中的程序會被移到哪個儲存設備？",
      "options": [
        "暫存器 (Registers)",
        "後備儲存 (Backing Store)",
        "快取 (Cache)",
        "輔助記憶體 (Auxiliary Memory)"
      ],
      "answers": [
        "後備儲存 (Backing Store)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "To handle excessively large page tables, Hashed Page Tables use the virtual address to perform a into a hash table, with each entry containing a linked list. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "lookup"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪個頁表結構在整個系統中只有一個頁表，且每個條目對應一個物理幀？",
      "options": [
        "分層分頁 (Hierarchical Paging)",
        "倒置頁表 (Inverted Page Table)",
        "二級頁表 (Two-level Page Table)",
        "雜湊頁表 (Hashed Page Table)"
      ],
      "answers": [
        "倒置頁表 (Inverted Page Table)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "執行時地址綁定 (Execution Time Address Binding) 具有哪些特性？",
      "options": [
        "程式碼必須是可重定位的",
        "地址轉換由 MMU 處理",
        "允許程序在執行期間移動",
        "生成絕對程式碼"
      ],
      "answers": [
        "程式碼必須是可重定位的",
        "地址轉換由 MMU 處理",
        "允許程序在執行期間移動"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "動態連結 中，將連結推遲到何時進行？",
      "options": [
        "編譯時間 (Compile Time)",
        "執行時間 (Execution Time)",
        "載入時間 (Load Time)",
        "啟動時間 (Startup Time)"
      ],
      "answers": [
        "執行時間 (Execution Time)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In Contiguous Memory Allocation, if a sufficiently large contiguous space cannot be found, must be performed to eliminate external fragmentation. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "compaction"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "如果程序在執行期間可以從記憶體的一個位置移動到另一個位置，則地址綁定必須推遲到時間。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "execution"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "外部碎片 是哪種記憶體分配技術的主要缺點？",
      "options": [
        "連續記憶體分配 (Contiguous Allocation)",
        "倒置頁表 (Inverted Page Table)",
        "分頁 (Paging)",
        "雜湊頁表 (Hashed Page Table)"
      ],
      "answers": [
        "連續記憶體分配 (Contiguous Allocation)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Intel x86-64 架構在實務上僅實作了[__1__]位元的虛擬地址空間。 (請用數字回答)",
      "options": [],
      "answers": [
        "48"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是記憶體保護 (Protection of Memory) 的目標？",
      "options": [
        "提高 CPU 的時脈速度",
        "確保程式執行的正確性",
        "確保使用者程序之間互不影響",
        "確保作業系統不受使用者程序影響"
      ],
      "answers": [
        "確保程式執行的正確性",
        "確保使用者程序之間互不影響",
        "確保作業系統不受使用者程序影響"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在分段中，邏輯地址由號和組成。 (請用小寫英文回答，字母間留一個空白)",
      "options": [],
      "answers": [
        "segment number/offset"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The main problem with contiguous memory allocation is fragmentation, where total available space is sufficient but not contiguous. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "external"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "載入時間 (Load Time) 地址綁定具有哪些特性？",
      "options": [
        "不需要 MMU 的硬體支持",
        "程式在執行時可以被移動",
        "程式的最終物理地址在載入時確定",
        "編譯器產生可重定位程式碼"
      ],
      "answers": [
        "不需要 MMU 的硬體支持",
        "程式的最終物理地址在載入時確定",
        "編譯器產生可重定位程式碼"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In paging, physical memory is divided into fixed-size blocks called:",
      "options": [
        "Frames",
        "Pages",
        "Segments",
        "Sectors"
      ],
      "answers": [
        "Frames"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Load Time address binding typically requires the compiler to generate which type of code?",
      "options": [
        "Static Code",
        "Absolute Code",
        "Virtual Code",
        "Relocatable Code"
      ],
      "answers": [
        "Relocatable Code"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "How does the Paging mechanism solve the problems associated with contiguous memory allocation?",
      "options": [
        "Allows a program to be non-contiguous in memory",
        "Eliminates internal fragmentation",
        "Simplifies memory protection",
        "Eliminates external fragmentation"
      ],
      "answers": [
        "Allows a program to be non-contiguous in memory",
        "Eliminates external fragmentation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The small piece of code used to replace a dynamically linked routine is called a:",
      "options": [
        "Buffer",
        "Stub",
        "Frame",
        "Block"
      ],
      "answers": [
        "Stub"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is a main advantage of dynamic loading?",
      "options": [
        "Eliminate external fragmentation",
        "Increase I/O speed",
        "Better memory utilization",
        "Reduce overall program size"
      ],
      "answers": [
        "Better memory utilization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which are techniques for Non-contiguous Memory Allocation?",
      "options": [
        "Hierarchical Paging",
        "Contiguous Allocation",
        "Paging",
        "Segmentation"
      ],
      "answers": [
        "Hierarchical Paging",
        "Paging",
        "Segmentation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In the ARM Architecture paging, which statements are correct?",
      "options": [
        "Uses only a single level of TLB",
        "Supports 4 KB and 16 KB pages",
        "Uses two-level paging for smaller pages",
        "1 MB and 16 MB pages are termed sections"
      ],
      "answers": [
        "Supports 4 KB and 16 KB pages",
        "Uses two-level paging for smaller pages",
        "1 MB and 16 MB pages are termed sections"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In Segmentation memory management, which information is contained in each entry of the Segment Table?",
      "options": [
        "Frame Number",
        "Base Address",
        "Protection Bits",
        "Limit"
      ],
      "answers": [
        "Base Address",
        "Protection Bits",
        "Limit"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Regarding Internal Fragmentation, which statements are correct?",
      "options": [
        "Occurs in the Segmentation mechanism",
        "Total available space is sufficient but not contiguous",
        "Is caused by the allocated block being larger than the process requires",
        "Occurs in the Paging mechanism"
      ],
      "answers": [
        "Is caused by the allocated block being larger than the process requires",
        "Occurs in the Paging mechanism"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "分頁 (Paging) 機制如何解決連續記憶體分配帶來的問題？",
      "options": [
        "消除內部碎片",
        "消除外部碎片",
        "簡化記憶體保護",
        "允許程序在記憶體中不連續"
      ],
      "answers": [
        "消除外部碎片",
        "允許程序在記憶體中不連續"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The is a special, fast lookup hardware cache used to speed up page table entry lookups. Please answer using English abbreviations in uppercase.",
      "options": [],
      "answers": [
        "TLB"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What technology did Intel develop to extend the physical address space for 32-bit applications beyond 4GB?",
      "options": [
        "Dynamic Loading",
        "Inverted Page Table",
        "Address Binding",
        "Page Address Extension (PAE)"
      ],
      "answers": [
        "Page Address Extension (PAE)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "用於替換動態連結常式的代碼片段被稱為？",
      "options": [
        "Buffer",
        "Frame",
        "Block",
        "Stub"
      ],
      "answers": [
        "Stub"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In segmentation, the logical address consists of the and the . (Please answer in English lowercase, one space between letters)",
      "options": [],
      "answers": [
        "segment number/offset"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of Hierarchical Paging?",
      "options": [
        "Used to handle large virtual address spaces",
        "Requires only a single page table",
        "Allows the page table itself to be paged",
        "The logical address is divided into multiple parts (e.g., two page numbers and an offset)"
      ],
      "answers": [
        "Used to handle large virtual address spaces",
        "Allows the page table itself to be paged",
        "The logical address is divided into multiple parts (e.g., two page numbers and an offset)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In paging address translation, which information is typically included in a Page Table Entry?",
      "options": [
        "Process ID",
        "Frame Number",
        "Protection Bits",
        "Valid/Invalid Bit"
      ],
      "answers": [
        "Frame Number",
        "Protection Bits",
        "Valid/Invalid Bit"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "動態載入使用一個稱為的代碼片段來定位和載入所需的庫常式，並在載入後用常式的地址替換它。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "stub"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "允許 32 位元應用程式存取超過 4GB 物理記憶體空間的 Intel 技術是。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "pae"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Load Time address binding requires the compiler to generate code. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "relocatable"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些策略可用於處理連續記憶體分配中的外部碎片？",
      "options": [
        "分頁 (Paging)",
        "分段 (Segmentation)",
        "首次適配 (First-fit)",
        "壓縮 (Compaction)"
      ],
      "answers": [
        "分頁 (Paging)",
        "壓縮 (Compaction)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which memory management technique views a program as a collection of logical units?",
      "options": [
        "Paging",
        "Contiguous Allocation",
        "Swapping",
        "Segmentation"
      ],
      "answers": [
        "Segmentation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In memory protection, which conditions are jointly checked using the Base Register and Limit Register?",
      "options": [
        "Logical address < Base Register",
        "Logical address < Limit Register",
        "Logical address ≤ Limit Register",
        "Logical address ≥ 0"
      ],
      "answers": [
        "Logical address < Limit Register",
        "Logical address ≥ 0"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在分頁中，當分配給程序的一塊記憶體大於所需時，造成的浪費稱為？",
      "options": [
        "內部碎片 (Internal Fragmentation)",
        "外部碎片 (External Fragmentation)",
        "堆疊溢位 (Stack Overflow)",
        "記憶體流失 (Memory Leakage)"
      ],
      "answers": [
        "內部碎片 (Internal Fragmentation)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "程式必須從磁碟載入到何處才能執行？",
      "options": [
        "暫存器 (Registers)",
        "快取 (Cache)",
        "輔助記憶體 (Auxiliary Memory)",
        "主記憶體 (Main Memory)"
      ],
      "answers": [
        "主記憶體 (Main Memory)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In contiguous memory allocation, which of the following are types of memory fragmentation?",
      "options": [
        "Logical Fragmentation",
        "Internal Fragmentation",
        "Virtual Fragmentation",
        "External Fragmentation"
      ],
      "answers": [
        "Internal Fragmentation",
        "External Fragmentation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在連續記憶體分配中，若無法找到足夠大的連續空間，則需要執行來消除外部碎片。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "compaction"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "連續記憶體分配的主要問題是碎片，即總可用空間足夠，但不是連續的。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "external"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "ARM 架構將 1 MB 和 16 MB 頁面稱為。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "sections"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the main purpose of the Translation Lookaside Buffer (TLB)?",
      "options": [
        "Perform swapping operations",
        "Store the entire page table",
        "Cache recently used page table entries",
        "Determine page size"
      ],
      "answers": [
        "Cache recently used page table entries"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "If a process can be moved from one memory location to another during execution, address binding must be delayed until time. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "execution"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "載入時間 (Load Time) 地址綁定通常需要編譯器產生哪種程式碼？",
      "options": [
        "可重定位程式碼 (Relocatable Code)",
        "絕對程式碼 (Absolute Code)",
        "靜態程式碼 (Static Code)",
        "虛擬程式碼 (Virtual Code)"
      ],
      "answers": [
        "可重定位程式碼 (Relocatable Code)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "分段 (Segmentation) 記憶體管理中，程式的邏輯地址由哪兩部分組成？",
      "options": [
        "Page & Offset",
        "Frame & Offset",
        "Segment & Offset",
        "Base & Limit"
      ],
      "answers": [
        "Segment & Offset"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "記憶體保護機制中，基底暫存器 (Base Register) 和限制暫存器 (Limit Register) 共同用來檢查哪些條件？",
      "options": [
        "邏輯地址 < 限制暫存器",
        "邏輯地址 < 基底暫存器",
        "邏輯地址 ≤ 限制暫存器",
        "邏輯地址 ≥ 0"
      ],
      "answers": [
        "邏輯地址 < 限制暫存器",
        "邏輯地址 ≥ 0"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在分頁中，頁表中的位元用於指示對應的頁面是合法還是非法的，從而提供記憶體保護。 (請用小寫英文回答 字母間用-)",
      "options": [],
      "answers": [
        "valid-invalid"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In paging, the address generated by the CPU is translated into a address. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "logical/physical"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在 ARM 架構 的分頁中，哪些是正確的？",
      "options": [
        "1 MB 和 16 MB 的頁面被稱為區段 (sections)",
        "僅使用單一級別的 TLB",
        "支援 4 KB 和 16 KB 的頁面",
        "對於較小的頁面使用兩級分頁"
      ],
      "answers": [
        "1 MB 和 16 MB 的頁面被稱為區段 (sections)",
        "支援 4 KB 和 16 KB 的頁面",
        "對於較小的頁面使用兩級分頁"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Segmentation memory management, which two parts compose the program's logical address?",
      "options": [
        "Page & Offset",
        "Frame & Offset",
        "Base & Limit",
        "Segment & Offset"
      ],
      "answers": [
        "Segment & Offset"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在頁表中，每個條目對應一個物理，且包含虛擬地址的頁號和擁有該頁的程序 ID。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "inverted/frame"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In paging, which part of the logical address is used as an index into the page table?",
      "options": [
        "Page Number",
        "Frame Number",
        "Page Offset",
        "Base Address"
      ],
      "answers": [
        "Page Number"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "如果地址綁定在編譯時發生，則程式碼將生成為什麼類型？",
      "options": [
        "虛擬程式碼 (Virtual Code)",
        "絕對程式碼 (Absolute Code)",
        "可重定位程式碼 (Relocatable Code)",
        "動態程式碼 (Dynamic Code)"
      ],
      "answers": [
        "絕對程式碼 (Absolute Code)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Compared to traditional page tables, what are the main advantages of an Inverted Page Table?",
      "options": [
        "Solves the external fragmentation problem",
        "Address translation is faster",
        "Each entry corresponds to a physical frame",
        "Reduces the memory space required for the page table per process"
      ],
      "answers": [
        "Each entry corresponds to a physical frame",
        "Reduces the memory space required for the page table per process"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "動態連結 (Dynamic Linking) 相較於靜態連結有哪些優勢？",
      "options": [
        "常式僅在需要時才載入",
        "程式執行檔較小",
        "允許多個程序共享同一個庫",
        "消除內部碎片"
      ],
      "answers": [
        "常式僅在需要時才載入",
        "程式執行檔較小",
        "允許多個程序共享同一個庫"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪個是動態載入的主要優點？",
      "options": [
        "提高 I/O 速度",
        "消除外部碎片",
        "更好的記憶體利用率",
        "減少程式總體大小"
      ],
      "answers": [
        "更好的記憶體利用率"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Dynamic linking uses a small piece of code called a to locate and load the required library routine, and replaces itself with the routine's address after loading. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "stub"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The ARM architecture refers to 1 MB and 16 MB pages as . (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "sections"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The unused space resulting from an allocated block being larger than the process requires in paging is called fragmentation. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "internal"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "轉譯後備緩衝區 (TLB) 的主要用途是？",
      "options": [
        "進行交換操作",
        "快取最近使用的頁表條目",
        "儲存完整頁表",
        "決定分頁大小"
      ],
      "answers": [
        "快取最近使用的頁表條目"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 Intel x86-64 架構的分頁，哪些敘述是正確的？",
      "options": [
        "使用四級分頁層次結構",
        "實際僅實作 48 位元地址空間",
        "頁面大小包括 4 KB, 2 MB, 和 1 GB",
        "不支持頁地址擴展 (PAE)"
      ],
      "answers": [
        "使用四級分頁層次結構",
        "實際僅實作 48 位元地址空間",
        "頁面大小包括 4 KB, 2 MB, 和 1 GB"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "為什麼簡單的線性頁表 (Linear Page Table) 在 64 位元系統中不再實用？",
      "options": [
        "頁表必須儲存在磁碟上",
        "邏輯地址空間過於龐大",
        "頁表佔用的記憶體空間太大",
        "記憶體存取速度太慢"
      ],
      "answers": [
        "邏輯地址空間過於龐大",
        "頁表佔用的記憶體空間太大"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] is the mechanism for mapping logical addresses to physical addresses in a program. (Please answer in English lowercase, one space between letters)",
      "options": [],
      "answers": [
        "address binding"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "分層分頁解決了單一頁表過大的問題，它將頁表本身進行了 [__1__] 。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "paging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which page table structure has only one page table for the entire system, where each entry corresponds to a physical frame?",
      "options": [
        "Inverted Page Table",
        "Hashed Page Table",
        "Two-level Page Table",
        "Hierarchical Paging"
      ],
      "answers": [
        "Inverted Page Table"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪個暫存器用於在連續記憶體分配中標記程序的起始物理地址？",
      "options": [
        "基底暫存器 (Base Register)",
        "索引暫存器 (Index Register)",
        "限制暫存器 (Limit Register)",
        "程式計數器 (Program Counter)"
      ],
      "answers": [
        "基底暫存器 (Base Register)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In an Inverted Page Table, which pieces of information are needed to search for the required entry?",
      "options": [
        "Page Offset",
        "Process ID",
        "Page Number of Virtual Address",
        "Base Address of Page Table in Main Memory"
      ],
      "answers": [
        "Process ID",
        "Page Number of Virtual Address"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In Hierarchical Paging, how is the page table itself treated?",
      "options": [
        "Stored in the backing store",
        "Segmented",
        "Stored in the TLB",
        "Paged"
      ],
      "answers": [
        "Paged"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "當處理器從 TLB 遺失 (TLB Miss) 時，系統必須執行哪些步驟？",
      "options": [
        "存取主記憶體中的頁表",
        "將新的頁表條目寫入 TLB",
        "從 TLB 中刪除一個舊條目",
        "執行 I/O 操作從磁碟載入頁面"
      ],
      "answers": [
        "存取主記憶體中的頁表",
        "將新的頁表條目寫入 TLB"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "When is linking postponed until in Dynamic Linking?",
      "options": [
        "Execution Time",
        "Load Time",
        "Compile Time",
        "Startup Time"
      ],
      "answers": [
        "Execution Time"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在分頁系統中，轉譯後備緩衝區 (TLB) 條目通常包含哪些資訊？",
      "options": [
        "幀號 (Frame Number)",
        "頁偏移量 (Page Offset)",
        "程序 ID (Process ID)",
        "頁號 (Page Number)"
      ],
      "answers": [
        "幀號 (Frame Number)",
        "程序 ID (Process ID)",
        "頁號 (Page Number)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "To distinguish between page table entries of different processes in the TLB, a [__1__] field is often included. (Please answer using English abbreviations in uppercase.)",
      "options": [],
      "answers": [
        "PID"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是 動態載入 (Dynamic Loading) 的優點？",
      "options": [
        "解決了外部碎片",
        "只有在需要時才載入常式",
        "提高了記憶體利用率",
        "允許建置大型程式"
      ],
      "answers": [
        "只有在需要時才載入常式",
        "提高了記憶體利用率",
        "允許建置大型程式"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在分頁 (Paging) 中，邏輯記憶體被分成大小固定的塊稱為 [__1__] ，物理記憶體被分成相同大小的塊稱為 [__2__] 。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "pages/frames"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在 TLB 中，為了區分不同程序的頁表條目，通常會包含一個 [__1__] 欄位。 (請用英文簡寫並用大寫回答)",
      "options": [],
      "answers": [
        "PID"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "記憶體保護是透過一對暫存器實現的： [__1__] 暫存器定義了程序最小的合法物理地址，而 [__2__] 暫存器定義了程序的地址範圍大小。 (請用小寫英文回答，字母間留一個空白)",
      "options": [],
      "answers": [
        "base/limit"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Hierarchical paging solves the problem of an excessively large single page table by [__1__] the page table itself. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "paging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The Memory Management Unit (MMU) uses the [__1__] and [__2__] registers to determine if a program's address access is legal. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "base/limit"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "In a paging system, which information is typically included in a TLB entry?",
      "options": [
        "Page Number",
        "Page Offset",
        "Frame Number",
        "Process ID"
      ],
      "answers": [
        "Page Number",
        "Frame Number",
        "Process ID"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在分頁中，邏輯地址的哪個部分用於作為頁表的索引？",
      "options": [
        "分頁號 (Frame Number)",
        "頁號 (Page Number)",
        "頁偏移量 (Page Offset)",
        "基底地址 (Base Address)"
      ],
      "answers": [
        "頁號 (Page Number)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "倒置頁表 (Inverted Page Table) 與傳統頁表相比，其主要優點有哪些？",
      "options": [
        "地址轉換速度更快",
        "每個條目對應一個物理幀",
        "解決了外部碎片問題",
        "減少了每個程序所需頁表的記憶體空間"
      ],
      "answers": [
        "每個條目對應一個物理幀",
        "減少了每個程序所需頁表的記憶體空間"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of Load Time Address Binding?",
      "options": [
        "The program can be moved during execution",
        "Does not require MMU hardware support",
        "Compiler generates relocatable code",
        "The program's final physical address is determined at load time"
      ],
      "answers": [
        "Does not require MMU hardware support",
        "Compiler generates relocatable code",
        "The program's final physical address is determined at load time"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which hardware unit is used for mapping logical addresses to physical addresses?",
      "options": [
        "CPU",
        "ALU",
        "MMU",
        "FPU"
      ],
      "answers": [
        "MMU"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the main costs associated with the Swapping mechanism?",
      "options": [
        "Time to transfer the process from memory to backing store",
        "Time overhead of context switching",
        "Time to transfer the process from backing store to memory",
        "Time cost of TLB miss"
      ],
      "answers": [
        "Time to transfer the process from memory to backing store",
        "Time overhead of context switching",
        "Time to transfer the process from backing store to memory"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "在 倒置頁表 (Inverted Page Table) 中，尋找所需條目需要哪些資訊？",
      "options": [
        "頁偏移量 (Page Offset)",
        "頁表在主記憶體的基底地址 (Base Address of Page Table in Main Memory)",
        "程序 ID (Process ID)",
        "虛擬地址的頁號 (Page Number of Virtual Address)"
      ],
      "answers": [
        "程序 ID (Process ID)",
        "虛擬地址的頁號 (Page Number of Virtual Address)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是一種特殊的硬體快取，用於提高頁表條目的查詢速度。 (請用英文簡寫並用大寫回答)",
      "options": [],
      "answers": [
        "TLB"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "The two registers used to define the range of legal addresses a program may access are:",
      "options": [
        "Base and Limit Register",
        "PC and Instruction Register",
        "Index and Stack Pointer",
        "Page and Segment Register"
      ],
      "answers": [
        "Base and Limit Register"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪個記憶體管理技術將程式視為一組邏輯單元？",
      "options": [
        "分頁 (Paging)",
        "交換 (Swapping)",
        "連續分配 (Contiguous Allocation)",
        "分段 (Segmentation)"
      ],
      "answers": [
        "分段 (Segmentation)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What typical page sizes are used in the ARM architecture?",
      "options": [
        "1MB and 2MB",
        "1KB and 2KB",
        "4KB and 16KB",
        "32KB and 64KB"
      ],
      "answers": [
        "4KB and 16KB"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "記憶體管理單元 (MMU) 使用 [__1__] 和 [__2__] 暫存器來判斷程序的地址存取是否合法。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "base/limit"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the advantages of Dynamic Loading?",
      "options": [
        "Routines are loaded only when needed",
        "Solves external fragmentation",
        "Allows the construction of large programs",
        "Improves memory utilization"
      ],
      "answers": [
        "Routines are loaded only when needed",
        "Allows the construction of large programs",
        "Improves memory utilization"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "External fragmentation is a primary disadvantage of which memory allocation technique?",
      "options": [
        "Hashed Page Table",
        "Contiguous Allocation",
        "Paging",
        "Inverted Page Table"
      ],
      "answers": [
        "Contiguous Allocation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "用於定義程序合法存取地址範圍的兩個暫存器是？",
      "options": [
        "索引暫存器與堆疊指標 (Index & Stack Pointer)",
        "基底暫存器與限制暫存器 (Base & Limit Register)",
        "頁暫存器與段暫存器 (Page & Segment Register)",
        "程式計數器與指令暫存器 (PC & IR)"
      ],
      "answers": [
        "基底暫存器與限制暫存器 (Base & Limit Register)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In the [__1__] page table, each entry corresponds to a physical [__2__] and contains the page number of the virtual address and the process ID that owns the page. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "inverted/frame"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In paging, the waste of space when an allocated memory block is larger than the required size is called:",
      "options": [
        "Stack Overflow",
        "External Fragmentation",
        "Internal Fragmentation",
        "Memory Leakage"
      ],
      "answers": [
        "Internal Fragmentation"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在分層分頁 (Hierarchical Paging) 中，頁表本身被如何處理？",
      "options": [
        "進行分段",
        "進行分頁",
        "存儲在後備儲存中",
        "存儲在 TLB 中"
      ],
      "answers": [
        "進行分頁"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在分頁中，由於分配給程序的塊大於其需求而導致的未使用空間，稱為 [__1__] 碎片。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "internal"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪個機制允許常式在被呼叫時才載入，以提高記憶體利用率？",
      "options": [
        "動態載入 (Dynamic Loading)",
        "靜態載入 (Static Loading)",
        "絕對載入 (Absolute Loading)",
        "靜態連結 (Static Linking)"
      ],
      "answers": [
        "動態載入 (Dynamic Loading)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "[__1__] 是將程式中的邏輯地址轉換為物理地址的機制。 (請用小寫英文回答，字母間留一個空白)",
      "options": [],
      "answers": [
        "address binding"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "為了處理過大的頁表，雜湊頁表使用虛擬地址對雜湊表進行 [__1__] ，其中每個條目包含一個鏈結串列。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "lookup"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪種記憶體分配策略會導致 內部碎片？",
      "options": [
        "分頁 (Paging)",
        "交換 (Swapping)",
        "動態連結 (Dynamic Linking)",
        "分段 (Segmentation)"
      ],
      "answers": [
        "分頁 (Paging)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "To protect a process's page table when a TLB miss occurs, the page table itself is usually stored in a [__1__] memory area of main memory. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "protected"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In paging, the [__1__] bit in the page table is used to indicate whether the associated page is legal or illegal, thus providing memory protection. (Please answer in English lowercase with a - between words)",
      "options": [],
      "answers": [
        "valid-invalid"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the advantages of Dynamic Linking compared to static linking?",
      "options": [
        "Eliminates internal fragmentation",
        "Allows multiple programs to share the same library",
        "Smaller executable program size",
        "Routines are loaded only when needed"
      ],
      "answers": [
        "Allows multiple programs to share the same library",
        "Smaller executable program size",
        "Routines are loaded only when needed"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In Paging, logical memory is broken into fixed-size blocks called [__1__] , and physical memory is broken into blocks of the same size called [__2__] . (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "pages/frames"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Swapping moves a process from main memory to the [__1__] , which is typically a fast [__2__] device. (Please answer in English lowercase, one space between letters)",
      "options": [],
      "answers": [
        "backing store/disk"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "分頁的目標是允許程序的 [__1__] 地址空間在物理記憶體中是非連續的。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "logical"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "When a processor suffers a TLB Miss, which steps must the system perform?",
      "options": [
        "Perform I/O operations to load the page from disk",
        "Access the page table in main memory",
        "Delete an old entry from the TLB",
        "Write the new page table entry into the TLB"
      ],
      "answers": [
        "Access the page table in main memory",
        "Write the new page table entry into the TLB"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "ARM 架構中，通常使用哪些大小的頁面 (Pages)？",
      "options": [
        "4KB 和 16KB",
        "32KB 和 64KB",
        "1MB 和 2MB",
        "1KB 和 2KB"
      ],
      "answers": [
        "4KB 和 16KB"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "哪些是非連續記憶體分配 (Non-contiguous Memory Allocation) 的技術？",
      "options": [
        "分段 (Segmentation)",
        "分層分頁 (Hierarchical Paging)",
        "分頁 (Paging)",
        "連續分配 (Contiguous Allocation)"
      ],
      "answers": [
        "分段 (Segmentation)",
        "分層分頁 (Hierarchical Paging)",
        "分頁 (Paging)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "交換 (Swapping) 機制的主要成本包括哪些？",
      "options": [
        "TLB 遺失的時間成本",
        "將程序從記憶體傳輸到後備儲存的時間",
        "將程序從後備儲存傳輸到記憶體的時間",
        "上下文切換的時間開銷"
      ],
      "answers": [
        "將程序從記憶體傳輸到後備儲存的時間",
        "將程序從後備儲存傳輸到記憶體的時間",
        "上下文切換的時間開銷"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The Intel x86-64 architecture practically implements only [__1__] bits of virtual addressing. (Please answer in number )",
      "options": [],
      "answers": [
        "48"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在分頁中，頁表中的 有效/無效位元 主要用來實現什麼？",
      "options": [
        "I/O 控制",
        "記憶體保護",
        "快取機制",
        "共享機制"
      ],
      "answers": [
        "記憶體保護"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the goals of Memory Protection?",
      "options": [
        "To increase the CPU clock speed",
        "To ensure the OS is not affected by user processes",
        "To ensure the correct operation of programs",
        "To ensure user processes do not affect each other"
      ],
      "answers": [
        "To ensure the OS is not affected by user processes",
        "To ensure the correct operation of programs",
        "To ensure user processes do not affect each other"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "關於 內部碎片 (Internal Fragmentation)，哪些敘述是正確的？",
      "options": [
        "總可用空間足夠但不是連續的",
        "發生在分頁 (Paging) 機制中",
        "發生在分段 (Segmentation) 機制中",
        "是因為分配的塊大於程序所需"
      ],
      "answers": [
        "發生在分頁 (Paging) 機制中",
        "是因為分配的塊大於程序所需"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The logical address generated by the CPU is divided into two parts during address translation: the [__1__] and the [__2__] . (Please answer in English lowercase, one space between letters)",
      "options": [],
      "answers": [
        "page number/page offset"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "哪個硬體單元用於將邏輯地址轉換為物理地址？",
      "options": [
        "FPU (Floating Point Unit)",
        "ALU (Arithmetic Logic Unit)",
        "CPU (Central Processing Unit)",
        "MMU (Memory Management Unit)"
      ],
      "answers": [
        "MMU (Memory Management Unit)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "載入時間 (Load Time) 地址綁定要求編譯器生成 [__1__] 程式碼。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "relocatable"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "分段 (Segmentation) 記憶體管理中，段表 (Segment Table) 的每個條目包含哪些資訊？",
      "options": [
        "限制 (Limit)",
        "幀號 (Frame Number)",
        "基底地址 (Base Address)",
        "保護位元 (Protection Bits)"
      ],
      "answers": [
        "限制 (Limit)",
        "基底地址 (Base Address)",
        "保護位元 (Protection Bits)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "在分頁中，物理記憶體被劃分為固定大小的塊，這些塊被稱為？",
      "options": [
        "Pages",
        "Segments",
        "Sectors",
        "Frames"
      ],
      "answers": [
        "Frames"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "If address binding occurs at compile time, what type of code is generated?",
      "options": [
        "Dynamic Code",
        "Virtual Code",
        "Relocatable Code",
        "Absolute Code"
      ],
      "answers": [
        "Absolute Code"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The goal of Paging is to allow a program's [__1__] address space to be non-contiguous in physical memory. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "logical"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "為了在 TLB 遺失時保護程序的頁表，頁表本身通常存儲在主記憶體的 [__1__] 記憶體區域中。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "protected"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Why are simple linear page tables no longer practical in 64-bit systems?",
      "options": [
        "The page table must be stored on disk",
        "The logical address space is too enormous",
        "Memory access speed is too slow",
        "The memory space occupied by the page table is too large"
      ],
      "answers": [
        "The logical address space is too enormous",
        "The memory space occupied by the page table is too large"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "如果程序在執行時可以被移動，那麼地址綁定必須在哪個時間發生？",
      "options": [
        "執行時間 (Execution Time)",
        "編譯時間 (Compile Time)",
        "載入時間 (Load Time)",
        "連結時間 (Linking Time)"
      ],
      "answers": [
        "執行時間 (Execution Time)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Which strategies can be used to deal with external fragmentation in contiguous memory allocation?",
      "options": [
        "Compaction",
        "First-fit",
        "Segmentation",
        "Paging"
      ],
      "answers": [
        "Compaction",
        "Paging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "In Dynamic Linking, the linking process is delayed until [__1__] time. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "execution"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Where must a program be brought from disk to be run?",
      "options": [
        "Auxiliary Memory",
        "Main Memory",
        "Cache",
        "Registers"
      ],
      "answers": [
        "Main Memory"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "If a process can be moved during its execution, at what time must address binding occur?",
      "options": [
        "Linking Time",
        "Execution Time",
        "Compile Time",
        "Load Time"
      ],
      "answers": [
        "Execution Time"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "What are the characteristics of Execution Time Address Binding?",
      "options": [
        "Allows the process to be moved during execution",
        "Address translation is handled by the MMU",
        "Code must be relocatable",
        "Generates absolute code"
      ],
      "answers": [
        "Allows the process to be moved during execution",
        "Address translation is handled by the MMU",
        "Code must be relocatable"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The Intel technology that allows 32-bit applications to access more than 4GB of physical memory space is [__1__] . (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "pae"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "連續記憶體分配中，下列哪些是記憶體碎片 (Fragmentation) 的類型？",
      "options": [
        "外部碎片 (External Fragmentation)",
        "邏輯碎片 (Logical Fragmentation)",
        "虛擬碎片 (Virtual Fragmentation)",
        "內部碎片 (Internal Fragmentation)"
      ],
      "answers": [
        "外部碎片 (External Fragmentation)",
        "內部碎片 (Internal Fragmentation)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "在分頁中，CPU 產生的 [__1__] 地址被轉換為 [__2__] 地址。 (請用小寫英文回答)",
      "options": [],
      "answers": [
        "logical/physical"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which memory allocation strategy leads to Internal Fragmentation?",
      "options": [
        "Dynamic Linking",
        "Segmentation",
        "Swapping",
        "Paging"
      ],
      "answers": [
        "Paging"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Segmentation is a memory management scheme that views memory as a collection of logical units called [__1__] . (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "segments"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which mechanism allows routines to be loaded only when they are called, improving memory utilization?",
      "options": [
        "Static Loading",
        "Dynamic Loading",
        "Absolute Loading",
        "Static Linking"
      ],
      "answers": [
        "Dynamic Loading"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "In the Swapping mechanism, where is a process in main memory moved to?",
      "options": [
        "Backing Store",
        "Registers",
        "Auxiliary Memory",
        "Cache"
      ],
      "answers": [
        "Backing Store"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "多選題",
      "isArrayProbe": false,
      "question": "Regarding paging in the Intel x86-64 architecture, which statements are correct?",
      "options": [
        "Only 48 bits of addressing are practically implemented",
        "Uses a four-level paging hierarchy",
        "Page sizes include 4 KB, 2 MB, and 1 GB",
        "Does not support Page Address Extension (PAE)"
      ],
      "answers": [
        "Only 48 bits of addressing are practically implemented",
        "Uses a four-level paging hierarchy",
        "Page sizes include 4 KB, 2 MB, and 1 GB"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "地址轉換時，CPU 產生的邏輯地址被分為兩部分： [__1__] 和 [__2__] 。 (請用小寫英文回答，字母間留一個空白)",
      "options": [],
      "answers": [
        "page number/page offset"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "Which register is used in contiguous memory allocation to mark the starting physical address of a program?",
      "options": [
        "Index Register",
        "Program Counter",
        "Base Register",
        "Limit Register"
      ],
      "answers": [
        "Base Register"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "交換 (Swapping) 將程序從主記憶體移到 [__1__] ，這通常是一種快速 [__2__] 設備。 (請用小寫英文回答，字母間留一個空白)",
      "options": [],
      "answers": [
        "backing store/disk"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "The [__1__] is a special, fast lookup hardware cache used to speed up page table entry lookups. Please answer using English abbreviations in uppercase.",
      "options": [],
      "answers": [
        "TLB"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "What is the primary purpose of the Valid/Invalid Bit in the page table in paging?",
      "options": [
        "I/O control",
        "Sharing mechanism",
        "Caching mechanism",
        "Memory protection"
      ],
      "answers": [
        "Memory protection"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "單選題",
      "isArrayProbe": false,
      "question": "為了將 32 位元應用程式的物理地址空間擴展到 4GB 以上，Intel 發展了什麼技術？",
      "options": [
        "地址綁定 (Address Binding)",
        "動態載入 (Dynamic Loading)",
        "倒置頁表 (Inverted Page Table)",
        "頁地址擴展 (PAE)"
      ],
      "answers": [
        "頁地址擴展 (PAE)"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Memory protection is implemented by a pair of registers: the [__1__] register holds the smallest legal physical address, and the [__2__] register specifies the size of the program's address range. (Please answer in English lowercase, one space between letters)",
      "options": [],
      "answers": [
        "base/limit"
      ]
    },
    {
      "course": "作業系統",
      "chapter": "第 9 章：記憶體管理",
      "type": "填充題",
      "isArrayProbe": false,
      "question": "Load Time address binding requires the compiler to generate [__1__] code. (Please answer in English lowercase)",
      "options": [],
      "answers": [
        "relocatable"
      ]
    }
  ]
});
