// "My Experience" — factual walk-throughs grounded in the résumé. These are
// honest restatements shaped for interview delivery. Enrich the specifics
// (metrics, stories) as you rehearse; behavioral STAR cards live in ./behavioral.
export const experience = [
  {
    slug: "exp-pitch", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about yourself / walk me through your background.",
    tags: ["pitch", "intro"],
    shortAnswer: "60-sec structure: Now (Senior FE, 5+ yrs, React/Next/TS, own frontend + CI/CD end-to-end) → Proof (built a Contentful media platform solo incl. GCP deploys; real-time game client at EvionRP) → Why here (want a US remote team where I own the frontend and its delivery). Keep it 45–60s.",
    answer: `A clean **Present → Past → Future** structure (~45–60s):

- **Present:** "I'm a Senior Frontend Engineer — 5+ years in React, Next.js and TypeScript. I own the frontend **end-to-end**: architecture, performance, and the **CI/CD pipeline** that ships it — I pick up the DevOps slack so delivery never blocks."
- **Past (proof):** "Most recently I owned the frontend of a **Contentful-based media platform** — custom in-CMS editor apps, an RSS syndication system, and I ran the **GCP deploys with GitHub Actions solo**. Before that, at EvionRP, I was the frontend owner of a **real-time multiplayer game client**."
- **Future (why you):** "I'm looking for a **US remote team** where I can own the frontend and its delivery. I even rebuilt the shape of my NDA work in public so it's inspectable — happy to walk through any of it."

> Practice out loud until it's 45–60s and natural. End by inviting them in ("happy to go deeper on any of it").`,
    related: ["exp-media-client", "exp-why-us"],
  },
  {
    slug: "exp-media-client", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Walk me through your most recent role (the media platform).",
    tags: ["media-client", "contentful"],
    shortAnswer: "Frontend owner of a Contentful media platform (React/Next/TS): custom in-CMS editor apps, an RSS syndication system, and I ran GCP deploys with GitHub Actions CI/CD solo — no dedicated DevOps. Public reproduction: Lumen + Editorial Toolkit + RTE.",
    answer: `**Role:** Senior Frontend Developer, owner of the frontend on a **Contentful-based media platform** (React, Next.js, TypeScript).

**What I built/owned:**
- **Custom in-CMS editor apps** (App Framework) so editors got tailored tooling inside Contentful.
- An **RSS syndication** system.
- The **CI/CD + GCP deployments** solo (GitHub Actions → Cloud Run/Build/Scheduler), because there was no dedicated DevOps.

**Proof (NDA-safe):** I reproduced the *shape* publicly — **Lumen** (the platform), **Editorial Toolkit** (the CMS apps), **RTE** (a custom rich-text editor). "Read the code, click the demos."

> Have one concrete deep-dive ready (e.g. the reading-time webhook, or the migration pipeline) for the follow-up.`,
    related: ["exp-pitch", "lumen-isr-webhook", "depot-cors"],
  },
  {
    slug: "exp-evionrp", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "What did you do at EvionRP?",
    tags: ["evionrp", "realtime"],
    shortAnswer: "Frontend owner of a real-time multiplayer game client: built the core UI framework every in-game screen rendered through (web UI over the game via CEF) and the real-time systems on top — player economy, messaging, interactive maps. Pulse demos the rendering-performance register.",
    answer: `**Role:** Senior Frontend Developer, frontend owner of a **real-time multiplayer game client**.

**What I built:**
- The **core UI framework** every in-game screen rendered through — a web UI layered over the game via **CEF** (Chromium Embedded Framework).
- The **real-time systems** on top: **player economy**, **messaging**, **interactive maps**.

This is where my real-time/performance instincts come from — high-frequency updates, rendering decoupled from state. **Pulse** demonstrates that register publicly (canvas + rAF at 60fps, decoupled from React).

> Good follow-ups to prep: how you kept the UI performant under constant updates; how you structured a framework other screens depend on.`,
    related: ["pulse-decoupled", "sd-realtime"],
  },
  {
    slug: "exp-internetica", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about your work at Internetica (React Native rewrite + BIM tooling).",
    tags: ["internetica", "react-native", "bim"],
    shortAnswer: "Outsourcing for telecom/marketplace/construction-tech: rewrote a hybrid app to native React Native (cut launch time and UI latency), and built BIM viewer extensions on three.js — clash-review and element-grouping tooling on an embedded 3D component. Girder reproduces the BIM work clean-room.",
    answer: `**Role:** Frontend Developer (outsourcing) — telecom, marketplace, and construction-tech clients.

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
    prompt: "You mention owning CI/CD — how much DevOps do you actually do?",
    tags: ["devops", "ownership"],
    shortAnswer: "Enough to keep delivery unblocked: GitHub Actions pipelines (lint/typecheck/test/build, E2E, Lighthouse, CodeQL), GCP deploys (Cloud Run/Build/Scheduler, Secret Manager) solo at the media client, and quality gates. Not a platform/SRE specialist — a frontend owner who removes the delivery bottleneck.",
    answer: `Honest scoping — I'm a **frontend owner who does the DevOps needed to ship**, not a platform/SRE specialist:
- **Pipelines:** GitHub Actions — lint/typecheck/unit tests, **Playwright** E2E, **Lighthouse CI**, **CodeQL**, branch/PR gates.
- **Deploys:** ran **GCP** (Cloud Run, Cloud Build, Cloud Scheduler, Secret Manager) solo at the media client; Vercel git-integration deploys across the portfolio.
- **Practices:** feature flags for safe releases, backward-compatible migrations, secrets in a manager.

The value: **delivery never blocks on someone else**. I know where my depth ends and would lean on a platform team for deep infra.`,
    related: ["cicd-what-in-pipeline", "cicd-secrets", "exp-specialty"],
  },
  {
    slug: "exp-why-us", topic: "my-experience", kind: "behavioral", difficulty: "easy",
    prompt: "Why are you looking for US remote roles specifically?",
    tags: ["positioning", "remote"],
    shortAnswer: "I'm in São Paulo on UTC-3 — 1–2 hours ahead of US Eastern, a full working-day overlap with US East Coast, so I operate like a co-located teammate. I want a strong remote-first product/frontend culture, which is concentrated in the US, and I've built my whole setup (hours, portfolio) around US teams.",
    answer: `Keep it about **fit and professionalism**:
- **Timezone:** "I'm in São Paulo on **UTC-3** — 1–2 hours ahead of US Eastern, a full working-day overlap with US East Coast, so I work like a co-located teammate, not an offset contractor."
- **Culture/market:** "I want a **remote-first** team doing serious product and frontend work — that's concentrated in the US."
- **Intent:** "I've built everything around it: my working hours, and a public portfolio aimed squarely at US teams."

> Lead with timezone + fit. Don't bring up visas or money unprompted.`,
    related: ["exp-sao-paulo", "exp-pitch"],
  },
  {
    slug: "exp-sao-paulo", topic: "my-experience", kind: "behavioral", difficulty: "easy",
    prompt: "Why are you based in São Paulo / Brazil?",
    tags: ["positioning", "location"],
    shortAnswer: "Great base — big tech scene, cost of living — and the professional win: UTC-3, 1–2h ahead of US Eastern with a full overlap with US East Coast hours. A sustainable place to live AND the same working day as US teams.",
    answer: `Professional and upbeat:
- "It's a great base — a large tech community, cost of living, and quality of life."
- "The professional win is the **timezone**: UTC-3, 1–2h ahead of US Eastern with a full overlap with US East Coast — I work the same working day as the team."

> ⚠️ Lead with the **timezone/professional** angle. Skip anything about prejudices/nationality/politics — true or not, it adds baggage the interviewer can't use and shifts the tone. Keep it "great base + perfect hours for your team."`,
    related: ["exp-why-us"],
  },
  {
    slug: "exp-leaving-evion", topic: "my-experience", kind: "behavioral", difficulty: "hard",
    prompt: "Why did you leave EvionRP?",
    tags: ["transitions", "framing"],
    shortAnswer: "It was a pre-release crunch in a light-on-process environment (no QA function, ownership spread thin). I delivered my parts, but learned I'm at my best owning delivery end-to-end with structure in place — so I moved toward roles that let me do exactly that. Kept it professional, forward-looking.",
    answer: `Frame it **forward**, never bitter:
- "It was a real-time game heading into release — intense, and **light on process** (no QA function, ownership spread thin). I delivered my parts, but I realized I'm at my best when I can **own delivery end-to-end** and put structure in place."
- "So I moved toward roles where I own the frontend **and** the pipeline that ships it — which is exactly what I did next at the media platform."

> ⚠️ No criticism of individuals or "the management". "Light on process" is the **strongest** you go — and immediately pivot to what you *wanted* and *did* next. Ties cleanly to your weakness answer (you now build the structure yourself).`,
    related: ["beh-weakness", "exp-media-client"],
  },
  {
    slug: "exp-leaving-media", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Why did the media-platform role end?",
    tags: ["transitions", "framing"],
    shortAnswer: "It was a defined-term contract. As it wrapped, the company was consolidating budget and didn't renew several external teams, mine included — a company-wide cost decision, not performance. I'd shipped what I was brought in to do.",
    answer: `Clean and **non-defensive**:
- "It was a **defined-term engagement**. As it wrapped, they were going through a **budget review** and didn't renew several external teams — mine included. It was a company-wide cost decision, not performance-related; I'd shipped what I was brought in to do."

> ⚠️ Say it **matter-of-factly and move on**. Contractors rolling off at term + a budget cut is completely normal — over-explaining or getting defensive is what signals insecurity, not the layoff itself. One or two sentences, then stop.`,
    related: ["exp-media-client", "exp-why-us"],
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
    shortAnswer: "Owning a Contentful platform end-to-end solo — frontend, custom CMS apps, and the whole CI/CD + GCP pipeline — and reproducing the entire shape publicly (Lumen, Toolkit, RTE, plus Depot, Pulse, Girder) so it's inspectable, not just claimed. I turned NDA work into something a techlead can read.",
    answer: `Frame around **ownership + tangibility**:
- "Owning a **Contentful platform end-to-end** — the frontend, the custom in-CMS editor apps, and the entire **CI/CD + GCP pipeline** solo. And then reproducing the whole *shape* publicly so it's **inspectable**: Lumen (the platform), Editorial Toolkit, RTE — plus I built the backend side (Depot) and breadth pieces (Pulse, Girder)."
- "I'm proud that I turned NDA work into something a techlead can **read the code and click the demos** — the résumé's claims are all verifiable."

> Optionally add a specific: the round-trip-tested RTE transform, or the per-token CORS in Depot.`,
    related: ["exp-specialty", "exp-media-client", "depot-cors"],
  },
  {
    slug: "exp-strengths", topic: "my-experience", kind: "behavioral", difficulty: "easy",
    prompt: "What are your strengths?",
    tags: ["strengths"],
    shortAnswer: "1) End-to-end ownership — I take a product surface from architecture through the pipeline that ships it. 2) Calm, evidence-based judgment on trade-offs. 3) I bring structure to messy areas (process, design systems, testability). Back each with one concrete example.",
    answer: `Pick 2–3, each with a **proof**:
- **End-to-end ownership** — "I own a product surface from architecture to the CI/CD that ships it — at the media platform I ran the GCP pipeline solo."
- **Calm, evidence-based judgment** — "I make trade-offs explicit and decide on data, not ego — e.g. rolling back a feature to avoid breaking 5 projects."
- **I bring structure to chaos** — "I create process/design-systems/testability where they're missing — testing days and the UI-kit at EvionRP."

> Match the strengths you lead with to the **role's needs**. Always attach a one-line example.`,
    related: ["beh-weakness", "beh-quality", "exp-devops"],
  },
  {
    slug: "exp-career-goal", topic: "my-experience", kind: "behavioral", difficulty: "easy",
    prompt: "What are you looking for in your next role / where do you see yourself?",
    tags: ["goals", "motivation"],
    shortAnswer: "A US remote team where I own a meaningful frontend surface end-to-end, with strong engineering practices (real reviews, CI, tests). Growth toward tech-lead — deeper architecture and mentoring — while staying hands-on. Grounded, not grandiose.",
    answer: `Keep it **grounded and mutual-fit**:
- **Now:** "A **US remote** team where I own a meaningful frontend surface end-to-end, with strong engineering practices — real code review, CI, testing."
- **Growth:** "I want to grow toward **tech-lead** — more architecture and mentoring — while staying **hands-on**. I already mentor and drive initiatives; I want to do more of that."

> Avoid "I want to be a manager in 2 years" unless true. Tie your goal to **what the role offers**.`,
    related: ["exp-why-us", "exp-strengths"],
  },
  {
    slug: "exp-resume-metrics", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "How do you back up your résumé bullets with numbers (defensibly)?",
    tags: ["metrics", "resume"],
    shortAnswer: "Use real counts where you have them (solo pipeline = 0 DevOps; ~23 screens; 5 projects; 4 months); label improvements as estimates ('didn't benchmark, but roughly…'); prefer relative for the rest. Never state an invented precise number as fact.",
    answer: `Defensible framing per bullet:
- **"cut launch time / UI latency" (RN rewrite):** hybrid→native removes the webview layer — lead **qualitative** ("noticeably faster cold start, smoother interactions"). If pushed: "we didn't benchmark, but **order of ~30–40% faster startup** is typical for that migration" — always flagged as an estimate.
- **"custom in-CMS editor apps":** count them — "**~7 editor tools** across multiple field/page locations" (the Toolkit repro has seven).
- **"ran GCP deploys solo":** the number is **solo / 0 dedicated DevOps** — say it plainly.
- **"core UI framework"** every screen rendered through: **~23 interfaces**, ~6-person team.
- **UI-kit impact:** reasoning-based estimate — new-screen dev "a few days → under a day" (~**3–5×**), derived from the workflow change (hand-rolling+debugging → composing kit parts).

> Rule: real counts = stated as fact; improvements = labeled estimates; everything else = relative ("far fewer duplicate bugs"). Be ready to explain how you'd derive any number.`,
    related: ["beh-quantify-impact", "exp-internetica", "beh-initiative"],
  },
];
