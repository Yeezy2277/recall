---
name: cae-mock
description: Cambridge C1 Advanced (CAE) mock for Recall's English track, tied to Staff-level interviews — Reading & Use of English (incl. Key Word Transformations), Writing (essay or proposal / report / letter, 220–260 words), Listening, and Speaking (Long Turn plus a real interview question). Marks Writing and Speaking on the Cambridge criteria (Content, Communicative Achievement, Organisation, Language, 0–5 each), converts to an approximate Grade A/B/C, rewrites the weak spots at Grade A (C2 border), records the result in Recall, and saves the best constructions as EN cards. Use for /cae-mock, when /next or /audit reaches an EN-EXAM node, or to confirm C1+.
argument-hint: "[UseOfEnglish|Writing|Listening|Speaking|FULL] (join parts with +)"
---

# /cae-mock — C1 Advanced, measured the way Cambridge measures it

Read the "Languages module" section of `CLAUDE.md` first. English about the
user's career comes from the interview cards in `scripts/data/*.mjs`: upgrade the
language, never the claims.

`$1`: `UseOfEnglish` (the Reading & Use of English paper), `Writing`, `Listening`,
`Speaking`, several joined with `+`, or `FULL` (default). Recall's nodes:

| Node | Parts | Run with |
|---|---|---|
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

## 6. Report

A table: part · % · the criterion that cost most. Then the approximate grade, the
verdict in Recall, the rewrites and the cards written. It's a mock; never present
it as an official Cambridge result.
