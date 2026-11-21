// The learning roadmap: from fundamentals to a senior full-stack engineer at a
// US tech company. Structure only (nodes, prerequisites, which existing cards
// belong where); lesson content lives in ./nodes/<id>.mjs and is added node by
// node, each one reviewed in its own PR. A node without a content file shows
// its cards and "lessons coming".
import { arraysHashing } from "./nodes/arrays-hashing.mjs";
import { twoPointers } from "./nodes/two-pointers.mjs";
import { slidingWindow } from "./nodes/sliding-window.mjs";

export const tracks = [
  { id: "foundations", title: "Foundations", blurb: "How the web works, the language, the tools." },
  { id: "algorithms", title: "Algorithms", blurb: "Problem-solving patterns for coding interviews." },
  { id: "frontend", title: "Frontend in depth", blurb: "Rendering, React, performance, accessibility." },
  { id: "backend", title: "Backend", blurb: "Node, APIs, security, data, async work." },
  { id: "system-design", title: "System design", blurb: "Scaling, data, distributed trade-offs." },
  { id: "ai", title: "AI engineering", blurb: "LLM products: structured output, RAG, agents, evals." },
  { id: "career", title: "Career", blurb: "Interviews, senior scope, offers." },
];

/**
 * `needs`: prerequisites (node ids). `cards`: which existing cards belong here:
 * explicit `slugs` win over `tags`, tags over `topics` (see src/core/roadmap).
 */
export const nodes = [
  // Foundations
  { id: "web-basics", track: "foundations", title: "How the web works", needs: [] },
  { id: "js-core", track: "foundations", title: "JavaScript core", needs: ["web-basics"], cards: { topics: ["javascript"] } },
  { id: "typescript", track: "foundations", title: "TypeScript", needs: ["js-core"], cards: { topics: ["typescript"] } },
  { id: "testing", track: "foundations", title: "Testing strategy", needs: ["typescript"], cards: { tags: ["testing"] } },
  { id: "delivery", track: "foundations", title: "Git, CI/CD and delivery", needs: ["testing"], cards: { topics: ["cicd"] } },

  // Algorithms
  { id: "complexity", track: "algorithms", title: "Big-O and complexity", needs: ["js-core"] },
  { id: "arrays-hashing", track: "algorithms", title: "Arrays and hashing", needs: ["complexity"] },
  { id: "two-pointers", track: "algorithms", title: "Two pointers", needs: ["arrays-hashing"] },
  { id: "stack", track: "algorithms", title: "Stack", needs: ["arrays-hashing"] },
  { id: "sliding-window", track: "algorithms", title: "Sliding window", needs: ["two-pointers"] },
  { id: "binary-search", track: "algorithms", title: "Binary search", needs: ["two-pointers"] },
  { id: "linked-list", track: "algorithms", title: "Linked list", needs: ["two-pointers"] },
  { id: "trees", track: "algorithms", title: "Trees", needs: ["binary-search", "linked-list"] },
  { id: "tries", track: "algorithms", title: "Tries", needs: ["trees"] },
  { id: "heap", track: "algorithms", title: "Heap and priority queue", needs: ["trees"] },
  { id: "backtracking", track: "algorithms", title: "Backtracking", needs: ["trees"] },
  { id: "intervals", track: "algorithms", title: "Intervals", needs: ["heap"] },
  { id: "greedy", track: "algorithms", title: "Greedy", needs: ["heap"] },
  { id: "graphs", track: "algorithms", title: "Graphs", needs: ["backtracking"] },
  { id: "dp-1d", track: "algorithms", title: "1-D dynamic programming", needs: ["backtracking"] },
  { id: "dp-2d", track: "algorithms", title: "2-D dynamic programming", needs: ["dp-1d", "graphs"] },
  { id: "bits", track: "algorithms", title: "Bit manipulation", needs: ["dp-1d"] },

  // Frontend
  { id: "browser-rendering", track: "frontend", title: "How browsers render", needs: ["web-basics"] },
  { id: "accessibility", track: "frontend", title: "Accessibility", needs: ["browser-rendering"], cards: { topics: ["accessibility"] } },
  { id: "react-core", track: "frontend", title: "React fundamentals", needs: ["typescript", "browser-rendering"], cards: { topics: ["react"] } },
  { id: "state-data", track: "frontend", title: "State and data fetching", needs: ["react-core"] },
  { id: "fe-performance", track: "frontend", title: "Web performance", needs: ["react-core"], cards: { topics: ["web-performance"] } },
  { id: "react-advanced", track: "frontend", title: "React in depth", needs: ["react-core"] },
  { id: "nextjs", track: "frontend", title: "Next.js App Router", needs: ["react-advanced", "state-data"] },
  { id: "fe-system-design", track: "frontend", title: "Frontend system design", needs: ["nextjs", "fe-performance", "sd-fundamentals"] },

  // Backend
  { id: "node-runtime", track: "backend", title: "Node.js runtime", needs: ["js-core"] },
  { id: "http-apis", track: "backend", title: "HTTP APIs", needs: ["node-runtime", "web-basics"] },
  { id: "auth-security", track: "backend", title: "Auth and security", needs: ["http-apis"], cards: { topics: ["security"] } },
  { id: "sql-postgres", track: "backend", title: "SQL and Postgres", needs: ["http-apis"] },
  { id: "nestjs", track: "backend", title: "NestJS architecture", needs: ["http-apis", "typescript"] },
  { id: "caching", track: "backend", title: "Caching and Redis", needs: ["sql-postgres"] },
  { id: "queues", track: "backend", title: "Queues and events", needs: ["caching"] },

  // System design
  { id: "sd-fundamentals", track: "system-design", title: "System design fundamentals", needs: ["sql-postgres", "caching"], cards: { topics: ["system-design"] } },
  { id: "sd-data", track: "system-design", title: "Scaling data", needs: ["sd-fundamentals"] },
  { id: "sd-distributed", track: "system-design", title: "Distributed systems", needs: ["sd-data", "queues"] },
  { id: "sd-classics", track: "system-design", title: "Classic designs", needs: ["sd-distributed"] },

  // AI engineering
  { id: "llm-apis", track: "ai", title: "LLM APIs in products", needs: ["http-apis"], cards: { slugs: ["ai-cost-latency", "ai-guardrails"] } },
  { id: "structured-output", track: "ai", title: "Structured output", needs: ["llm-apis"], cards: { slugs: ["ai-structured-output"] } },
  { id: "rag", track: "ai", title: "Retrieval (RAG)", needs: ["structured-output", "sql-postgres"], cards: { slugs: ["ai-rag-basics", "ai-hybrid-search"] } },
  { id: "agents", track: "ai", title: "Agents and tools", needs: ["structured-output"], cards: { slugs: ["ai-agents-vs-workflows", "ai-mcp"] } },
  { id: "evals", track: "ai", title: "Evals", needs: ["rag", "agents"], cards: { slugs: ["ai-evals-basics"] } },

  // Career
  { id: "behavioral", track: "career", title: "Behavioral interviews", needs: [], cards: { topics: ["behavioral"] } },
  { id: "interview-loop", track: "career", title: "The interview loop", needs: ["behavioral"], cards: { topics: ["interview-meta"] } },
  { id: "senior-scope", track: "career", title: "Senior scope", needs: ["behavioral"] },
  { id: "offers", track: "career", title: "Offers and negotiation", needs: ["interview-loop"] },
];

/** Topics that stay outside the roadmap: your own story, not general skills. */
export const personalTopics = ["my-repos", "my-experience", "contentful", "drills"];

export const content = [arraysHashing, twoPointers, slidingWindow];
