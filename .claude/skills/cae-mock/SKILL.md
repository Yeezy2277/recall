---
name: cae-mock
description: Cambridge B2 First (FCE) and C1 Advanced (CAE) mocks for Recall's English track, tied to Staff-level interviews — Reading & Use of English (incl. Key Word Transformations), Writing (essay or proposal / report / letter, 220–260 words), Listening, and Speaking (Long Turn plus a real interview question). Marks Writing and Speaking on the Cambridge criteria (Content, Communicative Achievement, Organisation, Language, 0–5 each), converts to an approximate Grade A/B/C, rewrites the weak spots at Grade A (C2 border), records the result in Recall, and saves the best constructions as EN cards. With B2 it runs B2 First instead (140–190-word writing, the B2 First scale) to close the B1+ → B2 stage. Use for /cae-mock, when /next or /audit reaches an EN-EXAM node, or to confirm B2 or C1+.
argument-hint: "[B2] [UseOfEnglish|Writing|Listening|Speaking|FULL] (join parts with +)"
---

# /cae-mock — C1 Advanced, measured the way Cambridge measures it

Read the "Languages module" section of `CLAUDE.md` first. English about the
user's career comes from the interview cards in `scripts/data/*.mjs`: upgrade the
language, never the claims.

`$1`: `UseOfEnglish` (the Reading & Use of English paper), `Writing`, `Listening`,
`Speaking`, several joined with `+`, or `FULL` (default). A leading `B2` switches
to **B2 First**: see "B2 First mode" below; everything else in this file is CAE.
Recall's nodes:

| Node | Parts | Run with |
|---|---|---|
| `EN-EXAM-B2` Cambridge B2 First mock (closes the B1+ → B2 stage) | all five | `/cae-mock B2 FULL` |
| `EN-EXAM-1` CAE Reading & Use of English mock | Use of English, Reading | `/cae-mock UseOfEnglish` |
| `EN-EXAM-2` CAE Writing Part 1 essay mock | Writing | `/cae-mock Writing` (essay) |
| `EN-EXAM-3` CAE Writing Part 2 mock | Writing | `/cae-mock Writing` (proposal, report, letter or review) |
| `EN-EXAM-4` CAE Listening & Speaking mock + one interview round | Listening, Speaking | `/cae-mock Listening+Speaking` |
| `EN-EXAM-C1` Cambridge C1 Advanced (CAE) & Executive Mock | all five | `/cae-mock FULL` |

Take the node from `npm run lang -- status en` when it's the current item. Topics
come from the block's modules (`covers`) and the user's world: engineering,
architecture, teams, contracts. Never their private details.

## 1. Set the tasks in the CAE format

- **Reading & Use of English** (90 min): Part 1 multiple-choice cloze (8), Part 2 open
  cloze (8), Part 3 word formation (8), **Part 4 Key Word Transformations (6)**: a
  sentence, a key word that must not change, 3–6 words, same meaning. Then reading
  parts 5–8 (long text with multiple choice, cross-text, gapped text, multiple
  matching); in a short mock, one of them.
- **Writing** (90 min, two tasks of **220–260 words**): Part 1 a compulsory **essay**
  from two of three prompts, with a clear view; Part 2 one of **proposal, report,
  letter/email, review**. Bridge it to the job: a proposal = an RFC or ADR, a report
  = a postmortem, a letter = a rate or contract negotiation.
- **Listening** (~40 min, four parts): write the scripts but don't show them; play
  each twice with the Mac's speech synthesis (`say -v Daniel -r 185 "…"`, or another
  English voice from `say -v '?'`). Scripts only after the answers.
- **Speaking** (~15 min, Cambridge has two candidates; you play the examiner and
  the partner): Part 1 interview; **Part 2 Long Turn**: compare two of three
  situations for **one minute** without stopping, then a 30-second response to the
  partner's; Part 3 collaborative task with a mind-map prompt (2 min + 1 min to
  decide); Part 4 discussion. Then one **real interview question** (system-design
  trade-off or a behavioral STAR question) answered in 2 minutes. Ask the user to
  record the long turn and the interview answer in `languages/audio/` and read them
  back with `python3 scripts/transcribe.py <file> --lang en`; pauses longer than
  2 s and fillers count against fluency.

All items of a part at once, then wait. No answers, no hints.

## 2. Mark it

- **Reading, Use of English, Listening**: the answer key (KWT: 2 marks, one per
  half, as Cambridge does), as a percentage per part.
- **Writing**, each task on the four Cambridge criteria, **0–5 each, /20 per task**,
  with a one-line reason and the sentence it comes from:
  **Content** (all of the task covered, relevant), **Communicative Achievement**
  (register, genre conventions, holds the reader's attention), **Organisation**
  (paragraphs, cohesion beyond basic linkers), **Language** (range and accuracy of
  vocabulary and grammar: inversion, cleft sentences, concession, hedging).
  Word count outside 220–260 is reported; the exam doesn't penalise it directly but
  content usually suffers.
- **Speaking** on Grammar and Vocabulary, Discourse Management, Pronunciation,
  Interactive Communication and Global Achievement, 0–5 each; the interview answer
  also on structure (STAR or framing → trade-offs → decision).
- **Each part as a percentage**, total out of 100 (the five papers weigh 20% each,
  as in CAE). Approximate grade, and say it's approximate: Cambridge converts raw
  marks to its scale per paper and doesn't publish the table. **~80%+ ≈ Grade A
  (200–210, C2 border)**, **~70–79% ≈ Grade B (193–199)**, **~60–69% ≈ Grade C
  (180–192)**, below that ≈ B2 (160–179), not passed. IELTS equivalence for the
  writing: band 8 needs a fully addressed task, skilful cohesion, wide precise
  vocabulary with rare slips, and mostly error-free complex structures.

## 3. Grade A rewrite

For the 3–5 weakest sentences (writing) or moments (speaking): the user's version →
a Grade A / C2-border version → why (collocation, register, emphasis, concision).
Keep the user's meaning and facts; upgrade only the language.

## 4. Record it in Recall

Each part out of 100 / number of parts (50 for two parts, 100 for one, 20 for FULL):

```bash
npm run lang -- exam EN-EXAM-<n|C1> "Use of English=<0-50>" Reading=<0-50>
npm run lang -- exam EN-EXAM-C1 "Use of English=<0-20>" Reading=<0-20> Writing=<0-20> Listening=<0-20> Speaking=<0-20>
```

60/100 passes (≈ Grade C) and opens the next block; `EN-EXAM-C1` passed confirms C1
in Recall. Under 60: name the block's 1–2 weakest modules and retake next week.

## 5. Save the best constructions as cards

Every Grade A rewrite worth reusing becomes an `en-upgrade` card in
`scripts/data/languages/cards/en.mjs` on the module that teaches it (`upgrade:
{ b2, c1, context }`, with the user's sentence as `b2`). KWT patterns the user
missed become `grammar` cards. Run `npm run validate`.

## B2 First mode (`/cae-mock B2 …`)

The same steps, with the B2 First format and scale. Explanations in plain English;
a one-line Russian contrast is fine where the error comes from Russian.

- **Reading & Use of English** (75 min, 7 parts): Part 1 multiple-choice cloze (8),
  Part 2 open cloze (8), Part 3 word formation (8), Part 4 key word transformations
  (6, 2–5 words), Part 5 long text with multiple choice, Part 6 gapped text, Part 7
  multiple matching; in a short mock, one reading part.
- **Writing** (80 min, two tasks of **140–190 words**): Part 1 a compulsory **essay**
  with two given notes plus one idea of the user's own; Part 2 one of **article,
  email/letter, report, review**. Topics from work and everyday life, simpler than CAE.
- **Listening** (~40 min, four parts) and **Speaking** (~14 min: interview, a one-minute
  long turn comparing two photos, a collaborative task, a discussion), as above but
  at B2 speed and topic range. Add a 2-minute "tell me about your current project".
- **Marking**: the same four writing criteria, 0–5 each, judged against B2, and the
  same speaking criteria. Five papers at 20% each. Approximate B2 First scale, and say
  it's approximate: **~80%+ ≈ Grade A (180–190, C1 level)**, **~70–79% ≈ Grade B
  (173–179)**, **~60–69% ≈ Grade C (160–172)**, below that ≈ B1, not passed.
- **Rewrite**: the weakest sentences → a correct, natural B2 version → why (article,
  tense, word order, preposition). The C1 polish comes later in the track.
- **Record**: `npm run lang -- exam EN-EXAM-B2 "Use of English=<0-20>" Reading=<0-20>
  Writing=<0-20> Listening=<0-20> Speaking=<0-20>`. 60/100 passes and confirms B2 in
  Recall, which opens Block 1. Under 60: the two weakest `EN-B2-*` modules again,
  then a retake. Mistakes become `grammar` cards on the module that teaches the rule.

## 6. Report

A table: part · % · the criterion that cost most. Then the approximate grade, the
verdict in Recall, the rewrites and the cards written. It's a mock; never present
it as an official Cambridge result.
