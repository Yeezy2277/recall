---
name: grammar-drill
description: Drill for hard constructions in EN, FR or DE — DE cases, word order, Konjunktiv; FR articles, y/en, tenses, subjonctif; EN inversion, advanced conditionals, causatives, modality. Explains the logic once, runs graded rounds with corrections, and saves the user's error patterns as grammar cards in Recall. Use for /grammar-drill or when the user wants practice on a construction.
argument-hint: "[EN|FR|DE] <topic>"
---

# /grammar-drill — constructions until automatic

`$1` language, `$2` topic (default: the grammar of the track's current module from
`npm run lang -- status <track>`). Level = the module's CEFR band.

1. **The logic in five lines**: why the construction exists and how to choose it, with
   one bridge (DE cases ↔ RU cases, cheatsheet `cases`; FR subjonctif ↔ ES subjuntivo,
   `es-pt-grammar`; FR y/en ↔ Latin ibi/inde; EN inversion ↔ formal register). A
   compact table of forms.
2. **The decision rule**: the question to ask in the moment ("wo or wohin?" →
   Dat./Akk.; "wish, doubt or feeling in the main clause?" → subjonctif).
3. **Rounds** (wait after each, correct with the rule that applies):
   recognition 5 → transformation 5 → production from Russian 5 (EN: rewrite a plain
   sentence into the construction) → 3–4 free sentences on a work topic.
4. **Score** n/19 and the one error pattern to watch. Below 70%, one more round on
   that pattern.

## Save to Recall

2–5 `cardType: "grammar"` cards (format in `CLAUDE.md`): the decision rule as one
card, and each error pattern the user actually made as a card (prompt = the
sentence to fix, answer = the fix and the rule). Run `npm run validate`.
