// English C1+ cards. Prompts give the B2 default; answers give the upgrade and
// where it lands in an interview or at work. Facts about the user's career
// come from the interview cards, never from here.

export const enCards = [
  {
    slug: "en-c1-01-streamline",
    topic: "lang-en",
    kind: "technical",
    difficulty: "easy",
    domain: "en",
    cefrLevel: "C1",
    moduleId: "EN-C1-01",
    cardType: "en-upgrade",
    prompt: "Upgrade: \"We made the release process better.\"",
    shortAnswer: "We **streamlined** the release process (cut a 40-minute manual checklist to one pipeline run).",
    answer: `**Streamline** = remove steps and friction from a process. It tells the listener *how* it got better, which "made better" never does.

Close relatives, each with its own job:
- **optimize**: tune for one measurable target (latency, cost). Needs the metric next to it.
- **simplify**: fewer moving parts.
- **overhaul**: rebuild most of it; a bigger claim, so back it up.

Always attach the number: a C1 verb with no result sounds like a buzzword.`,
    upgrade: {
      b2: "We made the release process better.",
      c1: "We streamlined the release process: a 40-minute manual checklist became a single pipeline run.",
      context: "Behavioral answers about impact; the Result line of a STAR story.",
    },
    say: "We streamlined the release process.",
    tags: ["verbs", "impact"],
  },
  {
    slug: "en-c1-01-walk-through",
    topic: "lang-en",
    kind: "technical",
    difficulty: "easy",
    domain: "en",
    cefrLevel: "C1",
    moduleId: "EN-C1-01",
    cardType: "en-upgrade",
    prompt: "Upgrade: \"I will tell you about the architecture.\"",
    shortAnswer: "Let me **walk you through** the architecture.",
    answer: `**Walk someone through X** = explain X step by step, in order, with them following. It's the standard phrase for screen shares and system design rounds.

- "tell about" is a calque of *рассказать о*; in English it's *tell you about* at best, and it sounds like a story, not an explanation.
- For one part: **unpack** ("let me unpack the caching layer"), **drill into**, **zoom in on**.
- To signal structure: "I'll start with the request path, then cover storage, then failure modes."`,
    upgrade: {
      b2: "I will tell you about the architecture.",
      c1: "Let me walk you through the architecture, starting with the request path.",
      context: "Opening a system design answer or a project deep dive.",
    },
    say: "Let me walk you through the architecture.",
    tags: ["phrasal-verbs", "system-design"],
  },
  {
    slug: "en-c1-01-surface",
    topic: "lang-en",
    kind: "technical",
    difficulty: "medium",
    domain: "en",
    cefrLevel: "C1",
    moduleId: "EN-C1-01",
    cardType: "en-upgrade",
    prompt: "Upgrade: \"The tests found a big problem in the payment flow.\"",
    shortAnswer: "The tests **surfaced a critical bottleneck** in the payment flow.",
    answer: `**Surface** (verb) = bring something hidden into view. Engineers surface bugs, risks, metrics and disagreements.

- **big problem** → name the kind: *bottleneck* (limits throughput), *regression* (worked before), *race condition*, *single point of failure*, *blocker* (stops the team).
- Pair the noun with a precise adjective: *critical*, *latent*, *intermittent*, *systemic*.
- Variants: *uncover*, *flag* ("I flagged it in the PR"), *catch* (early, before production).`,
    upgrade: {
      b2: "The tests found a big problem in the payment flow.",
      c1: "The load tests surfaced a critical bottleneck in the payment flow before it reached production.",
      context: "Incident and testing stories; status updates to stakeholders.",
    },
    say: "The load tests surfaced a critical bottleneck.",
    tags: ["verbs", "incidents"],
  },
];
