// Vetting-interview cards — added after the Lemon.io AI screen (2026-08).
// These are the questions that showed up there and weren't prepped: concrete
// architecture/failure/learning STAR stories from REAL projects. Delivery rule
// for all of them: lead with a one-line headline, then 2-3 sentences. The past
// failure was RETRIEVAL under pressure, not lack of material — say the story
// cold. Keep every claim true; adapt specifics to what actually happened.
export const vetting = [
  {
    slug: "vet-arch-decision", topic: "my-experience", kind: "behavioral", difficulty: "hard",
    prompt: "What's a recent architectural decision you're proud of, and what trade-off did you make?",
    tags: ["architecture", "trade-offs", "senior", "vetting"],
    shortAnswer: "Serving content via ISR (static + CDN) with an on-demand revalidation webhook instead of SSR-per-request. Trade-off: SSR is simpler (one data path, always fresh) but pays latency on every request; ISR gives static speed but adds two consistency paths (time-based + event-based) to keep correct. Hourly revalidate is the safety net — worst case is 'stale by an hour', not 'broken'.",
    answer: `**Have a concrete decision ready — never answer this with "it depends" or "I don't know".** This one is bulletproof because you can name the choice, the alternative, and the trade-off.

- **The decision:** "On the Contentful media platform — and I reproduced it in my public Lumen blog — I had to choose how to serve content. The options were SSR on every request vs. **ISR: static generation + on-demand revalidation via a publish webhook**. I chose ISR: pages are served as static from the CDN, and a Contentful publish webhook revalidates just the affected paths."
- **The trade-off:** "SSR is simpler — one data path, always fresh — but you pay latency and load on every request. ISR gives you static-CDN speed, but now there are **two independent consistency paths** — time-based revalidation and the event-based webhook — and both have to stay correct."
- **How I de-risked it:** "I kept an hourly revalidation as a safety net, so if the webhook ever misses, content is at most an hour stale. The failure mode is 'slow to update', never 'broken'."

> If they push for a second one, use the **typed view-model data layer**: components never see a raw CMS entry, only mapped view models — so a CMS response-shape change is one mapper edit, not twenty component edits. Trade-off: mapping boilerplate vs. isolating the whole app from the CMS.`,
    related: ["vet-portfolio-walkthrough", "vet-mistake"],
  },
  {
    slug: "vet-portfolio-walkthrough", topic: "my-experience", kind: "behavioral", difficulty: "medium",
    prompt: "Walk me through the architecture of your portfolio project (Lumen). How did you keep authoring flexible while keeping UX fast?",
    tags: ["architecture", "lumen", "contentful", "nextjs", "vetting"],
    shortAnswer: "Next.js App Router. Server Components fetch Contentful and map to typed view-models, passing plain props down — components never see raw CMS, so a shape change is one mapper edit. Exactly one client island (tag filter); everything else is server HTML. Content is authored in Contentful through custom editor apps (slug, reading-time, sponsor validation). Freshness via ISR + webhook. Flexible for authors, fast for users.",
    answer: `**This is a gift question — you own this codebase. Deliver it as a confident walkthrough, not "it's hard to say about architecture".**

- **Rendering:** "Next.js App Router. Pages are **Server Components** — they fetch from Contentful and map the response into **typed view-models**, then pass plain props down. Components never touch a raw CMS entry, so when Contentful's response shape changes, I edit one mapper, not every component."
- **Client surface:** "Exactly **one client island** — the tag filter. Everything else renders on the server and arrives as HTML; First Load JS sits around 110 kB."
- **Authoring:** "Editors work in Contentful, but not raw — I built **custom editor apps** on the App Framework: slug generation, live reading-time, and cross-field validation (sponsor name required only when the post is sponsored)."
- **Freshness:** "ISR plus an on-demand revalidation webhook, so publish-to-live is seconds without a redeploy."
- **The line:** "Flexible for authors — a real CMS with guardrails; fast for users — static/ISR with minimal client JS."

> Practice this out loud until it's 45 seconds and fluent. In the vetting you reduced it to "React.memo and lazy loading" — that undersells a platform you actually built.`,
    related: ["vet-arch-decision", "vet-end-user"],
  },
  {
    slug: "vet-mistake", topic: "behavioral", kind: "behavioral", difficulty: "hard",
    prompt: "Tell me about a time your first solution failed or you made a technical mistake — and how you fixed it.",
    tags: ["failure", "debugging", "ownership", "vetting"],
    shortAnswer: "The reading-time webhook: my first version updated the entry and re-published, and the re-publish re-triggered the webhook — an infinite loop burning the rate limit. Root cause: I hadn't made it idempotent. Fix: a guard that recomputes from the payload and only writes/re-publishes when the value actually changed. Lesson: any handler that writes to what triggers it must be idempotent by design.",
    answer: `**Have ONE concrete failure ready to say cold.** In the vetting you froze on this — the fix is a rehearsed true story, not more thinking on the spot.

- **What failed:** "A webhook that computes reading time on publish. My first version updated the entry and re-published it — and that re-publish fired the same webhook again. An **infinite loop** that quietly ate the API rate limit."
- **Root cause:** "I hadn't thought about idempotency — the handler was writing to the very thing that triggered it."
- **The fix:** "A guard: recompute the value from the incoming payload, and **only write and re-publish when it actually changed**. The second invocation sees the value is already correct and stops — the loop terminates in one extra call."
- **The lesson:** "Any handler that writes to what triggers it has to be idempotent by design. Now I reach for that guard automatically."

> Backup story if you want a non-CMS one: the CI deploy that kept 404-ing on the upload endpoint — I learned to read the HTTP status (a 404 on a write endpoint means "you can't", not "wrong URL"): Contentful app-hosting needed an OAuth token, not a personal token, so I moved the deploy to Vercel where the apps actually run.`,
    related: ["vet-arch-decision", "vet-learned-fast"],
  },
  {
    slug: "vet-learned-fast", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "What's the fastest you've had to learn a new stack or tool and become productive?",
    tags: ["learning", "adaptability", "vetting"],
    shortAnswer: "Learning three.js and computational geometry for a BIM clash-detection viewer — I hadn't done 3D. I got productive by building a minimal vertical slice first (load model, render scene), then extracting the clash logic into a pure, unit-tested module so I could evolve the geometry without fighting the renderer. 'Small working slice first, then go deep' got me productive in days.",
    answer: `**Answer the actual question — a NEW technology, not "we swapped a slow library".** In the vetting you misread this twice.

- **The context:** "For a browser BIM coordination viewer I had to pick up **three.js and some computational geometry** for clash detection — I'd never done 3D before."
- **How I got productive fast:** "I built a **minimal vertical slice** first — load a model, render the scene — to get a working loop. Then I pulled the **clash-detection logic into a pure, unit-tested module**, separate from the renderer, so I could evolve the geometry against tests instead of poking at the 3D scene."
- **The principle:** "Small working slice first, then go deep on the hard part in isolation. That got me productive in a couple of days."

> Alt example: learning **PlateJS/Slate** to build a custom Contentful rich-text editor — the risky part was the serialization, so I locked it down with a round-trip test (serialize(deserialize(doc)) must reproduce the document) and built the UI on top of that guarantee.`,
    related: ["vet-mistake", "vet-arch-decision"],
  },
  {
    slug: "vet-tech-disagreement", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a time you disagreed with a client or teammate on a technical decision. How did you resolve it?",
    tags: ["disagreement", "communication", "disagree-and-commit", "vetting"],
    shortAnswer: "At Internetica we disagreed on rewriting a hybrid app to native React Native vs. keeping the hybrid. I stayed objective — laid out the trade-offs (simplicity, performance, maintainability, timeline) and ran a quick spike to test the performance assumption on real data rather than argue it. We decided from the shared constraints; where it didn't go my way I disagree-and-commit and supported it.",
    answer: `**Open with a concrete instance — not "I don't have these cases" (that's how you started in the vetting).**

- **The disagreement:** "At Internetica we split on whether to rewrite a hybrid app to **native React Native** or keep the hybrid — the argument was mostly about performance."
- **How I handled it:** "I kept it objective: laid out the trade-offs — simplicity, performance, maintainability, timeline — and instead of debating the performance claim, I ran a **quick spike** to test it on real data. Then I framed the decision around the shared goal and constraints."
- **The outcome:** "We aligned on what fit the constraints. Some calls went my way, some didn't — where they didn't, I **disagree-and-commit**: I backed the decision and delivered it."
- **The principle:** "Disagreement is about making the trade-offs objective, not about winning."

> Also works for a **state-management choice** if that story is more real for you. The structure is the same: trade-offs out loud, a spike to replace opinion with data, decide from constraints, then commit.`,
    related: ["vet-unclear-reqs", "beh-weakness"],
  },
  {
    slug: "vet-end-user", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Describe a time understanding the end user changed your technical approach.",
    tags: ["product-sense", "users", "vetting"],
    shortAnswer: "On the CMS platform the real users of the editor are content editors, and they kept tripping on cross-field rules (sponsor name required only if the post is sponsored) that Contentful validation can't express. So I moved the rule into the widget itself — it watches the isSponsored field, disables when sponsorship is off, and complains when it's on and empty. Understanding where the editor errs shaped the technical design: guardrails in the editing surface.",
    answer: `**Pick a specific user whose need changed a design decision — not a generic "users reported slowness".**

- **The user:** "On the Contentful platform, the real users of the editor are the **content editors** — not the readers."
- **The insight:** "They kept making mistakes on **cross-field rules** — e.g. sponsor name is required only when the post is sponsored — which Contentful's built-in validation can't express."
- **The change:** "So I moved the rule into the **editor widget itself**: it subscribes to the 'is sponsored' field, disables when sponsorship is off, and flags when it's on but empty. The rule runs where the editor is actually looking."
- **The takeaway:** "Understanding where the editor errs — not where the docs say they shouldn't — changed the approach: guardrails belong in the editing surface, not the wiki."

> Alt (readers as users): the real-time game client — players needed the UI to feel instant even on a shaky connection, so I decoupled animation (requestAnimationFrame/canvas, 60fps) from data updates, keeping the UI smooth regardless of network.`,
    related: ["vet-portfolio-walkthrough", "vet-arch-decision"],
  },
  {
    slug: "vet-unclear-reqs", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "How do you handle requirements that are unclear or change midway, especially near a deadline?",
    tags: ["ambiguity", "requirements", "risk", "vetting"],
    shortAnswer: "I read the task and explicitly name what's undefined — fields, behaviors, edge cases — and clarify that early instead of guessing and building the wrong thing. Where I can lower risk, I prototype or hide the ambiguous part behind a feature flag while it's clarified, and push the defined part forward. Near a deadline I state the risk plainly: what I'll land for sure, what's at risk, and what I need from them to unblock.",
    answer: `A calm, senior process — this is one you half-delivered in the vetting; tighten it:

- **Clarify early:** "First I read the task and **explicitly name what isn't defined** — fields, behaviors, edge cases — and clarify those up front instead of guessing and building the wrong thing."
- **De-risk:** "Where I can, I **prototype** the ambiguous part or put it **behind a feature flag** while it's being clarified, and move the well-defined part forward so we're not blocked."
- **Communicate risk near a deadline:** "I state it plainly — what I'll land for sure, what's at risk, and what I need from them to unblock — rather than quietly slipping."

> Delivery note: in the vetting the interviewer had to re-ask this twice because your first replies were fragments. Lead with the headline sentence ("I clarify early, de-risk with prototypes and flags, and surface risk explicitly") then give the three beats.`,
    related: ["vet-tech-disagreement", "beh-weakness"],
  },
  {
    slug: "vet-rate-negotiation", topic: "interview-meta", kind: "behavioral", difficulty: "medium",
    prompt: "How should you handle the rate negotiation without instantly folding?",
    tags: ["comp", "negotiation", "vetting"],
    shortAnswer: "Don't collapse in one reply. Anchor at the top of your range and give a reason to hold it: 'On full-time and an immediate start I'm most comfortable near the top — let's say $45.' Only move down if they push, and move in a step, not a jump. Marketplace ranges are semi-fixed, but instant capitulation reads as low confidence.",
    answer: `In the Lemon.io screen you set $50, then dropped to $35-40 with a single "not a problem". That leaves money on the table AND signals uncertainty.

- **Anchor with a reason:** "On a full-time commitment and an immediate start, I'm most comfortable near the top of my range — let's say **$45**."
- **Move in steps, not jumps:** if they counter with "our positioning is ~$40", you can meet at $40-42, not collapse to the floor.
- **It's fine to accept their range** — just don't do it in one breath. A short pause and a reason cost you nothing and read as confidence.

> Reality check: Lemon's rate is semi-fixed and they'll steer to ~$40 for this role. The goal isn't to win $50 — it's to not look like you'll fold on anything. Calm, reasoned, one step at a time.`,
    related: ["vet-direct-comms", "meta-salary"],
  },
  {
    slug: "vet-direct-comms", topic: "interview-meta", kind: "behavioral", difficulty: "medium",
    prompt: "How comfortable are you communicating directly with founders/CTOs (client-facing work)?",
    tags: ["communication", "client-facing", "vetting"],
    shortAnswer: "Frame it positively: usually through PMs, but I've talked to founders directly too — in small startups I owned features and dealt with founders. I over-communicate in writing (clear PRs, status, decisions), work async-friendly, and have 8-10h overlap with US East. Direct founder/CTO contact is not a problem.",
    answer: `In the vetting you said "mostly I don't communicate with clients" — that's a red flag for a client-facing marketplace. Reframe truthfully:

- **The positive frame:** "Usually I've worked through a PM, but I've dealt with **founders directly** too — in small startups I owned features and talked to the founders about them."
- **The evidence of fit:** "I **over-communicate in writing** — clear PR descriptions, proactive status, decisions written down — I default to async so people aren't blocked on me, and I flag blockers early."
- **The overlap:** "I've got **8-10 hours of daily overlap** with US East, so real-time when needed."
- **The close:** "Direct contact with a founder or CTO is not a problem."

> Never lead with the gap. Lead with what you HAVE done and how you communicate, then land the "not a problem".`,
    related: ["vet-rate-negotiation", "vet-questions-to-ask"],
  },
  {
    slug: "vet-questions-to-ask", topic: "interview-meta", kind: "behavioral", difficulty: "easy",
    prompt: "Lemon.io / marketplace vetting: what to know about them and what to ask back?",
    tags: ["lemon", "questions", "vetting", "closing"],
    shortAnswer: "Lemon.io = a curated developer marketplace (not a bidding platform, not a traditional outsourcing agency): they vet senior devs and match them to funded startups/SMBs across NA & Europe, with direct client collaboration. Good questions back: how fast is a typical first match; what's the next vetting step (live coding / architecture interview?); what do senior devs most often fail at matching.",
    answer: `**What Lemon.io is** (so you don't have to ask the basics like you did): a **curated developer marketplace** — they vet senior developers and match them to funded startups and mid-size companies in North America & Europe, handling matching and payment; you work **directly with the client**. Not a bidding platform, not classic outsourcing.

**Strong questions to ask back:**
- "How long does a typical **first match** take after vetting?"
- "What's the **next step** in the technical vetting — is there a live-coding or architecture interview?"
- "Where do senior developers most often **fall short** in your matching, so I can be sharp on it?"
- "How does **growth** work here — moving toward tech-lead / architecture, adding validated stacks?" (you asked a version of this — keep it, it's good).

> Closing energy: confident and specific. You ended the real call vague ("more frontend, maybe tech-lead"). Better: "I want to deepen frontend architecture ownership and move toward tech-lead — owning technical direction, mentoring, and interfacing with product."`,
    related: ["vet-direct-comms", "vet-rate-negotiation"],
  },
];
