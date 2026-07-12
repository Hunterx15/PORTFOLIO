export const PROFILE = {
  name: "Pankaj Jangid",
  role: "Backend Software Engineer",
  tagline:
    "I build production-grade distributed systems — API gateways, low-latency services, and resilient infrastructure.",
  location: "India",
  email: "pankaj.jangid.work@gmail.com",
  phone: "+91 63769 54715",
  github: "Hunterx15",
  githubUrl: "https://github.com/Hunterx15",
  linkedin: "https://linkedin.com/in/pankaj2005",
  leetcode: "Hunterx15",
  codeforces: "Hunterx15",
  codechef: "Hunterx15",
  codolio: "https://codolio.com/profile/hunterx_15",
  resumeUrl:
    "https://drive.google.com/file/d/17TocQ3-Q2vP00Fpn3BEBiqaHwcaP4pbZ/view?usp=drive_link",
  available: true,
} as const;

export const EDUCATION = {
  school: "Indian Institute of Information Technology, Ranchi",
  degree: "B.Tech, Computer Science and Engineering",
  cgpa: "9.14",
  period: "2023 — 2027",
  latestSgpa: "9.91",
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  github: string;
  demo: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "edgeflow",
    name: "EdgeFlow",
    tagline: "Production-grade API Gateway",
    description:
      "A resilient API gateway with JWT auth, API keys, Redis caching, circuit breakers, weighted load balancing and sliding-window rate limiting.",
    stack: ["Node.js", "Express", "PostgreSQL", "Redis", "Docker", "React"],
    github: "https://github.com/Hunterx15/edgeflow",
    demo: "https://edge-flow-orcin.vercel.app",
    metrics: [
      { label: "Avg latency", value: "~20 ms" },
      { label: "Peak throughput", value: "6.9k req/s" },
      { label: "Load tested", value: "2.2M req" },
    ],
    highlights: [
      "Event-driven in-memory service cache eliminates per-request Postgres lookups.",
      "Active health checks, automatic failover and response caching.",
      "Refresh-token rotation with replay detection.",
      "Benchmarked with k6 — 4.8k req/s sustained, 6.9k req/s peak.",
    ],
  },
  {
    slug: "xcode",
    name: "XCode",
    tagline: "Online Coding Platform",
    description:
      "Full-stack coding platform with online execution, AI-assisted problem solving, discussions, leaderboards and role-based auth.",
    stack: ["React", "Redux Toolkit", "Node.js", "MongoDB", "Redis", "Judge0"],
    github: "https://github.com/Hunterx15/x_code",
    demo: "https://x-code-ruddy.vercel.app",
    metrics: [
      { label: "Languages", value: "10+" },
      { label: "Local throughput", value: "10k req/s" },
      { label: "Avg latency", value: "~10 ms" },
    ],
    highlights: [
      "Judge0-powered execution across 10+ languages.",
      "JWT + Google OAuth 2.0 with Redis-backed session invalidation.",
      "Monaco Editor workspace with lazy loading and code splitting.",
      "Gamified experience — badges, leaderboards, video solutions.",
    ],
  },
  {
    slug: "invizio",
    name: "Invizio",
    tagline: "Collaborative Coding Interview Platform",
    description:
      "Real-time interview platform with video, chat, shared code editor and scheduling — powered by Clerk and Stream SDKs.",
    stack: ["React", "Node.js", "MongoDB", "Clerk", "Stream", "Inngest"],
    github: "https://github.com/Hunterx15/INVIZIO",
    demo: "https://invizio-jzbi.onrender.com",
    metrics: [
      { label: "Realtime", value: "<100 ms" },
      { label: "Auth", value: "Clerk" },
      { label: "Sync", value: "Event-driven" },
    ],
    highlights: [
      "Live video, chat and collaborative editor in one session.",
      "User sync across Clerk, MongoDB and Stream via Inngest.",
      "Role-based access control for interviewers and candidates.",
      "REST APIs for scheduling, session authorization and participants.",
    ],
  },
];

export const SKILLS: { category: string; items: string[] }[] = [
  { category: "Languages", items: ["C++", "JavaScript", "Python", "SQL"] },
  { category: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { category: "Frontend", items: ["React", "Redux Toolkit", "Tailwind CSS"] },
  { category: "Databases", items: ["PostgreSQL", "MongoDB", "Redis"] },
  { category: "Tools", items: ["Docker", "Git", "GitHub", "Postman", "VS Code"] },
  {
    category: "Core CS",
    items: ["DSA", "OOP", "Operating Systems", "DBMS", "Computer Networks"],
  },
];

export const ACHIEVEMENTS = [
  "LeetCode Knight — Max 2086 (Top 1.65%), 600+ problems, Global Rank 407 in Weekly 500",
  "CodeChef 4★ — Max 1810, Global Rank 98 in Starters 238",
  "Codeforces Specialist — Max 1563, Global Rank 1357 in Edu Round 189",
  "Solved 1000+ Data Structures, Algorithms & Competitive Programming problems across LeetCode, Codeforces, CodeChef, and other coding platforms",
  "SGPA 9.91 in 4th semester",
];
