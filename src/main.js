
/* ============================================================
   427 ENGINEERING COMMAND CENTER V1.0
   SHELBY PREDATOR | THE COBRA WAY | 427 PROTOCOL

   Parent: SHELBY PREDATOR ENTERPRISE
   Integration: GENTEK
   Division: VENOM SILICON FOUNDRY
   Product: 427 GEN 1 AI ACCELERATOR

   Architecture: Modular single-page application
   Persistence: Browser localStorage
   ============================================================ */

   import "./style.css";

   const APP_KEY = "shelby_427_engineering_v1";
   
   const initialState = {
     active: "overview",
     selectedSubsystem: "tensor",
     tasks: [
       { id: 1, name: "Finalize 427 product requirements", department: "Architecture", status: "In Progress" },
       { id: 2, name: "Define tensor compute architecture", department: "Compute", status: "Planned" },
       { id: 3, name: "Establish HBM capacity targets", department: "Memory", status: "Planned" },
       { id: 4, name: "Evaluate PCIe Gen 5 interface", department: "Hardware", status: "Planned" },
       { id: 5, name: "Develop 427 software stack specification", department: "Software", status: "In Progress" },
       { id: 6, name: "Prepare foundry evaluation criteria", department: "Manufacturing", status: "Planned" }
     ],
     notes: [],
     selectedFoundry: "TSMC",
     search: ""
   };
   
   function loadState() {
     try {
       const saved = JSON.parse(localStorage.getItem(APP_KEY));
       return saved ? { ...initialState, ...saved } : { ...initialState };
     } catch {
       return { ...initialState };
     }
   }
   
   let state = loadState();
   
   function saveState() {
     localStorage.setItem(APP_KEY, JSON.stringify(state));
   }
   
   const subsystems = [
     { id: "tensor", name: "Tensor Core", code: "427-COMP-001", desc: "Matrix multiplication and neural network computation", icon: "◈", status: "Architecture" },
     { id: "vector", name: "Vector Engine", code: "427-COMP-002", desc: "Parallel vector operations and data processing", icon: "⌁", status: "Architecture" },
     { id: "scalar", name: "Scalar Control", code: "427-COMP-003", desc: "Instruction control and execution scheduling", icon: "⌘", status: "Planned" },
     { id: "neural", name: "Neural Engine", code: "427-COMP-004", desc: "Specialized neural network operations", icon: "✳", status: "Planned" },
     { id: "memory", name: "Memory Fabric", code: "427-MEM-001", desc: "SRAM, memory hierarchy and data movement", icon: "▦", status: "Architecture" },
     { id: "hbm", name: "HBM Controller", code: "427-MEM-002", desc: "High-bandwidth memory interface and scheduling", icon: "▤", status: "Architecture" },
     { id: "noc", name: "Network on Chip", code: "427-INT-001", desc: "Internal communication and data routing", icon: "⌗", status: "Planned" },
     { id: "pcie", name: "PCIe Interface", code: "427-IO-001", desc: "Host server communication", icon: "⇄", status: "Architecture" },
     { id: "security", name: "Security Engine", code: "427-SEC-001", desc: "Secure boot, identity and device protection", icon: "⬡", status: "Planned" },
     { id: "telemetry", name: "Telemetry Engine", code: "427-MON-001", desc: "Power, thermal and device health monitoring", icon: "⌁", status: "Planned" }
   ];
   
   const departments = [
     ["Architecture Engineering", "System specifications and chip topology", "ARCH"],
     ["Compute Engineering", "Tensor, vector and scalar processing", "COMP"],
     ["Memory Engineering", "HBM, SRAM and memory controllers", "MEM"],
     ["RTL Engineering", "Hardware logic implementation", "RTL"],
     ["Verification Engineering", "Simulation and functional testing", "VER"],
     ["Physical Design", "Floorplanning, routing and timing closure", "PD"],
     ["Packaging Engineering", "Silicon, HBM and package integration", "PKG"],
     ["Power Engineering", "Power delivery and thermal optimization", "PWR"],
     ["Software Engineering", "Compiler, runtime, drivers and SDK", "SW"],
     ["Manufacturing Operations", "Foundry and supply-chain coordination", "MFG"],
     ["Quality and Reliability", "Testing and product qualification", "QA"],
     ["IP Management", "Product specifications and IP ownership", "IP"]
   ];
   
   const documents = [
     ["427-DOC-001", "Product Requirements Specification", "Architecture"],
     ["427-DOC-002", "System Architecture Specification", "Architecture"],
     ["427-DOC-003", "Compute Architecture Specification", "Compute"],
     ["427-DOC-004", "HBM Memory Specification", "Memory"],
     ["427-DOC-005", "PCIe Card Specification", "Hardware"],
     ["427-DOC-006", "Power and Thermal Requirements", "Hardware"],
     ["427-DOC-007", "Software Architecture Specification", "Software"],
     ["427-DOC-008", "Verification and Validation Plan", "Verification"],
     ["427-DOC-009", "Foundry Evaluation Report", "Manufacturing"],
     ["427-DOC-010", "IP and Licensing Register", "IP"],
     ["427-DOC-011", "Manufacturing Readiness Plan", "Manufacturing"],
     ["427-DOC-012", "GEN 1 Risk Register", "Governance"]
   ];
   
   const navGroups = [
     {
       label: "COMMAND",
       items: [
         ["overview", "Overview", "◫"],
         ["architecture", "Chip Architecture", "◈"],
         ["compute", "Compute Lab", "⌘"],
         ["memory", "HBM Memory Lab", "▦"],
         ["hardware", "PCIe Card Lab", "▤"]
       ]
     },
     {
       label: "ENGINEERING",
       items: [
         ["software", "Software Factory", "⌁"],
         ["foundry", "Foundry Control", "◇"],
         ["verification", "Verification Lab", "✓"],
         ["departments", "Departments", "▥"]
       ]
     },
     {
       label: "ENTERPRISE",
       items: [
         ["registry", "IP & Document Vault", "▧"],
         ["gentek", "GENTEK Connect", "⌘"],
         ["roadmap", "Development Roadmap", "⇢"]
       ]
     }
   ];
   
   const pageTitles = {
     overview: "Engineering Overview",
     architecture: "427 Chip Architecture",
     compute: "Compute Engineering Lab",
     memory: "HBM Memory Engineering",
     hardware: "PCIe Accelerator Card",
     software: "427 Software Factory",
     foundry: "Foundry Evaluation Control",
     verification: "Verification & Validation",
     departments: "Engineering Departments",
     registry: "IP & Document Vault",
     gentek: "GENTEK Integration",
     roadmap: "Development Roadmap"
   };
   
   const $ = (selector) => document.querySelector(selector);
   
   function escapeHTML(value = "") {
     return String(value).replace(/[&<>"']/g, char => ({
       "&": "&amp;",
       "<": "&lt;",
       ">": "&gt;",
       '"': "&quot;",
       "'": "&#39;"
     })[char]);
   }
   
   function badge(status) {
     return `<span class="status-badge ${status.toLowerCase().replace(/\s+/g, "-")}">${escapeHTML(status)}</span>`;
   }
   
   function metric(label, value, detail, icon) {
     return `
       <div class="metric-card">
         <div class="metric-top"><span>${icon}</span><span class="metric-label">${label}</span></div>
         <div class="metric-value">${value}</div>
         <div class="metric-detail">${detail}</div>
       </div>`;
   }
   
   function panel(title, content, extra = "") {
     return `
       <section class="panel">
         <div class="panel-heading">
           <h3>${title}</h3>
           ${extra}
         </div>
         ${content}
       </section>`;
   }
   
   function progressBar(value) {
     return `<div class="progress-track"><div class="progress-fill" style="width:${value}%"></div></div>`;
   }
   
   function renderSidebar() {
     return navGroups.map(group => `
       <div class="nav-group">
         <div class="nav-label">${group.label}</div>
         ${group.items.map(([id, name, icon]) => `
           <button class="nav-link ${state.active === id ? "active" : ""}" data-page="${id}">
             <span class="nav-icon">${icon}</span>
             <span>${name}</span>
             ${state.active === id ? '<span class="nav-active-dot"></span>' : ""}
           </button>`).join("")}
       </div>`).join("");
   }
   
   function renderHeader() {
     return `
       <header class="topbar">
         <div class="topbar-left">
           <div class="mobile-menu">427</div>
           <div>
             <div class="breadcrumb">SHELBY PREDATOR / VENOM SILICON FOUNDRY</div>
             <h2>${pageTitles[state.active]}</h2>
           </div>
         </div>
         <div class="topbar-right">
           <span class="system-indicator"><i></i> LOCAL WORKSPACE</span>
           <span class="version-tag">GEN 1 / V1.0</span>
         </div>
       </header>`;
   }
   
   function renderOverview() {
     const completed = state.tasks.filter(t => t.status === "Complete").length;
     const total = state.tasks.length;
     const progress = total ? Math.round(completed / total * 100) : 0;
   
     return `
       <div class="hero-banner">
         <div class="hero-content">
           <div class="eyebrow">SHELBY PREDATOR HARDWARE DIVISION</div>
           <h1>427 <span>SEMICONDUCTOR</span></h1>
           <p>Custom AI accelerator architecture. Designed by Shelby Predator. Developed through VENOM SILICON FOUNDRY.</p>
           <div class="hero-tags">
             <span>AI ACCELERATOR</span><span>HBM MEMORY</span><span>PCIe CARD</span><span>GEN 1</span>
           </div>
         </div>
         <div class="hero-chip">
           <div class="chip-orbit orbit-one"></div>
           <div class="chip-orbit orbit-two"></div>
           <div class="chip-core">427</div>
           <div class="chip-caption">AI COMPUTE ARCHITECTURE</div>
         </div>
       </div>
   
       <div class="metrics-grid">
         ${metric("ENGINEERING DEPARTMENTS", "12", "Defined departments", "▥")}
         ${metric("CHIP SUBSYSTEMS", "10", "Architecture modules", "◈")}
         ${metric("DOCUMENT REGISTER", "12", "Planned engineering records", "▧")}
         ${metric("TASK COMPLETION", progress + "%", completed + " of " + total + " tasks complete", "✓")}
       </div>
   
       <div class="section-heading">
         <div><div class="eyebrow">PRODUCT BASELINE</div><h2>GEN 1 Configuration</h2></div>
         ${badge("Configuration Locked")}
       </div>
   
       <div class="config-grid">
         ${[
           ["01","PROCESS","Foundry evaluation before node selection"],
           ["02","MEMORY","High Bandwidth Memory (HBM)"],
           ["03","PRODUCT","PCIe AI accelerator card"],
           ["04","OPTIMIZATION","Inference performance"]
         ].map(([n,t,d]) => `
           <div class="config-card">
             <span class="config-number">${n}</span>
             <div><h4>${t}</h4><p>${d}</p></div>
             <span class="config-check">✓</span>
           </div>`).join("")}
       </div>
   
       <div class="two-column">
         ${panel("ENGINEERING WORKSTREAMS", `
           <div class="workstream">
             <div class="workstream-icon purple">◈</div>
             <div class="workstream-info"><strong>Silicon Architecture</strong><small>Compute, memory and interconnect</small>${progressBar(25)}</div>
             <span class="workstream-status">ACTIVE</span>
           </div>
           <div class="workstream">
             <div class="workstream-icon cyan">⌘</div>
             <div class="workstream-info"><strong>Software Development</strong><small>Compiler, runtime and SDK</small>${progressBar(15)}</div>
             <span class="workstream-status">ACTIVE</span>
           </div>
           <div class="workstream">
             <div class="workstream-icon orange">◇</div>
             <div class="workstream-info"><strong>Manufacturing Research</strong><small>Foundry and packaging feasibility</small>${progressBar(10)}</div>
             <span class="workstream-status">PLANNED</span>
           </div>`)}
         ${panel("PROJECT TASK REGISTER", `
           <div class="task-list">
             ${state.tasks.slice(0, 5).map(task => `
               <div class="task-row">
                 <span class="task-dot ${task.status.toLowerCase().replace(/\s+/g, "-")}"></span>
                 <div><strong>${escapeHTML(task.name)}</strong><small>${escapeHTML(task.department)}</small></div>
                 ${badge(task.status)}
               </div>`).join("")}
           </div>
           <button class="text-button" data-page="roadmap">OPEN TASK REGISTER →</button>`)}
       </div>
   
       <div class="two-column">
         ${panel("SYSTEM OWNERSHIP", `
           <div class="ownership-item"><span>01</span><div><strong>SHELBY PREDATOR</strong><small>Enterprise ownership and governance</small></div>${badge("Parent")}</div>
           <div class="ownership-item"><span>02</span><div><strong>GENTEK</strong><small>Integration and orchestration</small></div>${badge("Connected")}</div>
           <div class="ownership-item"><span>03</span><div><strong>VENOM SILICON FOUNDRY</strong><small>Semiconductor engineering</small></div>${badge("Division")}</div>
         `)}
         ${panel("ENGINEERING CONTROL", `
           <div class="control-item"><span>Manufacturing node</span><strong>Not selected</strong></div>
           <div class="control-item"><span>Foundry partner</span><strong>Under evaluation</strong></div>
           <div class="control-item"><span>Silicon verification</span><strong>Not started</strong></div>
           <div class="control-item"><span>Tapeout authorization</span><strong>Not authorized</strong></div>
         `)}
       </div>`;
   }
   
   function renderSubsystems(filter = "") {
     const list = subsystems.filter(s =>
       (s.name + s.desc + s.code).toLowerCase().includes(filter.toLowerCase())
     );
   
     return list.map(s => `
       <button class="subsystem-card ${state.selectedSubsystem === s.id ? "selected" : ""}" data-subsystem="${s.id}">
         <div class="subsystem-card-top"><span class="subsystem-icon">${s.icon}</span>${badge(s.status)}</div>
         <h3>${s.name}</h3>
         <p>${s.desc}</p>
         <div class="subsystem-code">${s.code}</div>
         <div class="subsystem-open">OPEN MODULE →</div>
       </button>`).join("");
   }
   
   function renderArchitecture() {
     const selected = subsystems.find(s => s.id === state.selectedSubsystem) || subsystems[0];
   
     return `
       <div class="page-intro"><div class="eyebrow">SILICON ENGINEERING / SYSTEM DESIGN</div>
         <h1>427 Chip Architecture</h1>
         <p>Ten modular subsystems define the GEN 1 AI accelerator.</p></div>
       <div class="architecture-map">
         <div class="architecture-root">427 COMMAND PROCESSOR <small>HOST CONTROL / WORKLOAD SCHEDULING</small></div>
         <div class="architecture-lines"></div>
         <div class="architecture-nodes">
           ${["tensor","vector","scalar","neural"].map(id => {
             const s = subsystems.find(x => x.id === id);
             return `<button data-subsystem="${id}" class="architecture-node ${state.selectedSubsystem === id ? "selected" : ""}">${s.icon} ${s.name}</button>`;
           }).join("")}
         </div>
         <div class="architecture-bus">427 NETWORK ON CHIP / INTERNAL DATA FABRIC</div>
         <div class="architecture-nodes secondary-nodes">
           ${["memory","hbm","pcie","security","telemetry"].map(id => {
             const s = subsystems.find(x => x.id === id);
             return `<button data-subsystem="${id}" class="architecture-node ${state.selectedSubsystem === id ? "selected" : ""}">${s.icon} ${s.name}</button>`;
           }).join("")}
         </div>
       </div>
       <div class="two-column">
         ${panel("SUBSYSTEM DIRECTORY", `<div class="subsystem-grid">${renderSubsystems()}</div>`)}
         ${panel("SELECTED MODULE", `
           <div class="selected-module">
             <div class="selected-module-icon">${selected.icon}</div>
             <div class="eyebrow">${selected.code}</div>
             <h2>${selected.name}</h2>
             <p>${selected.desc}</p>
             ${badge(selected.status)}
             <div class="control-item"><span>Parent product</span><strong>427 GEN 1</strong></div>
             <div class="control-item"><span>Engineering owner</span><strong>${selected.id === "hbm" || selected.id === "memory" ? "Memory Engineering" : "Architecture Engineering"}</strong></div>
             <div class="control-item"><span>Revision</span><strong>Initial definition</strong></div>
             <div class="note-box">Module specification is pending engineering development. This selection is a project record, not a completed hardware implementation.</div>
           </div>`)}
       </div>`;
   }
   
   function renderCompute() {
     return `
       <div class="page-intro"><div class="eyebrow">427 / PROCESSING ARCHITECTURE</div><h1>Compute Engineering Lab</h1><p>Inference-first compute architecture and workload modeling.</p></div>
       <div class="metrics-grid">
         ${metric("COMPUTE ENGINE", "4", "Proposed engine classes", "◈")}
         ${metric("PRIMARY WORKLOAD", "AI", "Transformer inference", "✳")}
         ${metric("EXECUTION", "Parallel", "Tensor and vector", "⌁")}
         ${metric("DESIGN STATUS", "Modeling", "No silicon implementation", "⌘")}
       </div>
       <div class="compute-grid">
         ${[
           ["TENSOR CORE","Matrix multiplication, attention and neural network compute","◈"],
           ["VECTOR ENGINE","Vector math, activation and parallel operations","⌁"],
           ["SCALAR CONTROL","Instruction sequencing and scheduling","⌘"],
           ["NEURAL ENGINE","Specialized neural network operators","✳"]
         ].map(([n,d,i]) => `<div class="compute-card"><span>${i}</span><h3>${n}</h3><p>${d}</p><div class="compute-spec">SPECIFICATION: IN DEVELOPMENT</div></div>`).join("")}
       </div>
       ${panel("PERFORMANCE MODELING REQUIREMENTS", `
         <div class="table-wrap"><table><thead><tr><th>METRIC</th><th>ENGINEERING REQUIREMENT</th><th>STATUS</th></tr></thead><tbody>
         <tr><td>Inference throughput</td><td>Measure tokens per second across representative models</td><td>${badge("Pending")}</td></tr>
         <tr><td>Time to first token</td><td>Measure request-to-first-output latency</td><td>${badge("Pending")}</td></tr>
         <tr><td>Batch scaling</td><td>Measure throughput against batch size</td><td>${badge("Pending")}</td></tr>
         <tr><td>Quantization</td><td>Evaluate supported numerical formats</td><td>${badge("Pending")}</td></tr>
         <tr><td>Power efficiency</td><td>Measure performance per watt</td><td>${badge("Pending")}</td></tr>
         </tbody></table></div>`)}
       <div class="note-box">Do not assign TOPS, clock speeds, core counts or throughput values until the architecture has a verified performance model.</div>`;
   }
   
   function renderMemory() {
     return `
       <div class="page-intro"><div class="eyebrow">427 / MEMORY ENGINEERING</div><h1>HBM Memory Lab</h1><p>High-bandwidth memory architecture and data movement.</p></div>
       <div class="memory-visual">
         <div class="memory-chip">427 COMPUTE DIE</div>
         <div class="memory-interposer">ADVANCED PACKAGE / INTERPOSER CONCEPT</div>
         <div class="hbm-row"><div class="hbm-stack">HBM STACK A</div><div class="hbm-stack">HBM STACK B</div><div class="hbm-stack">HBM STACK C</div><div class="hbm-stack">HBM STACK D</div></div>
         <small>CONCEPTUAL PACKAGE TOPOLOGY — STACK COUNT NOT YET SELECTED</small>
       </div>
       <div class="metrics-grid">
         ${metric("MEMORY TYPE", "HBM", "Locked requirement", "▦")}
         ${metric("STACK COUNT", "TBD", "Foundry dependent", "▤")}
         ${metric("CAPACITY", "TBD", "Supplier feasibility", "◫")}
         ${metric("BANDWIDTH", "TBD", "Modeling required", "⇄")}
       </div>
       ${panel("MEMORY ENGINEERING WORKPACKAGES", `
         <div class="table-wrap"><table><thead><tr><th>WORKPACKAGE</th><th>DESCRIPTION</th><th>STATUS</th></tr></thead><tbody>
         <tr><td>HBM PHY</td><td>Physical memory interface</td><td>${badge("Planned")}</td></tr>
         <tr><td>Memory controller</td><td>Request scheduling and channel management</td><td>${badge("Planned")}</td></tr>
         <tr><td>SRAM hierarchy</td><td>Local and shared on-chip storage</td><td>${badge("Planned")}</td></tr>
         <tr><td>ECC</td><td>Memory error detection and correction</td><td>${badge("Planned")}</td></tr>
         <tr><td>Thermal management</td><td>Memory and package temperature</td><td>${badge("Planned")}</td></tr>
         <tr><td>Bandwidth model</td><td>Effective memory throughput</td><td>${badge("Planned")}</td></tr>
         </tbody></table></div>`)}
       <div class="note-box">HBM generation, channel configuration, stack capacity, bandwidth and packaging will be selected after supplier and foundry feasibility review.</div>`;
   }
   
   function renderHardware() {
     return `
       <div class="page-intro"><div class="eyebrow">427 / PHYSICAL PRODUCT</div><h1>PCIe Accelerator Card Lab</h1><p>GEN 1 host interface, board design, power and thermal architecture.</p></div>
       <div class="hardware-visual">
         <div class="board-top"><div class="board-brand">SHELBY <span>427</span></div><div class="board-chip">427 AI<br/>ACCELERATOR</div><div class="board-memory"><i></i><i></i><i></i><i></i></div><div class="board-port">PCIe x16</div></div>
         <div class="board-caption">CONCEPTUAL BOARD LAYOUT / NOT A MANUFACTURING DESIGN</div>
       </div>
       <div class="config-grid">
         ${[
           ["HOST INTERFACE","PCIe Gen 5 x16 baseline; Gen 6 feasibility review"],
           ["MEMORY","HBM-integrated advanced package"],
           ["POWER","Board and package power budget pending"],
           ["COOLING","Thermal solution selected after power modeling"],
           ["FIRMWARE","Device initialization and management"],
           ["PCB","Signal integrity and power delivery design"]
         ].map(([a,b]) => `<div class="config-card"><div><h4>${a}</h4><p>${b}</p></div></div>`).join("")}
       </div>
       ${panel("CARD ENGINEERING CHECKLIST", `
         ${["PCIe controller and PHY selection","Power delivery network specification","Package and board mechanical constraints","Thermal envelope definition","Host compatibility matrix","Board management controller","Firmware and diagnostics"].map((x,i) => `<div class="check-row"><span>HW-${String(i+1).padStart(3,"0")}</span><strong>${x}</strong>${badge("Pending")}</div>`).join("")}`)}`;
   }
   
   function renderSoftware() {
     const modules = [
       ["427 HAL","Hardware abstraction layer","SW-001"],
       ["427 DRIVER","Operating-system interface","SW-002"],
       ["427 RUNTIME","Workload execution engine","SW-003"],
       ["427 COMPILER","Model and kernel compilation","SW-004"],
       ["427 GRAPH ENGINE","Execution graph optimization","SW-005"],
       ["427 KERNEL LIBRARY","Optimized compute operations","SW-006"],
       ["427 SDK","Developer toolkit","SW-007"],
       ["427 PROFILER","Performance analysis","SW-008"],
       ["427 MONITOR","Device health and telemetry","SW-009"],
       ["427 CLUSTER","Multi-accelerator management","SW-010"],
       ["427 MODEL STUDIO","Model optimization and deployment","SW-011"],
       ["427 API","Application integration","SW-012"]
     ];
     return `
       <div class="page-intro"><div class="eyebrow">427 / SOFTWARE FACTORY</div><h1>427 Software Stack</h1><p>The compiler, runtime and developer platform that make 427 silicon usable.</p></div>
       <div class="software-stack">
         ${["AI FRAMEWORKS / PYTORCH / ONNX","427 SDK / MODEL STUDIO","427 COMPILER / GRAPH ENGINE","427 RUNTIME / KERNEL LIBRARY","427 DRIVER / HAL","427 SILICON"].map((x,i) => `<div class="software-layer layer-${i}">${x}</div>`).join("")}
       </div>
       <div class="subsystem-grid software-grid">
         ${modules.map(([n,d,c]) => `<div class="software-card"><div class="eyebrow">${c}</div><h3>${n}</h3><p>${d}</p>${badge("Planned")}</div>`).join("")}
       </div>
       ${panel("COMPATIBILITY ROADMAP", `
         <div class="check-row"><strong>ONNX model import</strong>${badge("Planned")}</div>
         <div class="check-row"><strong>PyTorch integration</strong>${badge("Planned")}</div>
         <div class="check-row"><strong>Transformer inference</strong>${badge("Planned")}</div>
         <div class="check-row"><strong>vLLM integration</strong>${badge("Future")}</div>
         <div class="check-row"><strong>Custom 427 kernels</strong>${badge("Planned")}</div>`)}
       <div class="note-box">The first software prototype should target a simulator backend before physical hardware exists.</div>`;
   }
   
   function renderFoundry() {
     const foundries = [
       { name: "TSMC", method: "CoWoS packaging evaluation", note: "HBM and compute integration candidate", score: "Priority evaluation" },
       { name: "Samsung Foundry", method: "I-Cube packaging evaluation", note: "Alternative foundry and packaging candidate", score: "Alternative" },
       { name: "Intel Foundry", method: "EMIB / Foveros evaluation", note: "Alternative heterogeneous integration candidate", score: "Alternative" }
     ];
   
     const selected = foundries.find(f => f.name === state.selectedFoundry) || foundries[0];
   
     return `
       <div class="page-intro"><div class="eyebrow">427 / MANUFACTURING OPERATIONS</div><h1>Foundry Control</h1><p>Evaluate semiconductor manufacturing and advanced packaging before selecting a process node.</p></div>
       <div class="foundry-alert"><span>◇</span><div><strong>NO FOUNDRY SELECTED</strong><small>All listed organizations are evaluation candidates. No manufacturing agreement or production commitment is represented.</small></div></div>
       <div class="foundry-grid">
         ${foundries.map(f => `<button data-foundry="${f.name}" class="foundry-card ${state.selectedFoundry === f.name ? "selected" : ""}"><div class="foundry-logo">${f.name === "TSMC" ? "TSMC" : f.name === "Samsung Foundry" ? "SAMSUNG" : "INTEL"}</div><h3>${f.name}</h3><p>${f.method}</p><span>${f.score}</span></button>`).join("")}
       </div>
       ${panel("SELECTED EVALUATION PROFILE", `
         <h2>${selected.name}</h2><p class="muted">${selected.note}</p>
         <div class="control-item"><span>Packaging approach</span><strong>${selected.method}</strong></div>
         <div class="control-item"><span>Process node</span><strong>Not selected</strong></div>
         <div class="control-item"><span>HBM integration</span><strong>Feasibility required</strong></div>
         <div class="control-item"><span>Commercial status</span><strong>Research only</strong></div>
       `)}
       ${panel("FOUNDRY SCORECARD", `
         <div class="table-wrap"><table><thead><tr><th>CRITERION</th><th>WEIGHT</th><th>ASSESSMENT</th></tr></thead><tbody>
         ${[["HBM integration","25%"],["Advanced packaging","20%"],["Process performance and power","15%"],["EDA and IP ecosystem","15%"],["Production capacity","10%"],["Commercial terms","10%"],["Supply-chain resilience","5%"]].map(([n,v]) => `<tr><td>${n}</td><td>${v}</td><td>${badge("Not Rated")}</td></tr>`).join("")}
         </tbody></table></div>`)}
       <div class="note-box">The evaluation must include actual process design kit access, interface IP availability, packaging capacity, quotations and manufacturing terms before approval.</div>`;
   }
   
   function renderVerification() {
     const tests = [
       ["VER-001","Functional simulation","Validate compute and control behavior"],
       ["VER-002","Tensor accuracy","Validate numerical correctness"],
       ["VER-003","HBM memory integrity","Test memory access and error handling"],
       ["VER-004","PCIe interoperability","Validate host communication"],
       ["VER-005","Power analysis","Estimate power under representative loads"],
       ["VER-006","Thermal analysis","Validate thermal assumptions"],
       ["VER-007","Security verification","Test boot and isolation properties"],
       ["VER-008","Software integration","Test compiler and runtime against simulator"]
     ];
     return `
       <div class="page-intro"><div class="eyebrow">427 / QUALITY ENGINEERING</div><h1>Verification Lab</h1><p>Verification gates for architecture, software and future silicon.</p></div>
       <div class="metrics-grid">
         ${metric("TEST PLANS","8","Defined categories","✓")}
         ${metric("EXECUTED","0","No simulation results yet","⌁")}
         ${metric("DEFECTS","0","No test run recorded","◇")}
         ${metric("TAPEOUT GATE","CLOSED","Authorization required","▣")}
       </div>
       ${panel("VERIFICATION REGISTER", `
         <div class="table-wrap"><table><thead><tr><th>ID</th><th>TEST</th><th>DESCRIPTION</th><th>STATUS</th></tr></thead><tbody>
         ${tests.map(([id,n,d]) => `<tr><td>${id}</td><td>${n}</td><td>${d}</td><td>${badge("Planned")}</td></tr>`).join("")}
         </tbody></table></div>`)}
       <div class="note-box">A planned test is not a passed test. Results must be generated by real simulation or hardware test infrastructure and attached to a revision-controlled record.</div>`;
   }
   
   function renderDepartments() {
     return `
       <div class="page-intro"><div class="eyebrow">VENOM SILICON FOUNDRY / ORGANIZATION</div><h1>Engineering Departments</h1><p>Twelve specialized engineering functions under one semiconductor development program.</p></div>
       <div class="department-grid">
         ${departments.map(([n,d,c]) => `<div class="department-card"><div class="department-code">${c}</div><h3>${n}</h3><p>${d}</p>${badge("Defined")}</div>`).join("")}
       </div>`;
   }
   
   function renderRegistry() {
     return `
       <div class="page-intro"><div class="eyebrow">427 / DOCUMENT GOVERNANCE</div><h1>IP & Document Vault</h1><p>Central index of GEN 1 technical documents and intellectual property records.</p></div>
       ${panel("ENGINEERING DOCUMENT REGISTER", `
         <div class="table-wrap"><table><thead><tr><th>DOCUMENT ID</th><th>DOCUMENT</th><th>OWNER</th><th>STATUS</th></tr></thead><tbody>
         ${documents.map(([id,n,o]) => `<tr><td>${id}</td><td>${n}</td><td>${o}</td><td>${badge("Planned")}</td></tr>`).join("")}
         </tbody></table></div>`)}
       ${panel("IP GOVERNANCE", `
         <div class="control-item"><span>Architecture ownership</span><strong>Shelby Predator</strong></div>
         <div class="control-item"><span>Engineering division</span><strong>VENOM SILICON FOUNDRY</strong></div>
         <div class="control-item"><span>Integration governance</span><strong>GENTEK</strong></div>
         <div class="control-item"><span>IP assignment agreements</span><strong>Required</strong></div>
         <div class="control-item"><span>Third-party license register</span><strong>Required</strong></div>`)}
       <div class="note-box">The current document register is an index. Full document contents, source files and signed IP agreements must be created and stored separately under controlled access.</div>`;
   }
   
   function renderGentek() {
     return `
       <div class="page-intro"><div class="eyebrow">SHELBY PREDATOR / ENTERPRISE INTEGRATION</div><h1>GENTEK Connect</h1><p>Central registry and orchestration layer for the 427 engineering program.</p></div>
       <div class="gentek-hub">
         <div class="gentek-center">GENTEK <small>ENTERPRISE INTEGRATION BUS</small></div>
         <div class="gentek-connections">
           ${["SHELBY PREDATOR","VENOM SILICON FOUNDRY","427 HARDWARE","427 SOFTWARE","FOUNDRY OPERATIONS","IP REGISTRY"].map(x => `<div class="gentek-connection">${x}<span>CONNECTED IN ARCHITECTURE</span></div>`).join("")}
         </div>
       </div>
       ${panel("INTEGRATION REGISTRY", `
         <div class="control-item"><span>Registry model</span><strong>Central</strong></div>
         <div class="control-item"><span>Execution model</span><strong>Hybrid</strong></div>
         <div class="control-item"><span>Deployment platform</span><strong>Cloudflare</strong></div>
         <div class="control-item"><span>Approval policy</span><strong>Human-controlled</strong></div>
         <div class="control-item"><span>Project identifier</span><strong>427-GEN1</strong></div>
       `)}
       <div class="note-box">This is the GENTEK integration design representation. Live APIs, authentication and connected engineering systems have not yet been configured.</div>`;
   }
   
   function renderRoadmap() {
     return `
       <div class="page-intro"><div class="eyebrow">427 / PROGRAM MANAGEMENT</div><h1>Development Roadmap</h1><p>Manage engineering work packages, project tasks and implementation progress.</p></div>
       <div class="metrics-grid">
         ${metric("TOTAL TASKS", state.tasks.length, "Registered work packages", "▥")}
         ${metric("COMPLETED", state.tasks.filter(t => t.status === "Complete").length, "Marked complete", "✓")}
         ${metric("IN PROGRESS", state.tasks.filter(t => t.status === "In Progress").length, "Active tasks", "⌁")}
         ${metric("PLANNED", state.tasks.filter(t => t.status === "Planned").length, "Awaiting execution", "◇")}
       </div>
       ${panel("ENGINEERING TASK REGISTER", `
         <div class="task-list full-task-list">
           ${state.tasks.map(task => `
             <div class="task-row task-edit-row">
               <span class="task-dot ${task.status.toLowerCase().replace(/\s+/g, "-")}"></span>
               <div><strong>${escapeHTML(task.name)}</strong><small>${escapeHTML(task.department)} / TASK-${task.id}</small></div>
               <select data-task-status="${task.id}">
                 ${["Planned","In Progress","Complete","Blocked"].map(s => `<option ${task.status === s ? "selected" : ""}>${s}</option>`).join("")}
               </select>
               <button class="delete-task" data-delete-task="${task.id}" title="Delete task">×</button>
             </div>`).join("")}
         </div>
         <form id="task-form" class="add-task-form">
           <input name="taskName" placeholder="Add engineering task..." required maxlength="120">
           <input name="department" placeholder="Department" required maxlength="40">
           <button type="submit" class="primary-button">+ ADD TASK</button>
         </form>`)}
       <div class="roadmap-stages">
         ${[
           ["01","Architecture definition","Current engineering focus"],
           ["02","Architecture modeling","Performance and memory models"],
           ["03","Foundry feasibility","Process and packaging research"],
           ["04","Software foundation","Compiler, runtime and SDK"],
           ["05","Hardware implementation","RTL and verification"],
           ["06","Prototype manufacturing","Tapeout and silicon"],
           ["07","Product validation","Card bring-up and qualification"]
         ].map(([n,t,d],i) => `<div class="roadmap-item"><div class="roadmap-number">${n}</div><div><h3>${t}</h3><p>${d}</p></div>${badge(i === 0 ? "Active" : "Planned")}</div>`).join("")}
       </div>`;
   }
   
   function renderPage() {
     const renderers = {
       overview: renderOverview,
       architecture: renderArchitecture,
       compute: renderCompute,
       memory: renderMemory,
       hardware: renderHardware,
       software: renderSoftware,
       foundry: renderFoundry,
       verification: renderVerification,
       departments: renderDepartments,
       registry: renderRegistry,
       gentek: renderGentek,
       roadmap: renderRoadmap
     };
     return (renderers[state.active] || renderOverview)();
   }
   
   function render() {
     const app = $("#app");
     if (!app) return;
   
     app.innerHTML = `
       <div class="app-shell">
         <aside class="sidebar">
           <div class="brand-block">
             <div class="brand-emblem">427</div>
             <div><div class="brand-name">SHELBY <span>PREDATOR</span></div><div class="brand-subtitle">ENGINEERING SYSTEMS</div></div>
           </div>
           <div class="division-label"><span></span> VENOM SILICON FOUNDRY</div>
           <nav class="sidebar-nav">${renderSidebar()}</nav>
           <div class="sidebar-bottom">
             <div class="connection-status"><i></i><div><strong>GENTEK ARCHITECTURE</strong><small>Integration framework</small></div></div>
             <div class="sidebar-version">427 ENGINEERING CENTER / V1.0</div>
           </div>
         </aside>
         <main class="main-area">
           ${renderHeader()}
           <div class="content-area">${renderPage()}</div>
           <footer class="app-footer"><span>THE COBRA WAY</span><span>SHELBY PREDATOR © 427 SEMICONDUCTOR</span><span>GEN 1 / ENGINEERING BASELINE</span></footer>
         </main>
       </div>`;
   }
   
   document.addEventListener("click", event => {
     const pageButton = event.target.closest("[data-page]");
     if (pageButton) {
       state.active = pageButton.dataset.page;
       saveState();
       render();
       return;
     }
   
     const subsystemButton = event.target.closest("[data-subsystem]");
     if (subsystemButton) {
       state.selectedSubsystem = subsystemButton.dataset.subsystem;
       saveState();
       render();
       return;
     }
   
     const foundryButton = event.target.closest("[data-foundry]");
     if (foundryButton) {
       state.selectedFoundry = foundryButton.dataset.foundry;
       saveState();
       render();
       return;
     }
   
     const deleteButton = event.target.closest("[data-delete-task]");
     if (deleteButton) {
       const id = Number(deleteButton.dataset.deleteTask);
       state.tasks = state.tasks.filter(t => t.id !== id);
       saveState();
       render();
     }
   });
   
   document.addEventListener("change", event => {
     const taskSelect = event.target.closest("[data-task-status]");
     if (taskSelect) {
       const task = state.tasks.find(t => t.id === Number(taskSelect.dataset.taskStatus));
       if (task) {
         task.status = taskSelect.value;
         saveState();
         render();
       }
     }
   });
   
   document.addEventListener("submit", event => {
     if (event.target.id !== "task-form") return;
     event.preventDefault();
     const form = new FormData(event.target);
     const name = String(form.get("taskName") || "").trim();
     const department = String(form.get("department") || "").trim();
     if (!name || !department) return;
   
     state.tasks.push({
       id: Math.max(0, ...state.tasks.map(t => t.id)) + 1,
       name,
       department,
       status: "Planned"
     });
     saveState();
     render();
   });
   
   render();
   
   /* END 427 ENGINEERING COMMAND CENTER */
   
