export const profileData = {
  name: 'Kaushik Vishwakarma',
  firstName: 'Kaushik',
  role: 'Software Engineer (Machine Learning)',
  company: 'Samsung India Electronics',
  location: 'Noida / Mumbai, India',
  educationShort: 'B.Tech CSE, IIT Mandi (2025)',
  email: 'kaushik.vishwakarma2003@gmail.com',
  phone: '+91-9653698843',
  resumeUrl: '/Portfolio/Kaushik_Vishwakarma_Resume.pdf',
  github: 'https://github.com/Kaushik1216',
  linkedin: 'https://www.linkedin.com/in/kaushik-vishwakarma-103b20223/',
  leetcode: 'https://leetcode.com/u/TheUnkownDev/',
  twitter: 'https://twitter.com/Undefinekaushik',
  roles: [
    'Software Engineer (ML) @ Samsung India',
    'Agentic AI, MCP & SLM Architect',
    'Distributed Systems & On-Device AI',
    '2× GSoC Intern @ The Linux Foundation',
  ],
  bioSummary:
    'IIT Mandi Computer Science graduate building production Agentic AI harnesses, on-device Small Language & Vision-Language models, GNN security systems, and fault-tolerant distributed backends at Samsung India.',
  stats: [
    { label: 'Research Papers', value: '3', detail: 'WACV ’26 • ICON ’26 Oral • ICCVR' },
    { label: 'GSoC Fellowships', value: '2×', detail: 'Linux Foundation ’24 & ’25' },
    { label: 'LeetCode Knight', value: '2089', detail: 'Max Rating • CF Specialist' },
    { label: 'Merged OSS PRs', value: '118+', detail: 'GNOME • Joomla • IIT Mandi' },
  ],
};

export const codeSnippets = [
  {
    id: 'agent',
    label: 'knox_claw_react.py',
    badge: 'Agentic AI',
    lines: [
      'class ReActHarness:',
      '  async def step(self, device, task):',
      '    obs = await device.adb_snapshot()',
      '    plan = await slm.select_and_fill(obs, tools=MCP)',
      '    res = await self.exec_with_guardrails(plan)',
      '    return self.verify_or_learn_skill(res)',
    ],
  },
  {
    id: 'distributed',
    label: 'TaskMeshLeader.java',
    badge: 'Distributed',
    lines: [
      'if (redis.setIfAbsent(LEADER_KEY, nodeId, TTL)) {',
      '  var dag = KahnScheduler.topologicalOrder(jobs);',
      '  kafka.dispatchByCapability(dag.readyNodes());',
      '  heartbeatPool.scheduleWithExponentialBackoff();',
      '}',
    ],
  },
  {
    id: 'systems',
    label: 'scoliosis_agf.py',
    badge: 'PyTorch / CV',
    lines: [
      'F_so = align_gate_fuse(F_silhouette, F_optical_flow)',
      'F_sg = align_gate_fuse(F_silhouette, F_gei_subtract)',
      'logits = stfh_head(concat([F_s, F_o, F_g, F_so, F_sg]))',
      '# WACV 2026: 89.05% Acc | 92.48% Specificity',
    ],
  },
];

export const educationData = [
  {
    institution: 'Indian Institute of Technology (IIT), Mandi',
    degree: 'B.Tech in Computer Science and Engineering',
    score: 'CGPA: 8.30 / 10.00',
    period: 'June 2021 – June 2025',
    location: 'Himachal Pradesh, India',
    highlights: [
      'Published first-author gait & multimodal computer vision research at IEEE/CVF WACV 2026.',
      'Web Development Head for Xpecto’23 (Tech-Fest) and Astrax’23 (Astronomy-Fest).',
    ],
  },
  {
    institution: 'Thakur College of Science and Commerce',
    degree: 'Class 12 — Directorate of Higher Education Maharashtra',
    score: '92.77%',
    period: 'June 2018 – June 2020',
    location: 'Mumbai, India',
    highlights: [
      'Strong foundation in mathematics, physics, and algorithmic problem solving.',
    ],
  },
];

export const achievementsData = [
  {
    title: 'LeetCode Knight Badge',
    metric: '2089 Max Rating',
    detail: 'Top algorithmic problem-solving tier; also Codeforces Specialist (1515).',
    link: 'https://leetcode.com/u/TheUnkownDev/',
  },
  {
    title: 'Yamaha AI Innovate 3.0',
    metric: '2nd Place',
    detail: 'Secured runner-up position at Yamaha’s national AI innovation hackathon.',
  },
  {
    title: 'Open Source Contributions',
    metric: '118+ Merged PRs',
    detail: 'Sustained contributions across GNOME, OpenPrinting, Joomla, and campus orgs.',
    link: 'https://github.com/Kaushik1216',
  },
  {
    title: 'Web Dev Head — IIT Mandi',
    metric: 'Xpecto’23 & Astrax’23',
    detail: 'Led engineering teams building full-stack portals with OAuth and payments.',
  },
];

export const experienceData = [
  {
    id: 'samsung',
    company: 'Samsung India Electronics Limited',
    role: 'Software Engineer (Machine Learning)',
    period: 'June 2025 – Present',
    location: 'Noida, India',
    badge: 'Current Role',
    accent: '#5eead4',
    summary:
      'Building agentic AI harnesses, evaluation platforms, on-device GNN/VLM/OCR models, and large-scale distributed Android orchestration systems.',
    tags: ['Agentic AI', 'SLM / VLM', 'MCP', 'PyTorch', 'GNN', 'Java / Kafka', 'AWS', 'Android'],
    highlights: [
      {
        title: 'Knox Claw ReAct Harness',
        detail:
          'Architected the core ReAct loop enabling autonomous device workflows, troubleshooting, reusable skill generation, preference memory, subagent orchestration, UI automation, and scheduled execution.',
      },
      {
        title: 'AI Agent Evaluation Platform',
        detail:
          'Built a full-stack React + FastAPI + ADB session platform with DeepEval & LLM-as-Judge to benchmark task completion, tool correctness, step efficiency, hallucination, guardrails, and pass@k / pass^k.',
      },
      {
        title: 'Zero-Trust On-Device GNN Malware Detector',
        detail:
          'Engineered framework-level behavioral telemetry & a Graph Neural Network over 10K+ graphs (migrated to lightweight SQLite storage), achieving 94.5% F1-score with 50–80ms on-device inference.',
      },
      {
        title: 'Multimodal VLM NER & YOLO11 OCR',
        detail:
          'Fine-tuned SmolVLM-250M (91.2% Field F1) for multilingual extraction across receipts & nutrition labels, plus YOLO11 + EasyOCR (94.31% exact-match) for VINs & seven-segment displays.',
      },
      {
        title: 'CodeRAG++ & Knowledge Graph MCP',
        detail:
          'Combined ChromaDB vector embeddings, Neo4j call-graph relations, tree-sitter parsing, and LSP symbol resolution via FastAPI + MCP so AI coding assistants navigate massive repos.',
      },
      {
        title: '100+ Device Orchestration & AWS Log Sync',
        detail:
          'Designed Kafka + WebSocket device test orchestration across 100+ Android devices and an AWS Spring Boot + S3 pre-signed URL + DynamoDB + SQS distributed log aggregation pipeline.',
      },
    ],
  },
  {
    id: 'gsoc',
    company: 'Google Summer of Code ’24 & ’25 (The Linux Foundation)',
    role: 'Software Development Engineer Intern — OpenPrinting / GNOME',
    period: 'May 2024 – Nov 2025',
    location: 'Remote (Open Source)',
    badge: '2× GSoC Fellow',
    accent: '#38bdf8',
    summary:
      'Two-time GSoC contributor modernizing Linux printing infrastructure inside GNOME Control Center ahead of CUPS 3.x.',
    tags: ['C', 'Linux', 'GNOME', 'GTK', 'IPP', 'DNS-SD', 'CUPS 3.x'],
    highlights: [
      {
        title: 'Printer Application & IPP Support',
        detail:
          'Developed native Printer Application + IPP printer discovery and configuration inside GNOME Control Center using system DNS-SD records.',
      },
      {
        title: 'CUPS 3.x Migration Compatibility',
        detail:
          'Implemented automatic IPP printer setup and debugged low-level system traces and performance bottlenecks in C/Linux.',
      },
    ],
  },
  {
    id: 'yamaha',
    company: 'Yamaha Motor Solutions India',
    role: 'Machine Learning Intern',
    period: 'July 2024 – Aug 2024',
    location: 'Faridabad, India',
    badge: 'Computer Vision',
    accent: '#a78bfa',
    summary:
      'Researched and engineered lightweight CNN + Vision Transformer ensembles for resource-constrained agricultural disease detection.',
    tags: ['PyTorch', 'Computer Vision', 'ResNeXt50', 'TinyViT', 'EfficientNet-B5', 'K-Fold CV'],
    highlights: [
      {
        title: 'SOTA Lightweight Ensemble',
        detail:
          'Combined ResNeXt50, EfficientNet-B5, and TinyViT with brute-force weight optimization, achieving 90.35% recall and 0.9023 F1-score.',
      },
      {
        title: 'Multi-Crop & K-Fold Generalization',
        detail:
          'Applied 5-fold cross-validation and 5-crop test-time evaluation to capture peripheral foliar symptoms without dropping edge resolution.',
      },
    ],
  },
  {
    id: 'joomla',
    company: 'Open Source Promotion Plan ’23 (Joomla!)',
    role: 'Software Development Engineer Intern',
    period: 'July 2023 – Oct 2023',
    location: 'Remote (Open Source)',
    badge: 'OSPP ’23',
    accent: '#fbbf24',
    summary:
      'Engineered an extensible Joomla migration component enabling one-click site transitions from WordPress and Drupal.',
    tags: ['PHP', 'Joomla Framework', 'MySQL', 'System Design', 'FTP / HTTP'],
    highlights: [
      {
        title: 'Database & Schema Mapping',
        detail:
          'Designed an extensible outer shell and automated SQL schema mapping between WordPress/Drupal and Joomla tables.',
      },
      {
        title: 'Multi-Protocol Media Transfer',
        detail:
          'Implemented HTTP, File System, and FTP media migration pipelines to cut manual migration time and cost.',
      },
    ],
  },
];

export const skillCategories = [
  {
    title: 'AI, ML & Agentic Systems',
    iconKey: 'brain',
    color: '#5eead4',
    skills: [
      'PyTorch',
      'AI Agents & ReAct',
      'Model Context Protocol (MCP)',
      'SLM / VLM Fine-Tuning (SFT)',
      'Agent Evaluation (DeepEval)',
      'RAG & Knowledge Graphs',
      'On-Device ML (ONNX / TFLite)',
      'Graph Neural Networks (GNN)',
      'Computer Vision (YOLO / OpenCV)',
    ],
  },
  {
    title: 'Backend & Distributed Systems',
    iconKey: 'server',
    color: '#38bdf8',
    skills: [
      'Java & Spring Boot',
      'Python & FastAPI',
      'Apache Kafka',
      'Redis (SETNX HA)',
      'AWS (S3, DynamoDB, SQS)',
      'Event-Driven Architecture',
      'WebSockets & REST APIs',
      'DAG Scheduling (Kahn / BFS)',
      'Node.js & Express',
    ],
  },
  {
    title: 'Systems, Linux & Mobile',
    iconKey: 'cpu',
    color: '#a78bfa',
    skills: [
      'C & C++',
      'Android (ADB, Logcat, SDK)',
      'Android Framework Telemetry',
      'Linux & GNOME / GTK',
      'CUPS 3.x & IPP / DNS-SD',
      'Shell Scripting (Bash)',
      'Multithreading & IPC',
      'Docker & Microservices',
    ],
  },
  {
    title: 'Data, Search & Frontend',
    iconKey: 'layers',
    color: '#f472b6',
    skills: [
      'React 19 & Framer Motion',
      'JavaScript & TypeScript',
      'Neo4j Graph DB',
      'ChromaDB Vector Store',
      'SQL, SQLite & PostgreSQL',
      'MongoDB',
      'LSP & Tree-Sitter Parsing',
      'Git & GitHub Actions',
    ],
  },
];

export const publicationsData = [
  {
    id: 'icon-2026',
    title:
      'Select-and-Fill: A Two-Stage Tool Calling Framework for On-Device Small Language Models',
    authors: 'Kaushik Vishwakarma',
    venue: '22nd International Conference on Natural Language Processing (ICON 2026)',
    shortVenue: 'ICON 2026',
    status: 'Oral Presentation • Camera-Ready',
    year: '2026',
    domain: 'On-Device SLMs & Tool Calling',
    metrics: [
      { label: 'Presentation', value: 'Oral' },
      { label: 'Target', value: 'On-Device SLM' },
      { label: 'Pipeline', value: '2-Stage' },
    ],
    summary:
      'Proposes a decomposed two-stage tool-calling architecture tailored for resource-constrained Small Language Models (SLMs). By separating coarse-grained tool selection from schema-constrained argument filling, the framework reduces hallucinated parameters and enables reliable agentic execution directly on edge devices.',
    contributions: [
      'Decouples tool routing (Select) from structured JSON parameter synthesis (Fill) to lower cognitive load on compact SLMs.',
      'Designed specifically for latency- and memory-bounded on-device inference without relying on cloud frontier models.',
      'Accepted for Oral Presentation (Camera-Ready) at ICON 2026.',
    ],
    bibtex: `@inproceedings{vishwakarma2026selectandfill,
  title={Select-and-Fill: A Two-Stage Tool Calling Framework for On-Device Small Language Models},
  author={Vishwakarma, Kaushik},
  booktitle={Proceedings of the 22nd International Conference on Natural Language Processing (ICON)},
  year={2026}
}`,
  },
  {
    id: 'wacv-2026',
    title:
      'ScoliGaitX: A Deep Multi-Modal Fusion Network for Scoliosis Assessment via Gait Video Analysis',
    authors: 'Kaushik Vishwakarma, Aditya Nigam',
    venue: 'IEEE/CVF Winter Conference on Applications of Computer Vision (WACV 2026)',
    shortVenue: 'IEEE/CVF WACV 2026',
    status: 'Published • Proceedings',
    year: '2026',
    domain: 'Medical Computer Vision & Gait',
    codeUrl: 'https://github.com/Kaushik1216/GaitRecogination-ODE',
    metrics: [
      { label: 'Accuracy', value: '89.05%' },
      { label: 'Specificity', value: '92.48%' },
      { label: 'vs. ScolNet-MT', value: '+7.05%' },
    ],
    summary:
      'A non-invasive, radiation-free deep multi-modal fusion network that assesses Adolescent Idiopathic Scoliosis (AIS) from gait video sequences. Integrates structural silhouettes, dense optical flow, and GEI-Subtract temporal residual sequences through a novel Align Gate Fusion (AGF) module.',
    contributions: [
      'Introduced GEI-Subtract (frame-wise deviation from Gait Energy Image) to amplify subtle trunk and pelvic asymmetries.',
      'Proposed the lightweight Align Gate Fusion (AGF) module combining 3D-CNN alignment and adaptive global modality gating.',
      'Achieved 89.05% accuracy and 92.48% specificity (+15.98% specificity gain over ScolNet-MT) on Scoliosis1K, retaining 81.02% accuracy even under extreme 1:1:16 class imbalance.',
    ],
    bibtex: `@inproceedings{vishwakarma2026scoligaitx,
  title={ScoliGaitX: A Deep Multi-Modal Fusion Network for Scoliosis Assessment via Gait Video Analysis},
  author={Vishwakarma, Kaushik and Nigam, Aditya},
  booktitle={Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)},
  pages={2404--2413},
  year={2026}
}`,
  },
  {
    id: 'iccvr-cassava',
    title:
      'Automatic Early Classification of Cassava Leaf Disease with Ensemble of Lightweight Models',
    authors:
      'Kaushik Vishwakarma, Udaybhan Rathore, Rupesh Kumar, Amit Shakya, Shruti Phutke, Chetan Gupta, Lalit Sharma',
    venue: '5th International Conference on Computer Vision and Robotics (ICCVR)',
    shortVenue: '5th ICCVR',
    status: 'Published • Yamaha Research',
    year: '2024',
    domain: 'Lightweight Edge Vision',
    metrics: [
      { label: 'Overall Recall', value: '90.35%' },
      { label: 'F1-Score', value: '0.9023' },
      { label: 'Backbones', value: 'CNN + ViT' },
    ],
    summary:
      'Evaluates compact CNN and Vision Transformer architectures for mobile agricultural diagnostics on the 21,397-image Cassava Leaf Disease dataset. Combines ResNeXt50 (23M), EfficientNet-B5 (31M), and TinyViT (20.6M) via brute-force optimal weight search and 5-crop test-time inference.',
    contributions: [
      'Bridged local inductive bias (ResNeXt50, EfficientNet-B5) with global attention (TinyViT) under mobile parameter budgets.',
      'Replaced destructive center-cropping with 5-crop spatial coverage to prevent missing peripheral foliar lesions.',
      'Outperformed prior SOTA baselines with 90.35% recall and 90.19% overall precision across 5-fold cross-validation.',
    ],
    bibtex: `@inproceedings{vishwakarma2024cassava,
  title={Automatic Early Classification of Cassava Leaf Disease with Ensemble of Lightweight Models},
  author={Vishwakarma, Kaushik and Rathore, Udaybhan and Kumar, Rupesh and Shakya, Amit and Phutke, Shruti and Gupta, Chetan and Sharma, Lalit},
  booktitle={5th International Conference on Computer Vision and Robotics (ICCVR)},
  year={2024}
}`,
  },
];

export const projectsData = [
  {
    id: 'knox-claw',
    name: 'KnoxClaw ReAct Harness & Agent Eval Platform',
    category: 'AI & Agents',
    year: '2025 – 2026',
    organization: 'Samsung India R&D',
    featured: true,
    diagramType: 'agent',
    metricBadge: 'LLM-as-Judge • ADB Orchestration',
    shortDesc:
      'Core ReAct agentic harness with reusable skill generation, subagent orchestration, and a full-stack DeepEval evaluation platform.',
    fullDesc:
      'Architected the core ReAct Harness loop powering Knox Claw’s on-device agentic automation—supporting multi-step device workflows, troubleshooting, user preference retention, UI automation, and scheduled execution. Paired it with a full-stack React + FastAPI evaluation web app connected to Android devices via USB/ADB to run session-isolated test suites and score traces with DeepEval LLM-as-Judge across task completion, tool correctness, step efficiency, hallucination, guardrails, pass@k, and pass^k.',
    tech: ['Python', 'ReAct Agents', 'MCP', 'DeepEval', 'FastAPI', 'React', 'ADB', 'LLM-as-Judge'],
    highlights: [
      'Session-isolated ADB trace collector capturing system prompts, tool invocations, skills, and device logs.',
      'Component-level scoring: tool execution, planning, skill adherence, turn relevancy, and safety guardrails.',
    ],
  },
  {
    id: 'coderag-kg',
    name: 'CodeRAG++ & Knowledge Graph MCP Server',
    category: 'AI & Agents',
    year: '2025 – 2026',
    organization: 'Samsung India R&D',
    featured: true,
    diagramType: 'graph',
    metricBadge: 'ChromaDB + Neo4j + LSP',
    shortDesc:
      'Hybrid semantic + structural code intelligence engine exposing massive repository context to AI coding assistants via MCP.',
    fullDesc:
      'Solved context blindness in VS Code AI coding agents (Cline / Gauss) on large repositories by building a dual-store Code RAG backend. Language parsers extract class/function chunks while an LSP server resolves cross-file definitions and call graphs. Semantic embeddings (CodeBERT / SLLM) live in ChromaDB while class-contains-function and function-calls-function edges live in Neo4j, merged and reranked behind a FastAPI + MCP search endpoint.',
    tech: ['Python', 'ChromaDB', 'Neo4j', 'LSP Server', 'FastAPI', 'MCP', 'CodeBERT', 'Reranking'],
    highlights: [
      'Dual retrieval: vector similarity over code & natural-language descriptions + multi-hop Neo4j call-graph expansion.',
      'Transparently integrated into agentic coding workflows via Model Context Protocol.',
    ],
  },
  {
    id: 'taskmesh',
    name: 'TaskMesh — Distributed Job Scheduler with MCP',
    category: 'Distributed Systems',
    year: '2026',
    organization: 'Personal Flagship',
    featured: true,
    diagramType: 'distributed',
    metricBadge: 'Kafka • Redis HA • Kahn DAG',
    shortDesc:
      'Fault-tolerant, event-driven distributed job scheduler allowing AI agents and REST clients to construct and monitor DAG pipelines.',
    fullDesc:
      'Architected an event-driven job scheduling platform using Spring Boot, Kafka, PostgreSQL, and Spring AI MCP. AI agents (Claude, Cursor, Antigravity) interact with the cluster via JSON-Schema-backed MCP tools to schedule complex DAG pipelines. Features capability-based worker routing, Active-Standby HA via Redis SETNX leader election, Kahn’s topological DAG execution, BFS failure cascading, Redis heartbeats, API idempotency, and semaphore-controlled exponential backoff retries.',
    tech: ['Java', 'Spring Boot', 'Apache Kafka', 'Redis', 'PostgreSQL', 'Spring AI MCP', 'Docker'],
    github: 'https://github.com/Kaushik1216/TaskMesh-Distributed-Job-Scheduling-Platform-MCP-Support-',
    highlights: [
      'Prevents split-brain scheduling with Redis SETNX leader election and worker lease heartbeats.',
      'Bridges asynchronous multi-turn LLM reasoning loops with long-running backend cluster execution.',
    ],
  },
  {
    id: 'zero-trust-gnn',
    name: 'Zero-Trust On-Device GNN Malware Detector',
    category: 'AI & Agents',
    year: '2025 – 2026',
    organization: 'Samsung India R&D',
    featured: true,
    diagramType: 'security',
    metricBadge: '94.5% F1 • 50–80ms Inference',
    shortDesc:
      'Framework-instrumented behavioral graph dataset and on-device Graph Neural Network detecting zero-day Android threats.',
    fullDesc:
      'Built an on-device zero-trust malware detection pipeline inside the Android Knox framework to detect zero-day exploits using legitimate permissions. Instrumented signals such as background camera access, runtime permission edits, accessibility abuse, and screenshot attempts; modeled app-permission-resource interactions as relational subgraphs; migrated storage from heavy RDFox to ultra-lightweight SQLite; and deployed a PyTorch/ONNX/TFLite GNN achieving 94.5% F1-score at 50–80ms latency.',
    tech: ['PyTorch', 'GNN', 'ONNX / TFLite', 'Android Framework', 'SQLite', 'Security'],
    highlights: [
      'Analyzed 10K+ behavioral interaction graphs capturing package, permission, and foreground/background context.',
      'Eliminated 20MB+ graph-DB overhead by reconstructing runtime subgraphs directly from SQLite tables.',
    ],
  },
  {
    id: 'jobhunter-agent',
    name: 'JobHunterAgent — Autonomous AI Job Intelligence',
    category: 'AI & Agents',
    year: '2026',
    organization: 'Personal Flagship',
    featured: true,
    diagramType: 'pipeline',
    metricBadge: 'Local SLM • MCP • SQLite WAL',
    shortDesc:
      'Autonomous multi-portal job discovery agent using local SLMs, MCP tools, and typed JSON profile matching.',
    fullDesc:
      'Engineered an extensible job intelligence pipeline in Python & FastAPI that crawls LinkedIn, Indeed, Naukri, Glassdoor, Wellfound, and ATS portals (Greenhouse, Lever, Ashby) through a unified JobPortal abstraction. Uses local SLMs (LM Studio / Ollama) for structured JSON extraction and resume-to-JD scoring, stores deduplicated listings in SQLite (WAL mode), exposes search tools via an MCP server, and provides an interactive Streamlit dashboard.',
    tech: ['Python', 'FastAPI', 'Local SLM', 'MCP Server', 'SQLite WAL', 'Streamlit', 'Prompt Eng'],
    github: 'https://github.com/Kaushik1216/JobHunterAgent',
    highlights: [
      'Typed JSON matching reports identifying exact skill alignment, technical gaps, and improvement actions.',
      'Runs 100% locally with Ollama / LM Studio and integrates directly with MCP-capable AI clients.',
    ],
  },
  {
    id: 'scoligaitx',
    name: 'ScoliGaitX — Multi-Modal Scoliosis Gait Network',
    category: 'Computer Vision',
    year: '2025 – 2026',
    organization: 'IEEE/CVF WACV 2026',
    featured: true,
    diagramType: 'vision',
    metricBadge: '89.05% Acc • 92.48% Spec',
    shortDesc:
      'Radiation-free scoliosis classification from gait videos fusing Silhouettes, Optical Flow, and GEI-Subtract with Align Gate Fusion.',
    fullDesc:
      'Implemented in PyTorch on the Scoliosis1K dataset (1,493 gait sequences, 447K+ frames). Processes three complementary modalities through 3D-CNN Feature Extract Streams and fuses them via a learnable Align Gate Fusion (AGF) module with Generalized Mean Horizontal Pyramid Pooling and combined Triplet + inverse-weighted Cross-Entropy loss.',
    tech: ['PyTorch', '3D-CNN', 'Optical Flow', 'GEI-Subtract', 'Triplet Loss', 'Computer Vision'],
    github: 'https://github.com/Kaushik1216/GaitRecogination-ODE',
    highlights: [
      'Outperformed prior SOTA (ScolNet-MT) by +7.05% accuracy and +15.98% specificity.',
      'Maintained 81.02% accuracy at extreme 1:1:16 clinical imbalance where baselines collapsed below 50%.',
    ],
  },
  {
    id: 'knoxcapture-vlm',
    name: 'KnoxCapture On-Device VLM NER & OCR Pipeline',
    category: 'Computer Vision',
    year: '2025 – 2026',
    organization: 'Samsung India R&D',
    featured: false,
    diagramType: 'vision',
    metricBadge: '94.31% Exact Match • 91.2% F1',
    shortDesc:
      'On-device YOLO11 + EasyOCR pipeline for VIN/7-segment displays and fine-tuned SmolVLM-250M for multilingual receipts & labels.',
    fullDesc:
      'Built two complementary on-device document intelligence pipelines: (1) YOLO11 detection + fine-tuned EasyOCR across 20K augmented VIN images (95.0% exact match, 0.82 IoU) and 10K seven-segment display images (92.93% exact match, 0.77 IoU), averaging 94.31% end-to-end exact-match accuracy; (2) Supervised fine-tuning of SmolVLM-250M exported to ONNX/TFLite for multilingual JSON extraction from receipts, product labels, and nutrition facts (91.2% Field F1).',
    tech: ['YOLO11', 'EasyOCR', 'SmolVLM-250M', 'SFT', 'ONNX / TFLite', 'Python'],
    highlights: [
      'Evaluated strictly with exact-match string fidelity, ANLS, and structured JSON tree accuracy.',
      'Optimized for low-footprint mobile execution without cloud roundtrips.',
    ],
  },
  {
    id: 'aws-device-platform',
    name: 'Distributed Android Fleet Log Sync & Test Runner',
    category: 'Distributed Systems',
    year: '2025 – 2026',
    organization: 'Samsung India R&D',
    featured: false,
    diagramType: 'distributed',
    metricBadge: '100+ Devices • AWS S3 / SQS',
    shortDesc:
      'Cloud-backed batch log aggregation (Spring Boot, S3 pre-signed URLs, DynamoDB, SQS) and Kafka + WebSocket device test farm.',
    fullDesc:
      'Engineered an AWS log aggregation backend where managed Android fleets upload compressed diagnostic batches directly via short-lived S3 pre-signed URLs, while Spring Boot manages auth, policy sync checks, DynamoDB state metadata, and SQS asynchronous parsing workers with idempotency and jittered backoff. Also built a Kafka + persistent WebSocket task orchestrator executing automated AI-agent tests across 100+ devices.',
    tech: ['Java', 'Spring Boot', 'AWS S3', 'DynamoDB', 'SQS', 'Kafka', 'WebSockets'],
    highlights: [
      'Decoupled payload ingestion from downstream parsing to absorb fleet-wide reconnect bursts.',
      'Idempotent state transitions handle offline devices, expired URLs, and duplicate queue deliveries.',
    ],
  },
  {
    id: 'vinenet',
    name: 'VineNet — Real-Time Vineyard Grape Segmentation',
    category: 'Computer Vision',
    year: '2024',
    organization: 'Computer Vision Project',
    featured: false,
    diagramType: 'vision',
    metricBadge: '60.5 IoU • YOLOv8 + Streamlit',
    shortDesc:
      'YOLOv8 instance segmentation model and interactive Streamlit web app for real-time vineyard grape detection and segmentation.',
    fullDesc:
      'Trained a YOLOv8-based segmentation pipeline tailored for dense vineyard foliage using targeted image augmentation to improve robustness under varying lighting and occlusion, achieving 60.5 IoU on the held-out test set. Deployed in an interactive Streamlit application supporting instant mask overlays from uploaded imagery.',
    tech: ['Python', 'YOLOv8', 'OpenCV', 'Streamlit', 'Deep Learning'],
    github: 'https://github.com/Kaushik1216/VineNet',
    highlights: [
      'Achieved 60.5 IoU on unseen vineyard test imagery with heavy augmentation regularization.',
    ],
  },
  {
    id: 'gnome-printing',
    name: 'GNOME Control Center IPP & Printer Apps (GSoC)',
    category: 'Full-Stack & Open Source',
    year: '2024 – 2025',
    organization: 'The Linux Foundation / GNOME',
    featured: false,
    diagramType: 'systems',
    metricBadge: '2× GSoC • C / GTK / CUPS 3.x',
    shortDesc:
      'Native Printer Application + IPP printer discovery via DNS-SD records in GNOME Control Center for CUPS 3.x.',
    fullDesc:
      'Implemented automatic IPP printer discovery and Printer Application support inside GNOME Control Center during Google Summer of Code 2024 and 2025. Built clean, maintainable C/GTK code interacting with system DNS-SD records and resolved functional and performance regressions across CUPS 3.x migration.',
    tech: ['C', 'GTK', 'GLib', 'Linux', 'DNS-SD', 'IPP', 'CUPS 3.x'],
    highlights: [
      'Modernized GNOME desktop printer setup ahead of driverless CUPS 3.x architecture.',
    ],
  },
  {
    id: 'migrate-joomla',
    name: 'Migrate To Joomla (OSPP ’23)',
    category: 'Full-Stack & Open Source',
    year: '2023',
    organization: 'Joomla! / OSPP',
    featured: false,
    image: '/Portfolio/images/migratetojoomla.png',
    metricBadge: 'One-Click DB + Media Migration',
    shortDesc:
      'Extensible Joomla migration extension transferring databases and media (HTTP, FTP, File System) from WordPress & Drupal.',
    fullDesc:
      'Created an extensible Joomla conversion component during Open Source Promotion Plan 2023. Mapped WordPress/Drupal SQL schemas into native Joomla tables and implemented HTTP, local File System, and FTP media transfer pipelines.',
    tech: ['Joomla Framework', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    github: 'https://github.com/Kaushik1216/soc23_joomla-converter',
    highlights: [
      'Modular converter shell designed to plug in additional CMS sources beyond WordPress.',
    ],
  },
  {
    id: 'xpecto-23',
    name: 'Xpecto’23 — IIT Mandi TechFest Platform',
    category: 'Full-Stack & Open Source',
    year: '2023',
    organization: 'IIT Mandi (Web Dev Head)',
    featured: false,
    image: '/Portfolio/images/xpecto.png',
    metricBadge: 'MERN • Google OAuth • Razorpay',
    shortDesc:
      'Full-stack fest platform serving event registrations, team workflows, Google OAuth, and Razorpay payments.',
    fullDesc:
      'Led web development for IIT Mandi’s annual tech fest Xpecto’23. Built RESTful Express/Node services, MongoDB schemas for users, teams, events, and sponsors, Google OAuth sign-in, and Razorpay checkout integration.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Google OAuth', 'Razorpay'],
    github: 'https://github.com/Kaushik1216/Xpecto-IIT-MANDI',
    highlights: [
      'Handled team creation, invite/join flows, and event checkout end-to-end.',
    ],
  },
  {
    id: 'astrax-23',
    name: 'Astrax’23 — Astronomy Fest Portal',
    category: 'Full-Stack & Open Source',
    year: '2023',
    organization: 'IIT Mandi (Web Dev Head)',
    featured: false,
    image: '/Portfolio/images/astrax.png',
    metricBadge: 'Django • REST APIs',
    shortDesc:
      'Official inter-college astronomy festival site for IIT Mandi with event and sponsor management APIs.',
    fullDesc:
      'Directed frontend development and built Django + SQLite APIs for events and sponsors for IIT Mandi’s annual astronomy fest.',
    tech: ['Django', 'Python', 'SQLite', 'JavaScript', 'Bootstrap'],
    github: 'https://github.com/Kaushik1216/astrax.in',
    highlights: [],
  },
  {
    id: 'driver-drowsiness',
    name: 'Driver Drowsiness Detection',
    category: 'Computer Vision',
    year: '2023',
    organization: 'Academic / Self Project',
    featured: false,
    image: '/Portfolio/images/dd.png',
    metricBadge: 'YOLO • Flask • OpenCV',
    shortDesc:
      'Real-time computer vision safety app detecting driver fatigue from video streams and triggering audible alerts.',
    fullDesc:
      'Fine-tuned a custom-labeled YOLO model with OpenCV and Flask to monitor eye/head fatigue cues in real time and sound an immediate wake-up alarm.',
    tech: ['Python', 'YOLO', 'OpenCV', 'Flask'],
    github: 'https://github.com/Kaushik1216/Automatic_Alarm_for_Driver_Drowsiness_Detection',
    highlights: [],
  },
  {
    id: 'credit-mgmt',
    name: 'Credit Management System',
    category: 'Full-Stack & Open Source',
    year: '2023',
    organization: 'IIT Mandi Tooling',
    featured: false,
    image: '/Portfolio/images/cms.png',
    metricBadge: 'MERN • Email OTP Auth',
    shortDesc:
      'MERN academic credit tracker validating semester degree constraints with OTP-verified password updates.',
    fullDesc:
      'Built a full-stack semester credit planner for IIT Mandi students featuring rule-based course/credit validation alerts and email OTP account security.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Ant Design'],
    github: 'https://github.com/Kaushik1216/credit-managment-system',
    highlights: [],
  },
];
