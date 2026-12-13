// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Shyam Sundar B",
  email: "shyamsundar2797@gmail.com",
  github: "https://github.com/shyamsundared",
  role: "Full-stack developer and IIT Madras graduate (Dual Degree, Engineering Design, 2025).",
  intro:
    "I build AI agents and LLM-powered features into full-stack products, from tool-calling loops and semantic search in the backend to the React interfaces people use, on Node.js, TypeScript and PostgreSQL.",
  facts: [
    { value: "2", label: "engineering internships" },
    { value: "4", label: "full-stack AI and systems projects" },
  ],
};

export type Job = {
  company: string;
  when: string;
  location: string;
  role: string;
  points: { title: string; text: string }[];
  numbers?: { value: string; label: string }[];
};

export const jobs: Job[] = [
  {
    company: "Corestrat AI Solutions",
    when: "Jan 2026 – May 2026",
    location: "Bangalore, India",
    role: "Software Engineer Intern",
    points: [
      {
        title: "AI chatbot enhancement",
        text: "improved response quality through prompt engineering, conversation-context handling, fallback flows and systematic testing across common user queries.",
      },
      {
        title: "Chatbot testing and reliability",
        text: "evaluated behaviour across common and edge-case conversations, identified recurring failure patterns, and refined fallback behaviour for more consistent interactions.",
      },
    ],
  },
  {
    company: "Altair",
    when: "Dec 2023 – Apr 2024",
    location: "Bangalore, India",
    role: "Software Engineer Intern",
    points: [
      {
        title: "HyperLife testing",
        text: "debugged 14 existing Build Verification Tests and developed 45 new BVTs for the HyperLife fatigue analysis tool in Tcl, improving coverage and reliability.",
      },
      {
        title: "CrackGrowth testing",
        text: "created 12 BVTs for the CrackGrowth analysis tool and verified both tools across seven builds for consistent behaviour between versions.",
      },
    ],
    numbers: [
      { value: "45", label: "new BVTs written" },
      { value: "14", label: "BVTs debugged" },
      { value: "12", label: "CrackGrowth BVTs" },
      { value: "7", label: "builds verified" },
    ],
  },
];

export type Project = {
  name: string;
  tagline: string;
  github: string;
  flow: string[];
  description: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    name: "Tyox",
    tagline: "AI app builder",
    github: "https://github.com/shyamsundared/tyox",
    flow: ["Prompt", "Agent loop", "Sandbox", "Verify", "Repair"],
    description:
      "A Lovable-style builder where a Gemini agent turns chat prompts into working React apps through a tool-calling loop, streaming progress over SSE. Each project runs in its own E2B sandbox, and generated code is checked with tests, a build and Playwright, with every failure sent back to the agent in one repair turn.",
    stack: ["React", "Bun", "Express", "PostgreSQL", "Prisma", "Gemini", "E2B", "S3"],
  },
  {
    name: "Scribble",
    tagline: "Multiplayer draw-and-guess at scale",
    github: "https://github.com/shyamsundared/scribble.io",
    flow: ["Any node", "Pub/sub", "Streams replay", "Leader lease", "AI guesser"],
    description:
      "Stateless WebSocket servers behind nginx share all state through Redis: pub/sub fans out room events, Streams replay the canvas for late joiners, and a leader lease runs each room's timers exactly once. A Claude vision player guesses alongside humans. Handles 300 sockets at about 7,300 draw messages a second, 16 ms p99.",
    stack: ["React", "Bun", "WebSockets", "Redis", "Lua", "Claude API", "nginx"],
  },
  {
    name: "Brainly",
    tagline: "Second brain with semantic search",
    github: "https://github.com/shyamsundared/second-brain",
    flow: ["Save", "Embed", "Search twice", "Fuse"],
    description:
      "Save, tag and share links to videos, tweets and articles. Hybrid search runs Postgres full-text and pgvector similarity over local MiniLM embeddings and merges them with Reciprocal Rank Fusion. YouTube transcripts are indexed at save time.",
    stack: ["React", "Express", "PostgreSQL", "pgvector", "Prisma"],
  },
  {
    name: "Durable Queue",
    tagline: "Crash-safe job queue",
    github: "https://github.com/shyamsundared/durable-queue",
    flow: ["Enqueue", "Lease", "Retry", "Dead-letter"],
    description:
      "A Postgres-backed queue with leases, heartbeats, jittered backoff, a replayable dead-letter queue and idempotency keys. Chaos-tested by kill -9-ing workers and crashing Postgres mid-run with no lost or duplicated jobs; LISTEN/NOTIFY replaced polling to cut wait time.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "Vitest", "k6"],
  },
];

export const education = [
  {
    school: "Indian Institute of Technology Madras",
    detail: "Dual Degree in Engineering Design · Jul 2020 – Jul 2025",
  },
  {
    school: "Maharishi Vidya Mandir, Chennai",
    detail: "Class XII, 95% · Aug 2018 – Jul 2020",
  },
];

export const skills: [string, string][] = [
  ["Languages", "JavaScript, TypeScript, C++"],
  ["Frontend", "React.js"],
  ["Backend and APIs", "Node.js, RESTful APIs"],
  ["Databases and caching", "PostgreSQL, Redis"],
  ["Tools and platforms", "Docker, Git, Postman, E2B, Tcl"],
  ["AI and testing", "LLM integration, AI agents, prompt engineering, chatbot evaluation, test automation"],
  ["Computer science", "Data structures and algorithms"],
];
