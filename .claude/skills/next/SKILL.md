---
name: next
description: Course navigator for Recall's languages area (English C1+, Français, Deutsch). Reads progress from Recall, teaches the current module of a track as a structured lesson, writes the lesson's cards into Recall's card data, ticks the module's steps, and with "done" completes the module. Use for /next, "next lesson", "what's next in French/German/English", or when a module is finished.
argument-hint: "[EN|FR|DE] [done]"
---

# /next — the next module, taught and recorded in Recall

Read the "Languages module" section of `CLAUDE.md` first: session rules, card
format, and how progress is recorded. One target language per session.

## 1. Find the module

1. Track `$1` (EN, FR or DE). If missing, run `npm run lang -- status` and ask which
   track, suggesting the slot of the day from `/plan today`.
2. `npm run lang -- status <track>` prints the current item, its steps, the skills it
   trains with its can-do statement, the last scored checkpoint or exam, and the
   level confirmed so far. If the app isn't reachable, say so and ask the user to start
   `npm run dev` (or set `RECALL_URL`); don't guess progress.
3. If the current item is a checkpoint (`*-AUDIT-*`), run `/audit` for that track instead
   (read `.claude/skills/audit/SKILL.md`).
4. If the current item is a mock exam (`*-EXAM-*`), every module of the level or
   block is closed: run the track's mock now instead of a lesson. Read its skill and
   follow it: FR → `.claude/skills/delf-mock/SKILL.md` (`/delf-mock <level> FULL`),
   DE → `.claude/skills/goethe-mock/SKILL.md` (`/goethe-mock <level> FULL`), EN →
   `.claude/skills/cae-mock/SKILL.md` (the parts for that node; `B2 FULL` for
   `EN-EXAM-B2`, `FULL` for `EN-EXAM-C1`). The next level opens only when the mock passes.
5. Read the module in `scripts/data/languages/syllabus.mjs` (title, bridge, group,
   `skills`, `canDo`; EN also `standards`) and
   the cards it already has in `scripts/data/languages/cards/<lang>.mjs`
   (`moduleId`). Existing cards mean the module is in progress: continue, don't repeat.

## 2. Teach it (without `done`)

Short parts; the user works, you don't lecture.

1. **Goal and exam alignment**: the module's `canDo` statement, and which exam
   parts it trains (FR: DELF/DALF CO, CE, PE, PO; DE: Goethe Lesen, Hören, Schreiben,
   Sprechen; EN: B2 First papers and IELTS 6.5 in the B2 stage, then CAE papers, IELTS 8.0
   or interview work, per `standards`).
2. **Why it works this way**: the etymological or structural reason, citing
   cheatsheet sections by id from `scripts/data/languages/cheatsheet.mjs`
   (`grimm`, `second-shift`, `latin-to-french`, `suffix-map`, …). FR via ES/PT B1 and
   EN; DE via EN and Russian cases; EN via register and collocation.
3. **Core material**: a compact table and 8–15 target-language examples. For FR/DE,
   teach through cognates: let the user guess 3–5 words from the bridge before
   explaining (ask, wait).
4. **Traps** (mandatory for FR/DE): 3–5 false friends or sound traps for this topic.
   EN: the Russian-speaker traps for this topic.
5. **Practice**: 5 tasks without answers, graded: recognize → transform → produce →
   translate from Russian → speak 30–60 s. At least one task uses the exam's own
   format for the skills the module trains (a DELF consigne with its word range, a
   Goethe card with numbered content points, a CAE Key Word Transformation or
   Long Turn). Wait, then correct each with its reason.
6. **Ears and mouth**: the module page in Recall lists two media picks
   (`/lang/<track>/<module-id-lowercase>`); name one and the step of the protocol to
   do today. Offer `/pronunciation` for the recording.

## 3. Write the cards into Recall

After the practice, write 4–10 cards for the module into
`scripts/data/languages/cards/<lang>.mjs` in the format from `CLAUDE.md`: the core
items, every trap, and every mistake the user made in practice (wrong → right).
Then run `npm run validate`; fix anything it reports. Tell the user the cards are
in Recall locally now, and reach production after `npm run seed` (and a PR for the
data file, like any card).

Record progress as it happens: `npm run lang -- step <ID> lesson` after the lesson,
`practice` after the tasks, `cards` once written. The user ticks `ears` and `mouth`
in the app (or say so and run the command when they report it).

## 4. With `done`

1. Confirm the module id if the conversation was about a different one.
2. `npm run lang -- done <ID>`; report the next item from `npm run lang -- status <track>`.
3. If the next item is a checkpoint, say it's due (Sunday slot).
4. If the next item is a mock exam, the level or block is complete: start the mock
   right away if the user has 1–2 hours (the skill in step 1.4), otherwise book it
   for Sunday. Don't start the next level's modules before it passes; Recall keeps
   them locked.
