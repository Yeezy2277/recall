/**
 * Seed Recall with a starter knowledge base — real deep-dives on the portfolio
 * repos, behavioral STAR skeletons, and technical banks. Idempotent by slug.
 *
 *   npm run seed              # create/update, skipping anything unchanged
 *   npm run seed -- --prune   # also delete entries whose slug was removed
 *   npm run seed -- --dry-run # report what would change, write nothing
 *
 * Change-detected: entries that already match are left untouched (no republish),
 * which keeps re-runs fast and well under the CMA rate limit. `--prune` removes
 * orphans left behind by a rename/removal (see the exp-medellin → exp-sao-paulo
 * rename, which this now handles automatically).
 */
import {
  getConfig,
  parseFlags,
  getEnvironment,
  loadBySlug,
  upsertBySlug,
  prune,
  reportStats,
} from "./lib/cma.mjs";
import { javascript } from "./data/javascript.mjs";
import { typescript } from "./data/typescript.mjs";
import { react } from "./data/react.mjs";
import { cicd } from "./data/cicd.mjs";
import { systemDesign } from "./data/system-design.mjs";
import { experience } from "./data/experience.mjs";
import { behavioral } from "./data/behavioral.mjs";
import { meta } from "./data/meta.mjs";
import { reposExtra } from "./data/repos-extra.mjs";
import { wire } from "./data/wire.mjs";
import { podium } from "./data/podium.mjs";
import { girder } from "./data/girder.mjs";
import { standardsPass } from "./data/standards-pass.mjs";
import { performance } from "./data/performance.mjs";
import { accessibility } from "./data/accessibility.mjs";
import { security } from "./data/security.mjs";
import { vetting } from "./data/vetting.mjs";
import { market } from "./data/market.mjs";
import { contentful } from "./data/contentful.mjs";

const topics = [
  { slug: "my-repos", title: "My Repos", emoji: "🗂️", order: 0, description: "Deep-dives on the portfolio projects — be fluent when they open your code." },
  { slug: "my-experience", title: "My Experience", emoji: "💼", order: 1, description: "Your CV, decisions and trade-offs from real roles." },
  { slug: "behavioral", title: "Behavioral", emoji: "🎭", order: 2, description: "STAR stories mapped to common prompts." },
  { slug: "javascript", title: "JavaScript", emoji: "🟨", order: 3, description: "Language fundamentals." },
  { slug: "typescript", title: "TypeScript", emoji: "🔷", order: 4, description: "Types, generics, structural typing." },
  { slug: "react", title: "React", emoji: "⚛️", order: 5, description: "Rendering, hooks, performance." },
  { slug: "cicd", title: "CI/CD & DevOps", emoji: "🚀", order: 6, description: "Pipelines, deploys, quality gates." },
  { slug: "system-design", title: "System Design", emoji: "🏗️", order: 7, description: "APIs, caching, trade-offs." },
  { slug: "interview-meta", title: "Interview Meta", emoji: "🧭", order: 8, description: "Why-us, questions to ask, comp, remote, closing." },
  { slug: "web-performance", title: "Web Performance", emoji: "⚡", order: 9, description: "Core Web Vitals, loading, rendering." },
  { slug: "accessibility", title: "Accessibility", emoji: "♿", order: 10, description: "Semantic HTML, ARIA, keyboard, WCAG." },
  { slug: "security", title: "Security", emoji: "🔒", order: 11, description: "XSS, CSRF, CSP, auth, OWASP." },
  { slug: "contentful", title: "Contentful", emoji: "🧩", order: 12, description: "APIs, content modeling, migrations, preview, apps, scale." },
];

const coreQuestions = [
  // ---------------- My Repos ----------------
  {
    slug: "depot-two-auth", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "Walk me through Depot's auth. Why two separate mechanisms?",
    tags: ["auth", "security", "depot"],
    shortAnswer: "Admin = bcrypt password + signed httpOnly JWT session. Delivery = high-entropy `depot_` bearer token, SHA-256 hashed. Two audiences, two threat models.",
    answer: `Depot has **two auth surfaces** because it serves two audiences:

- **Admin (humans):** email + password. Passwords are **bcrypt** (cost 10, salted). On login I issue a signed **HS256 JWT** in an **httpOnly, secure, sameSite=lax** cookie via \`jose\`. Stateless — no session table — which keeps it edge-friendly.
- **Delivery (machines):** a \`depot_\` bearer token (32 bytes of entropy). Stored only as a **SHA-256 hash**, shown once at creation.

**Why SHA-256 for tokens but bcrypt for passwords?** bcrypt is deliberately *slow* to resist brute-force on low-entropy human passwords. A delivery token is 32 random bytes — brute force is already infeasible — so I want a *fast* hash I can run on every read without adding latency. Right tool per entropy profile.`,
    related: ["depot-cors", "depot-lazy-db"],
  },
  {
    slug: "depot-cors", topic: "my-repos", kind: "repo", difficulty: "hard",
    prompt: "Your delivery API is CORS-open. Would you ship that to production?",
    tags: ["cors", "security", "depot"],
    shortAnswer: "Open is fine for a public demo. For prod I built a per-token origin allowlist: empty = open, set = the browser Origin must match (echoed back, else 403). Preflight handled per route; server-to-server still works.",
    answer: `For the *public demo* an open \`Access-Control-Allow-Origin: *\` is intentional. But I built the production answer as a **feature, not a hand-wave**:

Each delivery token carries an optional **origin allowlist**:
- **Empty** → open (\`*\`).
- **Set** → the request's \`Origin\` must be in the list; the response **echoes that exact origin** (credentials-safe), and a mismatched origin gets **403**.
- **No Origin header** (curl / server-to-server) → allowed, since there's no browser CORS context to satisfy.

CORS is set **dynamically per token** in the route handler (not statically in \`next.config\`), and there's an **OPTIONS** handler for preflight — which can't see the token, so it responds permissively and the actual GET enforces.

The honest limitation: \`Origin\` is browser-supplied, so this scopes *browser* consumers, not server-to-server. That's the right boundary for a delivery API.`,
    related: ["depot-two-auth", "sd-rate-limit"],
  },
  {
    slug: "rte-round-trip", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "How do you keep a custom rich-text editor's output valid for Contentful?",
    tags: ["contentful", "editor", "rte"],
    shortAnswer: "A transform layer converts Contentful Rich Text ⇄ Plate/Slate, and it's round-trip unit-tested in BOTH directions so the stored JSON always stays schema-valid Contentful.",
    answer: `The hard part of a custom Contentful editor isn't the UI — it's **owning the editing surface while still storing schema-valid CDA content**.

I keep a dedicated **transform layer** (\`src/transform.ts\`) that converts:
- Contentful Rich Text document → Plate/Slate value (to load), and
- Plate/Slate value → Contentful Rich Text document (to save).

It's **round-trip tested**: \`contentful → plate → contentful\` must equal the original (and vice-versa). That test is the contract — it means the editor can own the UX entirely while the persisted document is always 100% valid Contentful. If someone adds a node type without both directions, a test fails.`,
    related: ["react-controlled-editor"],
  },
  {
    slug: "girder-pure-engine", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "Girder is a 3D viewer — how do you unit-test clash detection?",
    tags: ["testing", "architecture", "girder"],
    shortAnswer: "The clash-detection engine is pure geometry, fully separated from three.js rendering. So it's tested headlessly with plain `node --test` — no WebGL, no DOM.",
    answer: `The key decision in Girder is **separating the clash-detection engine from the renderer**.

- The **engine** is pure: it takes geometry (bounding boxes / meshes) and returns clashes. No three.js, no DOM, no WebGL.
- The **viewer** (three.js) is a thin layer that just *draws* what the engine computes.

Because the engine is pure, I unit-test it headlessly with \`node --test\` — feed known geometry, assert the clashes. The test suite actually caught a real routing/indexing mistake during development. This is the general principle: **push logic out of the framework so it's testable in isolation**, and keep the framework layer dumb.`,
    related: ["pulse-decoupled", "react-logic-out"],
  },
  {
    slug: "pulse-decoupled", topic: "my-repos", kind: "repo", difficulty: "hard",
    prompt: "Pulse runs at 60fps in React. How, without React re-rendering constantly?",
    tags: ["performance", "canvas", "pulse"],
    shortAnswer: "The world simulation ticks in a store and paints on <canvas> inside a requestAnimationFrame loop — completely outside React's render cycle. React only renders the static chrome; the hot path never touches the VDOM.",
    answer: `Pulse **decouples the hot path from React entirely**:

- A deterministic world **ticks** (~4 Hz) into an observable store.
- A **\`requestAnimationFrame\`** loop reads that store and paints on \`<canvas>\` at 60fps.
- **React never re-renders on the hot path.** It renders the static chrome (headers, controls) once; the animation lives in imperative canvas code.

The trap people fall into is driving 60fps through \`setState\` → thousands of VDOM diffs → jank. Canvas + rAF sidesteps the reconciler completely. React is for the *UI shell*; the *simulation and rendering* are plain imperative code. The debounced event feed is the one place they meet, and it's debounced precisely so canvas throughput doesn't flood React.`,
    related: ["girder-pure-engine", "react-when-not-memo"],
  },
  {
    slug: "lumen-isr-webhook", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "In Lumen, how does published content appear without a redeploy?",
    tags: ["nextjs", "isr", "contentful", "lumen"],
    shortAnswer: "ISR: pages are static but revalidate on a window. For instant, a Contentful publish webhook hits an on-demand revalidation endpoint. A separate webhook computes reading time on publish.",
    answer: `Two layers:

1. **ISR (Incremental Static Regeneration):** pages are statically generated and revalidate at most once per window. That gives static-CDN performance while still picking up new posts. I run a short window so edits appear within ~a minute.
2. **On-demand revalidation:** a **Contentful publish webhook** calls a revalidation route (with a shared secret) so a publish shows up **instantly** instead of waiting for the window.

There's also a webhook that computes **reading time** on publish and writes it back — so the CMS stays the source of truth and the frontend never recomputes it per request.`,
    related: ["cicd-what-in-pipeline", "sd-cache-invalidation"],
  },
  {
    slug: "depot-lazy-db", topic: "my-repos", kind: "repo", difficulty: "medium",
    prompt: "Why is Depot's database client lazy-initialized?",
    tags: ["nextjs", "architecture", "depot"],
    shortAnswer: "So `next build` and CI succeed with no live DB. A Proxy defers the connection until the first real query; importing the module never touches DATABASE_URL.",
    answer: `\`next build\` imports route modules to collect metadata. If the DB client connected at import time, a build (or CI) with no \`DATABASE_URL\` would crash.

So the client is wrapped in a **Proxy** that initializes on first *property access* — the first real query — not at import. Importing the module is free; a missing \`DATABASE_URL\` throws a clear error only when you actually query. Combined with the Neon **HTTP** driver (stateless per request, no pool to exhaust in serverless), the build stays green and the runtime stays serverless-safe.`,
    related: ["depot-two-auth", "cicd-what-in-pipeline"],
  },
  {
    slug: "quality-codeql-vs-sonar", topic: "my-repos", kind: "repo", difficulty: "easy",
    prompt: "Why did you use CodeQL instead of SonarCloud?",
    tags: ["quality", "cicd"],
    shortAnswer: "CodeQL is GitHub-native, free for public repos, needs no token or third-party account, and runs on Actions runners. Fewer moving parts, same signal for a portfolio.",
    answer: `SonarCloud needs a token and an external account, and it fought me on setup for public repos. **CodeQL** is GitHub-native static analysis: **no token**, free for public repos, results in the Security tab, gates PRs. For a portfolio it's the same "static analysis + quality gate" signal with **one fewer external dependency** in the pipeline. I kept ESLint + \`tsc --strict\` + unit tests + Lighthouse CI alongside it.`,
    related: ["cicd-what-in-pipeline"],
  },
  {
    slug: "infra-git-identity", topic: "my-repos", kind: "repo", difficulty: "easy",
    prompt: "You have a work and a personal git identity. How do you avoid committing with the wrong one?",
    tags: ["git", "devops"],
    shortAnswer: "Host-based `includeIf` in ~/.gitconfig: any repo with a github.com remote uses the personal identity automatically; everything else keeps the work default. Zero manual switching.",
    answer: `I use git's **conditional includes** keyed on the *remote URL*:

\`\`\`ini
[includeIf "hasconfig:remote.*.url:https://github.com/**"]
  path = ~/.gitconfig-github   ; personal identity
[includeIf "hasconfig:remote.*.url:git@github.com:**"]
  path = ~/.gitconfig-github
\`\`\`

Global default = work; any repo whose remote is \`github.com\` auto-switches to the personal identity. No per-repo config, no manual toggling — the host decides. I matched on the *known* host (github.com) rather than the work host so it's robust even for self-hosted GitLab.`,
    related: [],
  },

  // ---------------- Behavioral (STAR) ----------------
  {
    slug: "beh-ownership", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a time you owned something end-to-end.",
    tags: ["ownership", "star"],
    shortAnswer: "Paris Match feeds platform: I built most of it from webhook to CDN (Cloud Run receiver, Pub/Sub, Node worker, RSS + Google News sitemaps + MSN/Yahoo/Flipboard partner feeds), containerized it, and owned its correctness, including breaking a self-triggering webhook loop.",
    answer: `**Situation:** Paris Match needed automated feeds (RSS, Google News sitemaps, partner feeds) generated from Contentful as content changes.

**Task:** Build and own the pipeline, not just a script.

**Action:** I built most of it: a **Cloud Run receiver** validating Contentful webhook signatures, **Pub/Sub** for decoupling, a **Node.js worker** generating feeds into **GCS** behind the CDN; partner feeds for **MSN, Yahoo, Flipboard**; dynamic taxonomy and homepage feeds; parallel generation and a concurrency-controlled queue; environment-aware URLs and env filtering. I containerized the services; our platform engineer owned the GKE deploy workflows.

**Result:** Feeds regenerate automatically on publish across dev/pre-prod/prod, and when the Post Feed sync started triggering itself I fixed it at the root (\`exp-paris-feedback-loop\`).

> Keep S/T short, spend time on Action + Result. Be explicit about the infra split: precision is credibility.`,
    related: ["exp-paris-feedback-loop", "beh-hard-decision", "cicd-what-in-pipeline"],
  },
  {
    slug: "beh-hard-decision", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Describe a difficult technical decision and how you made it.",
    tags: ["decision-making", "star"],
    shortAnswer: "Deploy path for the CMS apps: the 'official' Contentful Hosting upload needed OAuth a CI token can't provide. I pivoted the pipeline to Vercel deploys — same artifact, unblocked CI.",
    answer: `**Situation** — The editor apps were meant to deploy to Contentful Hosting, but the upload API needed an OAuth flow a CI token can't do (it 404'd with a PAT).

**Task** — Keep the same bundle serving both the public demo and the in-CMS iframe, without a manual OAuth step in CI.

**Action** — I weighed options (interactive local upload vs. CI-friendly hosting), and pivoted the deploy to **Vercel** — the *same* bundle the CMS iframe loads, but deployable from CI with a token. I documented the trade-off in the workflow so the reasoning is visible.

**Result** — CI went green and deploys became reproducible. The lesson I'd give: when the "official" path fights the constraint (here: no OAuth in CI), find the path that preserves the *artifact* and the *user-facing behavior* while fitting the constraint.`,
    related: ["beh-ownership", "quality-codeql-vs-sonar"],
  },

  // ---------------- JavaScript ----------------
  {
    slug: "js-event-loop", topic: "javascript", kind: "technical", difficulty: "medium",
    prompt: "Explain the event loop: microtasks vs macrotasks.",
    tags: ["event-loop", "async"],
    shortAnswer: "Call stack runs to empty, then ALL microtasks (promises, queueMicrotask) drain, then ONE macrotask (timers, I/O, events), then microtasks again. Microtasks always beat the next macrotask.",
    answer: `The engine runs the **call stack** to empty, then:

1. Drains the **microtask queue** *completely* — Promise callbacks, \`queueMicrotask\`, \`await\` continuations, MutationObserver.
2. Runs **one macrotask** — \`setTimeout\`/\`setInterval\`, I/O, UI events, \`setImmediate\` (Node).
3. Repeat (render may happen between).

Key: after every macrotask, **all** pending microtasks run before the next macrotask.

\`\`\`js
console.log(1);
setTimeout(() => console.log(4));      // macrotask
Promise.resolve().then(() => console.log(3)); // microtask
console.log(2);
// → 1, 2, 3, 4
\`\`\`

A microtask that schedules microtasks can starve macrotasks — that's a real footgun.`,
    related: ["js-closures", "react-useeffect"],
  },
  {
    slug: "js-closures", topic: "javascript", kind: "technical", difficulty: "easy",
    prompt: "What is a closure and where do they bite in practice?",
    tags: ["closures", "scope"],
    shortAnswer: "A function plus the lexical scope it captured. Classic bite: capturing a loop variable (use let, not var) or a stale value in an event handler / useEffect.",
    answer: `A **closure** is a function bundled with references to its surrounding **lexical scope** — it keeps those variables alive after the outer function returns.

Where they bite:
- **Loop capture** with \`var\` — every callback shares one binding. \`let\` gives per-iteration bindings.
- **Stale closures** in React — a handler or \`useEffect\` captures a value from an old render; fix with the dependency array or a functional updater (\`setX(x => x+1)\`).

\`\`\`js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)); // 3,3,3
for (let i = 0; i < 3; i++) setTimeout(() => console.log(i)); // 0,1,2
\`\`\``,
    related: ["js-event-loop", "react-useeffect"],
  },

  // ---------------- TypeScript ----------------
  {
    slug: "ts-structural", topic: "typescript", kind: "technical", difficulty: "medium",
    prompt: "What does 'structural typing' mean in TypeScript?",
    tags: ["types", "structural"],
    shortAnswer: "Compatibility is by shape, not by name. If an object has the required members, it's assignable — no explicit 'implements' needed. Contrast nominal typing (Java/C#).",
    answer: `TypeScript is **structurally typed**: two types are compatible if their *shapes* match, regardless of names or declared inheritance ("duck typing").

\`\`\`ts
interface Point { x: number; y: number }
const p = { x: 1, y: 2, z: 3 };
const q: Point = p; // ✅ extra props fine on assignment from a variable
\`\`\`

Contrast **nominal** typing (Java/C#) where you must explicitly \`implements\`. Consequences: you get flexibility (any conforming object works), but also surprising assignability. Excess-property checks only fire on **fresh object literals**, which is why the example above passes but \`const q: Point = { x, y, z }\` errors.`,
    related: ["ts-unknown-any", "ts-generics"],
  },
  {
    slug: "ts-unknown-any", topic: "typescript", kind: "technical", difficulty: "easy",
    prompt: "`unknown` vs `any` — when do you reach for each?",
    tags: ["types", "safety"],
    shortAnswer: "`any` opts out of checking (contagious, unsafe). `unknown` is the safe top type: you can hold anything but must narrow before using it. Prefer `unknown` at trust boundaries (JSON, API responses).",
    answer: `- **\`any\`** disables type checking on that value and *spreads* — anything it touches becomes unsafe. Avoid except as a deliberate escape hatch.
- **\`unknown\`** is the type-safe top type: you can assign anything *to* it, but you can't *use* it until you **narrow** (typeof, instanceof, a schema like Zod).

\`\`\`ts
function parse(json: string): unknown { return JSON.parse(json); }
const data = parse(input);
if (typeof data === "object" && data && "id" in data) { /* safe */ }
\`\`\`

Rule of thumb: **\`unknown\` at every trust boundary** (network, JSON, \`localStorage\`), then validate inward.`,
    related: ["ts-structural"],
  },
  {
    slug: "ts-generics", topic: "typescript", kind: "technical", difficulty: "medium",
    prompt: "Why generics, and what's a constraint?",
    tags: ["generics"],
    shortAnswer: "Generics preserve the relationship between input and output types instead of widening to any. A constraint (`T extends X`) restricts what T can be so you can use its members.",
    answer: `Generics let a function/type stay **relational**: the output type depends on the input type, rather than collapsing to \`any\`/\`unknown\`.

\`\`\`ts
function first<T>(arr: T[]): T | undefined { return arr[0]; }
const n = first([1, 2, 3]); // number | undefined — not any
\`\`\`

A **constraint** bounds the parameter so you can safely use members:

\`\`\`ts
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
\`\`\`

Without \`extends { length: number }\`, \`.length\` wouldn't be known to exist.`,
    related: ["ts-structural", "ts-unknown-any"],
  },

  // ---------------- React ----------------
  {
    slug: "react-useeffect", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "How do you reason about useEffect dependencies and cleanup?",
    tags: ["hooks", "effects"],
    shortAnswer: "The dep array declares what the effect reads; missing deps = stale closures. Return a cleanup to undo subscriptions/timers — it runs before the next effect and on unmount. Effects are for syncing with external systems, not deriving state.",
    answer: `\`useEffect\` **synchronizes with an external system** (subscriptions, timers, non-React widgets). Mental model:

- The **dependency array** lists everything the effect reads from render scope. Omit one → **stale closure**. (The lint rule is usually right.)
- The **cleanup** function undoes the effect; it runs **before the next effect run** and on **unmount** — essential for subscriptions/timers to avoid leaks and double-fires.

\`\`\`ts
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id); // cleanup
}, [tick]);
\`\`\`

Anti-patterns: using effects to *derive* state (compute during render instead), or to *transform* props (do it inline). If you're "syncing state to state," you probably don't need an effect.`,
    related: ["react-when-not-memo", "js-closures"],
  },
  {
    slug: "react-when-not-memo", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "When should you NOT reach for useMemo / React.memo?",
    tags: ["performance", "memoization"],
    shortAnswer: "Memoization has a cost (allocation + comparison). Skip it for cheap computations and rarely-changing trees. Reach for it only when you've measured a real re-render/compute problem, or to stabilize a reference a dependency array needs.",
    answer: `Memoization isn't free — you pay allocation + a comparison every render, plus cognitive overhead. Default to **not** memoizing; reach for it when:

1. You **measured** an expensive computation re-running, or
2. A child is expensive and re-renders from an unstable prop reference (\`React.memo\` + \`useCallback\`), or
3. You need a **stable reference** for a dependency array / context value.

Premature \`useMemo\` everywhere makes code noisier and can be net-negative. "Make it correct, measure, then memoize the hot spot." (React Compiler is starting to automate this, which reinforces: don't hand-memoize on vibes.)`,
    related: ["react-useeffect", "pulse-decoupled"],
  },
  {
    slug: "react-logic-out", topic: "react", kind: "technical", difficulty: "medium",
    prompt: "How do you keep business logic testable in a React app?",
    tags: ["architecture", "testing"],
    shortAnswer: "Push logic into plain functions/modules with no React or DOM imports, and keep components thin. Then unit-test the logic headlessly (like Girder's clash engine, Depot's hashing/rate-limit).",
    answer: `Keep the **logic framework-free** and the **components thin**. If a function imports React or the DOM, it's hard to test; if it's pure, it's trivial.

I do this deliberately across the portfolio: Girder's **clash engine** is pure geometry (tested with \`node --test\`, no WebGL); Depot's **password/token hashing** and **rate-limit window** live in plain modules so the tests never boot Next; the RTE **transform** is a pure function round-trip-tested both ways.

The payoff: fast, reliable unit tests without spinning up jsdom or a renderer, and the components become a thin declarative shell over tested logic.`,
    related: ["girder-pure-engine", "depot-two-auth"],
  },
  {
    slug: "react-controlled-editor", topic: "react", kind: "technical", difficulty: "hard",
    prompt: "How do you integrate a complex controlled input (like a rich-text editor) with React state?",
    tags: ["state", "editor"],
    shortAnswer: "Let the editor own its internal document (uncontrolled/imperative), and sync to React state at boundaries (onChange, save) — don't round-trip every keystroke through setState. Serialize to/from your storage model at the edges.",
    answer: `A heavy editor (Slate/Plate) manages its own internal tree efficiently. Fighting that by controlling every keystroke through \`setState\` causes jank and cursor bugs.

Approach: let the editor **own its document** internally; sync to React/app state at **boundaries** — \`onChange\` (debounced if needed) and on **save**. Convert to/from your **storage model** (Contentful Rich Text) with a transform at those edges, not per keystroke. This is the same "decouple the hot path" idea as Pulse: the editor's internal updates are fast and imperative; React only sees the summarized state it needs.`,
    related: ["rte-round-trip", "pulse-decoupled"],
  },

  // ---------------- CI/CD ----------------
  {
    slug: "cicd-what-in-pipeline", topic: "cicd", kind: "technical", difficulty: "easy",
    prompt: "Walk me through your CI/CD pipeline.",
    tags: ["pipeline", "github-actions"],
    shortAnswer: "GitHub Actions on push/PR: install (cached) → lint → typecheck → unit tests → build. Plus E2E (Playwright), Lighthouse CI, and CodeQL. Deploy via Vercel git integration; Contentful edits via ISR/webhook. Secrets in repo settings.",
    answer: `On every push/PR (GitHub Actions):

1. **Install** deps (npm cache keyed on lockfile).
2. **Lint** (ESLint) → **Typecheck** (\`tsc --noEmit\`, strict) → **Unit tests** (\`node --test\`).
3. **Build**.

Alongside: **Playwright** smoke tests (E2E), **Lighthouse CI** (asserts Perf/A11y/SEO thresholds), **CodeQL** (security). **Deploy** is Vercel's git integration — push to \`main\` deploys; subapps use per-project Root Directory. Content changes don't need a deploy (ISR + Contentful webhook). Secrets (Contentful tokens, etc.) live in repo → Settings → Secrets, injected as env at build/test time.`,
    related: ["quality-codeql-vs-sonar", "lumen-isr-webhook", "depot-lazy-db"],
  },

  // ---------------- System Design ----------------
  {
    slug: "sd-rate-limit", topic: "system-design", kind: "technical", difficulty: "medium",
    prompt: "How would you rate-limit a public API, and what's the trade-off of your approach?",
    tags: ["rate-limit", "api"],
    shortAnswer: "Fixed/sliding window keyed by client (IP or token). In-memory is simplest but per-instance; for multi-region you move the counter to Redis/Upstash behind the same interface. Return 429 + X-RateLimit headers.",
    answer: `Key by **client identity** (IP for anonymous, token for authed), count requests per **window**, reject over budget with **429** + \`X-RateLimit-Limit/Remaining/Reset\` headers.

Trade-off I made in Depot: an **in-memory fixed window** — dead simple, zero infra, great for a single instance and unit-testable. Its limit: it's **per-instance**, so a multi-region/serverless deployment needs a shared store. The clean move is to keep the same \`limit()\` interface and swap the backend for **Redis/Upstash** (atomic INCR + TTL, or a sliding-window log). I put the pure algorithm in its own module so both the test and a future Redis version share it.`,
    related: ["depot-cors", "cicd-what-in-pipeline"],
  },
  {
    slug: "sd-cache-invalidation", topic: "system-design", kind: "technical", difficulty: "medium",
    prompt: "How do you serve content fast but keep it fresh? (caching & invalidation)",
    tags: ["caching", "isr"],
    shortAnswer: "Serve from a static/CDN cache with a revalidation window (stale-while-revalidate), and add event-driven invalidation (webhook → purge/revalidate) for instant updates. Freshness vs. latency is the dial.",
    answer: `The dial is **freshness vs. latency/cost**. My default:

- **Cache aggressively** (static generation / CDN) with **stale-while-revalidate** — users always get a fast response; the cache refreshes in the background after a window.
- **Event-driven invalidation** on top: when the source changes (a **Contentful publish webhook**), fire an **on-demand revalidation/purge** so critical updates are instant instead of waiting for the window.

That's exactly Lumen's setup (ISR + webhook). The general principle: time-based revalidation gives you a *floor* on freshness cheaply; event-based invalidation gives you *instant* where it matters. "There are only two hard things…" — so make invalidation **event-driven and idempotent**.`,
    related: ["lumen-isr-webhook", "sd-rate-limit"],
  },
];

const questions = [
  ...coreQuestions,
  ...javascript,
  ...typescript,
  ...react,
  ...cicd,
  ...systemDesign,
  ...experience,
  ...behavioral,
  ...meta,
  ...reposExtra,
  ...wire,
  ...podium,
  ...girder,
  ...standardsPass,
  ...performance,
  ...accessibility,
  ...security,
  ...vetting,
  ...market,
  ...contentful,
];

async function run() {
  const cfg = getConfig();
  const flags = parseFlags();
  const { LOCALE } = cfg;
  const f = (v) => ({ [LOCALE]: v });
  const link = (id) => ({ sys: { type: "Link", linkType: "Entry", id } });

  // Fail fast on bad data (broken `related`/`topic` refs, duplicate slugs)
  // before touching Contentful — the same check CI runs. Dynamic import keeps
  // the seed ⇄ validator module graph acyclic.
  const { validateContent } = await import("./validate-content.mjs");
  validateContent({ topics, questions });

  const env = await getEnvironment(cfg);
  const topicCache = await loadBySlug(env, "prepTopic", LOCALE);
  const questionCache = await loadBySlug(env, "prepQuestion", LOCALE);

  const stats = { created: 0, updated: 0, unchanged: 0, deleted: 0 };
  let linked = 0;

  // Pass 1: topics.
  const topicId = {};
  for (const t of topics) {
    const e = await upsertBySlug(env, topicCache, "prepTopic", t.slug, {
      title: f(t.title), slug: f(t.slug), emoji: f(t.emoji ?? ""),
      description: f(t.description ?? ""), order: f(t.order ?? 100),
    }, { locale: LOCALE, stats, dryRun: flags.dryRun });
    topicId[t.slug] = (e ?? topicCache.get(t.slug))?.sys.id;
  }

  // Pass 2: questions without relations. Creates any new entries so their ids
  // exist before Pass 3 wires `related` (which points at other questions).
  const qId = {};
  for (const q of questions) {
    const e = await upsertBySlug(env, questionCache, "prepQuestion", q.slug, {
      prompt: f(q.prompt), slug: f(q.slug),
      topic: f(link(topicId[q.topic])),
      kind: f(q.kind), difficulty: f(q.difficulty ?? "medium"),
      shortAnswer: f(q.shortAnswer ?? ""), answer: f(q.answer ?? ""),
      tags: f(q.tags ?? []),
    }, { locale: LOCALE, stats, dryRun: flags.dryRun });
    qId[q.slug] = (e ?? questionCache.get(q.slug))?.sys.id;
  }

  // Pass 3: link `related` — writes only when the resolved link set changed.
  for (const q of questions) {
    const entry = questionCache.get(q.slug);
    if (!entry) continue; // dry-run: entry not created yet
    const desired = (q.related ?? []).filter((s) => qId[s]).map((s) => link(qId[s]));
    const current = entry.fields.related?.[LOCALE] ?? [];
    const same =
      JSON.stringify(current.map((l) => l.sys?.id)) ===
      JSON.stringify(desired.map((l) => l.sys.id));
    if (same && entry.isPublished() && !entry.isUpdated()) continue;
    linked++;
    if (flags.dryRun) continue;
    entry.fields.related = f(desired);
    const updated = await (await entry.update()).publish();
    questionCache.set(q.slug, updated);
  }

  // Pass 4: prune orphans left by renamed/removed slugs.
  if (flags.prune) {
    stats.deleted += await prune(topicCache, topics.map((t) => t.slug), {
      dryRun: flags.dryRun, label: "topic",
    });
    stats.deleted += await prune(questionCache, questions.map((q) => q.slug), {
      dryRun: flags.dryRun, label: "question",
    });
  } else {
    const orphans = questions.length && [...questionCache.keys()].filter(
      (s) => !questions.some((q) => q.slug === s),
    );
    if (orphans && orphans.length) {
      console.log(
        `note: ${orphans.length} orphan question(s) in Contentful not in the ` +
          `dataset — run \`npm run seed -- --prune\` to remove them.`,
      );
    }
  }

  console.log(
    `${flags.dryRun ? "[dry-run] " : ""}topics ${topics.length}, ` +
      `questions ${questions.length}, relation writes ${linked}`,
  );
  reportStats(stats, { dryRun: flags.dryRun });
}

// Export the assembled dataset so `validate-content.mjs` can check it without
// Contentful credentials (used by CI). Only run the seed when executed directly.
export { topics, questions };

if (import.meta.url === `file://${process.argv[1]}`) {
  run().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
