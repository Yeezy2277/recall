// Behavioral STAR cards grounded in real episodes. Delivery notes (> ...) coach
// framing — the answer text is the interview-ready version.
export const behavioral = [
  {
    slug: "beh-weakness", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "What's your biggest weakness?",
    tags: ["weakness", "self-awareness"],
    shortAnswer: "I lean on process — in a low-structure environment my output used to suffer. I learned that's MY pattern, so now I build the structure myself (acceptance criteria up front, CI gates, early over-communication) instead of waiting for it. Owning the pipeline is part of that.",
    answer: `State it plainly, then spend most of the answer on the **mitigation** — that's what turns it into a strength.

- **The weakness:** "I do my best work with clear process. Early on, in a low-structure environment — no QA, fuzzy ownership — my delivery suffered."
- **What I changed:** "I stopped waiting for process and started **building it myself**: I define acceptance criteria up front, add **automated checks and CI gates**, and over-communicate status and blockers early. Owning the CI/CD pipeline is part of that — I'd rather create the guardrails than hope they exist."
- **Now:** "So I'm the person who brings structure to a messy area, not the one who stalls in it."

> ⚠️ Delivery: own it as **your** pattern. NEVER say "my last team had bad management" — that reads as no-ownership and blaming. The lesson is about **what you now do**, not what others didn't.`,
    related: ["beh-ambiguity", "exp-devops", "exp-leaving-evion"],
  },
  {
    slug: "beh-mentoring", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a time you mentored or helped someone grow.",
    tags: ["mentoring", "leadership"],
    shortAnswer: "At EvionRP a backend developer moved to frontend. I onboarded and mentored them: paired on the hard parts, reviewed their PRs explaining the why, and taught the structure rules I'd written. When I left, they took over the frontend, and we're still in touch.",
    answer: `**Situation:** A backend engineer moved onto the frontend at EvionRP, new to React and to our (still messy) codebase.

**Task:** Get them productive and **independent** on frontend work.

**Action:** I onboarded them through the **coding rules and docs** I'd written for the codebase, **reviewed their PRs with the reasoning** (not just "change this", but *why*), paired on the tricky parts, and pointed them at the patterns our UI framework relied on.

**Result:** Within a few months they handled **core frontend tasks autonomously**. When I left, **they took over the frontend**, and they're doing well there; we still keep in touch.

> Strong signal for senior/lead: you leave someone behind who can own your area. If you can, add one concrete concept that "clicked" for them.`,
    related: ["beh-tech-conflict", "exp-evionrp-structure"],
  },
  {
    slug: "beh-tech-conflict", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a technical disagreement and how you handled it.",
    tags: ["conflict", "decision-making"],
    shortAnswer: "Recurring one: which library/approach to adopt. My style is to make trade-offs explicit — list pros/cons, sometimes a quick spike — and decide on evidence, not ego, framed around the shared goal. Where I didn't win, I disagreed and committed.",
    answer: `Interviewers score **how you disagree**, not drama — your calm, evidence-based style *is* a strong answer.

**Situation/Task:** A recurring debate — which **tool or approach** to use (a state-management choice, a testing strategy, RN-native vs hybrid…).

**Action:** I stay calm and make it **objective**: lay out the **trade-offs** explicitly (performance, maintainability, team familiarity, timeline), sometimes run a quick **spike/prototype** to replace opinions with data, and frame the decision around the **shared goal and constraints**.

**Result:** We aligned on the option that best fit the constraints; where I didn't "win", I **disagreed and committed** and supported the decision.

> Slot in ONE real decision (a lib you debated, RN vs native at Internetica, a test approach). A "boring", evidence-driven consensus is a *good* answer — just name the trade-offs you weighed.`,
    related: ["beh-mentoring", "exp-internetica"],
  },
  {
    slug: "beh-ambiguity", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "How do you handle unclear or changing requirements?",
    tags: ["ambiguity", "communication"],
    shortAnswer: "I don't build on assumptions. I identify the specific unclear parts early and surface them concretely ('this edge case isn't defined', 'this field's behavior is ambiguous'), get them resolved with whoever owns requirements, and de-risk by shipping the clear part behind a flag while the rest is clarified.",
    answer: `**Approach:** I read a task for **what's actually undefined** and flag it **specifically and early** — "this edge case isn't defined", "this field's behavior is ambiguous" — instead of guessing and building the wrong thing.

I take those concrete gaps to whoever owns requirements (PM / business) and get them nailed down before committing. Where possible I **de-risk**: prototype, or ship the clear part behind a **feature flag** while the ambiguous part is clarified.

> Growth edge worth naming: on US teams engineers often drive that clarification **directly** with the business, not just raise the flag. Frame it as: "I surface the gaps precisely, and I'm comfortable owning more of that conversation directly."`,
    related: ["beh-weakness", "cicd-feature-flags"],
  },
  {
    slug: "beh-incident", topic: "behavioral", kind: "behavioral", difficulty: "hard",
    prompt: "Tell me about a production incident you handled.",
    tags: ["incident", "debugging", "ownership"],
    shortAnswer: "A feature I shipped changed a data format; a linked project started showing NaN for a money value — undetected for ~4 months, surfacing one day before that project's release. I traced it to the Back Office layer I owned. Fixing it on the backend would've broken 5 projects, so I rolled my feature back as tech debt and we added a data contract to prevent recurrence.",
    answer: `**Situation:** A money field started rendering **NaN** on a linked project. It had gone unnoticed for ~**4 months** and surfaced **one day before** that project's release.

**Task:** Find the root cause fast and unblock the release **without cascading breakage**.

**Action:** I traced it to the **Back Office** layer, which I owned — an earlier feature of mine had **changed a data format**, and a downstream consumer was never updated, so it computed \`NaN\`. The obvious fix (change the format on the backend) would have **broken 5 other projects** consuming the same data. I weighed the **blast radius** and chose to **roll my feature back** — accept it as tracked tech debt — to stop the bleeding safely.

**Result:** Release unblocked, no cascade. We then designed prevention: a **data contract / validation** so a format change can't silently break consumers again.

> Lands *because* you own the mistake AND made the mature call (roll back vs. cascade). Emphasize the **blast-radius reasoning** — that's senior judgment. Real specifics (4 months, 5 projects, day before release) make it vivid.`,
    related: ["beh-pressure", "sd-idempotency", "sd-api-design"],
  },
  {
    slug: "beh-initiative", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a technical initiative you drove / a time you improved the codebase.",
    tags: ["initiative", "influence", "design-system"],
    shortAnswer: "At EvionRP (~6-person team) ~23 interfaces were fragmented — heavy legacy/duplication, no reuse, so the same bug recurred across screens and identical screens behaved differently. I lobbied to unify everything into a design system + UI kit. Management approved a full redesign; I led it. Key call: base the kit on Ant Design and customize rather than build from scratch — faster, fewer early bugs.",
    answer: `**Situation:** The game had **~23 distinct interfaces**, built over time by different devs and designers on a **small (~6-person) team** — heavy **legacy and duplication**, **no reuse**. Fixing a UI bug in one place left the same bug elsewhere; identical screens behaved differently.

**Task:** Cut the recurring UI-bug surface and speed up building new screens.

**Action:** I **proposed and lobbied** for consolidating the UIs into a **single design system + shared UI kit**. When management decided to redesign under a unified concept, I championed it and drove the implementation. A key judgment call: the initial plan was to build the kit **from scratch** — I argued for **basing it on an open-source kit (Ant Design)** and customizing, to cut build time and avoid the wave of bugs a from-scratch kit introduces early.

**Result:** A reusable UI foundation — **fix once instead of everywhere**, faster new screens, consistent behavior.

> Strong senior/lead signal: **initiative + influence (lobbying) + architecture + a pragmatic build-vs-adopt decision**. The scale — **~23 interfaces on a ~6-person team** — is why the duplication hurt so much; lead with it.`,
    related: ["beh-tech-conflict", "beh-pressure", "react-logic-out"],
  },
  {
    slug: "beh-pressure", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about delivering under a tight deadline or high pressure.",
    tags: ["deadline", "initiative", "process"],
    shortAnswer: "Approaching EvionRP's first release (early ~6-person startup, thin process), several systems I'd built were still raw. Instead of crunching blindly, I proposed structured 'testing days' — the manager and a couple of devs sitting together to aggressively hunt and log bugs. It became a weekly ritual; the bug rate steadily dropped and the product went from raw to release-ready.",
    answer: `**Situation:** Approaching EvionRP's **first release** on a small (~6-person) team; thin process (early startup), and several systems I'd built were still **raw**.

**Task:** Get the product **release-ready** fast, with no QA function.

**Action:** Rather than crunch blindly, I **proposed structured testing sessions** — the manager and a couple of devs "roasting" features together to surface and **log bugs aggressively**. It became a **recurring weekly ritual** (dedicated testing days).

**Result:** The bug rate **steadily dropped**; the product matured from raw toward release-ready.

> Bonus: this is also **proof for your weakness answer** — faced with no process, you *built* it. Frame the **initiative**, not "I worked long hours."`,
    related: ["beh-weakness", "beh-initiative", "cicd-testing-pyramid"],
  },
  {
    slug: "beh-quantify-impact", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "How do you quantify your impact when you didn't formally measure it?",
    tags: ["metrics", "impact"],
    shortAnswer: "Use what you can honestly count (durations, # of projects/screens, team size), frame improvements as clearly-labeled estimates ('we didn't instrument it, but roughly…'), and prefer relative/qualitative gains ('new screens went from days to hours'). Never state an invented precise number as measured fact.",
    answer: `When you don't have instrumented numbers:
1. **Use the counts you DO have** — they're real and land: "undetected for 4 months", "would've broken 5 projects", "fixed a day before release", team size, number of screens/interfaces.
2. **Label estimates as estimates** — "we didn't formally measure it, but a new screen went from a few days to under a day once we had the kit." Honest and defensible.
3. **Relative beats fake-precise** — "noticeably fewer duplicate bug reports", "bug rate steadily dropped" is stronger than a made-up "37%".
4. **Be ready to justify** any number you give.

> ⚠️ Never present a fabricated precise metric as measured fact. A good interviewer asks "how did you measure that?" — a number you can't back collapses the whole answer. Real counts + honest estimates win.`,
    related: ["exp-internetica", "beh-initiative"],
  },
  {
    slug: "beh-above-beyond", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a time you went above and beyond your role.",
    tags: ["ownership", "initiative"],
    shortAnswer: "At Anakatech I'm hired for the back office, but when a feature needs a backend change and the Java team is at capacity, I make it myself in Spring Boot, through their review, instead of waiting. I also stepped in to run a 6-months-overdue production release when the usual owner was out.",
    answer: `**Situation:** At Anakatech my area is the back office (React + NestJS). Many features also need changes in the **Java/Spring** core services, and the backend team is often at capacity.

**Task:** Keep features moving without waiting in the backend queue, and without lowering quality in a stack that isn't my main one.

**Action:** I picked up the Java codebase and now ship the backend parts of my features myself (e.g. Game Providers end-to-end, the tournament-prize migration), **through backend-team review** so mistakes get caught. When the engineer who runs releases was out, I also ran the overdue back-office **production release** (\`beh-release-stand-in\`).

**Result:** Features land as one slice instead of waiting on hand-offs; ~190 tickets across all three tiers since January.

> "Above and beyond" = you expanded your ownership to remove a team bottleneck, **while respecting the safeguards** (review). That second part is what makes it senior, not reckless.`,
    related: ["exp-anakatech-game-providers", "beh-release-stand-in", "beh-initiative"],
  },
  {
    slug: "beh-learn-quickly", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a time you had to learn something new quickly.",
    tags: ["learning", "adaptability"],
    shortAnswer: "At Internetica I had to build BIM viewer tooling on three.js — a new domain (3D, computational geometry, clash detection) I hadn't worked in. I ramped by learning the core three.js/geometry model, prototyping the clash logic in isolation, and validating with tests. I reproduced it clean-room later as Girder.",
    answer: `**Situation:** At Internetica I was asked to build **BIM viewer extensions on three.js** — clash-review and element-grouping — a domain I hadn't worked in (3D rendering + **computational geometry**).

**Task:** Get productive fast on unfamiliar tech without shipping fragile code.

**Action:** I learned the core three.js scene/geometry model, **prototyped the clash logic in isolation** (separate from rendering), and validated correctness with focused tests before wiring it into the viewer. Isolating the hard, unfamiliar part was how I de-risked it.

**Result:** Delivered the tooling; I understood the domain well enough to later **reproduce it clean-room as Girder** (pure, unit-tested clash engine).

> Shows: you ramp on hard/new domains by isolating and validating the risky core, not by flailing.`,
    related: ["girder-pure-engine", "exp-internetica"],
  },
  {
    slug: "beh-influence-up", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a time you influenced a decision without authority (convinced leadership).",
    tags: ["influence", "leadership"],
    shortAnswer: "At EvionRP ~23 interfaces looked like different products: designed by different people in Figma, Photoshop and Adobe XD, with styles overridden so many times that changing a dropdown in one place didn't change it elsewhere. When a full redesign came up, I convinced management to invest in a proper UI kit first (built on Ant Design, not from scratch) and then assemble screens from it. That's how it played out.",
    answer: `**Situation:** At EvionRP the ~23 interfaces looked like **different products**. Nobody owned design: parts were in **Figma**, parts in **Photoshop**, some in **Adobe XD**. In code, styles were **overridden over and over**, so fixing a dropdown in one place didn't fix it anywhere else; some foundational screens took a long time just to understand before you could safely change them. Bugs surfaced daily.

**Task:** When a full redesign came up, convince management to spend time on a **UI kit** first instead of redrawing screens one by one. I had no authority to mandate it.

**Action:** I made the **cost of the status quo concrete**: the same bug recurring across screens, slow new-screen development, and every fix needing to be repeated. I argued in their terms (speed, bug count, release risk), not aesthetics. Then I pushed a pragmatic build-vs-adopt call: **base the kit on Ant Design and customize**, rather than build every component from scratch.

**Result:** They invested in the kit; I led the implementation, and over time new interfaces were **assembled from shared components** instead of hand-styled. A component fixed once was fixed everywhere.

> Influence = framing the decision in **their terms** (cost, speed, risk). Note both wins: the initiative *and* the build-vs-adopt judgment.`,
    related: ["beh-initiative", "beh-tech-conflict", "exp-evionrp-structure"],
  },
  {
    slug: "beh-competing-priorities", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "How do you handle competing priorities?",
    tags: ["prioritization"],
    shortAnswer: "I prioritize by impact and blast radius, and make trade-offs explicit. Concrete example: a prod bug where fixing the data format on the backend would've broken 5 projects vs. rolling back one feature — I chose the option with the smallest blast radius to protect the imminent release.",
    answer: `My rule: rank by **impact and risk (blast radius)**, and make the trade-off **explicit** rather than trying to do everything.

Concrete example (the NaN incident): with a release imminent, the choice was **fix the data format on the backend** — which would've broken **5 downstream projects** — versus **rolling back one feature**. I prioritized protecting the release and the wider system, chose the smaller blast radius (rollback), and tracked the proper fix as tech debt.

> Prioritization is about **what you consciously don't do** and why. Show the reasoning, not just "I'm organized".`,
    related: ["beh-incident", "beh-pressure"],
  },
  {
    slug: "beh-stuck", topic: "behavioral", kind: "technical", difficulty: "easy",
    prompt: "How do you approach a problem when you're stuck?",
    tags: ["debugging", "problem-solving"],
    shortAnswer: "Reproduce reliably → isolate (binary-search the change/inputs, minimal repro) → form a hypothesis and test it → check assumptions (logs, types, data at the boundary) → timebox, then ask for a second pair of eyes with a clear summary. I don't thrash; I narrow.",
    answer: `A systematic loop, not thrashing:
1. **Reproduce reliably** — if I can't trigger it on demand, that's the first job.
2. **Isolate** — binary-search the change/inputs, build a **minimal repro**, remove variables.
3. **Hypothesis → test** — one change at a time; verify assumptions with logs/types/**data at the boundary**.
4. **Timebox** — after a set time I **ask for a second pair of eyes**, arriving with a crisp summary of what I've ruled out.

The NaN incident is a good example: reproduce → trace to the Back Office layer → find the format change → decide the fix.`,
    related: ["beh-incident", "sd-idempotency"],
  },
  {
    slug: "beh-quality", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "How do you ensure quality / uphold high standards?",
    tags: ["quality", "testing"],
    shortAnswer: "Push logic into pure, unit-tested modules; gate merges with CI (typecheck strict, lint, tests, Lighthouse, CodeQL); round-trip-test anything that serializes; and build process where it's missing (I started scheduled 'testing days' at EvionRP). Standards you enforce automatically, not by willpower.",
    answer: `I make quality **automatic**, not heroic:
- **Testable architecture** — pure logic in framework-free modules (clash engine, hashing, transforms) with fast unit tests.
- **CI gates** — strict \`tsc\`, ESLint, unit + E2E tests, Lighthouse CI, CodeQL — merges are blocked on green.
- **Round-trip tests** for anything that serializes (Contentful ⇄ Plate) so stored data stays valid.
- **Build process where it's missing** — I introduced scheduled **testing days** at EvionRP to systematically drive the bug rate down before release.

> Theme: standards enforced by **tooling and process**, so they hold under deadline pressure — not by remembering to be careful.`,
    related: ["cicd-what-in-pipeline", "cicd-testing-pyramid", "rte-round-trip"],
  },
  {
    slug: "beh-user-focus", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a time you focused on the end user.",
    tags: ["user-focus", "product"],
    shortAnswer: "Paris Match's custom rich-text editor: the users were French newsroom editors. I shaped it around their workflow: French labels, heading badges, one-click pickers for paywalls, articles and media (including creating a new entry without leaving the editor), reusable templates, and a size counter that catches over-long content before publish.",
    answer: `**Situation:** At Paris Match the default Contentful rich-text field slowed editors down: inserting a paywall, an internal article link or an image meant leaving the editor and hunting through entries.

**Task:** Build a custom editor (PlateJS, Contentful App Framework) around **how the newsroom actually works**.

**Action:**
- **Pickers in place:** paywall, article and media pickers with filters, plus **create-new-entry without leaving the editor**.
- **Templates** editors configure per field (citation, code block…), a **slash menu**, tables and lists that behave reliably.
- **Guardrails:** a character counter and content-size validation before publish.
- **Their language:** French UI labels, heading badges (H2–H6) so structure is visible at a glance, a sticky toolbar.

**Result:** Common insertions became one or two clicks inside the editor instead of a context switch [add any feedback you got].

> Even in internal tools, "who is the user and what's their friction?" is the lens; here it's journalists, not readers.`,
    related: ["exp-media-client", "rte-round-trip"],
  },
  {
    slug: "beh-missed-deadline", topic: "behavioral", kind: "behavioral", difficulty: "hard",
    prompt: "Tell me about a time work slipped / you missed a deadline.",
    tags: ["deadline", "learning"],
    shortAnswer: "Early on, in a low-process environment (no QA, unclear ownership), tasks bounced between stages and slipped. My honest takeaway: I now flag risk and dependencies EARLIER, add checks/QA into my own flow, and communicate status proactively — so 'it's blocked' surfaces on day 1, not at the deadline.",
    answer: `Own it honestly and make it about **what you changed**:
- **Situation:** In an early-stage, low-process environment (no QA, ownership spread thin), work I depended on bounced between stages and timelines slipped.
- **My part / lesson:** I learned I'd been **flagging risk too late**. Now I surface dependencies and unknowns **on day one**, build checks/QA into my own flow instead of assuming they exist, and give **proactive status** — so "this is blocked" is visible early, not at the deadline.
- **Result:** In later work I own the pipeline and process precisely so this can't repeat.

> ⚠️ Never "it slipped because the team had no process". Own the part you control — **you now create the structure and communicate risk early**. Ties directly to your weakness answer.`,
    related: ["beh-weakness", "beh-pressure", "exp-leaving-evion"],
  },
  {
    slug: "beh-incomplete-info", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a decision you made with incomplete information.",
    tags: ["decision-making", "judgment"],
    shortAnswer: "The NaN incident: a release was imminent and I didn't have full root-cause certainty yet, but I could see the blast radius. Rather than risk a backend fix that would touch 5 projects, I made the reversible, low-risk call — roll my feature back — bought time, and did the proper fix as tracked tech debt.",
    answer: `**Situation:** During the NaN incident, a release was **one day out** and I didn't yet have complete certainty on every downstream effect.

**Task:** Decide fast without breaking things.

**Action:** I anchored on what I *did* know — the **blast radius**: a backend format fix would ripple into **5 projects**, while a **rollback** was reversible and contained. I chose the **low-risk, reversible** option, unblocked the release, and scheduled the proper fix + a data contract as tracked tech debt.

**Result:** No cascade, release shipped, root cause fixed deliberately afterward.

> Principle: with incomplete info, prefer the **reversible, low-blast-radius** move and buy time to learn more — don't gamble on the irreversible one.`,
    related: ["beh-incident", "beh-competing-priorities"],
  },
  {
    slug: "beh-changed-mind", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a time you changed your mind / were wrong.",
    tags: ["humility", "judgment"],
    shortAnswer: "On the EvionRP UI kit, the initial plan (and my early instinct) was to build it from scratch for full control. Thinking it through, I changed course and argued to base it on Ant Design and customize — pragmatically faster and fewer early bugs. Being right mattered less than the right outcome.",
    answer: `**Situation:** For the EvionRP design system, the initial idea — and my early leaning — was to build the UI kit **from scratch** for full control.

**Action:** As I thought through the timeline and bug risk, I **changed my position** and argued to **base it on Ant Design and customize** — far faster, and it avoided the wave of bugs a from-scratch kit introduces early. I put the pragmatic outcome above "my original idea".

**Result:** We adopted the open-source-based approach; the kit shipped faster and more stably.

> Shows humility + judgment: you update on evidence and optimize for the **outcome**, not ego. Interviewers value "changed my mind" answers highly.`,
    related: ["beh-initiative", "beh-tech-conflict"],
  },
  {
    slug: "beh-tech-debt", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a time you advocated for non-feature work (tech debt / refactoring).",
    tags: ["tech-debt", "influence"],
    shortAnswer: "I pushed EvionRP's leadership to invest in a design system/UI kit instead of more features — by making the cost of the fragmented status quo concrete (recurring bugs, slow new screens). I also normalize tracking tech debt explicitly, like logging the data-format rollback as a debt item with a planned proper fix.",
    answer: `Two angles:
- **The big one:** I advocated for a **design system + UI kit** over shipping more features, by quantifying the **cost of the status quo** — the same bug recurring across ~23 screens, slow new-screen dev. Framed as *velocity and quality*, not "clean code for its own sake", leadership bought in.
- **The habit:** I track tech debt **explicitly** — e.g. the data-format fix from the NaN incident was logged as a debt item with a planned proper solution, not silently ignored.

> Advocate for non-feature work in **business terms** (speed, risk, cost), and make the debt **visible and tracked**.`,
    related: ["beh-initiative", "beh-influence-up", "beh-incident"],
  },
  {
    slug: "beh-cross-functional", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about working cross-functionally (with design / backend / PM).",
    tags: ["collaboration", "cross-functional"],
    shortAnswer: "Two examples: worked closely with a designer to spec and build the EvionRP UI kit (aligning components to a shared system); and coordinated across teams on the NaN incident — the bug spanned my Back Office layer and a downstream team's project, so I drove the diagnosis and the fix decision together.",
    answer: `- **With design:** on the EvionRP UI kit, I worked with the **designer** to define the shared component system and get the kit built to a consistent spec — bridging design intent and implementation.
- **With another team (backend/adjacent):** the NaN incident **spanned teams** — my Back Office layer and a downstream project. I drove the **diagnosis across the boundary**, then aligned on the fix (rollback vs. backend change) considering *their* blast radius, not just mine.
- **With PM/management:** I surface unknowns precisely so requirement-owners can resolve them, and I lobby for initiatives in their terms.

> Theme: I make the **hand-off explicit** and reason about the *other* team's constraints, not just my own.`,
    related: ["beh-initiative", "beh-incident", "beh-ambiguity"],
  },
  {
    slug: "beh-take-risk", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a time you took a calculated risk.",
    tags: ["risk", "initiative"],
    shortAnswer: "Proposing a full UI redesign/kit at EvionRP was a bet — significant effort with no immediate feature output, and I had no authority to mandate it. I de-risked it (base on Ant Design vs from-scratch; frame the ROI in bug/velocity terms) and it paid off. Calculated, not reckless.",
    answer: `**Situation:** Pushing for a **design-system/UI-kit redesign** at EvionRP was a real bet — meaningful effort, no immediate feature output, and I had no authority to force it.

**Task/Action:** I made it a **calculated** risk: framed the ROI in **bug-reduction and velocity** terms, and de-risked execution by **basing the kit on Ant Design** rather than building from scratch (less time, fewer early bugs).

**Result:** It was approved and paid off — a reusable foundation that cut recurring bugs and sped up new screens.

> "Calculated" is the key word: show how you **reduced the downside** before taking the bet.`,
    related: ["beh-initiative", "beh-changed-mind"],
  },
  {
    slug: "beh-release-stand-in", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about a time you stepped outside your role / handled a production release under pressure.",
    tags: ["ownership", "release", "incident", "anakatech", "star"],
    shortAnswer: "The person who runs back-office releases was out, and the release hadn't been done in ~6 months (frontend MR alone ~290 commits / ~200 files, 3 prod environments). I took it on: froze and prepared staging beforehand, ran the frontend + API release with QA verifying live. The API deploy failed (dev/staging branches had diverged so fast-forward failed, and the pipeline couldn't clone from GitLab); I pulled in DevOps, we found and fixed it together, and shipped.",
    answer: `**Situation:** At Anakatech the engineer who normally runs back-office releases wasn't available, and this release (**frontend + API**) hadn't been done in about **six months**: a big batch of changes and nobody fresh on the procedure. The frontend MR alone was **~290 commits / ~200 changed files**, covering dozens of tickets, going to **three production environments** (B2B, regulated-markets, and a third prod target).

**Task:** Ship it safely anyway, on a Friday.

**Action:**
- **Before:** I prepared **staging** and **froze it**: no extra commits, so what QA had verified was exactly what went out.
- **During:** merged to \`prod\` and drove the gated pipeline one environment at a time (manual deploy step per prod target), **live on a call with the team**, with **QA verifying** each environment before I triggered the next.
- **When it broke:** the API deploy failed. I didn't force it. I pulled in **DevOps** and we diagnosed two causes: **dev and staging branches had diverged**, so the fast-forward merge failed, and the deploy job was **failing to clone from GitLab**. We reconciled the branches, fixed the clone step, re-ran, and released.

**Result:** The release went out the same day, no customer impact [confirm], QA signed off.

> Strengthen before using: (1) say what the **rollback plan** was if it had gone wrong; (2) if you wrote down the steps afterwards (a **release runbook / checklist**), say so. If not, do it now: it turns "I clicked buttons" into "I made releases repeatable". Don't oversell it as an outage; it's an *ownership + calm escalation* story.
> Likely follow-up: "Why release on a Friday?" → it was the team's call; we mitigated with a frozen staging, QA on standby and DevOps reachable.`,
    related: ["beh-pressure", "beh-incident", "cicd-rollback", "cicd-branching", "exp-anakatech"],
  },
  {
    slug: "beh-idea-rejected", topic: "behavioral", kind: "behavioral", difficulty: "medium",
    prompt: "Tell me about an idea you proposed that wasn't adopted. / A time you disagreed with a decision.",
    tags: ["influence", "disagree-and-commit", "evionrp"],
    shortAnswer: "EvionRP measured work mainly by tracked hours; finishing ahead of estimate didn't count for much. I proposed outcome-based measures (delivery vs. estimates, quality) and it wasn't adopted. I disagreed and committed. The lesson: I argued about my problem (incentives), not theirs (visibility into a remote team). Today I'd lead with an alternative that solves their concern and pilot it.",
    answer: `**The point of this story is the lesson, not the injustice.** The interviewer is asking themselves "what is this person like to work with remotely?"

**Script (~1.5 min):**
- **S:** "At EvionRP, a small game studio, performance was tracked mainly through a time tracker: hours of logged activity per day."
- **T:** "I saw it working against delivery. Finishing a task ahead of estimate didn't count for much, but fewer logged hours did. It rewarded looking busy, not finishing early."
- **A:** "I proposed outcome-based measures: tasks delivered against estimates, quality like bugs and reopened tickets, with hours as a secondary signal. I raised it a few times with concrete examples from our sprints."
- **R:** "It wasn't adopted. Leadership wanted the visibility hours gave them, and that was their call. I disagreed and committed: followed the policy and kept delivering."
- **Lesson (spend the most time here):** "I argued about *my* problem, incentives, not *theirs*: visibility into a remote team. I proposed removing their tool without replacing what it gave them. Today I'd start from the decision-maker's need: offer a short weekly written update plus delivery metrics, and suggest piloting it with one team for a month."

**Follow-ups:**
- *"So did you work fewer hours?"* → "No, I worked the expected hours. My point was what we measured: finishing faster should count as a good thing, not a gap in the log."
- *"How did you handle the rejection?"* → "Followed the policy fully. I'd made my case; it's their company."
- *"Would you push again?"* → "Differently: a small time-boxed experiment with clear success criteria, solving their visibility need first."
- *"How do you show you're productive remotely?"* (the hidden question) → "Through output: clear PRs, written status updates, blockers flagged early. At Anakatech I've closed ~190 tickets across three repos since January."

> ⚠️ Never say: "butt-in-seat hours", "they controlled us", "micromanagement", "pointless system", "I got scolded". Say "the system didn't reflect early delivery".
> ✅ Use for: idea not adopted / disagreed with a decision / failed to convince someone.
> ❌ Don't volunteer it, and **never** use it as the reason you left EvionRP.
> ⚠️ If the company itself uses time tracking (agencies, some vetting platforms), pick another story (e.g. \`beh-tech-conflict\`).`,
    related: ["beh-influence-up", "beh-tech-conflict", "meta-remote"],
  },
];
