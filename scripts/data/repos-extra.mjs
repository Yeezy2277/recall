// Additional repo deep-dives.
export const reposExtra = [
  {
    slug: "depot-schema", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "Walk me through Depot's content model. Why JSONB for item bodies?",
    tags: ["depot", "database", "schema"],
    shortAnswer: "users → api_tokens, and users → collections → items. A collection is a content type; an item's free-form fields live in a JSONB `data` column, with a publish lifecycle (draft/published, publishedAt). JSONB keeps the delivery API stable while the content model evolves without a migration per field.",
    answer: `Model: \`users → api_tokens\`, and \`users → collections → items\`. A **collection** is a content type (e.g. "articles"); an **item** is one entry.

Item fields live in a **JSONB \`data\` column** rather than fixed columns. Why: a CMS's content shape **changes constantly** — a rigid column-per-field schema means a migration for every new field. JSONB + a thin typed shell (slug, status, timestamps) lets the **delivery API stay stable** while the content evolves. Trade-off: you lose column-level constraints/indexing on the body — acceptable for content, and I still index the shell (\`collection_id, status\`, unique \`collection_id, slug\`).`,
    related: ["sd-sql-nosql", "depot-two-auth"],
  },
  {
    slug: "depot-testing", topic: "my-repos", kind: "repo", difficulty: "easy",
    prompt: "What do you test in Depot, and how?",
    tags: ["depot", "testing"],
    shortAnswer: "The security-critical pure logic, with plain `node --test` (14 assertions): password hashing is salted and never leaks plaintext, delivery tokens are SHA-256-hashed and unique, the rate-limit window opens/blocks/resets, and slug validation. The algorithms live in framework-free modules so tests never boot Next.",
    answer: `I test the **security-critical pure logic** with \`node --test\` (14 assertions):
- password hashing is **salted** and never contains the plaintext,
- delivery tokens are **SHA-256-hashed** and unique,
- the **rate-limit window** opens/blocks/resets on schedule,
- **slug** validation accepts clean slugs, rejects malformed.

Key move: the algorithms live in **framework-free modules** (I even split \`rate-limit-core\` out) so the tests never boot Next or hit a DB — fast and reliable. Route handlers stay thin over tested logic.`,
    related: ["react-logic-out", "depot-cors"],
  },
  {
    slug: "rte-architecture", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "How is the RTE editor architected (PlateJS, slash menu, embeds)?",
    tags: ["rte", "editor", "architecture"],
    shortAnswer: "A PlateJS/Slate editor owning the editing surface, a slash-command menu for blocks, native embeds, and a transform layer that round-trips to/from Contentful Rich Text. The editor manages its own document; React state syncs at boundaries, not per keystroke.",
    answer: `Pieces:
- **PlateJS/Slate** owns the editing surface (efficient internal document tree).
- A **slash menu** (\`/\`) for inserting blocks (headings, quotes, lists, embeds).
- **Native embeds** for entries/assets.
- A **transform layer** that converts to/from the **Contentful Rich Text** model, round-trip tested both ways.

Integration principle: the editor manages its document **imperatively**; React state syncs at **boundaries** (change/save), not per keystroke — same "decouple the hot path" idea as Pulse. The stored JSON stays 100% valid Contentful.`,
    related: ["rte-round-trip", "react-controlled-editor"],
  },
  {
    slug: "girder-rendering", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "What are Girder's rendering features (section plane, clash isolation)?",
    tags: ["girder", "threejs"],
    shortAnswer: "A procedurally generated 4-storey building (structure/architecture/MEP) in three.js, a section plane to cut through it, and NavisWorks-style ghosted clash isolation — ghost everything except the clashing elements so a reviewer sees exactly where services hit structure. The geometry that finds clashes is the separate pure engine.",
    answer: `Rendering side (three.js):
- A **procedurally generated** four-storey building — structural frame, architecture envelope, MEP services.
- A **section plane** to slice through and inspect interiors.
- **Ghosted clash isolation** (NavisWorks-style): ghost everything except the clashing elements, so a reviewer instantly sees **where services collide with structure**.

The **detection** itself is the separate **pure engine** (unit-tested, no rendering) — the viewer just draws what it computes. That separation is the whole architectural point.`,
    related: ["girder-pure-engine"],
  },
  {
    slug: "pulse-architecture", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "Walk me through Pulse's architecture (sim, store, event feed).",
    tags: ["pulse", "realtime", "architecture"],
    shortAnswer: "A deterministic world ticks (~4 Hz) into an observable store; a requestAnimationFrame loop paints the canvas at 60fps reading that store; React renders only the static chrome. A debounced event feed is the one bridge between the high-frequency sim and React, so canvas throughput never floods re-renders.",
    answer: `Three layers:
1. **Simulation** — a deterministic world **ticks ~4 Hz** into an observable store.
2. **Rendering** — a **\`requestAnimationFrame\`** loop reads the store and paints \`<canvas>\` at **60fps**, entirely outside React.
3. **React** — renders the **static chrome** (headers, controls) once.

The **debounced event feed** is the deliberate single bridge from the high-frequency sim into React, debounced so canvas throughput doesn't trigger thousands of re-renders. It's a concrete example of keeping the hot path off the reconciler.`,
    related: ["pulse-decoupled", "sd-realtime"],
  },
  {
    slug: "lumen-migrations", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "How do you manage the content model over time in Lumen?",
    tags: ["lumen", "contentful", "migrations"],
    shortAnswer: "Versioned content-model migrations (contentful-migration scripts, numbered) checked into the repo — create content types, add fields, editor controls — run against the space. Idempotent where it matters (skip if a type exists). So the CMS schema is code-reviewed and reproducible, not clicked-together.",
    answer: `The Contentful content model is managed as **code**: numbered **migration scripts** (\`contentful-migration\`) checked into the repo that create content types, add fields, set editor controls, etc.

Benefits: the schema is **version-controlled, code-reviewed, and reproducible** on a fresh space — not manually clicked together. I make them **idempotent** where it matters (e.g. skip creating a type that already exists) so they're safe to re-run. Seeds populate content separately.`,
    related: ["lumen-isr-webhook", "depot-schema"],
  },
  {
    slug: "toolkit-locations", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "How does the Editorial Toolkit serve 7 tools from one App Framework bundle?",
    tags: ["toolkit", "contentful", "app-framework"],
    shortAnswer: "One bundle that routes on `sdk.location` (field / sidebar / page / dialog) plus a per-field instance parameter, so a single build renders whichever tool the current location needs. One thing to deploy and maintain instead of an app per field.",
    answer: `Instead of shipping **one app per field**, it's a **single bundle** that inspects **\`sdk.location\`** at runtime (field vs. entry-sidebar vs. page vs. dialog) and a per-field **instance parameter** (\`tool\`) to decide which widget to render.

So one build serves the slug generator, reading-time, sponsored validation, related posts, media importer, author sidebar, and the validation-hub page. Win: **one bundle, one deploy, one thing to maintain** across four location types. The public demo runs the *same* widget code against an in-memory mock of the App SDK.`,
    related: ["beh-user-focus", "exp-media-client"],
  },
  {
    slug: "hub-discovery", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "How does the portfolio hub discover and merge projects?",
    tags: ["portfolio-hub", "nextjs"],
    shortAnswer: "Three layers merged by id/slug: a local seed (always present) → a Contentful overlay (CMS-editable, blank fields fall back) → live GitHub discovery by the `portfolio` topic (stars, last-push, topics). Pure merge helpers, unit-tested; the hub builds even offline.",
    answer: `Projects come from **three sources merged by id/slug**:
1. **Local seed** — always available, so the hub builds on a fresh clone / offline.
2. **Contentful overlay** — CMS-editable; a blank field falls back to the seed (pick-style merge).
3. **GitHub discovery** — repos tagged with the \`portfolio\` **topic** enrich the card with live stars/last-push/topics.

The merge logic is **pure and unit-tested** (14 tests), including "seed tags win over raw GitHub topics" and "a CMS entry can hide a project". Layering: local → CMS → live GitHub on top.`,
    related: ["lumen-isr-webhook"],
  },
  {
    slug: "infra-monorepo-deploy", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "How do you deploy the subapps from the cms-blog monorepo?",
    tags: ["deploy", "monorepo", "vercel"],
    shortAnswer: "Each subapp (RTE, Toolkit) is its own Vercel project git-connected to the monorepo with a Root Directory pointing at its folder — so a push builds each from the right subfolder. I hit (and fixed) the bug where an unset Root Directory made a Vite subapp try to build the root Next.js app.",
    answer: `The RTE and Toolkit live in \`apps/*\` of the cms-blog monorepo. Each is its own **Vercel project** git-connected to the repo, with the **Root Directory** set to its subfolder — so a push builds each app from the right place, natively.

War story: they were failing deploys because the Root Directory was **unset** — Vercel tried to build the **repo-root Next.js app** and then looked for a Vite \`dist\` that didn't exist. Fixing the Root Directory (and removing the redundant custom deploy workflows) made git-push deploys work cleanly for all three.`,
    related: ["cicd-monorepo", "cicd-preview-deploys"],
  },
  {
    slug: "project-differently", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "Pick a project — what would you do differently or improve next?",
    tags: ["reflection", "judgment"],
    shortAnswer: "Shows self-awareness. E.g. Depot: move rate-limiting to Redis for multi-instance, add refresh tokens, and swap localStorage review-state for a synced store. Recall: same. Have one honest, concrete improvement per project — not 'nothing'.",
    answer: `Interviewers love this — it shows **judgment and self-awareness**. Have one honest, concrete answer per project:
- **Depot:** rate-limiting is in-memory (per-instance) — I'd move it to **Redis/Upstash** behind the same interface for multi-region; add **refresh tokens** for session revocation.
- **Recall:** review state is **localStorage** (per-device) — I'd sync it via a small KV so progress follows me across devices.
- **Pulse/Girder:** add more automated visual/perf regression coverage.

> Never say "nothing, it's perfect". Pick a real limitation you consciously accepted and explain the trade-off + the next step.`,
    related: ["sd-rate-limit", "depot-cors"],
  },
];
