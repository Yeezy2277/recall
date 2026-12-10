---
name: goethe-mock
description: Goethe-Zertifikat A1–B2 and Goethe C1 / TestDaF mock exam for Recall's German track — sets Lesen, Hören, Schreiben and Sprechen in the official format (forms at A1, forum posts with every content point at B1/B2, chart description at C1), marks them against the Goethe criteria, scores out of 100 with Bestanden / Nicht bestanden, records it in Recall, and turns mistakes into DE cards. Use for /goethe-mock, when /next or /audit reaches a DE-EXAM node, or when the user wants to test a German level.
argument-hint: "[A1|A2|B1|B2|C1] [Lesen|Hören|Schreiben|Sprechen|FULL]"
---

# /goethe-mock — a German level is confirmed by its exam

Read the "Languages module" section of `CLAUDE.md` first (session rules, card
format, recording progress). Explanations in Russian through B1, in German from B2.

`$1` level (default: the level of the current item from `npm run lang -- status de`),
`$2` module: `Lesen`, `Hören`, `Schreiben`, `Sprechen` or `FULL` (default). The node
in Recall is `DE-EXAM-<level>` ("Goethe <level> Mock Exam"; "Goethe C1 / TestDaF
Mock Exam" for C1). Topics come from the modules it covers in
`scripts/data/languages/syllabus.mjs`.

## 1. Set the papers in the official format

Follow the current Goethe-Institut Modellsatz for the level; if the user has a
newer one, its timing and word counts win.

| Level | Schreiben | Sprechen | Lesen / Hören |
|---|---|---|---|
| A1 (Start Deutsch 1) | Teil 1: fill a **form** (registration, booking) from a short text. Teil 2: a short message, **about 30 words, three content points** | Sich vorstellen (keywords: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby); questions and answers from **topic cards**; **requests** from picture cards (Bitten formulieren) and reacting to them | short everyday texts, signs, ads; announcements, phone messages; numbers, prices and times by ear |
| A2 | Teil 1: an **SMS** (du), three content points: invite, apologise, reschedule. Teil 2: a semi-formal **email** (Sie), three content points | questions to a partner from cards (hobbies, travel); **talking about your life**; **planning an event together** | newspaper notes, ads, emails; short conversations, radio, announcements |
| B1 | Teil 1: to a friend, **about 80 words**, every content point on the card (usually three). Teil 2: a **forum post giving your opinion, about 80 words**. Teil 3: a formal **apology or refusal, about 40 words** | Teil 1: plan something together. Teil 2: **present a topic from slides, 3–4 min**: own experience → the situation in your home country → pros and cons → conclusion and thanks. Teil 3: feedback and questions | blog, articles, ads, rules; announcements, radio, a discussion |
| B2 | Teil 1: an **argued forum post, at least 150 words**: position, reasons, examples, an alternative or counter-view. Teil 2: a **formal message or complaint, at least 100 words** | Teil 1: a **short talk, about 4 min**, one of two topics. Teil 2: a **debate with a partner, about 5 min**, on a contested claim: persuade, counter, reach a compromise | press articles, an opinion text, a guide; interviews, a discussion, a lecture excerpt |
| C1 / TestDaF | Goethe C1: an argued text on a social or scientific topic, **250+ words**, plus a formal text. **TestDaF format: describe a chart or graph and argue from it** (we always practise both) | an **academic talk, 5–7 min**, and the discussion after it | academic texts; university **lectures and interviews** with note-taking |

How to run each module here:
- **Hören**: write the script but don't show it; play it with the Mac's speech
  synthesis (`say -v '?' | grep de_` lists German voices, e.g. `say -v Anna -r 175 "…"`),
  twice where the exam plays twice. The script only after the answers. No German
  voice installed: say so and run Lesen instead.
- **Lesen**: texts and items together, answered in one go.
- **Schreiben**: the task card exactly as the exam prints it, **numbered content
  points** included; count the words.
- **Sprechen**: you are the partner and the examiner, one turn at a time. For the
  B1/B2 talk, give the slide outline and 1–2 min to prepare; ask the user to record it
  (`languages/audio/`) and read it back with
  `python3 scripts/transcribe.py <file> --lang de`.
- **C1 charts**: describe the chart in words and numbers (title, axes, values,
  source, year) as a table, since there's no image here.

All items of a module at once; then wait. No answers, no hints.

## 2. Mark against the Goethe criteria

- **Lesen / Hören**: the answer key, converted to /25.
- **Schreiben / Sprechen**, each criterion with a one-line reason and the line it
  comes from:
  1. **Erfüllung**: every content point covered (a missed point costs, as in the
     exam), text type and register, length;
  2. **Kohärenz**: structure, connectors, logical progression;
  3. **Wortschatz**: range and precision;
  4. **Strukturen**: grammatical range and correctness;
  5. Sprechen only: **Aussprache** and, from B1, interaction.
  Total /25 per module.
- Total out of 100. **Bestanden**: A1 and A2 at **60/100 overall**; from B1 the exam
  is modular, so **every module needs 60% (15/25)** as well as 60/100 overall.
  Otherwise **Nicht bestanden**, naming the rule that failed.
- C1: TestDaF reports TDN 3–5 per part, not points; this mock stays on the Goethe
  scale and says so.

## 3. Record it in Recall

```bash
npm run lang -- exam DE-EXAM-<level> Lesen=<0-25> Hören=<0-25> Schreiben=<0-25> Sprechen=<0-25>
```

A single module (`$2` not FULL) is reported but not recorded; the node needs all
four. The CLI applies the same rule and says whether the next level opens. Nicht
bestanden keeps it locked: name the 1–2 weakest modules of the level by criterion
and set the retake for Sunday.

## 4. Turn mistakes into cards

Every recurring error becomes a card on the module that teaches it (the exam's
`covers`), in `scripts/data/languages/cards/de.mjs`: `grammar` for case, word order
and verb errors (wrong → right from the user's own text, with the Russian-case
bridge where it helps), `dialogue` for Redemittel that were missing in Sprechen,
`false-friend` for lexical traps, `etymology` when a word was decodable through
English. Run `npm run validate`.

## 5. Report

A table: module · score /25 · the two criteria that cost most. Then the verdict,
the next step and the cards written. It is a mock; never present it as an
official result.
