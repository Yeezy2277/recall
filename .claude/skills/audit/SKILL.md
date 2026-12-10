---
name: audit
description: Checkpoints in Recall's languages area — the mid-level FR/DE checkpoint (a 10-task test built from the cards of the covered modules, scored and recorded in Recall, weak spots turned into cards), and at the end of a level or block the hand-off to the track's mock exam (/delf-mock, /goethe-mock, /cae-mock), which alone confirms the level. Use for /audit, when /next reaches a checkpoint or exam, or when the user wants to check progress in EN, FR or DE.
argument-hint: "[EN|FR|DE]"
---

# /audit — prove it before moving on

## 1. Numbers, and which test is due

`npm run lang -- status <track>`: modules done / total, the current item, the last
scored item and the level confirmed by an exam. Weeks since `started` and pace per
`/plan`.

Each track is aligned to an exam family, and a level closes only on its mock:

| Track | Mid-level | End of a level or block | Pass |
|---|---|---|---|
| FR | `FR-AUDIT-n` after four modules | `FR-EXAM-<A1…C1>`: DELF A1–B2, DALF C1 → **`/delf-mock <level> FULL`** | 50/100 and ≥ 5/25 in CO, CE, PE, PO |
| DE | `DE-AUDIT-n` after four modules | `DE-EXAM-<A1…C1>`: Goethe A1–B2, Goethe C1 / TestDaF → **`/goethe-mock <level> FULL`** | 60/100; from B1 also ≥ 15/25 in every module |
| EN | `EN-AUDIT-1` after six B2-stage modules | `EN-EXAM-B2`: B2 First → **`/cae-mock B2 FULL`**; then `EN-EXAM-1…4` after each C1 block (part mocks), `EN-EXAM-C1` at the end → **`/cae-mock …`** | 60/100 (≈ Grade C); B2 confirmed by `EN-EXAM-B2`, C1 by `EN-EXAM-C1` |

- **The current item is a `*-EXAM-*` node**, or every module of the current level or
  block is completed: this is a level close, not a checkpoint. Read the track's mock
  skill (`.claude/skills/delf-mock/SKILL.md`, `goethe-mock`, `cae-mock`) and run it
  now with the level or parts above. It records the result with `npm run lang --
  exam …`; the next level stays locked in Recall until it passes. Stop here.
- **The current item is a `*-AUDIT-*` node**: continue below. It covers the modules
  since the previous checkpoint or exam (`covers` in
  `scripts/data/languages/syllabus.mjs`; four for FR and DE).

## 2. Test: 10 tasks, no answers shown

Built from the cards of the covered modules (`moduleId` in
`scripts/data/languages/cards/<lang>.mjs`), mistakes and traps first. Tasks 8–10 use
the exam's own formats for the skills the covered modules train (their `skills` in
the syllabus), so the end-of-level mock holds no surprises:

| # | FR / DE | EN |
|---|---|---|
| 1–2 | decode unseen words via a law | upgrade 2 B2 sentences to C1 |
| 3–4 | grammar transformation | inversion, conditionals, modality |
| 5–6 | translate from Russian | collocations / phrasal verbs gap-fill |
| 7 | a false-friend trap | register: Slack vs an exec |
| 8 | a 60–80 word reading + 1 question | discourse markers in a paragraph |
| 9 | a sentence typed from memory after one read | a STAR outline under 90 s |
| 10 | a 60 s monologue on a covered topic | a 60 s answer to an interview question |

For `EN-AUDIT-1` (the B2 stage) the EN column is one level down: tasks 1–2 correct
two sentences with article and tense errors, 3–4 conditionals and modals, 5–6 B2 First
key word transformations, 7 indirect questions, 8 linking words in a paragraph,
9 a 140-word email outline, 10 a 60 s description of the user's current project.

Ask all ten at once; wait.

## 3. Score, record, repair

- Score each 0 / 0.5 / 1 with a one-line reason; total in %.
- Record it: `npm run lang -- audit <TRACK>-AUDIT-<n> <score>`. 60%+ passes; 80%+ is
  a strong pass. A checkpoint never confirms a level: that's the mock exam's job
  ("Level confirmed" in Recall).
- 60–79%: pass with a repair list (2–3 `/grammar-drill` or `/false-friends` runs this week).
- Below 60%: not passed; prescribe a review of the weakest 1–2 modules and a retake
  next Sunday.
- Every task scored 0 becomes a card on its module (format in `CLAUDE.md`). Run
  `npm run validate`.
