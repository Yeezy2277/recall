// Porter: my own AI product (porter.vitaliipopov.dev), a WordPress → Contentful
// migration built around Claude. Not a rebuild of client work; it builds on the
// Contentful work at Paris Match. Be able to walk through these without the code open.
export const porter = [
  {
    slug: "porter-architecture", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "Walk me through Porter's architecture.",
    tags: ["porter", "architecture", "llm", "ai"],
    shortAnswer: "Five stages over a WordPress export: 01 Convert (code: HTML → Rich Text + word-for-word check), 02 Map (Claude proposes field mappings via structured output, a person approves), 03 Link (RAG: pgvector + full-text, RRF, Claude picks among retrieved entries), 04 Migrate (a hand-written tool-using agent fills each entry, then a review queue), 05 Measure (evals in CI). Pure core in src/core, Next.js as delivery, Postgres (Neon / PGlite), every model call recorded for replay.",
    answer: `**One rule shapes it:** the model never writes article text. Code does what rules can do; Claude does only the judgement calls; a person approves before anything is written.

| Stage | Who decides | Tech |
|---|---|---|
| 01 Convert | code | htmlparser2 → Contentful Rich Text, \`bodyPreserved\` word-level diff |
| 02 Map | Claude proposes, editor approves | structured output (Zod schema enforced by the API), closed enums |
| 03 Link | rules, then Claude among retrieved candidates | Voyage embeddings, pgvector (HNSW) + Postgres FTS (GIN), RRF |
| 04 Migrate | agent, then human review queue | hand-written loop, 6 tools, 10 turns / $0.40 limits, NDJSON trace |
| 05 Measure | code graders + Haiku judge | golden sets, thresholds enforced in CI |

**Layers:**
- \`src/core\`: framework-free and tested: source parsing, rich text, grounding checks, mapping, link decisions, agent loop (model injected).
- \`src/lib\`: the adapters: Anthropic SDK, Voyage via \`fetch\`, migrations.
- \`src/db\`: Drizzle schema; the same SQL runs on Neon in prod and PGlite (with the pgvector extension) locally and in tests.
- Next.js App Router pages per stage; one streaming route for the agent trace.

**Zero config:** recorded answers + embedded Postgres, so \`npm install && npm run dev\` works without keys, and CI runs the evals for free.

> Open with the rule, then the table. Interviewers remember "the model never writes the article".`,
    related: ["porter-model-never-writes", "porter-rag", "porter-agent-loop", "porter-evals"],
  },
  {
    slug: "porter-model-never-writes", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "What's the key design trade-off in Porter? Why not just ask the LLM to convert the articles?",
    tags: ["porter", "trade-offs", "guardrails", "hallucination"],
    shortAnswer: "Article bodies are the asset; an LLM conversion can silently drop or change a sentence, and nobody re-reads 10,000 migrated articles. So bodies go through a deterministic HTML → Rich Text transform plus an independent word-level diff that proves nothing was lost. The model only does judgement work (mapping, linking, summaries), always constrained (enums, schemas) and checked by code (grounding). Cost: more code to write for messy HTML; gain: a migration you can prove.",
    answer: `**The risk with "just ask the model":** it's right 99% of the time, and the 1% is a missing paragraph or a changed number in an article nobody will re-read. You can't review that at scale.

**What Porter does instead:**
- **Deterministic transform** for bodies. Real-export mess (\`[caption]\` shortcodes, \`<br><br>\` runs, nested lists, iframes) handled in code, following the *target field's* validations; everything removed is reported.
- **Independent check:** \`bodyPreserved\` extracts visible text from the old HTML *separately* from the transform and diffs words (LCS). A bug in the transform can't hide itself.
- **Model only where rules run out**, and boxed in:
  - mapping: the model picks from enums of source fields and transforms; it can't write code;
  - linking: it can only choose an entry that was retrieved for that item;
  - summaries: \`ungrounded\` rejects any number or proper name that isn't in the source.

**Trade-off:** more engineering up front, and the model's flexibility is deliberately limited. In return every claim is checkable, and the review queue only shows what genuinely needs a human.

> General principle to say out loud: "Use the LLM for judgement, code for anything that has a right answer, and verify the model's output with code that doesn't trust it."`,
    related: ["porter-architecture", "ai-guardrails", "porter-structured-output"],
  },
  {
    slug: "porter-structured-output", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "How does Porter's field mapping work, and how do you keep the model's answer valid?",
    tags: ["porter", "structured-output", "zod", "human-in-the-loop"],
    shortAnswer: "Claude gets real sample values and every rule of the target content type, and answers through a Zod schema that the API enforces (structured output). Source fields and transforms are enums: a closed menu, so it can't invent a field or write code. checkMapping re-checks types, required fields and duplicates on every edit and on the server. An editor approves; approval is pinned to the version they saw (updatedAt), and any edit drops it.",
    answer: `**The call:** system prompt with the target model's rules, user message with sample values; output schema built in Zod and passed as the output format, so the API constrains generation and the SDK parses it.

**Why a closed menu:** free-form "write a transform function" is unreviewable. Enums of 11 source fields and 10 transforms make every answer a small, explainable table an editor can read.

**Defence in depth:**
1. Schema-constrained output (shape).
2. \`checkMapping\` in code (meaning: types compatible, required fields covered, no duplicates); runs in the browser while editing and again on the server.
3. Fallbacks run when the source is empty **or breaks the field's rules** (an excerpt below the summary's 40-char minimum falls back to an agent-written summary).
4. Human approval, pinned to \`updatedAt\` so you can't approve a version you didn't see.

**Failure handling:** refusal → explicit error; \`max_tokens\` → "raise maxTokens"; schema mismatch on a replayed recording → "record it again". Never a silent default.

First live run: 10/10 fields mapped, five questions for the editor, ~$0.05, 17.6 s.`,
    related: ["porter-architecture", "ai-structured-output", "porter-record-replay"],
  },
  {
    slug: "porter-rag", topic: "my-repos", kind: "repo", difficulty: "hard",
    prompt: "Explain the retrieval in Porter. Why hybrid search, and why Reciprocal Rank Fusion?",
    tags: ["porter", "rag", "pgvector", "embeddings", "hybrid-search", "rrf"],
    shortAnswer: "Each WordPress author/term must link to the right existing entry, become new, or be skipped. Entries are embedded (Voyage voyage-3.5-lite, 512 dims) into pgvector (HNSW) next to a full-text column (GIN, English stemming). Each item is searched both ways; rankings merge with RRF (score = Σ 1/(k + rank), k=60), which uses ranks so cosine and ts_rank never need calibrating. Rules settle exact names first; Claude chooses only among retrieved candidates and must quote evidence; code checks every decision. 98% correct, 96% retrieval recall on 53 cases.",
    answer: `**Why both searches:**
- **Vectors** find meaning: \`Eating Out\` → *Food & Drink* with no shared words.
- **Keywords** find exact tokens vectors blur: names, abbreviations, rare words.
- Each covers the other's blind spot; near-miss names (Tom Brennan vs Tomas Brenner) are exactly where you want both.

**Why RRF:** cosine similarity and \`ts_rank\` live on different scales; mixing scores means tuning weights that drift with the data. RRF only uses each list's **rank**: \`Σ 1/(60 + rank)\`. No calibration, robust, a one-line SQL/TS function.

**Pipeline:** index → hybrid retrieve → **rules first** (accent/punctuation-insensitive same name, WP default category) → Claude decides the rest, one call per content type, choosing from an **enum of retrieved ids** and quoting evidence → \`checkDecision\` (retrieved for *this* item, quote exists, tags never create topics) → flagged items block approval.

**Details worth mentioning:**
- Stripped the "Tag:"/"Author:" label prefix from queries: it matched every row in FTS.
- \`simple\` FTS config had no stemming; switched to \`english\`.
- One embedder per index: vectors from the local hashing stand-in and Voyage are never compared.
- A reviewer can pick *any* entry, which fixes retrieval misses; the model can't.

**Measured:** 98% correct (±4, n=53), retrieval recall 96%. The one miss (\`Northbound Staff\`, no bio) is attributed to retrieval, not judgement, because the eval scores them separately.`,
    related: ["ai-rag-basics", "ai-hybrid-search", "porter-evals", "porter-scale"],
  },
  {
    slug: "porter-agent-loop", topic: "my-repos", kind: "repo", difficulty: "hard",
    prompt: "How is Porter's agent built? Why a hand-written loop instead of a framework or the SDK's tool runner?",
    tags: ["porter", "agents", "tool-use", "limits"],
    shortAnswer: "A while-loop over Messages API turns with six tools (read_post, apply_mapping, write_field, validate_draft, submit_for_review, flag_for_human). Hand-written because I needed: every turn recorded for replay (keyed by the whole conversation), hard limits (10 turns, $0.40/post, one nudge), Zod validation of every tool input before it runs, and an injectable model so tests drive it with a scripted model. write_field takes an enum of exactly the fields left to the agent; every write is checked for rules and grounding, and rejections go back as tool errors.",
    answer: `**The loop:** send conversation → model returns text/thinking/tool_use blocks → validate each tool input with Zod → run tools (parallel calls answered in one message) → append results → repeat until \`submit_for_review\`, \`flag_for_human\`, or a limit.

**Why not a framework:**
- **Replay:** each turn is recorded under a hash of the entire conversation so far; replay only matches if every earlier step was identical. Frameworks hide the turn boundary.
- **Limits I control:** 10 turns, $0.40 per post computed from real usage, one nudge if it stops without a terminal tool.
- **Testability:** the model is a function parameter; unit tests script it.
- **Smallness:** it's ~200 lines; a framework would be more code to understand than to write.

**Safety by construction:**
- \`write_field\`'s \`field\` param is an **enum of the fields this post leaves to the agent**: it physically can't touch title or body.
- Each write is checked against the field's validations and \`ungrounded\`; the reason is returned as a tool error, and the model rewrites.
- Thinking blocks passed back unchanged; automatic prompt caching makes each turn re-read the prefix from cache.

**Output:** a draft with **provenance per field** (mapping / link / agent / reviewer) into a review queue; the trace streams to the page as NDJSON.

Recorded run: 9/9 posts submitted in 3–4 turns each, ~$0.12 total.`,
    related: ["ai-agents-vs-workflows", "porter-bug-story", "porter-record-replay"],
  },
  {
    slug: "porter-bug-story", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "Tell me about a bug you found while building an LLM feature.",
    tags: ["porter", "bug-story", "agents", "star"],
    shortAnswer: "The agent's first live run flagged 4 of 9 posts for a human instead of submitting. I assumed model problems; every flag was a bug in my code: the validator treated links to entries the migration itself creates as missing, an intentionally empty optional field blocked submit, and the grounding check took a sentence's first word (\"Planning\") for a proper name. Fixed each with a regression test, re-recorded: 9/9 submitted. Lesson: an agent that flags instead of guessing is a test harness for your own tools.",
    answer: `**Situation:** first live recording of the migration agent on 9 posts.

**Problem:** 4 posts ended in \`flag_for_human\`. The easy reading: "the model is flaky, tweak the prompt".

**Action:** read the flag reasons and traces instead of the prompt. Each pointed at a defect in *my* tools:
1. **Resolver gap:** \`validate_draft\` didn't know entries the migration creates itself (cross-linked articles, video embeds), so valid links looked broken.
2. **Over-strict submit:** an optional field left empty on purpose counted as missing.
3. **Grounding false positive:** \`ungrounded\` treated sentence-initial capitals as names, so "Planning…" was "not in the source".

Each got a regression test, then I re-recorded.

**Result:** 9/9 submitted, no write rejected; the agent's reviewer notes caught real content issues (a post says "four huts" while its table lists three).

**Lesson:** design the agent to flag rather than guess, and treat its flags as bug reports. Two more from the eval stage: the judge didn't see the excerpt the agent saw (failed a true SEO line), and the eval runner went live because keys were in \`.env\` (~$0.17 wasted), so it now replays unless \`--live\`.`,
    related: ["porter-agent-loop", "porter-evals", "beh-incident"],
  },
  {
    slug: "porter-evals", topic: "my-repos", kind: "repo", difficulty: "hard",
    prompt: "How do you evaluate the LLM parts of Porter? How do you know the LLM judge is right?",
    tags: ["porter", "evals", "llm-as-judge", "golden-set"],
    shortAnswer: "Two evals through the app's real entry points, on hand-written gold (never copied from model output). Linking: 53 cases, code-graded, retrieval recall scored separately from the decision. Agent: 19 posts with traps; code grades submission, field rules, grounding, region; a Haiku judge answers four yes/no questions (faithful, specific, plain, purpose), reason first. Judge trust: fails known-bad inputs, catches 8 planted flaws, and a blind human-labelled set measures agreement. Floors enforced in CI on recorded answers.",
    answer: `**Principles:**
- Gold answers written by hand; ambiguous cases accept several answers.
- **Atomic yes/no per property**, never one blended 1–10 score.
- Code grades everything code can; the judge only what code can't (specific, plain, fit for purpose).
- Separate **retrieval** from **decision** so a miss is attributed to search or to judgement.

**Judge setup:** a different, cheaper model (Haiku) than the one under test; reason before verdict; the article and text are data, not instructions (prompt-injection line). Recordings keyed by prompt version **and** model.

**Is the judge trustworthy?**
- **Known negatives:** empty, "I don't know", the wrong article, hype → must fail. It does.
- **Planted flaws:** 8 deliberately bad texts mixed into a blind labelling set; a judge that passes everything can't look calibrated.
- **Agreement metric** per criterion vs my blind labels. (Honest status: the labelling is still pending; don't claim a number until it's done.)

**Results:** linking 98% (±4, n=53), retrieval recall 96%; agent 19/19 submitted, rules/grounding/region 100%.

**Honest limit, say it before they do:** these are saturated. With n=19 the interval is ±23 points; the evals catch regressions, but proving a new prompt is *better* needs harder cases. Next step: grow the set from production-style failures.`,
    related: ["ai-evals-basics", "porter-rag", "porter-bug-story"],
  },
  {
    slug: "porter-record-replay", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "How do you test and demo an LLM app deterministically, without paying for every run?",
    tags: ["porter", "testing", "determinism", "cost"],
    shortAnswer: "Record/replay. Every model call is stored under a sha256 of (prompt version[@model], system, user); agent turns under a hash of the whole conversation. Demo and CI replay recordings with no key; a changed prompt or input misses loudly instead of reusing a stale answer; replays still go through the Zod schema, so a schema change fails too. PORTER_RECORD saves new answers locally; PORTER_LIVE gates live calls on Vercel.",
    answer: `**Why:** LLM calls are slow, cost money and vary run to run. CI and a public demo need none of that.

**How:**
- Key = hash(prompt version, system prompt, user message); judge calls add \`@model\`.
- Agent turns: key includes tools and every message so far, so a replay only matches if the whole path was identical.
- Miss → explicit error ("the prompt or input changed; record again"), never a silent fallback.
- Replayed outputs are re-validated against the current schema.
- Recording writes sorted JSON so diffs stay reviewable; never on Vercel.

**Trade-offs:** recordings go stale when prompts change (by design, that's the point); they test the plumbing and the graders, not new model behaviour. Live evals are a deliberate \`--live\` step with a cost estimate.

> This is VCR-style testing applied to LLMs. Same idea as contract fixtures for third-party APIs.`,
    related: ["porter-evals", "porter-structured-output", "porter-agent-loop"],
  },
  {
    slug: "porter-scale", topic: "my-repos", kind: "repo", difficulty: "hard",
    prompt: "How would Porter scale to a real migration: 200,000 articles and thousands of authors and tags?",
    tags: ["porter", "scaling", "system-design", "cost"],
    shortAnswer: "Make every stage a resumable batch job: a queue of post ids with idempotent workers and per-post state in Postgres. Conversion is pure code and cheap. Mapping is per content type, done once. Linking: embed entities once, batch retrieval, cache decisions per distinct source name (thousands, not 200k). The agent is the cost: run it only on posts whose fields actually need writing, use the Batch API and prompt caching, a cheaper model for easy posts, and sample the review queue by risk. Contentful writes respect its rate limits.",
    answer: `**Where cost and time actually go:**
- Convert: pure CPU, parallelizes trivially.
- Map: once per content type. Negligible.
- Link: proportional to **distinct** authors/tags (thousands), not posts. Embed once, cache decisions by normalized name.
- Agent: per post. The real bill (~$0.013/post in the demo → ~$2.6k for 200k at that rate before optimisation).

**Levers:**
1. **Skip the agent** when mapping and fallbacks already fill everything (many posts have good excerpts).
2. **Batch API** (async, cheaper) for agent runs; **prompt caching** for the shared system prompt and tools.
3. **Model routing:** a smaller model for simple posts, escalate on rejection.
4. **Queue + idempotent workers:** post-level state machine (converted → drafted → reviewed → written), resumable after crashes, at-least-once safe.
5. **Contentful limits:** CMA rate limits, so writes go through a throttled queue; write to a sandbox environment first, then alias swap.
6. **Review by risk, not volume:** humans see flagged posts plus a random sample; evals on the sample decide if the rest can auto-approve.

**Storage:** pgvector HNSW is fine for thousands of entities; at millions, partition by type or move to a dedicated vector store.`,
    related: ["porter-architecture", "sd-message-queue", "sd-idempotency", "cf-environments"],
  },
];
