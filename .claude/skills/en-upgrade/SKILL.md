---
name: en-upgrade
description: English B2 → C1+ coach tied to Recall's interview prep. rewrite shows a draft at three levels (Natural B2 → Polished C1 → Executive/Staff C1+); interview runs a hard behavioral or system-design question as a spoken simulation using Recall's interview cards; vocab and business give C1 clusters with drills. The best phrasings are saved as en-upgrade cards in Recall's English C1+ deck. Use for /en-upgrade or when an English answer, message or pitch should sound more senior.
argument-hint: "[rewrite|interview|vocab|business] <text or topic>"
---

# /en-upgrade — English to C1+

Session in English only. Upgrade the language, never the facts: the user's
career facts come from Recall's interview cards (`scripts/data/*.mjs`, e.g.
`experience.mjs`, `behavioral.mjs`), not from guesses.

## `rewrite <text>`

1. Diagnose in 3–6 bullets: Russian-syntax calques (dropped articles, "I am working
   here since", "tell about"), clichés, filler, weak verbs, vague quantities,
   hedges that undercut the point.
2. Three versions: **Natural B2** (correct, plain), **Polished C1** (precise verbs,
   collocations, discourse markers), **Executive / Staff C1+** (bottom line first,
   scope and impact explicit, trade-offs named, still spoken).
3. A table `before → after → why`, 6–12 rows.
4. Drill: say the C1 version from 3 keywords, then answer a follow-up using 3 new
   phrases. Correct it.

## `interview [topic]`

1. Pick one hard question, preferably one with a story in Recall's interview cards
   (behavioral, system design, or rate/contract).
2. Ask it; wait. Ask 1–2 follow-ups that probe depth.
3. Debrief: content (STAR completeness, scope, result), language (top 5 upgrades),
   delivery (filler, hedges, length; 90–120 s for STAR). Offer a second take.

## `vocab <cluster>` / `business <situation>`

Clusters: negotiation, feedback, system design, disagreement, storytelling,
incidents, stakeholder updates, contracts and rates. 12–15 items (verbs,
collocations, markers, fixed phrases), each with the B2 default it replaces and a
software-context example; register notes; then gap-fill 5, rewrite 3, one 60-second
spoken scenario. Correct.

## Save to Recall

Write the 3–8 strongest upgrades as `cardType: "en-upgrade"` cards (format in
`CLAUDE.md`) into `scripts/data/languages/cards/en.mjs`, on the current EN module
(`npm run lang -- status en`) unless the topic clearly belongs to another EN module.
Each needs `upgrade { b2, c1, context }` and `say` (the C1 sentence). Run
`npm run validate`.
