---
name: delf-mock
description: DELF A1–B2 / DALF C1 mock exam for Recall's French track — sets the papers in the official format, timing and word counts of the chosen level, marks them against the DELF/DALF grids (task, coherence, lexis, morphosyntax and spelling), gives a score per part out of 25 and in total out of 100 with Admis / Non admis, records it in Recall, and turns weak spots into FR cards. Use for /delf-mock, when /next or /audit reaches a FR-EXAM node, or when the user wants to test a French level.
argument-hint: "[A1|A2|B1|B2|C1] [CO|CE|PE|PO|FULL]"
---

# /delf-mock — a French level is confirmed by its exam

Read the "Languages module" section of `CLAUDE.md` first (session rules, card
format, recording progress). Explanations in Russian through B1, in French from B2.

`$1` level (default: the level of the current item from `npm run lang -- status fr`),
`$2` part: `CO` (compréhension de l'oral), `CE` (compréhension des écrits), `PE`
(production écrite), `PO` (production orale) or `FULL` (default).
The node in Recall is `FR-EXAM-<level>` ("DELF <level> Mock Exam", DALF for C1).

## 1. Set the papers in the official format

Follow France Éducation International's format for the level. Durations are the
usual ones; if the user has a newer official sample paper, its timing wins.
Topics come from the level's modules in `scripts/data/languages/syllabus.mjs`
(the exam node's `covers`), never from the user's private life.

| Level | CO | CE | PE | PO |
|---|---|---|---|---|
| A1 | ~20 min, 3–4 short everyday recordings (announcements, messages), heard twice | ~30 min, 4–5 short practical texts | ~30 min: a form to fill + a note / postcard of **40–50 words** | 5–7 min (+10 min prep): entretien dirigé, échange d'informations, dialogue simulé (buying, asking for information) |
| A2 | ~25 min, short recordings on daily life | ~30 min, 4–5 texts | ~45 min: **two texts of 60–80 words** (describe an event and say how it felt; invite / accept / refuse / apologise) | 6–8 min (+10 min prep): entretien dirigé, monologue suivi (1.5–2 min), exercice en interaction (solve an everyday problem) |
| B1 | ~25 min, three recordings | ~35–45 min, two texts | ~45 min: **160–180 words**, personal experience + argued opinion (essay, letter, forum post) | ~15 min (+10 min prep for part 3): entretien dirigé, exercice en interaction without preparation (a conflict or awkward situation), expression d'un point de vue from a short text (3–4 min) |
| B2 | ~30 min, interview / documentary | ~1 h, two texts (informative + argumentative) | 1 h: **prise de position, 250 words minimum** (formal letter, article, contribution) | 20 min (+30 min prep): a 5–7 min monologue defending a view from a stimulus article, then a 10–13 min debate with the examiner |
| C1 (DALF) | ~40 min, a long document (lecture, radio) + short ones | ~50 min, a long text | 2 h 30: **synthèse de documents ~220 words** from 2–3 texts (no opinion, no copied phrases) + **essai argumenté 250 words minimum** | 30 min (+1 h prep): an exposé (~10 min) from a dossier, then a debate with the jury |

How to run each part here:
- **CO**: write the script of each recording but don't show it; play it twice with
  the Mac's speech synthesis (`say -v '?' | grep fr_` lists the French voices, e.g.
  `say -v Thomas -r 175 "…"`; slower `-r` only at A1). Questions are multiple choice
  and short answers as in DELF. The script is shown only after the answers. If no
  French voice is installed, say so and offer the CE part instead.
- **CE**: print the texts and the questions together; the user answers in one go.
- **PE**: give the consigne exactly as the exam would, with the word range; the
  user writes; count the words.
- **PO**: run it as the examiner, one turn at a time in text or voice; for the
  monologue ask the user to record it (`languages/audio/`) and run
  `python3 scripts/transcribe.py <file> --lang fr` to read it back.

Give all the questions of a part at once, then wait. No answers, no hints.

## 2. Mark against the DELF / DALF grids

- **CO and CE**: the answer key, one point at a time, converted to /25.
- **PE and PO**: the official grids, criteria in the exam's terms, each with a
  one-line reason and the line it comes from:
  1. **Réalisation de la tâche**: the consigne followed (genre, register, word count,
     every point asked), *correction sociolinguistique*, capacity to inform, describe,
     argue (B1+);
  2. **Cohérence et cohésion**: plan, paragraphs, *connecteurs logiques*;
  3. **Compétence lexicale**: range and precision, lexical spelling;
  4. **Compétence grammaticale**: morphosyntax, grammatical spelling;
  5. PO only: **phonologie** (sounds, liaison, intonation).
  Weight them as the grid for the level does; total /25 per part.
- A text under the word range loses on *réalisation de la tâche*, as in the exam.
- Total out of 100. **Admis** at 50/100 **and** at least 5/25 in every part;
  otherwise **Non admis**, naming the rule that failed.

## 3. Record it in Recall

```bash
npm run lang -- exam FR-EXAM-<level> CO=<0-25> CE=<0-25> PE=<0-25> PO=<0-25>
```

For a single part (`$2` not FULL), report the part score but record only a full
mock: the node needs all four. The CLI applies the same rule and says whether the
next level opens. A Non admis keeps the next level locked: prescribe the 1–2
weakest modules (by part and criterion) and a retake on Sunday.

## 4. Turn weak spots into cards

Every lost point that is a pattern, not a slip, becomes a card on the module
that teaches it (the exam's `covers`), in `scripts/data/languages/cards/fr.mjs`:
`grammar` for morphosyntax, `false-friend` for lexical traps, `dialogue` for PO
formulas that were missing, `etymology` when a word was unknown but decodable
through ES/PT or EN. Use the wrong → right form from the user's own answer. Run
`npm run validate`.

## 5. Report

A table: part · score /25 · the two criteria that cost most. Then the verdict, the
next step (next level, or what to repair) and the cards written. Never invent
an official result: this is a mock, and says so.
