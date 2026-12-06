---
name: grammar-drill
description: Drill for hard grammar in EN, FR or DE — DE cases, word order, Konjunktiv; FR articles, y/en, tenses, subjonctif; EN inversion, advanced conditionals, causatives, fine modality. Explains the logic once, then runs graded exercises with corrections. Use for /grammar-drill or when the user wants practice on a specific construction.
argument-hint: "[EN|FR|DE] <topic>"
---

# /grammar-drill — constructions until automatic

Arguments: `$1` language, `$2` topic (default: the grammar of the track's current
module in `languages/roadmap.md`). Level = the track's "Level now".

## Shape of a drill

1. **The logic in 5 lines** — why the construction exists and how it is chosen, with
   one bridge (DE cases ↔ RU cases; FR subjonctif ↔ ES subjuntivo; FR y/en ↔ Latin
   ibi/inde; EN inversion ↔ formal register). A compact table of forms.
2. **Decision rule** — the question the user should ask themself in the moment
   (e.g. DE: "wo or wohin?" → Dat./Akk.; FR: "is the main clause a wish, doubt, or
   feeling?" → subjonctif).
3. **Rounds** (wait for answers after each round, correct with the rule that applies):
   - Round 1, recognition: 5 items — pick or justify the form.
   - Round 2, transformation: 5 items — change tense, case, order, or register.
   - Round 3, production: 5 items — translate from Russian (EN: rewrite a plain
     sentence into the construction).
   - Round 4, free: 3–4 own sentences on a work or interview topic.
4. **Score** — n/19 plus the one error pattern to watch. If below 70 %, offer one more
   round targeted at that pattern.

Typical topics: DE — Akk./Dat./Gen., Wechselpräpositionen, V2 and verb-final,
adjective endings, Konjunktiv I/II, passive. FR — articles and partitive, y/en,
passé composé vs imparfait, subjonctif, si-clauses, concordance des temps. EN —
inversion (Not only…, Rarely…, Had I known…), mixed conditionals, causative
have/get, modality for certainty and politeness, cleft sentences.
