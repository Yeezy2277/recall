// "My Experience" — factual walk-throughs grounded in the résumé. These are
// honest restatements shaped for interview delivery. Enrich the specifics
// (metrics, stories) as you rehearse; behavioral STAR cards live in ./behavioral.
export const experience = [
  {
    slug: "exp-pitch", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about yourself / walk me through your background.",
    tags: ["pitch", "intro"],
    shortAnswer: "60-sec Present → Past → Future: Now (full-stack engineer who started in frontend, 6 yrs React/TS, Node.js APIs since 2020, backend a main part of the work since 2025; own the operator-facing app of a B2B iGaming platform and its NestJS BFF, plus Java services under review) → Proof (Paris Match: event-driven feeds platform + the newsroom's rich-text editor; EvionRP real-time game UI) → Why here (a remote B2B contract with a product team, owning features end-to-end).",
    answer: `A clean **Present → Past → Future** structure (~45–60s):

- **Present:** "I'm a **full-stack engineer who started in frontend**. I've built web apps in **React and TypeScript** for six years, mostly data-heavy tools, editors and real-time interfaces, I've written **Node.js** APIs since 2020, and since 2025 backend services are a main part of my work. Right now I'm at **Anakatech**, a B2B platform for regulated gaming operators, where I own the operator-facing app from the React frontend through its NestJS layer, and ship changes into the **Java/Spring** services when a feature needs it."
- **Past (proof):** "Before that, at **Paris Match**, I built most of their **event-driven feeds platform**, Contentful webhooks through Pub/Sub to a Node worker publishing RSS and Google News sitemaps for MSN, Yahoo and Flipboard, and the newsroom's **custom rich-text editor**. Earlier, at EvionRP, I owned the UI framework of a **real-time multiplayer game client**."
- **Future (why you):** "I work as a **remote B2B contractor**, and I'm looking for a product team where I can own features end-to-end. I've rebuilt patterns from my NDA work publicly, happy to walk through any of it."

> Practice out loud until it's 45–60s and natural. End by inviting them in ("happy to go deeper on any of it").
> **For an AI / AI Product role:** open with "I'm a product engineer who builds LLM features end to end", then Porter (RAG, agent, evals in CI, live), then the agentic work at jobs (Claude Code with MCP at Paris Match, daily at Anakatech), then the six years of product UI and services. See \`exp-ai-positioning\` for the "no commercial LLM" follow-up.
> For a full-stack role, lead with Paris Match's feeds platform (webhooks, Pub/Sub, a Node worker) before the frontend work; for a frontend role, lead with the operator-facing app and the editor. Same facts, different order.`,
    related: ["exp-anakatech", "exp-media-client", "exp-why-b2b", "exp-frontend-or-fullstack", "exp-ai-positioning"],
  },
  {
    slug: "exp-frontend-or-fullstack", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Your job titles say frontend but you apply for full-stack. Which are you?",
    tags: ["positioning", "fullstack", "frontend", "career-path"],
    shortAnswer: "\"A full-stack engineer who started in frontend.\" The titles are accurate for when I held them; the work moved. EvionRP: owned the frontend, its architecture and CI/CD. Paris Match (2025): most of what I built was Node.js, a webhook-driven feeds platform on Cloud Run and Pub/Sub. Anakatech now: features from the React app through the NestJS BFF, Java changes through review. Frontend is still where I'm strongest.",
    answer: `**The line:**
> "I'm a full-stack engineer who started in frontend. The titles were right when I held them, but the work moved toward the backend over the last two roles, and today I take features from the UI to the API."

**The path, in facts:**
- **Internetica (2020–2022):** mostly frontend (React, React Native, three.js), plus REST and GraphQL APIs in Node.js: Express with MongoDB I modelled and set up, NestJS on later projects.
- **Sberbank (2022–2023):** frontend only: feature flags, a shared component library.
- **EvionRP (2023–2025):** owned the frontend of a game client: the UI framework, Feature-Sliced Design, a UI kit, and the CI/CD setup; REST and GraphQL endpoints in NestJS when features needed them.
- **Paris Match (2025–2026):** mostly backend. A Cloud Run receiver that checks webhook signatures, Pub/Sub, a Node.js worker that publishes RSS and Google News sitemaps, a reading-time service; plus the editor as a Contentful app.
- **Anakatech (2026–):** the operator-facing app end to end: React, the NestJS BFF, Java/Spring Boot changes through backend review; a prize migration from a packed column to a table; N+1 queries replaced with paged ones.

**If they probe backend depth:** pick Wire (idempotency, dedup, queues), the feedback loop at Paris Match, the prize migration, and the N+1 fix. Say plainly where the limits are: Java is working proficiency through review, and infrastructure was a platform engineer's.

**Why the résumé says "Senior Full-stack Engineer" and the job titles say frontend:** the top line describes the work I do now; job titles are what the contracts said. Both are true.

> ⚠️ Don't rename past roles, don't call yourself a backend engineer, don't claim DevOps ownership.`,
    related: ["exp-pitch", "exp-anakatech", "exp-media-client", "exp-devops"],
  },
  {
    slug: "exp-media-client", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Walk me through your Paris Match role.",
    tags: ["paris-match", "contentful", "node", "media-client"],
    shortAnswer: "Part-time contract, Nov 2025 – Jun 2026, on Paris Match's Contentful platform. Built most of the event-driven feeds platform (webhook receiver on Cloud Run → Pub/Sub → Node worker → GCS/CDN: RSS, Google News sitemaps, MSN/Yahoo/Flipboard partner feeds, Article→Post Feed sync), the newsroom's custom PlateJS rich-text editor app, and the reading-time webhook. Deploy infra (GKE, reusable workflows) was owned by a platform engineer.",
    answer: `**Role:** Frontend / Fullstack Engineer (CMS) on Paris Match's **Contentful** platform, a **part-time contract**, Nov 2025 – Jun 2026.

**What I built:**
- **Feeds platform (~80% of its commits):** \`Contentful webhook → Cloud Run receiver (signature validation) → Pub/Sub → Node.js worker → GCS → CDN\`. RSS feeds and **Google News sitemaps**, partner feeds for **MSN, Yahoo, Flipboard**, dynamic taxonomy and homepage ("À la Une") feeds; parallelized generation and concurrency-controlled queueing.
- **Article → Post Feed auto-sync**, including breaking a **webhook feedback loop** (see \`exp-paris-feedback-loop\`).
- **Custom rich-text editor** (PlateJS, Contentful App Framework) for the newsroom: tables, lists, templates, embeds, paywall/article/media pickers, link editing, size validation, French UI.
- **Reading-time** webhook service (Node, Docker, Cloud Run) and its display app; fixed word-count inflation on French text.
- **Agentic development:** set up the company-provided Claude Code (CLAUDE.md, commands, hooks, subagents, MCP servers incl. Contentful MCP); wrote migrations and CMA scripts with agents (see \`exp-paris-agentic\`). Ran the architecture spike before the feeds platform; often turned short business briefs into scoped work.

**Who did what (be precise):** deploy pipelines and the move to **GKE** were done by our platform/DevOps engineer; I containerized my services and worked inside that setup. Other custom apps (slug, related articles, authors…) were teammates' work.

**Proof (NDA-safe):** the **RTE** and **Lumen** repos rebuild the patterns publicly.

> Lead with the feeds platform: it's real backend work (event-driven, idempotency, partner integrations), and it backs the "React + Node" positioning.`,
    related: ["exp-paris-feedback-loop", "exp-pitch", "rte-round-trip", "sd-message-queue"],
  },
  {
    slug: "exp-paris-feedback-loop", topic: "my-experience", kind: "behavioral", difficulty: "hard",
    prompt: "Tell me about a tricky bug in an event-driven system you fixed.",
    tags: ["paris-match", "webhooks", "idempotency", "pubsub", "star"],
    shortAnswer: "Article → Post Feed sync: publishing an article updated its linked Post Feed entry, which fired another Contentful webhook, which re-ran the sync → infinite loop. I dropped Post Feed events before they reached Pub/Sub, added a 5-minute dedup window for article syncs, and an idempotency check that skips the write when the fields are unchanged (excluding the body, which Contentful re-serializes).",
    answer: `**Situation:** At Paris Match every article needed a linked **Post Feed** entry kept in sync. I built the sync on our pipeline: Contentful webhook → Cloud Run receiver → Pub/Sub → Node worker.

**Problem:** The sync *writes to Contentful*, and that write **fires another webhook**, which triggers the sync again: a **feedback loop** that kept re-processing the same entries.

**Action, defense in depth:**
1. **Filter at the edge:** drop Post Feed events in the receiver **before they reach Pub/Sub**, so the loop's trigger never enters the queue.
2. **Dedup window:** dedupe article syncs for **5 minutes**, sized for slow Contentful operations, so bursts collapse into one run.
3. **Idempotency check:** compare the target fields and **skip the write if nothing changed**. The rich-text \`body\` had to be excluded from the comparison because it serializes differently on round-trip, which otherwise looked like a change every time. I logged differing fields to diagnose this.
4. Ran the sync as its own fast track, independent of the full feed-regeneration queue.

**Result:** The loop stopped, Post Feed entries stayed in sync on publish, and the regular feed pipeline no longer got flooded.

> Vocabulary to use: **at-least-once delivery, idempotent consumers, dedup keys, self-triggering writes**. Great answer for any webhook/queue/system-design follow-up.`,
    related: ["exp-media-client", "sd-idempotency", "sd-message-queue"],
  },
  {
    slug: "exp-evionrp", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "What did you do at EvionRP?",
    tags: ["evionrp", "realtime", "structure"],
    shortAnswer: "Small game studio, 2 years, frontend owner of a real-time multiplayer game client (web UI over the game via CEF): the core UI framework every screen rendered through, plus economy/banking, messaging and maps. Just as important: I turned a 4-year-old codebase nobody owned into a structured one (incremental Feature-Sliced Design migration, written rules and docs, a UI kit) and grew a backend dev into the person who took over the frontend after me.",
    answer: `**Context:** After Sberbank I joined a **small, early-stage game studio** with almost no process. Two years, frontend owner.

**What I built:**
- The **core UI framework** every in-game screen rendered through: a web UI layered over the game via **CEF** (Chromium Embedded Framework).
- **Real-time systems** on top: player economy/banking, messaging, interactive maps.

**What I fixed (the bigger story):**
- A **4-year-old frontend repo** that had passed through many developers, each with their own style. I introduced **Feature-Sliced Design** incrementally, wrote **coding rules and docs**, and refactored **alongside feature work**, not in a big-bang rewrite (\`exp-evionrp-structure\`).
- ~23 screens designed in **Figma, Photoshop and Adobe XD** by different people, with styles overridden over and over. I pushed for and built a **UI kit** for the redesign (\`beh-influence-up\`).
- **Testing days** to drive the bug rate down before release, and **mentoring** a backend dev who then took over the frontend when I left.

Real-time instincts from here are shown publicly in **Pulse** (canvas + rAF at 60fps, decoupled from React).

> Frame it as "where I learned to **build structure**, not just work inside it". Use it for behavioral answers; use Anakatech/Paris Match for technical depth.`,
    related: ["exp-evionrp-structure", "beh-influence-up", "pulse-decoupled", "sd-realtime"],
  },
  {
    slug: "exp-evionrp-structure", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about bringing structure to a messy codebase / improving engineering practices.",
    tags: ["evionrp", "refactoring", "architecture", "fsd", "star"],
    shortAnswer: "EvionRP's frontend repo was 4 years old and had passed through many developers, each with their own style: no shared structure, the same thing solved five ways. Without stopping feature work, I introduced Feature-Sliced Design step by step, wrote coding rules and docs, and refactored each area as we touched it. Over time new features landed in a predictable structure and onboarding got much easier.",
    answer: `**Situation:** At EvionRP the frontend repository was **~4 years old** and had gone through many developers, each with their own style. No shared architecture, the same problem solved different ways, and every change started with archaeology.

**Task:** Make the codebase predictable **without stopping feature delivery**: a rewrite wasn't an option for a small studio heading to release.

**Action:**
- Chose **Feature-Sliced Design (FSD)** as the target structure (layers: app / pages / widgets / features / entities / shared), so "where does this go?" had one answer.
- Migrated **incrementally**: new code went straight into FSD, and I refactored existing modules **when a feature touched them** (boy-scout rule), not in a separate big-bang project.
- Wrote **coding rules and documentation** (structure, naming, how to add a screen) and enforced them in **code review**.
- Paired it with the **UI kit** so screens were assembled from shared components instead of per-screen overrides.

**Result:** New features landed in a consistent structure, reviews got faster because there was a shared standard, and onboarding got easier: the backend developer I mentored learned the codebase through those rules and **took over the frontend after I left**.

> Key phrases: **incremental migration, refactor-as-you-touch, written standards enforced in review**. If asked "how did you get buy-in?": it didn't cost feature time, it rode along with it.`,
    related: ["exp-evionrp", "beh-tech-debt", "beh-mentoring", "beh-quality"],
  },
  {
    slug: "exp-internetica", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about your work at Internetica (React Native rewrite + BIM tooling).",
    tags: ["internetica", "react-native", "bim"],
    shortAnswer: "Outsourcing for telecom/marketplace/construction-tech: rewrote a hybrid app to native React Native (cut launch time and UI latency), and built BIM viewer extensions on three.js — clash-review and element-grouping tooling on an embedded 3D component. Girder reproduces the BIM work clean-room.",
    answer: `**Role:** Frontend Engineer (outsourcing), Apr 2020 – May 2022, for telecom, marketplace and construction-tech clients.

**Two highlights:**
- **Hybrid → native React Native rewrite** — moved a hybrid app to native RN, cutting launch time and UI latency.
- **BIM viewer extensions (three.js)** — clash-review and element-grouping tooling on top of an embedded 3D component, for construction-tech.

**Proof:** **Girder** reproduces the BIM work clean-room — a three.js viewer + a pure, unit-tested clash-detection engine.

> If asked "what was hard": the BIM clash logic (geometry correctness) and keeping it testable — which is exactly why Girder separates the pure engine from the renderer.`,
    related: ["girder-pure-engine", "exp-pitch"],
  },
  {
    slug: "exp-specialty", topic: "my-experience", kind: "behavioral", difficulty: "easy",
    prompt: "Why the frontend + headless-CMS specialty?",
    tags: ["positioning"],
    shortAnswer: "I like owning the whole delivery of a product surface — architecture, performance, and the pipeline. Headless CMS (Contentful) is where content-heavy products live; I went deep (custom apps, webhooks, migrations) and even built the backend side of one (Depot) to understand the full picture, not just consume it.",
    answer: `Frame it as **depth + ownership**:
- I like owning a **product surface end-to-end** — not just components, but architecture, performance, and the **CI/CD that ships it**.
- Content-heavy products run on **headless CMS**; I went deep on Contentful (custom App Framework apps, webhooks, content-model migrations, quality gates).
- I didn't stop at *consuming* a CMS — I built **Depot**, a headless content API (auth, Postgres, delivery API), to understand the **server side** too.

So: a frontend specialist who understands the platform above and below the UI.`,
    related: ["depot-two-auth", "exp-devops"],
  },
  {
    slug: "exp-devops", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "How much DevOps / CI/CD do you actually do?",
    tags: ["devops", "ownership"],
    shortAnswer: "Application-level DevOps, not platform: I write GitHub Actions/GitLab pipelines and quality gates, containerize my services (Docker → Cloud Run), and run releases (I drove a 3-environment back-office prod release at Anakatech). Cluster/infra work (GKE, Terraform) was owned by platform engineers, and I'm clear about that line.",
    answer: `Honest scoping: I'm an **engineer who ships his own services**, not a platform/SRE specialist.
- **Pipelines & gates:** GitHub Actions (lint, typecheck, unit tests, Playwright, Lighthouse CI, CodeQL) on my projects; GitLab CI + Jenkins at Anakatech, SonarCloud quality gates.
- **Containers & deploys:** Dockerized my Paris Match services (reading-time webhook, feeds) and deployed them to **Cloud Run**; Vercel for the portfolio.
- **Releases:** drove a back-office **production release across three environments** at Anakatech, including debugging a failed deploy with DevOps (\`beh-release-stand-in\`).
- **Where my depth ends:** at Paris Match the **GKE migration and reusable deploy workflows** were done by our platform engineer; Terraform was theirs too. I work comfortably *inside* that setup.

> Never say "no DevOps / solo pipeline" for Paris Match: the repo history shows a platform engineer. Precise scoping reads as senior.`,
    related: ["cicd-what-in-pipeline", "cicd-secrets", "beh-release-stand-in"],
  },
  {
    slug: "exp-why-b2b", topic: "my-experience", kind: "behavioral", difficulty: "easy",
    prompt: "Why do you work as a remote B2B contractor rather than as an employee?",
    tags: ["positioning", "remote", "contract"],
    shortAnswer: "It's how I work today: I invoice through my own registered business, so any company can engage me without a local entity, an EOR or visa sponsorship. I live in Medellín, Colombia (UTC-5): the full US Eastern day and the European afternoon. What I want from the engagement is ownership of real product work, not a short body-shop gig.",
    answer: `Keep it practical and about their convenience:
- **Easy to engage:** "I invoice through my own registered business. No local entity, no EOR, no sponsorship on your side."
- **Hours:** "I'm in Medellín (UTC-5): the whole US Eastern day, Pacific mornings, and my morning overlaps the European afternoon."
- **Commitment:** "Contract doesn't mean part-time attention. On my current contract I own the back office, the React app and its NestJS layer."

> If they only hire employees, ask whether a contract or contractor-to-hire is possible; don't argue the model.`,
    related: ["exp-location", "exp-pitch", "meta-availability"],
  },
  {
    slug: "exp-location", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "You're in Medellín. How does that work for us, and are you planning to move?",
    tags: ["positioning", "location", "medellin", "timezone", "honesty"],
    shortAnswer: "\"I live in Medellín, Colombia, UTC-5 all year: the same clock as New York in winter and an hour behind in summer, so your Eastern workday is my workday. I work B2B through my own company and invoice in USD, so there's no payroll or EOR on your side. Longer term a German visa is in progress; if a move ever falls inside a contract, I'll tell you before we sign and keep the hours we agreed.\"",
    answer: `**Why it gets asked:** a US team wants to know your real hours, how they pay you, and whether you'll still be on their hours in six months.

**The answer:**
- **Hours:** "Medellín, UTC-5 all year. Your Eastern day is my day; Pacific teams get their whole morning."
- **Paying me:** "I'm a B2B contractor through my own registered business and invoice in USD. You keep a W-8 on file; no US payroll, no EOR." (Check with an accountant whether a Georgian sole proprietor signs W-8BEN or W-8BEN-E.)
- **Plans:** only if they ask, or if a move would fall inside the contract: "A German long-term visa is in progress. If I move during our contract, I'll tell you in advance and keep the hours we agreed." Never let a client find out after signing.

**For European clients** the same facts in the other order: the Berlin move first, then the hours you can overlap now (the European afternoon).

> ⚠️ Never claim to live somewhere you don't, and never promise US work authorization or on-site work.`,
    related: ["exp-why-b2b", "meta-availability", "meta-remote"],
  },
  {
    slug: "exp-leaving-evion", topic: "my-experience", kind: "behavioral", difficulty: "hard",
    prompt: "Why did you leave EvionRP?",
    tags: ["transitions", "framing"],
    shortAnswer: "A small studio heading into release, light on process (no QA function, ownership spread thin). I delivered my parts, but learned I do my best work owning delivery end-to-end with structure in place, so I moved on in mid-2025. The studio has since shut down, as far as I can tell: a fact at the end, never the reason.",
    answer: `Frame it **forward**, never bitter:
- "It was a small studio heading into release: intense, and **light on process** (no QA function, ownership spread thin). I delivered my parts and built a lot of the structure myself, but I realized I do my best work when I can **own delivery end-to-end** with structure in place."
- "So I moved on in mid-2025, toward roles where I own features through to production: the feeds platform at Paris Match, and now the back office at Anakatech."
- Optional closing fact: "The studio has since **shut down**, as far as I can tell."

> ⚠️ The shutdown is **context, not the reason**: you left in July 2025, before it closed. Never say "I left because it went under"; one follow-up ("when did it close?") breaks that. Keep "as far as I can tell", you don't know the details.
> ⚠️ No criticism of individuals or "the management". "Light on process" is the strongest you go.
> Verification prep (company is gone, nothing to google): keep the contract/offer, payment records for 2023–2025, and the backend dev you mentored already left a **LinkedIn recommendation**; point to it, and ask if they'd also take a reference call.`,
    related: ["beh-weakness", "exp-evionrp", "exp-media-client"],
  },
  {
    slug: "exp-leaving-media", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Why did the Paris Match engagement end? / Why did it overlap with your current job?",
    tags: ["transitions", "framing", "paris-match"],
    shortAnswer: "It was a part-time contract (Nov 2025 – Jun 2026). It overlapped with my start at Anakatech in January, which is my full-time role; in June the client ended the engagement as they wound down external contractors. Not performance-related: the feeds platform and editor were shipped.",
    answer: `Clean and **non-defensive**:
- "Paris Match was a **part-time contract**. It overlapped with my start at Anakatech in January, my main, full-time contract. In June the client **ended the engagement**, part of winding down external contractors [confirm wording]. Not performance-related: the feeds platform and the editor were shipped and running."

> ⚠️ Say it **matter-of-factly and move on**. The "part-time" label pre-empts overemployment concerns, so say it up front. One or two sentences, then stop.`,
    related: ["exp-media-client", "exp-anakatech"],
  },
  {
    slug: "exp-sberbank", topic: "my-experience", kind: "behavioral", difficulty: "easy",
    prompt: "Tell me about your time at Sberbank.",
    tags: ["sberbank"],
    shortAnswer: "A short engagement on internal tooling: I introduced feature-toggling so features could ship and roll back without redeploys, and contributed to a shared React component library. Keep it brief — it was a focused, short stint.",
    answer: `Keep it **short and factual** (it was a brief engagement):
- "Internal tooling work. I introduced **feature-toggling** so features could ship and be rolled back **without redeploys** — safer releases — and contributed to a **shared React component library**."

> Don't over-invest airtime here. If asked why short: "a focused engagement" — matter-of-fact, then move to the meatier roles.`,
    related: ["cicd-feature-flags", "exp-pitch"],
  },
  {
    slug: "exp-biggest-challenge", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "What's the biggest technical challenge you've faced?",
    tags: ["challenge"],
    shortAnswer: "Two strong options: (1) building a testable clash-detection engine for BIM (correctness in 3D geometry) — solved by separating pure logic from rendering; (2) owning a real-time game UI framework 23 screens rendered through, keeping it performant under constant updates. Pick one and go deep.",
    answer: `Have **one** ready to go deep on. Two strong candidates:

1. **BIM clash detection (Internetica → Girder):** getting 3D **geometry correctness** right and *testable*. Solved by separating the **pure clash engine** from the three.js renderer so it's unit-tested headlessly — the test suite caught a real routing mistake.
2. **Real-time game UI (EvionRP):** a **core UI framework** ~23 screens rendered through, kept performant under constant real-time updates — decoupling rendering from state (the idea Pulse demonstrates).

> Pick the one that fits the role. Structure: why it was hard → your approach → the key insight (isolate/decouple) → outcome.`,
    related: ["girder-pure-engine", "pulse-decoupled", "exp-evionrp"],
  },
  {
    slug: "exp-proudest", topic: "my-experience", kind: "behavioral", difficulty: "easy",
    prompt: "What work are you most proud of?",
    tags: ["proud"],
    shortAnswer: "The Paris Match feeds platform: event-driven (webhook → Pub/Sub → Node worker), partner feeds for MSN/Yahoo/Flipboard and Google News sitemaps, and making it idempotent enough to break a self-triggering webhook loop. Runner-up: shipping a feature through all three tiers at Anakatech (React → NestJS → Spring).",
    answer: `Frame around **ownership + a hard problem solved**:
- "The **feeds platform at Paris Match**. I built most of it: Contentful webhooks into a Cloud Run receiver, Pub/Sub, and a Node worker generating RSS and Google News sitemaps, including partner feeds for MSN, Yahoo and Flipboard. The part I'm proudest of is making it **idempotent**: the Post Feed sync was triggering itself through webhooks, and I broke that loop with edge filtering, a dedup window and field-level change checks."
- Runner-up: "At Anakatech, shipping **Game Providers** through all three tiers myself: React screens, the NestJS layer, and the Spring service with an atomic publish."

> Optionally point to public code: the round-trip-tested RTE transform, or Depot.`,
    related: ["exp-paris-feedback-loop", "exp-anakatech-game-providers", "exp-media-client"],
  },
  {
    slug: "exp-strengths", topic: "my-experience", kind: "behavioral", difficulty: "easy",
    prompt: "What are your strengths?",
    tags: ["strengths"],
    shortAnswer: "1) End-to-end ownership: I take features from UI through API to production. 2) Calm, evidence-based judgment on trade-offs. 3) I bring structure to messy areas (process, design systems, testability). Back each with one concrete example.",
    answer: `Pick 2–3, each with a **proof**:
- **End-to-end ownership:** "I own features from UI to production: at Anakatech I own the back office (React + NestJS) and ship releases; at Paris Match I built the feeds pipeline from webhook to CDN."
- **Calm, evidence-based judgment:** "I make trade-offs explicit and decide on data, not ego, e.g. rolling back a feature to avoid breaking 5 projects."
- **I bring structure to chaos:** "I create process/design-systems/testability where they're missing: testing days and the UI-kit at EvionRP."

> Match the strengths you lead with to the **role's needs**. Always attach a one-line example.`,
    related: ["beh-weakness", "beh-quality", "exp-devops"],
  },
  {
    slug: "exp-career-goal", topic: "my-experience", kind: "behavioral", difficulty: "easy",
    prompt: "What are you looking for in your next role / where do you see yourself?",
    tags: ["goals", "motivation"],
    shortAnswer: "A remote product team, on a direct B2B contract, where I own a meaningful frontend surface end-to-end, with strong engineering practices (real reviews, CI, tests). Growth toward tech-lead — deeper architecture and mentoring — while staying hands-on. Grounded, not grandiose.",
    answer: `Keep it **grounded and mutual-fit**:
- **Now:** "A **remote product team**, on a direct B2B contract, where I own a meaningful frontend surface end-to-end, with strong engineering practices — real code review, CI, testing."
- **Growth:** "I want to grow toward **tech-lead** — more architecture and mentoring — while staying **hands-on**. I already mentor and drive initiatives; I want to do more of that."

> Avoid "I want to be a manager in 2 years" unless true. Tie your goal to **what the role offers**.`,
    related: ["exp-why-b2b", "exp-strengths", "exp-why-leaving"],
  },
  {
    slug: "exp-resume-metrics", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "How do you back up your résumé bullets with numbers (defensibly)?",
    tags: ["metrics", "resume"],
    shortAnswer: "Use real counts from the repos (~190 tickets at Anakatech; ~290-commit / 3-environment release; ~80% of the feeds platform's commits; 3 partner feeds; ~23 screens at EvionRP); label improvements as estimates; prefer relative for the rest. Never state an invented precise number as fact.",
    answer: `Defensible framing per bullet:
- **Anakatech:** ~**190 tickets** across 3 repos since Jan 2026; a release of a **~290-commit / ~200-file** MR to **3 prod environments**. Real counts from git.
- **Paris Match:** wrote **~80%** of the feeds platform's commits; partner feeds for **3 partners** (MSN, Yahoo, Flipboard); the RTE app is **100%** mine. Don't claim other apps or the GKE/CI infra.
- **RN rewrite (Internetica):** lead **qualitative** ("noticeably faster cold start"); if pushed, flag any number as an estimate.
- **EvionRP:** **~23 interfaces**, ~6-person team; debounce "~70–80% fewer requests on input screens" is a derived estimate (typing bursts → 1–2 calls).
- **UI-kit impact:** reasoning-based estimate, new-screen dev "a few days → under a day".

> Rule: real counts = stated as fact; improvements = labeled estimates; everything else = relative. Be ready to explain how you'd derive any number.`,
    related: ["beh-quantify-impact", "exp-internetica", "beh-initiative"],
  },
  {
    slug: "exp-anakatech", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Walk me through your current role (Anakatech).",
    tags: ["anakatech", "fullstack", "igaming"],
    shortAnswer: "Fullstack on the back office of a multi-tenant B2B iGaming game aggregator: React/TS UI → NestJS BFF → Java 17/Spring Boot services. ~190 tickets since Jan 2026 across all three tiers: promo tools (tournaments, Win Rush, jackpots), reports, Brazilian regulatory work, query performance, a prize-model migration.",
    answer: `**Engagement:** full-time **contract via InDevLabs** (German dev vendor) with Anakatech as the end client, since Jan 2026; I invoice as a registered sole proprietor. The contract names no title, only the scope "React development"; my title is **Senior Full-stack Engineer, Contract** because that's the work: all three tiers below. If asked: "I was brought in for the React app and grew into the NestJS layer and the Java services." Don't argue that React or Next.js "is full-stack"; the work is the argument.

**Context:** Anakatech builds a **B2B game aggregator**: it aggregates casino games from providers and distributes them to **regulated operators**, with a promo layer on top (tournaments, Win Rush, jackpots, translations, reports). Multi-tenant: data scoped by **customer → brand**.

**Stack, and I work in all three tiers:**
- **Back-office UI:** React + TypeScript, MUI DataGrid, Jest/RTL
- **BFF:** NestJS (JWT/Passport, Swagger), proxying to the aggregator
- **Core services:** Java 17 / Spring Boot 2.7, Redis (Redisson task scheduler), Flyway, Jenkins, SonarCloud gates

**What I own:** features **end-to-end**. A typical ticket touches a screen, a BFF endpoint and a Spring service + tests. ~**190 tickets** since Jan 2026.

**Autonomy (earned, not default):** I started with every back-office PR reviewed; once the team trusted my work, I became the **de facto owner of the back office: the React frontend and the NestJS BFF**. I take features from ticket to production on my own. On the **Java services** I still go through review from the backend team, deliberately: it's not my main stack, and review there catches the mistakes I'm likely to make.

**Highlights (each has its own card):**
- Brazilian regulation: admin-level time zones → \`exp-anakatech-brazil-tz\`
- Normalizing tournament prizes without breaking consumers → \`exp-anakatech-prize-migration\`
- A feature through all three tiers (Game Providers) → \`exp-anakatech-game-providers\`
- Performance: N+1 → single paged query, batched winner counts, bounded aggregations, parallelized screen loads
- Correctness/security: money in **minor units**, brand-scoped data, permission checks, escaping rich-text links (XSS)

> Industry framing: "B2B platform for **regulated** operators", said calmly and matter-of-factly, then go straight to the engineering. Don't apologize for the domain.
> ⚠️ Never phrase autonomy as "nobody reviews my code": on US teams that sounds like a process gap. Say "graduated from reviewed PRs to owning the back-office frontend and BFF", and present the Java review as **your** choice to keep quality high where you're less experienced. That reads as self-awareness, a senior signal.`,
    related: ["exp-anakatech-brazil-tz", "exp-anakatech-prize-migration", "exp-anakatech-game-providers", "beh-release-stand-in"],
  },
  {
    slug: "exp-anakatech-brazil-tz", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about implementing a regulatory/compliance requirement.",
    tags: ["anakatech", "compliance", "time-zones", "star"],
    shortAnswer: "Brazil's new betting regulation required operators to see reports and schedules in their own time zone. Time zone lived at the customer level; I moved it to the admin-account level and made every report, financial export, list and date picker work in the admin's zone, converting search ranges to UTC for the backend, with a safe default fallback.",
    answer: `**Situation:** Brazil launched its regulated betting market, and our operators there needed the back office (reports, financial exports, promo schedules) to work in **their local time**. Time-zone config lived at the **customer** level, and most screens just used the browser's clock.

**Task:** Make the platform time-zone-correct per **admin account**, without breaking non-Brazilian customers.

**Action:**
- Moved the time-zone setting from customer level to **admin-account level** (user management).
- Added a single \`getAdminTimeZone\` source of truth with a **fallback default** when an admin has none set, so nothing could render "no zone".
- Converted **search date ranges from admin TZ → UTC** before they hit the backend; formatted results back in admin TZ.
- Applied it everywhere time shows up: financial report, Game History, tournaments list, Period presets, and **date pickers** ("today" and the minimum selectable date anchored to the admin's clock, not the browser's).

**Result:** Brazilian operators got reports and schedules that match their legal day, and other customers saw no change. A whole class of "off-by-a-day near midnight" bugs disappeared.

> Key insight to say out loud: *store and query in UTC, convert only at the edges, one source of truth for "whose clock".* Good bridge to any date/time-bugs question.`,
    related: ["exp-anakatech", "beh-quality"],
  },
  {
    slug: "exp-anakatech-prize-migration", topic: "my-experience", kind: "behavioral", difficulty: "hard",
    prompt: "Tell me about a data-model change you made in a live system.",
    tags: ["anakatech", "backend", "migration", "java", "star"],
    shortAnswer: "Tournament prizes were stored as one packed string per tournament (placeValue). I normalized them into a row per place with a prize type, backfilled existing tournaments, kept places that had already paid out untouched, and rebuilt the legacy placeValue string from the rows wherever it was read, so old consumers kept working while the back office moved to the new model.",
    answer: `**Situation:** In the Java aggregator, a tournament's prizes were a **packed string** (\`placeValue\`). You couldn't query by place, store a prize type per place, or record what a place actually paid.

**Task:** Move to a **proper per-place model** without breaking existing consumers (widgets, reports, back office) or rewriting history for tournaments that already paid out.

**Action:**
- Introduced a **prize row per place** with its **prize type**; the back office now writes prizes through that path (write path covered by tests).
- **Backfilled** every existing tournament's places with a prize type.
- Guarded history: **kept the row of a place that already paid**, and recorded the paid prize type on tournament history.
- **Backward compatibility:** built the legacy \`placeValue\` string *from the rows* wherever it's read, so old readers saw the same shape. When one consumer still expected the flat legacy shape, we reverted that read to it rather than forcing the change through.
- Then dropped the packed column, removed reads of it from the result DTOs, and deleted stale prizes as a list.

**Result:** Prizes became queryable and typed per place, history stayed accurate, and **no consumer broke** during the switch.

> Name the pattern: **expand → backfill → dual-read/compat → contract.** That's the vocabulary interviewers listen for in "zero-downtime schema change".`,
    related: ["exp-anakatech", "sd-api-design", "cicd-deploy-strategies"],
  },
  {
    slug: "exp-anakatech-game-providers", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Walk me through a feature you built end-to-end, frontend to backend.",
    tags: ["anakatech", "fullstack", "star"],
    shortAnswer: "Game Providers management: React screens (list, search by status, create/edit through one call) → NestJS BFF forwarding the configuration → Spring Boot persisting provider config, hiding a switched-off provider's games, and publishing inactive providers atomically after reading the session once. Unit tests on every tier.",
    answer: `**Situation:** Admins had no way to manage **game providers** (switch one off, configure it) from the back office.

**Task:** Ship the whole feature across all three tiers.

**Action:**
- **Java / Spring Boot:** stored the provider configuration; when a provider is **switched off, its games are hidden**; read the session **once** and published the set of inactive providers **atomically** (no half-applied state visible to readers). Covered controllers and the name-uniqueness check with tests.
- **NestJS BFF:** forwarded the configuration endpoints, covered the providers search with tests.
- **React:** Game Providers screens: list with search by status, **save through a single call**, adopt the id the backend assigns on create, correct per-game brand counts.

**Result:** One self-contained feature shipped by one person across UI, API and core service. Ops can turn a provider off and its games disappear for operators consistently.

> This is THE answer to "are you really fullstack?". Lead with the **atomic publish** detail: it shows you think about consistency, not just CRUD.`,
    related: ["exp-anakatech", "sd-consistency", "sd-api-design"],
  },
  {
    slug: "exp-ai-positioning", topic: "my-experience", kind: "behavioral", difficulty: "hard",
    prompt: "You're applying as an AI Product Engineer, but you haven't shipped LLM features to customers at a job. Why should we hire you?",
    tags: ["positioning", "ai", "honesty", "porter"],
    shortAnswer: "Say it straight, then show proof: \"At work I ship with agents every day: I set up Claude Code with MCP at Paris Match and use it on every feature at Anakatech. The LLM product side, structured output, RAG, agents and evals, I built end to end in Porter, which is live with its evals in CI. What I bring is six years of shipping product UI and services; what I'm adding is the LLM layer, and Porter shows how I do it: the model does judgement, code verifies, and everything is measured.\"",
    answer: `**Don't dodge it, and don't inflate.** The interviewer is testing honesty and self-awareness as much as skill.

**Structure:**
1. **Acknowledge:** "Right, the customer-facing LLM features I've built are in Porter, my own product, not at an employer."
2. **What's real at work:** agentic development daily. Paris Match: set up company-provided Claude Code (CLAUDE.md, commands, hooks, subagents, MCP servers incl. Contentful MCP), wrote migrations and CMA scripts with agents. Anakatech: most features drafted with Claude Code, reviewed, tested and owned by me.
3. **Proof of the product side:** Porter, live, with numbers: RAG 98% / 96% recall on 53 cases, a tool-using agent with limits and a review queue, evals in CI. Offer to walk the code.
4. **Why it transfers:** the hard parts of AI products are product engineering: data contracts, validation, UX for review, cost, failure handling. That's what I've done for six years.

**Never say:** that Paris Match or Anakatech had RAG, agents or LLM features in the product. They didn't.

> If they ask "why did you build Porter?": "I'd been on Contentful at Paris Match and saw how painful migrations are; it was the right problem to learn the LLM stack on properly, in public."`,
    related: ["exp-pitch", "porter-architecture", "exp-paris-agentic", "ai-evals-basics"],
  },
  {
    slug: "exp-paris-agentic", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "How did you use AI / coding agents at Paris Match?",
    tags: ["paris-match", "claude-code", "mcp", "agents", "ai"],
    shortAnswer: "The company paid for Claude Code, and I set it up for the project: CLAUDE.md with the project's conventions, custom commands for repeated tasks, hooks, subagents, and MCP servers, the Contentful MCP among them. I used it for features, code review, tests and log analysis, and to write Contentful migrations and CMA scripts, which I reviewed and tested before they ran. It's how I got productive on Contentful fast.",
    answer: `**Context:** part-time contract, new to Contentful, a lot to ship (feeds platform, editor app). The company provided Claude Code; the setup was my initiative.

**What I set up:**
- **CLAUDE.md:** the project's conventions and architecture, so the agent's drafts matched the codebase.
- **Custom commands** for repeated tasks.
- **Hooks** around the agent's actions.
- **Subagents** for separate jobs.
- **MCP servers**, including **Contentful MCP**, so the agent could read the content model and work against the space.

**What I used it for:** feature drafts, code review, test generation, log analysis, Contentful migrations and Management API scripts.

**How I kept it safe:** the agent drafts, I own it: read every diff, tests, and migrations checked before they ran.

**Result:** productive on Contentful quickly, and shipped the feeds platform and the editor app as a part-timer.

> ⚠️ Before interviews, write down your real specifics and add them here: 2–3 lines that were in CLAUDE.md, one custom command, what one hook did, what a subagent was for, which environment and token the Contentful MCP used. These are the follow-ups you'll get; never improvise them.`,
    related: ["exp-media-client", "exp-agent-migrations", "ai-mcp", "exp-ai-positioning"],
  },
  {
    slug: "exp-agent-migrations", topic: "my-experience", kind: "behavioral", difficulty: "hard",
    prompt: "You let an AI agent write content-model migrations. How did you make sure they didn't break production content?",
    tags: ["paris-match", "contentful", "migrations", "agents", "review"],
    shortAnswer: "The agent drafted; I reviewed and tested every migration before it ran. The answer should name your actual safety steps; the standard Contentful pattern is: run against a sandbox environment cloned from master, check the content model and a sample of entries, make the migration idempotent or re-runnable, keep a way back (environment alias swap or a reverse migration), and only then run on master.",
    answer: `**Frame:** "An agent writing a migration is a faster draft, not a lower bar. I treated the output like a junior's PR touching production data."

**The safe Contentful flow (say only the parts you actually did):**
1. **Read the diff:** field ids, types, validations, \`deleteField\` / \`changeFieldId\` are the dangerous ones.
2. **Sandbox environment** cloned from master; run there first.
3. **Verify:** content model in the web app, a sample of entries, the apps that read the fields (feeds worker, editor).
4. **Re-runnable:** migrations that tolerate partial runs.
5. **Rollback plan:** environment aliases (migrate a new environment, swap the alias) or a reverse migration.
6. **Then master**, at a quiet time, with the team aware.

**Where the agent helped:** CMA boilerplate, transform functions over many entries, reading the existing model via MCP.

> ⚠️ Fill in from memory: which of these steps you really did at Paris Match, and one migration as an example (what changed and why). If you didn't use sandbox environments, say what you did instead; don't claim the textbook flow.`,
    related: ["exp-paris-agentic", "cf-environments", "ai-mcp"],
  },
  {
    slug: "exp-feeds-spike", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a technical spike or an architecture decision you drove.",
    tags: ["paris-match", "spike", "architecture", "feeds", "initiative"],
    shortAnswer: "Before building the Paris Match feeds platform I ran the architecture spike: how Contentful events should reach feed generation and where feeds should live. Outcome: webhook → Cloud Run receiver with signature checks → Pub/Sub → Node.js worker → GCS behind a CDN, so the webhook acks fast, retries are free and feeds are static files. Then I built most of it.",
    answer: `**Situation:** Paris Match needed RSS, Google News sitemaps and partner feeds (MSN, Yahoo, Flipboard) generated from Contentful.

**Task:** decide the architecture before committing to it; that was my spike.

**Questions a spike like this answers (keep the ones you actually covered):**
- Do the work in the webhook, or queue it? (Webhooks want a fast 2xx; generation is slow and can fail → queue.)
- Which queue? (Pub/Sub, already on GCP.)
- Regenerate everything or patch incrementally? (Idempotent rebuilds are easier to make correct.)
- Where do feeds live? (Static files on GCS behind a CDN: cheap, fast, survives worker outages.)
- How do we trust the webhook? (Signature check in the receiver.)

**Result:** that architecture shipped; I built most of it, and it later took the partner feeds and the article→post-feed sync without redesign. Public rebuild: Wire.

> ⚠️ Fill in from memory: how long the spike took, what you prototyped, what you compared it against, who signed off.`,
    related: ["exp-media-client", "wire-why-queue", "wire-architecture", "exp-paris-feedback-loop"],
  },
  {
    slug: "exp-scoping-briefs", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Give an example of taking an ambiguous request and turning it into a shipped feature. (Product engineering / ownership.)",
    tags: ["paris-match", "product-engineering", "ownership", "scoping", "ambiguity"],
    shortAnswer: "At Paris Match the process was light: often I got a short brief from the business, and I took it from there: worked out the details, set the scope, split it into tasks and shipped it end to end across frontend, backend and Contentful. Pick one concrete feature and tell it as STAR: the one-line brief, the questions you asked, what you cut, what shipped.",
    answer: `**The pattern (what a product engineer does):**
1. **Clarify the goal**, not the solution: who uses it, what changes for them, how we know it worked.
2. **Find the constraints:** content model, editors' workflow, partner specs, deadlines.
3. **Scope:** smallest version that solves it; write down what's out.
4. **Split into tasks** across Contentful (model/migration), backend (webhook/worker), frontend (app/UI).
5. **Ship and check** with the people who asked.

**STAR skeleton to fill:**
- **S:** "The business asked for ___ in one or two sentences."
- **T:** "No spec; I owned turning it into something buildable."
- **A:** "I asked ___, decided ___, cut ___, built it across ___."
- **R:** "Shipped in ___; editors/partners ___."

**Candidates from your real work:** a partner feed (MSN / Yahoo / Flipboard), the article→post-feed sync, a feature of the editor app, the reading-time service.

> ⚠️ Pick one and fill the blanks from memory before interviews. Most tasks still came from the business; say that, the point is what you did between the brief and production.`,
    related: ["exp-media-client", "beh-ambiguity", "beh-ownership", "exp-feeds-spike"],
  },
  {
    slug: "exp-node-years", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "How many years of Node.js do you have? The role asks for 5+ years of Node.js and React.",
    tags: ["node.js", "positioning", "years", "mongodb"],
    shortAnswer: "\"Node.js since 2020, so about six years, but at different depths. At Internetica I built REST and GraphQL APIs in Express with MongoDB I modelled myself, then NestJS on later projects; at EvionRP NestJS endpoints next to the frontend I owned. Since 2025 backend is a main part of my job: an event-driven feeds platform at Paris Match, and a NestJS BFF plus Java changes at Anakatech.\" React: six years, all of it in production.",
    answer: `**Answer with the arc, not a single number:**
- **2020–2022, Internetica:** REST and GraphQL APIs in Node.js for client projects. Express with **MongoDB that I modelled and set up**, NestJS on later projects. Mostly routine API work next to frontend.
- **2023–2025, EvionRP:** NestJS endpoints when features needed them; the frontend was my main job.
- **2025–2026, Paris Match:** mostly backend: Cloud Run receiver, Pub/Sub, Node.js workers, idempotency.
- **2026–, Anakatech:** NestJS BFF in production, plus Java/Spring changes through review.

**If they push on "5+ years of serious Node.js":** "Five years of Node.js API work, and the last two with backend as a main part of the job. The deep distributed work (queues, idempotency, BFF in production) is from the last two."

**MongoDB:** real, at Internetica (schema design and setup for Express projects). Recent production data work is PostgreSQL and Redis; say so if they ask about Mongo at scale.

> ⚠️ Don't inflate the Internetica/EvionRP API work into "backend owner". It was API work alongside frontend; the honest arc is the strong answer.`,
    related: ["exp-frontend-or-fullstack", "exp-pitch", "exp-anakatech"],
  },
];
