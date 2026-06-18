export interface Project {
  id: string;
  name: string;
  subtitle: string;
  type: 'SYSTEMS' | 'AI PLATFORM' | 'GAME' | 'RESEARCH' | 'AGENTIC AI' | 'AI ASSISTANT';
  year: string;
  status?: string;
  description: string;
  problemSolved: string;
  features: string[];
  stack: string[];
  accentColor: string;
  githubUrl?: string;
  liveUrl?: string;
  technicalDepth?: string;
  pipeline?: string[];
  visualMockup?: unknown; // Used by component renderer
}

export const projectsData: Project[] = [
  {
    id: 'pylite-compiler',
    name: 'PyLite-C Compiler',
    subtitle: 'C-Python Mini Compiler',
    type: 'SYSTEMS',
    year: '2025',
    status: 'Flagship System',
    description: 'A minimal compiler/interpreter-style language system built in C for a Python-like subset. It supports arrays, strings, arithmetic operations, logical operations, comparison operations, tokenization, parsing, syntax validation, and detailed diagnostics.',
    problemSolved: 'Deeply understood language compiler pipelines by engineering lexers, parsing loops, symbol tables, and diagnostics from scratch in native C instead of high-level tools.',
    features: [
      'Lexer / Tokenizer built in pure C',
      'Python-like syntax parsing subset',
      'Arrays & multi-line string support',
      'Diagnostics reporting with exact line and column numbers',
      'Safe character handling and unterminated string check'
    ],
    stack: ['C', 'Compiler Design', 'Lexical Analysis', 'Parsing', 'Systems Programming'],
    accentColor: 'blue',
    githubUrl: 'https://github.com/Viz-07',
    technicalDepth: 'Compiler pipeline reads source characters -> tokenizes them -> maps AST nodes -> performs semantic checks -> outputs diagnostic errors.'
  },
  {
    id: 'inferen-geo',
    name: 'INferen',
    subtitle: 'AI Visibility & GEO Audit Platform',
    type: 'AI PLATFORM',
    year: '2025',
    status: 'Live API',
    description: 'A synchronous Generative Engine Optimization (GEO) auditor analyzing brand visibility across generative search engines. It crawls owned sites, profiles entities, generates test queries, collects SERP signals, chunks content semantically, and returns custom scoring maps.',
    problemSolved: 'Created a way for brands to quantify and evaluate how search algorithms and LLM crawlers represent their corporate entities and products across the web.',
    features: [
      'Concurrent SiteCrawler & Entity Profiler',
      'Algorithmic QueryGenerator matching user intents',
      'SerpCollector tracking LLM citations & links',
      'SemanticChunker + ScoringEngine analytics',
      'Automated Markdown report generator'
    ],
    stack: ['Python', 'FastAPI', 'Crawling', 'SERP Analysis', 'NLP', 'Scoring Systems'],
    accentColor: 'violet',
    githubUrl: 'https://github.com/Viz-07',
    pipeline: [
      'AuditRequest',
      'SiteCrawler',
      'EntityProfiler',
      'QueryGenerator',
      'SerpCollector',
      'SemanticChunker',
      'ScoringEngine',
      'RecommendationEngine',
      'ReportGenerator'
    ]
  },
  {
    id: 'picman-arcade',
    name: 'Picman',
    subtitle: 'Arcade Pacman Recreation',
    type: 'GAME',
    year: '2024',
    status: 'Live Game',
    description: 'A Pac-Man-inspired browser arcade game featuring full tile-map boards, ghosts with individual chase behaviors (Pinky, Inky, Clyde), teleporting wormholes, blink state transitions, and responsive sprite controls.',
    problemSolved: 'Engineered smooth game loops, grid collision detection, state machines for ghost target logic, and pixel-art HUDs on HTML5 Canvas.',
    features: [
      'Tile map coordinate system',
      'Ghost enemies with individual target logics',
      'Teleporting wormhole border nodes',
      'Pixel heart indicator HUD & Coin Insert screen',
      'Audio controller with mute settings'
    ],
    stack: ['JavaScript', 'HTML Canvas', 'CSS', 'Game Loops', 'Collision Detection'],
    accentColor: 'arcade',
    githubUrl: 'https://github.com/Viz-07',
    liveUrl: 'https://viz-07.github.io/picman_game/'
  },
  {
    id: 'dots-boxes',
    name: 'Dots & Boxes',
    subtitle: 'Classic strategy board game',
    type: 'GAME',
    year: '2024',
    status: 'Playground',
    description: 'An interactive browser implementation of the classic Dots and Boxes strategy game inspired by gametable.org. Includes grid node tracking, box claiming algorithms, and turn-taking loops.',
    problemSolved: 'Designed visual grid board rendering, clean player turn transitions, and automatic closed-loop box claiming logic.',
    features: [
      'Interactive grid hover detection',
      'Turn transitions & closed box validator',
      'Animated lines and filled box transitions',
      'Score tracking indicators'
    ],
    stack: ['JavaScript', 'HTML Canvas', 'CSS', 'Game Logic'],
    accentColor: 'blue',
    githubUrl: 'https://github.com/Viz-07',
    liveUrl: 'https://gametable.org/games/dots-and-boxes/'
  },
  {
    id: 'kolam-recreation',
    name: 'Kolam Recreation System',
    subtitle: 'AI classification & digital recreation',
    type: 'RESEARCH',
    year: '2025',
    status: 'Ongoing Research',
    description: 'Research project exploring Indian Kolam/Rangoli design recreation. Integrates CNN + Vision Transformer (ViT) classification models and utilizes CycleGANs and ControlNet for loop-based pattern synthesis.',
    problemSolved: 'Formalized classification and digital vector recreation of traditional hand-drawn cultural designs by using AI contour structures.',
    features: [
      'CNN + ViT hybrid classification pipelines',
      'ControlNet edge guidance for traditional shapes',
      'CycleGAN loops for continuous loop kolams',
      'Automated digital vector sorting and dataset curation'
    ],
    stack: ['Python', 'PyTorch', 'Computer Vision', 'CNN', 'ViT', 'GANs', 'ControlNet'],
    accentColor: 'amber'
  },
  {
    id: 'healthbridge-ai',
    name: 'HealthBridge AI',
    subtitle: 'RAG symptom checker prototype',
    type: 'AI ASSISTANT',
    year: '2024',
    status: 'Completed Prototype',
    description: 'A conversational medical helper separating conversational smalltalk from medical questions. Leverages retrieval-augmented generation (RAG) over symptom-disease databases to answer queries without giving direct diagnoses.',
    problemSolved: 'Prevented hallucinations by implementing classification guards to verify conversational intent before triggering semantic vector lookups.',
    features: [
      'Smalltalk vs medical intent classification',
      'Chroma/FAISS semantic search pipelines',
      'SQLite conversational logs & chat context retention',
      'Groq & Ollama LLM integration'
    ],
    stack: ['Python', 'Flask', 'RAG', 'Chroma/FAISS', 'Groq', 'Ollama', 'SQLite'],
    accentColor: 'emerald'
  },
  {
    id: 'agentic-loan-system',
    name: 'Agentic Loan Origination',
    subtitle: 'Multi-Agent NBFC Workflow',
    type: 'AGENTIC AI',
    year: '2025',
    status: 'Proof of Concept',
    description: 'Multi-agent system handling BFSI lending workflows. Uses a Master Agent orchestrating worker sub-agents (Sales, Credit Bureau, Document Upload, Verification, E-signing, and Sanction Letter creation).',
    problemSolved: 'Automated complex, multi-step loan pipelines with branching state conditions using LangGraph workflow orchestration.',
    features: [
      'LangGraph state orchestration',
      'Bureau credit score scoring checks',
      'Automated sanction document creation',
      'Verification check callbacks'
    ],
    stack: ['LangGraph', 'Python', 'APIs', 'Agentic AI', 'Workflow Automation'],
    accentColor: 'violet'
  }
];
