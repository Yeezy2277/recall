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
];
