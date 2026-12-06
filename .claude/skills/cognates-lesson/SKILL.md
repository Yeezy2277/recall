---
name: cognates-lesson
description: French or German lesson (vocabulary or grammar) built on cognates and structural parallels — EN and ES/PT B1 for French, EN and Russian cases for German — ending with 5 practice tasks without answers. Use for /cognates-lesson or when the user wants a topic taught through what they already know rather than memorization.
argument-hint: "[FR|DE] [A1-C1] <topic>"
---

# /cognates-lesson — learn through what you already know

Arguments: `$1` FR or DE, `$2` CEFR level (default: the track's "Level now" from
`languages/roadmap.md`, or A1), `$3` topic (default: the next open module's topic).

Follow "Languages module" in `CLAUDE.md`: one target language, explanations in
Russian below B2, bridges are references, not a second lesson.

## Method

1. **Hook** — 3–5 target-language words or forms the user can already guess, with
   the bridge that makes them guessable. Let the user guess first (ask, wait).
2. **The pattern** — the correspondence or structure behind them, with its origin
   (cheatsheet section). For FR: suffix map, Vulgar Latin sound changes, ES/PT
   grammar parallels. For DE: Grimm's law, second shift, Ablaut classes, prefix ↔
   EN phrasal verbs, RU case logic.
3. **Expansion** — 12–20 items or forms that follow the pattern, in a table:
   target | bridge (EN / ES / PT / RU) | meaning | note. Mark the genuine exceptions.
4. **In context** — 6–10 sentences at the given level using the items; for grammar
   topics, a mini-paradigm table first.
5. **Traps** (mandatory) — 3–5 false friends or sound traps on the topic: what it
   looks like, what it means, why (etymology). Plus one pronunciation trap for
   Russian speakers.
6. **Practice — 5 tasks, no answers shown**:
   1. Guess the meaning of 4 unseen words via the pattern.
   2. Produce the target form from 4 EN/ES/PT words.
   3. Fill gaps in 4 sentences (grammar of the topic).
   4. Translate 3 short sentences from Russian.
   5. Say (or type) 4–6 sentences about yourself using the topic.
   Wait for answers, then correct each with the reason.
