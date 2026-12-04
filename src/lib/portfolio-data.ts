export const PROFILE = {
  name: "Pankaj Jangid",
  role: "Backend & Full-Stack Software Engineer",
  tagline:
    "I build production-grade distributed systems, low-latency APIs, full-stack platforms, and AI-powered developer tools.",
  location: "India",
  email: "pankaj.jangid.work@gmail.com",
  phone: "+91 6376954715",
  github: "Hunterx15",
  githubUrl: "https://github.com/Hunterx15",
  linkedin: "https://www.linkedin.com/in/pankaj2005",
  leetcode: "Hunterx15",
  codeforces: "Hunterx15",
  codechef: "Hunterx15",
  codolio: "https://codolio.com/profile/hunterx_15",
  resumeUrl:
    "https://drive.google.com/file/d/1g005snHxi8QadFWMJElm_Ji-hmjfwzJI/view?usp=drive_link",
  available: true,
} as const;

export const EDUCATION = {
  school: "Indian Institute of Information Technology, Ranchi",
  degree: "B.Tech, Computer Science and Engineering",
  cgpa: "9.13",
  period: "2023 — 2027",
} as const;

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  highlights: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Web Developer Intern",
    company: "Amdox Technologies",
    period: "Jun 2026 — Jul 2026",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux Toolkit"],
    metrics: [
      { label: "p95 latency", value: "-88%" },
      { label: "NL AI latency", value: "<50 ms" },
      { label: "Gzipped bundle", value: "270 KB" },
    ],
    highlights: [
      "Architected dual-token JWT auth (15m access, 7d refresh) with rotation across 3 RBAC tiers and an Axios mutex queue to eliminate 401 race conditions.",
      "Moved analytics filtering to 10 parallel MongoDB aggregation pipelines via Promise.all, cutting p95 latency by 88% (1.1s to 125ms).",
      "Built an in-engine Natural Language AI Assistant routing 11 intents to MongoDB aggregations with 100% metric fidelity, sub-50ms latency, and zero API cost.",
      "Engineered an audit logger with state diffing and compound indexing ({module:1, createdAt:-1}); code-split 22 routes to a 270KB gzipped bundle.",
    ],
  },
];

export type ResearchPublication = {
  title: string;
  venue: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
};

export const PUBLICATIONS: ResearchPublication[] = [
  {
    title: "N-Repetition Experiment: Effect of Prompt Repetition on LLM Performance",
    venue: "Accepted at ICIIS 2026",
    metrics: [
      { label: "MiddleMatch", value: "+89.3%" },
      { label: "OpenBookQA", value: "+20.7%" },
      { label: "ARC-Challenge", value: "+14.7%" },
    ],
    highlights: [
      "Showed prompt repetition simulates bidirectional attention in causal LLMs (TinyLlama-1.1B), boosting MiddleMatch (+89.3%) and OpenBookQA (+20.7%) at N=2 with zero latency overhead.",
      "Ran a 5-strategy ablation (question_only, shuffled, padding_control), finding question-only repetition gains +14.7% on ARC-Challenge by fixing positional deficits.",
      "Defined token efficiency (η = Accuracy / T̄) showing N=2 is Pareto-optimal while N ≥ 3 degrades relational tasks, verified by McNemar's test (p < 0.001, c = 0).",
    ],
  },
];

export type ProjectCategory = "Systems" | "AI & ML" | "Full-Stack";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  featured?: boolean;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "xcode",
    name: "XCODE",
    tagline: "Online Judge & Competitive Coding Platform",
    category: "Systems",
    featured: true,
    description:
      "Competitive coding platform featuring 66 DSA problems across C++, Java, and JS with a Monaco IDE, live testcase diffing, video solutions, a Contest Arena, and a Gemini AI assistant.",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "Docker",
      "Judge0",
      "Gemini AI",
    ],
    github: "https://github.com/Hunterx15/x_code",
    demo: "https://x-code-ruddy.vercel.app",
    metrics: [
      { label: "Read throughput", value: "+76%" },
      { label: "DSA problems", value: "66" },
      { label: "Leaderboards", value: "O(log N)" },
    ],
    highlights: [
      "Built a competitive coding platform (66 DSA problems in C++, Java, JS) with a Monaco IDE, live testcase diffing, video solutions, and a Contest Arena.",
      "Decoupled Judge0 execution via an async worker queue (HTTP 202 polling, Base64 payloads) with atomic MongoDB solve tracking.",
      "Used Redis Sorted Sets (ZSET) for O(log N) leaderboards and catalog caching, boosting read throughput by 76% in 100-user load tests.",
      "Hardened auth with Google OAuth 2.0 (CSRF state checks) and distributed rate limiting; integrated a Gemini AI assistant grounded in problem constraints.",
    ],
  },
  {
    slug: "edgeflow",
    name: "EdgeFlow",
    tagline: "API Gateway & Reverse Proxy",
    category: "Systems",
    featured: true,
    description:
      "Reverse proxy and API gateway supporting dynamic prefix stripping, wildcard routing, smooth weighted round-robin load balancing, Redis caching, circuit breakers, and a React admin console.",
    stack: ["Node.js", "Express.js", "PostgreSQL", "Redis", "React.js", "Docker"],
    github: "https://github.com/Hunterx15/EdgeFlow",
    demo: "https://edgeflow.onrender.com",
    metrics: [
      { label: "Gateway latency", value: "6.8 ms" },
      { label: "Peak throughput", value: "13k RPS" },
      { label: "Soak tested", value: "275K+ req" },
    ],
    highlights: [
      "Built a reverse proxy and API gateway supporting dynamic prefix stripping, wildcard routing, and smooth weighted round-robin load balancing.",
      "Cut gateway latency from 45.2ms to 6.8ms via per-route Redis caching and sliding-window rate limiting, scaling to 13,000 RPS.",
      "Implemented a 3-state circuit breaker and retry failover with body stream buffering, sustaining 275K+ requests in soak tests with zero drops.",
      "Designed a React admin console with a live pipeline visualizer, API sandbox, and batched logging (50 items / 2s) to prevent PostgreSQL pool exhaustion.",
    ],
  },
  {
    slug: "jobpulse-ai",
    name: "JobPulse AI",
    tagline: "Semantic Job Matching & Career Agent API",
    category: "AI & ML",
    description:
      "Semantic job discovery and autonomous career advisory API powered by FastAPI, PostgreSQL + pgvector HNSW vector search, and Google Gemini structured outputs & tool calling.",
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Gemini AI", "Docker"],
    github: "https://github.com/Hunterx15/jobpulse-ai",
    metrics: [
      { label: "Top-5 hit rate", value: "100%" },
      { label: "Tool accuracy", value: "100%" },
      { label: "LLM judge", value: "4.8 / 5.0" },
    ],
    highlights: [
      "Native PostgreSQL + pgvector HNSW index (vector_cosine_ops) for sub-10ms ANN retrieval over 768-dimensional gemini-embedding-001 embeddings.",
      "Hybrid retrieval combining SQL WHERE pre-filters with cosine similarity and BM25 keyword overlap (0.75×Vector + 0.25×Keyword).",
      "Structured resume-to-job match scorer outputting Pydantic MatchReport evaluations (0–100 score, skill gaps, and founder outreach pitches).",
      "Stateful multi-turn tool-calling career agent with persistent PostgreSQL session memory (search_jobs, analyze_skill_gap, save_user_preference).",
    ],
  },
  {
    slug: "invizio",
    name: "Invizio",
    tagline: "Collaborative Coding Interview Platform",
    category: "Full-Stack",
    description:
      "Real-time interview platform with live video, chat, in-browser collaborative code execution, and session scheduling powered by Clerk, Stream SDK, and Inngest.",
    stack: ["React 19", "Node.js", "Express 5", "MongoDB", "Clerk", "Stream", "Inngest"],
    github: "https://github.com/Hunterx15/INVIZIO",
    demo: "https://invizio-jzbi.onrender.com",
    metrics: [
      { label: "Realtime", value: "<100 ms" },
      { label: "Auth", value: "Clerk" },
      { label: "Sync", value: "Inngest" },
    ],
    highlights: [
      "Live video, chat, and collaborative code editor unified in a single technical interview room.",
      "Event-driven user synchronization across Clerk, MongoDB, and Stream via Inngest background workflows.",
      "Role-based access control separating interviewer controls and candidate permissions.",
      "REST APIs for interview scheduling, session authorization, and participant management.",
    ],
  },
  {
    slug: "codebox",
    name: "CodeBox",
    tagline: "Interactive Browser Coding Platform",
    category: "Full-Stack",
    description:
      "Game-style coding education platform following a Courses → Chapters → Exercises progression with embedded Sandpack code playgrounds, XP rewards, and Clerk auth.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Drizzle ORM",
      "Neon PostgreSQL",
      "Clerk",
      "Sandpack",
    ],
    github: "https://github.com/Hunterx15/codebox",
    demo: "https://codebox-gamma.vercel.app",
    metrics: [
      { label: "Execution", value: "In-Browser" },
      { label: "ORM", value: "Drizzle" },
      { label: "Database", value: "Neon PG" },
    ],
    highlights: [
      "Embedded CodeSandbox Sandpack editor in every exercise for zero-setup in-browser execution and instant feedback.",
      "Structured Courses → Chapters → Exercises curriculum backed by Drizzle ORM and serverless Neon PostgreSQL.",
      "Gamified XP progression and persistent exercise completion tracking across sessions.",
      "Clerk authentication (email/password and Google OAuth) with an integrated freemium pricing flow.",
    ],
  },
  {
    slug: "healthvault",
    name: "HealthVault AI",
    tagline: "Family Medical Records & AI Health Insights",
    category: "AI & ML",
    description:
      "Healthcare platform helping individuals and families organize medical records with OCR, family switching, drug interaction checks, and Gemini AI-powered report summaries.",
    stack: [
      "React 19",
      "TanStack Start",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini AI",
      "Cloudinary",
    ],
    github: "https://github.com/Hunterx15/HealthVault",
    demo: "https://health-vault-beta-hazel.vercel.app",
    metrics: [
      { label: "Auth", value: "JWT + OAuth" },
      { label: "Docs", value: "PDF + OCR" },
      { label: "API docs", value: "Swagger" },
    ],
    highlights: [
      "Multi-family medical vault supporting PDF and image uploads via Cloudinary, OCR for scanned documents, search, and archival.",
      "Gemini AI services for plain-language medical report summaries, medicine explanations, and drug interaction checks.",
      "Dual JWT access/refresh authentication with Google Sign-In, email verification, and password reset.",
      "Modular Express REST API documented with Swagger (/api/docs) alongside reminders, timeline, and analytics modules.",
    ],
  },
  {
    slug: "ca-asc",
    name: "CA-ASC",
    tagline: "Confidence-Aware Adaptive Self-Consistency in LLMs",
    category: "AI & ML",
    description:
      "Dynamic, consensus-driven LLM inference framework (B.Tech Minor Project) applying a dual-gate early stopping policy on sequential micro-batches to reduce reasoning token compute on GSM8K.",
    stack: ["Python", "LLMs", "Groq LPU", "GSM8K", "Matplotlib"],
    github: "https://github.com/Hunterx15/minor_project",
    metrics: [
      { label: "Token savings", value: "48.4%" },
      { label: "Instant exit", value: "66.7%" },
      { label: "Regret rate", value: "0.0%" },
    ],
    highlights: [
      "Sequential micro-batch (b=2) stopping policy combining discrete vote margin (Δ_t ≥ θ) and log-prob weighted confidence share (S_conf ≥ τ).",
      "Cut completion token usage by 48.4% (601 vs 1,123 tokens) on GSM8K compared to fixed N=6 Standard Self-Consistency at matching 60.0% accuracy.",
      "Achieved 66.7% instant termination on Batch 1 (k=2) with a 0.0% regret rate at optimal thresholds (θ=2, τ=0.70).",
    ],
  },
];

export const SKILLS: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["C++", "Java", "JavaScript (ES6+)", "Python", "SQL"],
  },
  {
    category: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "OAuth 2.0",
      "Rate Limiting",
      "Reverse Proxies",
    ],
  },
  {
    category: "Databases & Caching",
    items: ["MongoDB", "PostgreSQL", "Redis (Caching, Sorted Sets)"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Redux Toolkit", "Tailwind CSS", "Monaco Editor", "HTML5/CSS3"],
  },
  {
    category: "Tools & DevOps",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Docker Compose",
      "Linux",
      "Postman",
      "Jest",
      "Vercel",
      "Render",
    ],
  },
  {
    category: "Core CS",
    items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

export const ACHIEVEMENTS = [
  "TAP Coordinator, IIIT Ranchi — Coordinated Training and Placement (TAP) activities, campus recruitment drives, and recruiter communication.",
  "Solved 1,300+ Data Structures and Algorithms problems across LeetCode, CodeChef, and Codeforces.",
  "LeetCode Knight — Peak rating 2086, ranking in the Top 1.65% globally.",
  "CodeChef 4-Star — Peak rating 1814.",
  "Codeforces Specialist — Peak rating 1566.",
];
