// AI engineering fundamentals for "Senior AI Product Engineer" interviews.
// Each card ties the concept back to something I built (Porter) or used (Claude Code at work).
export const ai = [
  {
    slug: "ai-rag-basics", topic: "ai-engineering", kind: "technical", difficulty: "medium",
    prompt: "What is RAG, and when would you use it instead of fine-tuning or a long context window?",
    tags: ["rag", "retrieval", "embeddings", "fundamentals"],
    shortAnswer: "Retrieval-augmented generation: fetch the relevant pieces of your data at query time and put them in the prompt, so the model answers from them. Use it when knowledge changes, is private, or is too big for the context, and when you need citations. Fine-tuning changes behaviour/format, not knowledge. Long context works for small, stable corpora but costs more per call and degrades with noise.",
    answer: `**Pipeline:** chunk documents → embed chunks → store in a vector index (often with keyword search too) → at query time retrieve top-k → (optionally rerank) → prompt the model with the retrieved text and an instruction to use only it and cite.

**Choosing:**
| Need | Use |
|---|---|
| Fresh/private/large knowledge, citations | RAG |
| Consistent style, format, narrow task behaviour | fine-tuning (or just better prompts + examples) |
| Small stable corpus, few calls | put it all in context (with prompt caching) |

**What goes wrong:** bad chunking (splits the answer), retrieval misses (the model can't use what wasn't fetched), stale index, the model ignoring context. **Measure retrieval separately** (recall@k) from generation quality.

> In Porter, retrieval feeds a *decision*, not prose: Claude must pick one of the retrieved entries (an enum), so retrieval recall (96%) and decision accuracy (98%) are measured separately.`,
    related: ["porter-rag", "ai-hybrid-search", "ai-evals-basics"],
  },
  {
    slug: "ai-hybrid-search", topic: "ai-engineering", kind: "technical", difficulty: "medium",
    prompt: "Vector search vs keyword search: what does each miss, and how do you combine them?",
    tags: ["rag", "hybrid-search", "rrf", "pgvector", "bm25"],
    shortAnswer: "Vectors match meaning but blur exact tokens (names, codes, rare terms); keyword search (BM25 / Postgres FTS) matches tokens but misses synonyms. Hybrid runs both and fuses the rankings, commonly with Reciprocal Rank Fusion: score = Σ 1/(k + rank), k≈60. RRF uses ranks, so the two score scales never need calibrating. Optionally rerank the fused top-k with a cross-encoder.",
    answer: `**Vector (dense) search:** embeddings + cosine/dot similarity; ANN index (HNSW, IVF). Strong on paraphrase ("Eating Out" ≈ "Food & Drink"). Weak on exact identifiers, new jargon, near-identical names.

**Keyword (sparse) search:** BM25 or Postgres \`tsvector\` + GIN. Exact, explainable, cheap. Weak on synonyms; needs stemming/language config.

**Fusion options:**
- **RRF**: rank-based, parameter-light, robust. Default choice.
- Weighted score sum: needs normalization and tuning, drifts with data.
- **Reranker**: a cross-encoder rescoring the top 20–50; better precision, extra latency/cost.

**Postgres-only stack:** pgvector (HNSW) + FTS in one table, fused in SQL or app code. One database, transactional with the rest of your data, fine into the millions of rows.

> Porter does exactly this (Voyage 512-dim embeddings, HNSW, \`to_tsvector('english')\`, RRF k=60). Two lessons: the \`simple\` config had no stemming, and a shared label prefix ("Tag:") matched every row until I stripped it.`,
    related: ["porter-rag", "ai-rag-basics", "sd-indexing"],
  },
  {
    slug: "ai-agents-vs-workflows", topic: "ai-engineering", kind: "technical", difficulty: "hard",
    prompt: "What's an AI agent? When would you build an agent versus a fixed workflow?",
    tags: ["agents", "tool-use", "workflows", "limits"],
    shortAnswer: "An agent is an LLM in a loop that chooses tools, sees results and decides the next step until done. A workflow is code that calls the model at fixed steps. Prefer workflows when the steps are known (cheaper, predictable, testable); use an agent when the path depends on what it finds. Either way: narrow tools with validated inputs, hard limits (turns, cost), a terminal 'ask a human' tool, logging/replay, and evals.",
    answer: `**Spectrum:** single call → chained calls (workflow) → routing → agent loop. Move right only when you need to.

**Agent essentials:**
- **Tools:** small, typed, validated inputs (Zod/JSON Schema). Constrain arguments with enums where possible.
- **Errors as feedback:** return validation failures as tool results so the model can correct itself.
- **Limits:** max turns, max cost, timeouts; a nudge when it stops early.
- **Escape hatch:** a \`flag_for_human\` tool; an agent that can say "I'm not sure" is safer than one forced to finish.
- **Observability:** trace every turn (tokens, cost, tool calls); record for replay.
- **Evals:** outcome-based (was the result right?), not just "did it finish".

**Risks:** compounding errors over many steps, cost blow-ups, prompt injection through tool results (treat tool output as data).

> Porter's migration step is an agent because posts differ (some need a summary, some a region, some nothing), but everything around it is a workflow. At work I use Claude Code daily, which is an agent with file/shell tools, configured with project instructions, hooks, subagents and MCP servers.`,
    related: ["porter-agent-loop", "ai-mcp", "ai-guardrails"],
  },
  {
    slug: "ai-evals-basics", topic: "ai-engineering", kind: "technical", difficulty: "hard",
    prompt: "How do you evaluate an LLM feature? How would you set up evals for a new one?",
    tags: ["evals", "llm-as-judge", "golden-set", "testing"],
    shortAnswer: "Start from real failure modes, write a golden set with hand-written expected answers, grade with code wherever possible, use an LLM judge only for subjective criteria (binary per criterion, reason first), validate the judge against human labels and known-bad inputs, report pass rates with confidence intervals, and run it in CI with floors so prompt/model changes can't regress silently.",
    answer: `**Steps:**
1. **Define success per property** (correct link, grounded text, valid field), not one vague score.
2. **Golden set:** 30–100 cases to start, hand-labelled, covering the traps (ambiguous names, missing data, edge formats). Never copy model output into gold.
3. **Graders:** code first (exact match, schema, rules, grounding); LLM judge for "is it specific / plain / helpful".
4. **Judge hygiene:** different model than the one under test, binary verdicts, reason before verdict, inputs treated as data; check it fails known-bad inputs; measure agreement with blind human labels.
5. **Report:** pass rate ± CI (n matters: n=19 → about ±20 points), per-case traces for debugging.
6. **CI:** thresholds that fail the build; recorded responses so it's free and deterministic; live runs on purpose.
7. **Grow the set** from production failures; saturated metrics mean the set is too easy.

> Porter has both kinds: linking (53 cases, code-graded, retrieval vs decision separated) and agent (19 posts, code + Haiku judge). And I'm honest that both are near ceiling.`,
    related: ["porter-evals", "ai-rag-basics", "ai-guardrails"],
  },
  {
    slug: "ai-structured-output", topic: "ai-engineering", kind: "technical", difficulty: "medium",
    prompt: "How do you get reliable structured data out of an LLM?",
    tags: ["structured-output", "json-schema", "zod", "tool-use"],
    shortAnswer: "Use the API's structured output (a JSON Schema the decoder is constrained to) or a tool definition, generated from the same Zod schema your code validates with. Make the schema narrow (enums, required fields, reason fields), still validate in code for meaning, handle refusal and truncation explicitly, and version the prompt with the schema.",
    answer: `**Layers:**
1. **Constrained decoding:** structured outputs / forced tool call with a JSON Schema → always parseable.
2. **Narrow schema:** enums for choices (ids of retrieved items, allowed fields), required fields, a short \`reason\`/\`evidence\` field before the decision.
3. **Semantic validation in code:** the schema says "a string from this list"; code checks "is this choice valid *for this item*".
4. **Failure paths:** \`stop_reason\` refusal → explicit error; \`max_tokens\` → raise the limit, don't parse half a JSON; schema mismatch → error, never a default.
5. **One source of truth:** Zod schema → JSON Schema for the API, types for TS, runtime validation for replays.

> Porter: mapping choices are enums of 11 source fields and 10 transforms; linking choices are an enum of the retrieved entry ids for that item, plus a quoted evidence string that code verifies exists in the source.`,
    related: ["porter-structured-output", "ai-guardrails", "ts-unknown-any"],
  },
  {
    slug: "ai-guardrails", topic: "ai-engineering", kind: "technical", difficulty: "hard",
    prompt: "How do you stop an LLM feature from hallucinating or doing something harmful in production?",
    tags: ["guardrails", "hallucination", "prompt-injection", "human-in-the-loop"],
    shortAnswer: "Don't rely on the prompt. Constrain inputs and outputs (schemas, enums, tools that can only touch what they should), verify outputs with code that doesn't trust the model (grounding checks, validators), treat retrieved/tool content as data (prompt injection), keep a human approval step for irreversible actions, set cost/turn limits, log everything, and measure with evals.",
    answer: `**Checklist:**
- **Scope the model's job** to judgement; deterministic work stays in code.
- **Constrain:** structured output, enums, least-privilege tools (an enum of writable fields).
- **Verify:** grounding (every number/name must exist in the source), field validators, schema re-checks.
- **Injection:** content from users, documents and tool results is data; say so in the system prompt and, more importantly, don't give the model tools that can do damage based on it.
- **Humans:** approval before writes; review queues with provenance; "flag for human" as a first-class outcome.
- **Limits and fallbacks:** turn/cost caps, refusal handling, timeouts, a non-LLM fallback path.
- **Observability + evals:** logged calls with cost; regression evals in CI.

> Porter is built on this: the model never writes article text, \`ungrounded\` rejects invented names and numbers, and nothing reaches Contentful without approval.`,
    related: ["porter-model-never-writes", "ai-agents-vs-workflows", "sec-xss"],
  },
  {
    slug: "ai-mcp", topic: "ai-engineering", kind: "technical", difficulty: "medium",
    prompt: "What is MCP (Model Context Protocol), and how have you used it?",
    tags: ["mcp", "agents", "tool-use", "claude-code", "contentful"],
    shortAnswer: "An open protocol for connecting AI clients (Claude Code, desktop apps, IDEs) to tools and data through MCP servers that expose tools, resources and prompts. Instead of wiring every integration into every client, you run a server once. At Paris Match I connected MCP servers to Claude Code, the Contentful MCP among them, so the agent could read the content model and work against the space directly; changes still went through my review and tests.",
    answer: `**Concepts:**
- **Client** (Claude Code, an IDE, a chat app) ↔ **server** (Contentful, GitHub, a database, your own).
- Servers expose **tools** (actions with JSON-schema inputs), **resources** (readable data) and **prompts**.
- Transport: local stdio or remote HTTP; auth handled by the server.

**Why it matters:** one integration, many clients; tools are discoverable and typed; access is scoped by what the server exposes.

**Risks:** a server with write access is a write path for the model: scope tokens (read-only or a sandbox environment), review destructive actions, and treat returned content as data (prompt injection).

**My use (Paris Match):** Claude Code configured for the project (CLAUDE.md, commands, hooks, subagents) with MCP servers including **Contentful MCP**, used to explore the content model and write migrations/CMA scripts with the agent, which I reviewed and tested before they ran.

> ⚠️ Fill in from memory before interviews: which other MCP servers, and what access the Contentful one had (which environment, which token). Don't improvise specifics.`,
    related: ["exp-paris-agentic", "ai-agents-vs-workflows", "cf-environments"],
  },
  {
    slug: "ai-cost-latency", topic: "ai-engineering", kind: "technical", difficulty: "medium",
    prompt: "How do you control cost and latency in an LLM product?",
    tags: ["cost", "latency", "prompt-caching", "model-routing", "batch"],
    shortAnswer: "Measure first (log tokens, cost, latency per call). Then: prompt caching for stable prefixes, the smallest model that passes the evals (route up on failure), the Batch API for offline work, fewer calls (rules before the model, cache decisions), shorter outputs, streaming for perceived latency, and hard per-request cost caps.",
    answer: `**Levers, roughly by impact:**
1. **Don't call the model** when code can decide (Porter settles exact names by rule).
2. **Model routing:** cheap model by default, stronger one on hard cases; evals decide where the line is.
3. **Prompt caching:** stable system prompt + tools first; agent loops re-send the conversation every turn, so caching cuts input cost a lot.
4. **Batch processing** for offline jobs (migrations, backfills): cheaper, no latency requirement.
5. **Cache results** keyed by normalized input.
6. **Output length:** ask for terse structured answers; cap \`max_tokens\`.
7. **Streaming** for UX latency; parallel calls where independent.
8. **Caps:** per-request turn and dollar limits (Porter: 10 turns, $0.40/post).

> Porter logs tokens, cache reads/writes, cost and duration on every call, and the agent trace shows cost per turn.`,
    related: ["porter-scale", "ai-agents-vs-workflows", "porter-agent-loop"],
  },
];
