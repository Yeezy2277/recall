// High-frequency CI/CD & DevOps interview questions.
export const cicd = [
  {
    slug: "cicd-ci-cd-cd", topic: "cicd", kind: "technical", difficulty: "easy",
    prompt: "Continuous Integration vs Delivery vs Deployment.",
    tags: ["fundamentals"],
    shortAnswer: "CI: merge + auto build/test on every change. Continuous Delivery: every green build is release-READY (deploy is a manual click). Continuous Deployment: every green build auto-ships to prod, no human gate.",
    answer: `- **CI** — integrate frequently; each push triggers **build + tests** so breakage is caught early.
- **Continuous Delivery** — every passing build is **release-ready**; shipping to prod is a **manual approval**.
- **Continuous Deployment** — every passing build **auto-deploys** to prod with no human gate (needs strong tests + monitoring + easy rollback).

CI is table stakes; CD is a maturity/risk choice.`,
    related: ["cicd-what-in-pipeline", "cicd-deploy-strategies"],
  },
  {
    slug: "cicd-branching", topic: "cicd", kind: "technical", difficulty: "easy",
    prompt: "Trunk-based development vs Git Flow.",
    tags: ["git", "workflow"],
    shortAnswer: "Trunk-based: short-lived branches merged to main daily, behind feature flags — fast integration, fewer merge conflicts, suits CD. Git Flow: long-lived develop/release/hotfix branches — heavier, suits scheduled releases. Most modern teams lean trunk-based.",
    answer: `- **Trunk-based** — everyone merges small changes to \`main\` frequently (short-lived branches), hiding unfinished work behind **feature flags**. Minimizes merge hell, enables continuous deployment.
- **Git Flow** — long-lived \`develop\`/\`release\`/\`hotfix\` branches; structured but heavier, better for versioned/scheduled releases.

Modern CD-oriented teams favor trunk-based + feature flags + PR review.`,
    related: ["cicd-feature-flags", "cicd-ci-cd-cd"],
  },
  {
    slug: "cicd-feature-flags", topic: "cicd", kind: "technical", difficulty: "medium",
    prompt: "What are feature flags and why use them?",
    tags: ["release", "flags"],
    shortAnswer: "Runtime toggles that decouple DEPLOY from RELEASE. Merge unfinished code dark, ship to prod safely, enable per-user/gradually, and kill a bad feature instantly without a redeploy. I introduced feature-toggling at Sberbank for safe releases.",
    answer: `Feature flags gate code behind a **runtime toggle**, separating **deploy** from **release**:
- merge incomplete work to \`main\` safely (dark),
- roll out gradually (%, cohort, internal-only),
- **kill switch** a broken feature instantly — no redeploy/rollback.

I introduced feature-toggling at **Sberbank** so features could ship and be rolled back without redeploys. Trade-off: flag debt — remove stale flags.`,
    related: ["cicd-branching", "cicd-rollback"],
  },
  {
    slug: "cicd-semver", topic: "cicd", kind: "technical", difficulty: "easy",
    prompt: "Semantic versioning — MAJOR.MINOR.PATCH.",
    tags: ["versioning"],
    shortAnswer: "MAJOR = breaking change, MINOR = backward-compatible feature, PATCH = backward-compatible fix. Consumers pin ranges (^1.2.0 allows minor/patch). Communicates compatibility at a glance.",
    answer: `\`MAJOR.MINOR.PATCH\`:
- **MAJOR** — incompatible/breaking API change.
- **MINOR** — new functionality, backward-compatible.
- **PATCH** — backward-compatible bug fix.

Ranges: \`^1.2.3\` allows minor+patch, \`~1.2.3\` allows patch only. It's a **contract** so consumers know when an upgrade can break them.`,
    related: [],
  },
  {
    slug: "cicd-docker", topic: "cicd", kind: "technical", difficulty: "medium",
    prompt: "Docker: image vs container, and why layers matter.",
    tags: ["docker", "containers"],
    shortAnswer: "An image is an immutable, layered filesystem+config template; a container is a running instance of it. Layers are cached, so ordering the Dockerfile (deps before source) maximizes cache hits and speeds builds. Multi-stage builds keep the final image small.",
    answer: `- **Image** — an immutable template: a stack of read-only **layers** (filesystem diffs) + config.
- **Container** — a running instance with a writable layer on top.

**Layer caching** drives build speed: put rarely-changing steps first (\`COPY package.json && npm ci\`) before \`COPY . .\`, so a source change doesn't re-install deps. **Multi-stage builds** compile in one stage and copy only artifacts into a slim final image.`,
    related: ["cicd-caching"],
  },
  {
    slug: "cicd-caching", topic: "cicd", kind: "technical", difficulty: "medium",
    prompt: "How do you speed up CI with caching?",
    tags: ["performance", "ci"],
    shortAnswer: "Cache dependencies keyed on the lockfile hash (node_modules / ~/.npm), cache build outputs, and use install commands that respect the cache (npm ci). Parallelize independent jobs; only run what changed in a monorepo.",
    answer: `Levers:
- **Dependency cache** keyed on the **lockfile hash** (\`actions/setup-node\` cache, or \`~/.npm\`); invalidate when the lock changes.
- **Build/artifact cache** (Next \`.next/cache\`, Turbo/Nx remote cache).
- **\`npm ci\`** over \`npm install\` (deterministic, lockfile-driven).
- **Parallelize** independent jobs (lint/test/build as a matrix) and **path-filter** so a monorepo only builds affected packages.`,
    related: ["cicd-what-in-pipeline", "cicd-monorepo"],
  },
  {
    slug: "cicd-deploy-strategies", topic: "cicd", kind: "technical", difficulty: "medium",
    prompt: "Blue-green vs canary vs rolling deployments.",
    tags: ["deploy"],
    shortAnswer: "Rolling: replace instances gradually. Blue-green: stand up a full new version, switch traffic instantly (easy rollback = switch back). Canary: send a small % of traffic to the new version, watch metrics, then ramp. Trade risk vs infra cost.",
    answer: `- **Rolling** — replace instances a few at a time; no extra fleet, but mixed versions during rollout.
- **Blue-green** — run the new version (green) alongside old (blue), flip the load balancer instantly; **rollback = flip back**. Costs double capacity briefly.
- **Canary** — route a **small %** to the new version, watch error/latency metrics, then ramp to 100%. Best risk control; needs good observability.`,
    related: ["cicd-rollback", "cicd-observability"],
  },
  {
    slug: "cicd-rollback", topic: "cicd", kind: "technical", difficulty: "medium",
    prompt: "How do you roll back a bad release safely?",
    tags: ["deploy", "reliability"],
    shortAnswer: "Prefer instant reversibility: redeploy the previous immutable build / flip blue-green / toggle a feature flag off. Decouple DB migrations (make them backward-compatible so old code still runs). Have a defined runbook, not ad-hoc panic.",
    answer: `Rollback options, fastest first:
- **Feature flag off** — instant, no deploy.
- **Re-promote the previous immutable build** (Vercel/blue-green: flip back).
- **Revert the commit** and redeploy.

The hard part is **DB migrations**: make them **backward-compatible** (expand → migrate → contract) so the previous app version still works after rollback. Rollback should be a **runbook**, not improvisation.`,
    related: ["cicd-feature-flags", "cicd-deploy-strategies"],
  },
  {
    slug: "cicd-secrets", topic: "cicd", kind: "technical", difficulty: "easy",
    prompt: "How do you manage secrets in CI/CD?",
    tags: ["security", "secrets"],
    shortAnswer: "Never commit secrets. Store them in the CI provider's encrypted secrets / a secret manager (GCP Secret Manager, Vault), inject as env at build/run time, scope minimally, and rotate. .env files are gitignored; .env.example documents keys.",
    answer: `- **Never in git.** Use the CI provider's **encrypted secrets** (GitHub Actions Secrets) or a **secret manager** (GCP Secret Manager, Vault, Doppler).
- Inject as **env vars** at build/runtime; keep \`.env\` gitignored with a committed \`.env.example\`.
- **Least privilege** (scoped tokens), **rotate** regularly, and prefer short-lived/OIDC credentials over long-lived keys.

At Paris Match my Cloud Run services read their Contentful tokens and webhook secret from GCP Secret Manager; CI authenticated to GCP via Workload Identity Federation (no long-lived keys).`,
    related: ["cicd-what-in-pipeline"],
  },
  {
    slug: "cicd-monorepo", topic: "cicd", kind: "technical", difficulty: "medium",
    prompt: "How does CI/CD change in a monorepo?",
    tags: ["monorepo"],
    shortAnswer: "Only build/test/deploy what CHANGED — path filtering or a task graph (Turbo/Nx) computing 'affected' projects. Cache aggressively (remote cache). Per-project deploy roots. I hit this exactly deploying subapps: each Vercel project's Root Directory points at its folder.",
    answer: `Key change: **don't rebuild everything on every commit**.
- **Path filtering** (Actions \`paths:\`) or a **task graph** (Turborepo/Nx) that computes the **affected** projects from the dependency graph.
- **Remote build cache** so unchanged packages are restored, not rebuilt.
- **Per-project deploy roots** — e.g. each Vercel project's *Root Directory* points at its subfolder (exactly how I deploy the RTE/Toolkit subapps from the cms-blog monorepo).`,
    related: ["cicd-caching", "cicd-what-in-pipeline"],
  },
  {
    slug: "cicd-testing-pyramid", topic: "cicd", kind: "technical", difficulty: "easy",
    prompt: "What's the testing pyramid?",
    tags: ["testing"],
    shortAnswer: "Many fast unit tests at the base, fewer integration tests in the middle, a thin layer of slow end-to-end tests at the top. Push logic down so most coverage is fast/cheap; use E2E only for critical user paths.",
    answer: `A shape guide for test mix:
- **Unit** (base, many) — pure logic, fast, isolated.
- **Integration** (middle, some) — modules working together (API + DB).
- **E2E** (top, few) — full user journeys through the UI; slow/flaky, so cover only **critical paths**.

I apply this literally: pure logic (clash engine, hashing, transforms) has many fast unit tests; a **thin Playwright smoke suite** covers the critical flows.`,
    related: ["cicd-flaky-tests", "react-logic-out"],
  },
  {
    slug: "cicd-flaky-tests", topic: "cicd", kind: "technical", difficulty: "medium",
    prompt: "How do you deal with flaky tests?",
    tags: ["testing", "reliability"],
    shortAnswer: "Quarantine + fix, don't blanket-retry. Root causes: timing/races (await real conditions, not sleeps), shared state, network. Make tests deterministic and isolated; a smoke test that skips gracefully when data is absent beats one that flakes.",
    answer: `Flaky tests erode trust in the whole suite. Approach:
- **Find the root cause** — usually timing/races (fix by awaiting a real condition, not \`sleep\`), shared state between tests, or real network.
- **Isolate** — fresh state per test, no ordering dependencies.
- **Quarantine** persistent flakes so they don't block, but **fix or delete** — don't paper over with infinite retries.

E.g. my Playwright article test **skips gracefully** when the CMS has no content (CI without creds) instead of failing.`,
    related: ["cicd-testing-pyramid"],
  },
  {
    slug: "cicd-preview-deploys", topic: "cicd", kind: "technical", difficulty: "easy",
    prompt: "What are preview (per-PR) deployments and why are they useful?",
    tags: ["deploy", "review"],
    shortAnswer: "Every PR gets its own live URL of that branch (Vercel/Netlify). Reviewers, designers and QA test the real thing before merge — catches visual/UX issues that code review misses, and de-risks main.",
    answer: `A **preview deployment** builds each PR/branch to its own **live URL** automatically. Value:
- reviewers/designers/PM test the **actual running change**, not a diff;
- catches visual/UX/runtime issues code review can't;
- keeps \`main\` safe — you validate before merging.

Vercel's git integration does this out of the box; the whole portfolio relies on it.`,
    related: ["cicd-what-in-pipeline", "cicd-deploy-strategies"],
  },
  {
    slug: "cicd-observability", topic: "cicd", kind: "technical", difficulty: "medium",
    prompt: "Logging, metrics, tracing — the three pillars of observability.",
    tags: ["observability", "monitoring"],
    shortAnswer: "Logs = discrete events (what happened). Metrics = aggregated numbers over time (how much/how fast — for dashboards & alerts). Traces = a request's path across services (where the time went). You need all three to debug prod, plus alerting on SLOs.",
    answer: `- **Logs** — timestamped events; great for the specifics of one request. Use **structured** (JSON) logs.
- **Metrics** — numeric time series (latency, error rate, throughput); cheap to aggregate → dashboards + **alerts** on SLOs.
- **Traces** — follow a single request across services to see **where latency lives**.

Rule: alert on **symptoms users feel** (error rate, p95 latency), not every internal blip.`,
    related: ["cicd-deploy-strategies"],
  },
];
