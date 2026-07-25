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
    shortAnswer: "At EvionRP a backend dev moved to frontend. I onboarded and mentored them — paired on the hard parts, reviewed every PR with the *why*, set conventions. Within a few months they were shipping core frontend tasks autonomously.",
    answer: `**Situation:** A backend engineer transitioned onto the frontend team at EvionRP, new to the stack.

**Task:** Get them productive and **independent** on frontend work.

**Action:** I onboarded them to the codebase and conventions, **reviewed all their PRs with the reasoning** (not just "change this" — *why*), paired on the tricky parts, and pointed them at the patterns our UI framework relied on.

**Result:** Within a few months they were handling **core frontend tasks autonomously**, no hand-holding.

> Great signal for senior/lead: you raise others. If you can, add one concrete review comment or concept that "clicked" for them — specifics make it land.`,
    related: ["beh-tech-conflict"],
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
];
