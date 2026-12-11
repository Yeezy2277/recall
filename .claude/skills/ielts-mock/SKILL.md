---
name: ielts-mock
description: IELTS Academic mock for Recall's English track, closing Block 5 (IELTS Academic band 8.0) — Listening (each recording played once, never twice), Reading (no Use of English section; True/False/Not Given, matching, completion), Writing (Task 1 chart/process/map description, Task 2 essay, Task 2 weighted double), and Speaking (one-on-one with the examiner, no partner, no collaborative task). Marks each paper on the real IELTS band descriptors (Task Achievement/Response, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy, band 1-9 each), gives an overall band estimate with IELTS's own half-band rounding rule, records a Recall-internal score (not an official IELTS result), and saves the best constructions as EN cards. Use for /ielts-mock, when /next or /audit reaches EN-EXAM-5, or to check IELTS readiness specifically (distinct from Cambridge format, which /cae-mock covers).
argument-hint: "[Listening|Reading|Writing|Speaking|FULL] (join parts with +)"
---

# /ielts-mock — IELTS Academic, in its own format (not Cambridge's)

Read the "Languages module" section of `CLAUDE.md` first. English about the
user's career comes from the interview cards in `scripts/data/*.mjs`: upgrade the
language, never the claims.

IELTS and Cambridge (`/cae-mock`) test overlapping language but in different
formats and with different scoring. Don't reuse a Cambridge task shape here:

| | Cambridge (CAE/B2 First) | IELTS Academic |
|---|---|---|
| Papers | Use of English, Reading, Writing, Listening, Speaking | Listening, Reading, Writing, Speaking (**no Use of English**) |
| Listening plays | twice | **once only** |
| Reading | cloze, word formation, key word transformations, multiple matching | **no cloze or transformation tasks**: True/False/Not Given or Yes/No/Not Given, matching headings/information/features, sentence/summary completion |
| Writing | an essay plus one of proposal/report/letter/review, equal weight | **Task 1** (describe a chart/table/process/map, objective, ≥150 words) + **Task 2** (argued essay, ≥250 words), **Task 2 counts twice Task 1** |
| Speaking | two candidates, an examiner and a collaborative task with a partner | **one candidate, one examiner, no partner and no collaborative task** |
| Scoring | raw marks → an approximate Cambridge grade | **band 1-9 per paper**, no pass/fail; an overall band is the four papers' average, rounded |

`$1`: `Listening`, `Reading`, `Writing`, `Speaking`, several joined with `+`, or
`FULL` (default). Recall's node: `EN-EXAM-5` IELTS Academic mock, closing Block 5
(`npm run lang -- status en` shows it when it's the current item). Topics from
the block's modules (`covers`) and the user's world: engineering, data, teams —
never the user's private details.

## 1. Set the tasks in the IELTS format

- **Listening** (~30 min in the real exam, shorter in a mock): write the script
  but don't show it; play it **once only** with the Mac's speech synthesis
  (`say -v Daniel -r 185 "…"`) — this is the single biggest format difference
  from Cambridge, where everything plays twice. In a short mock, one section:
  **Section 1** an everyday conversation (booking, registration, form
  completion), **Section 2** a monologue on a general topic (a tour, a talk),
  **Section 3** an academic conversation among up to four speakers (students and
  a tutor), **Section 4** an academic monologue (a lecture). Item types: form,
  note, table or diagram completion, multiple choice, matching — never a cloze
  or transformation task. Scripts only after the answers.
- **Reading** (60 min for three passages in the real exam; one passage, ~15-20
  min, in a mock): an academic-style passage on a general-interest or
  engineering-adjacent topic. Item types only: **True/False/Not Given** or
  **Yes/No/Not Given** (the Not Given option is the one learners miss most —
  include at least one), matching headings/information/features, sentence or
  summary completion. No Use of English section exists in IELTS at all.
- **Writing** (60 min for both tasks in the real exam; one task in a short mock,
  both in `FULL`): **Task 1** (20 min, ≥150 words) — give a chart, table,
  process diagram or map as a markdown table or described data (Recall can't
  render an image, so describe it precisely: axis labels, units, the data
  points) and ask for an objective description: overview, key features,
  comparisons, **no opinion**. **Task 2** (40 min, ≥250 words) — an argued essay
  on a given position or question, bridged to the user's world where natural
  (data, systems, engineering trade-offs). Task 2 is worth double Task 1 in the
  overall writing band; weight its points accordingly.
- **Speaking** (11-14 min, one candidate, one examiner, **no partner and no
  collaborative task** — unlike Cambridge): **Part 1** introduction and
  familiar-topics interview (4-5 min); **Part 2** the cue card — give a topic
  card with 3-4 bullet points to cover, one minute to prepare notes, then speak
  for one to two minutes without interruption, then one possible follow-up
  question; **Part 3** a two-way discussion of more abstract questions related
  to Part 2's topic (4-5 min). Ask the user to record Part 2's long turn in
  `languages/audio/` and read it back with
  `python3 scripts/transcribe.py <file> --lang en`; pauses longer than 2s and
  fillers count against fluency, as in the real exam.

All items of a part at once, then wait. No answers, no hints.

## 2. Mark it

Mark each paper on the IELTS band descriptors, **band 1-9**, and say clearly
that this is an estimate: IELTS bands are set by trained examiners against a
calibrated scale Recall can't reproduce exactly.

- **Listening, Reading**: the answer key, as a percentage, then map the
  percentage to an approximate band using the public Academic conversion
  (roughly: 90%+ ≈ band 9, 80-89% ≈ band 8, 70-79% ≈ band 7, 60-69% ≈ band 6.5,
  50-59% ≈ band 6, below ≈ band 5.5 or lower) — say it's approximate, since the
  real conversion table is calibrated per sitting and not published exactly.
- **Writing**: each task on **Task Achievement** (Task 1) or **Task Response**
  (Task 2), **Coherence and Cohesion**, **Lexical Resource**, **Grammatical
  Range and Accuracy** — band 1-9 each, with a one-line reason and the sentence
  it comes from. Word count under the minimum costs on Task Achievement/Response
  directly, as in the real exam. Task 2's band counts double Task 1's in the
  Writing average.
- **Speaking**: the same four criteria minus a pronunciation one (**Fluency and
  Coherence**, **Lexical Resource**, **Grammatical Range and Accuracy**,
  **Coherence**) — band 1-9 each; the app can't hear pronunciation or
  intonation, so say so rather than guessing a Pronunciation band.
- **Overall band**: the average of the four paper bands, rounded with IELTS's
  own rule — a result ending in **.25 rounds up to the nearest .5**, a result
  ending in **.75 rounds up to the next whole band** (so 6.625 → 6.5, 6.875 →
  7.0). Report the unrounded average too, so the rounding is visible.

## 3. Band 8 rewrite

For the 3-5 weakest sentences (writing) or moments (speaking): the user's
version → a band 8 version → why (precision, hedging, cohesion, a less common
but accurate collocation). Keep the user's meaning and facts; upgrade only the
language. Band 8 needs: the task fully addressed, skilful cohesion that doesn't
feel mechanical, a wide and precise vocabulary with only rare slips, and mostly
error-free complex structures — contrast the user's draft against that bar
explicitly.

## 4. Record it in Recall

Recall has no band-score field; record a Recall-internal percentage per part so
the block's progress and `npm run lang -- status en` work the same way every
other exam does, and say plainly that this number is Recall's own tracking, not
an IELTS result:

```bash
npm run lang -- exam EN-EXAM-5 Listening=<0-25> Reading=<0-25> Writing=<0-25> Speaking=<0-25>
```

60/100 passes in Recall's terms and opens `EN-EXAM-C1` (the block's own mock
stays separate from, and doesn't substitute for, the Cambridge/Executive final
mock that actually confirms C1 in Recall). Under 60: name the block's 1-2
weakest modules (from `EN-C1-50` through `EN-C1-59`) and retake next week.

## 5. Save the best constructions as cards

Every band 8 rewrite worth reusing becomes an `en-upgrade` card in
`scripts/data/languages/cards/en.mjs` on the module that teaches it (`upgrade:
{ b2, c1, context }`, with the user's sentence as `b2`). A reading trap missed
(True/False vs Not Given, a paraphrase that changes the claim) becomes a
`grammar` or `technical` card on `EN-C1-53` or `EN-C1-54`. Run `npm run validate`.

## 6. Report

A table: paper · % · approximate band · the criterion that cost most. Then the
overall band estimate (unrounded and rounded), the verdict in Recall, the
rewrites and the cards written. Say explicitly that this is a Recall mock, not
an official IELTS result, and that Listening and Speaking are marked from a
synthesized voice and a self-recorded take, not a real exam recording or a
live examiner — useful for format and language practice, not for predicting an
exact real-exam band.
