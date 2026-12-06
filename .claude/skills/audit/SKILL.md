---
name: audit
description: Checkpoint after every four modules of a track in Recall's languages area — completion from Recall's progress, a 10-task test built from the cards of the covered modules, a score recorded in Recall, and weak spots turned into cards. Use for /audit, when /next reaches a checkpoint, or when the user wants to check progress in EN, FR or DE.
argument-hint: "[EN|FR|DE]"
---

# /audit — prove it before moving on

## 1. Numbers

`npm run lang -- status <track>`: modules done / total, the current item. The
checkpoint under audit is the current `*-AUDIT-*` item (or, if none is current, the
last one passed); the modules it covers are the four before it in
`scripts/data/languages/syllabus.mjs`. Weeks since `started` and pace per `/plan`.

## 2. Test: 10 tasks, no answers shown

Built from the cards of the covered modules (`moduleId` in
`scripts/data/languages/cards/<lang>.mjs`), mistakes and traps first:

| # | FR / DE | EN |
|---|---|---|
| 1–2 | decode unseen words via a law | upgrade 2 B2 sentences to C1 |
| 3–4 | grammar transformation | inversion, conditionals, modality |
| 5–6 | translate from Russian | collocations / phrasal verbs gap-fill |
| 7 | a false-friend trap | register: Slack vs an exec |
| 8 | a 60–80 word reading + 1 question | discourse markers in a paragraph |
| 9 | a sentence typed from memory after one read | a STAR outline under 90 s |
| 10 | a 60 s monologue on a covered topic | a 60 s answer to an interview question |

Ask all ten at once; wait.

## 3. Score, record, repair

- Score each 0 / 0.5 / 1 with a one-line reason; total in %.
- Record it: `npm run lang -- audit <TRACK>-AUDIT-<n> <score>`. 60%+ passes; 80%+
  can close the level (shown as "Level reached" in Recall).
- 60–79%: pass with a repair list (2–3 `/grammar-drill` or `/false-friends` runs this week).
- Below 60%: not passed; prescribe a review of the weakest 1–2 modules and a retake
  next Sunday.
- Every task scored 0 becomes a card on its module (format in `CLAUDE.md`). Run
  `npm run validate`.
