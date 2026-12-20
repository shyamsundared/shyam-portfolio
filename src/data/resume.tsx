// All site content lives here. Edit this file to update the portfolio.
import { Icons } from "@/components/icons";
import { BriefcaseIcon, FileTextIcon, FolderGitIcon, HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";

export const DATA = {
  name: "Shyam Sundar B",
  initials: "SS",
  url: "https://shyamsundared.github.io/shyam-portfolio",
  location: "India",
  description:
    "Full-stack developer building AI agents and LLM-powered products. IIT Madras graduate.",
  summary:
    "I graduated from [IIT Madras](#education) with a Dual Degree in Engineering Design (2025). I build AI agents and LLM-powered features into full-stack products, from tool-calling loops, sandboxed code execution and semantic search in the backend to the React interfaces people use, on Node.js, TypeScript and PostgreSQL.",
  // Square photo in /public. Leave empty to show the initials instead.
  avatarUrl: "/me.jpg",
  // To update the resume, replace public/resume.pdf and its first-page image, public/resume-preview.webp.
  resume: { pdf: "/resume.pdf", preview: "/resume-preview.webp", fileName: "Shyam_Sundar_B_Resume.pdf" },
  skills: [
    { name: "TypeScript", icon: Typescript },
    { name: "JavaScript" },
    { name: "C++" },
    { name: "React", icon: ReactLight },
    { name: "Node.js", icon: Nodejs },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Redis" },
    { name: "Docker", icon: Docker },
    { name: "REST APIs" },
    { name: "Git" },
    { name: "Postman" },
    { name: "E2B" },
    { name: "Tcl" },
    { name: "LLM integration" },
    { name: "AI agents" },
    { name: "Prompt engineering" },
    { name: "Chatbot evaluation" },
    { name: "Test automation" },
    { name: "Data structures and algorithms" },
  ],
  navbar: [
    { href: "#hero", icon: HomeIcon, label: "Home" },
    { href: "#work", icon: BriefcaseIcon, label: "Experience" },
    { href: "#projects", icon: FolderGitIcon, label: "Projects" },
    { href: "#resume", icon: FileTextIcon, label: "Resume" },
  ],
  contact: {
    email: "shyamsundar2797@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/shyamsundared",
        icon: Icons.github,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:shyamsundar2797@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Corestrat AI Solutions",
      href: "",
      badges: [],
      location: "Bangalore, India",
      title: "Software Engineer Intern",
      logoUrl: "",
      start: "Jan 2026",
      end: "May 2026",
      description:
        "Improved AI chatbot response quality through prompt engineering, conversation-context handling, fallback flows and systematic testing across common user queries. Evaluated chatbot behaviour across common and edge-case conversations, identified recurring failure patterns, and refined fallback behaviour for more consistent interactions.",
    },
    {
      company: "Altair",
      href: "",
      badges: [],
      location: "Bangalore, India",
      title: "Software Engineer Intern",
      logoUrl: "",
      start: "Dec 2023",
      end: "Apr 2024",
      description:
        "Debugged 14 existing Build Verification Tests and wrote 45 new BVTs in Tcl for the HyperLife fatigue analysis tool, improving coverage and reliability. Created 12 BVTs for the CrackGrowth analysis tool and verified both tools across seven builds for consistent behaviour between versions.",
    },
  ],
  education: [
    {
      school: "Indian Institute of Technology Madras",
      href: "https://www.iitm.ac.in",
      degree: "Dual Degree in Engineering Design",
      logoUrl: "",
      start: "2020",
      end: "2025",
    },
    {
      school: "Maharishi Vidya Mandir, Chennai",
      href: "",
      degree: "Class XII, 95%",
      logoUrl: "",
      start: "2018",
      end: "2020",
    },
  ],
  projects: [
    {
      title: "Tyox",
      tagline: "AI app builder",
      href: "https://github.com/shyamsundared/tyox",
      flow: ["Prompt", "Agent loop", "Sandbox", "Verify", "Repair"],
      description:
        "A Lovable-style builder where a Gemini agent turns chat prompts into working React apps through a tool-calling loop, streaming progress over SSE. Each project runs in its own E2B sandbox, and generated code is checked with tests, a build and Playwright, with every failure sent back to the agent in one repair turn.",
      technologies: ["React", "Bun", "Express", "PostgreSQL", "Prisma", "Gemini", "E2B", "S3"],
      links: [
        {
          type: "Source",
          href: "https://github.com/shyamsundared/tyox",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/demos/tyox.gif",
      imageAlt: "Tyox demo: a prompt asks for a habit tracker, the agent writes, tests and builds it, and the finished app opens in the live preview",
      imageNote: "Build sped up",
      video: "",
    },
    {
      title: "Brainly",
      tagline: "Second brain with semantic search",
      href: "https://github.com/shyamsundared/second-brain",
      flow: ["Save", "Embed", "Search twice", "Fuse"],
      description:
        "Save, tag and share links to videos, tweets and articles. Hybrid search runs Postgres full-text and pgvector similarity over local MiniLM embeddings and merges them with Reciprocal Rank Fusion. YouTube transcripts are indexed at save time.",
      technologies: ["React", "Express", "PostgreSQL", "pgvector", "Prisma"],
      links: [
        {
          type: "Source",
          href: "https://github.com/shyamsundared/second-brain",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/demos/brainly.gif",
      imageAlt: "Brainly demo: a link is saved and indexed, then a search by meaning finds the matching moment in a video",
      imageNote: "",
      video: "",
    },
    {
      title: "Scribble",
      tagline: "Multiplayer draw-and-guess at scale",
      href: "https://github.com/shyamsundared/scribble.io",
      flow: ["Any node", "Pub/sub", "Streams replay", "Leader lease", "AI guesser"],
      description:
        "Stateless WebSocket servers behind nginx share all state through Redis: pub/sub fans out room events, Streams replay the canvas for late joiners, and a leader lease runs each room's timers exactly once. A Claude vision player guesses alongside humans. Handles 300 sockets at about 7,300 draw messages a second, 16 ms p99.",
      technologies: ["React", "Bun", "WebSockets", "Redis", "Lua", "Claude API", "nginx"],
      links: [
        {
          type: "Source",
          href: "https://github.com/shyamsundared/scribble.io",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/demos/scribble.gif",
      imageAlt: "Scribble demo: one player draws a house while two others guess it in the chat",
      imageNote: "",
      video: "",
    },
    {
      title: "Durable Queue",
      tagline: "Crash-safe job queue",
      href: "https://github.com/shyamsundared/durable-queue",
      flow: ["Enqueue", "Lease", "Retry", "Dead-letter"],
      description:
        "A Postgres-backed queue with leases, heartbeats, jittered backoff, a replayable dead-letter queue and idempotency keys. Chaos-tested by kill -9-ing workers and crashing Postgres mid-run with no lost or duplicated jobs; LISTEN/NOTIFY replaced polling to cut wait time.",
      technologies: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "Vitest", "k6"],
      links: [
        {
          type: "Source",
          href: "https://github.com/shyamsundared/durable-queue",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/demos/durable-queue.gif",
      imageAlt: "Durable Queue dashboard: a worker is killed, marked Lost, and its three jobs are recovered by other workers",
      imageNote: "",
      video: "",
    },
  ],
} as const;
