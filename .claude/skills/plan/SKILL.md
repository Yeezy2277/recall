---
name: plan
description: Builds the week or the day for Recall's languages area — German mornings, English C1 in the workday, French evenings, Sunday review and live practice — from the progress Recall holds, with the 50/50 screen-vs-ears rule and a deload every eighth week. Use for /plan or when the user asks what to study this week or today.
argument-hint: "[week|today]"
---

# /plan — the schedule, from Recall's progress

## Inputs

- `npm run lang -- status`: the current module or checkpoint per track, its steps.
- `scripts/data/languages/syllabus.mjs`: `started` (week 1 starts there) and titles.
- `WEEK_TEMPLATE`, `DELOAD_EVERY` and `weekOf` in `src/core/languages.ts`: the fixed
  week and the deload rule. The app's Roadmap & Schedule page (`/lang`) shows the
  same; this skill turns it into concrete tasks.

## The fixed week

| Slot | Track | Time | Content |
|---|---|---|---|
| Morning, Mon–Sat | DE | 90 min | module work: lesson → drills → media |
| Workday, Mon–Fri | EN | 20–30 min | one `/en-upgrade` on real material (a Slack message, a PR, a STAR story from Recall's interview cards); while the current EN item is in the B2 stage (`EN-B2-*`, `EN-AUDIT-1`, `EN-EXAM-B2`), the current module through `/next EN` or a `/grammar-drill` on it instead |
| Evening, Mon–Sat | FR | 90 min | module work |
| Sunday | all | 2–3 h | the week's hardest topic, a checkpoint if due, one live conversation |

A missed session is dropped, never doubled the next day.

## Rules

- **50/50**: mark each block `screen` (reading, exercises) or `ears/voice`
  (listening, shadowing, speaking, recording). Every session has 30+ min of ears/voice.
- **One language per session.**
- **Deload**: every 8th week (`week % 8 === 0`): half the time, review and
  conversation only, no new modules.
- **Checkpoints** go on Sunday.
- **Pace**: A1–A2 module ≈ 2 sessions, B1 ≈ 3, B2–C1 ≈ 4. More than two modules
  behind: say so and propose the smallest fix (fewer media items, not more hours).

## Output

- `week` (default): a Mon–Sun table of slots, each cell = module id + concrete task
  (`/next DE` on DE-A1-03 part 1, `/media FR` …), screen/ears marks, then: modules
  expected to close, checkpoints due, deload status.
- `today`: today's blocks with the exact command to start each.

Write nothing to files; the plan lives in the conversation.
