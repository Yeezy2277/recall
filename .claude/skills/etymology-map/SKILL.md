---
name: etymology-map
description: Deep etymological breakdown of one word or root across the user's languages — an evolution table (ancestor → RU → EN → ES/PT → FR → DE), the sound laws that explain each step, and the word family it unlocks. Use for /etymology-map, or when the user asks where a French, German or English word comes from or why it looks the way it does.
argument-hint: "[FR|DE|EN] <word>"
---

# /etymology-map — one root, every language

Arguments: `$1` the language of the word, `$2` the word. Explanations in Russian for
FR/DE below B2 (see "Languages module" in `CLAUDE.md`), otherwise in the target
language; EN always in English.

## Accuracy

- State the ancestor form with its stage (PIE `*`, Proto-Germanic `*`, Latin,
  Vulgar Latin, Old French, Old High German). Reconstructed forms carry `*`.
- If a link is uncertain or disputed, say "disputed" or "probably", and why. Never
  invent a cognate to fill a cell: write "—" and, if useful, the nearest real
  relative with a note. Distinguish inherited words from borrowings (EN *beef* is a
  borrowing from Old French, not a Germanic cognate of *Rind*).
- ES/PT examples stay at B1 vocabulary; mark rarer ones "(lit.)" and avoid them.

## Output

1. **The word** — meaning, part of speech, pronunciation (IPA), one example sentence.
2. **Evolution table**:

   | Ancestor | RU | EN | ES / PT | FR | DE |
   |---|---|---|---|---|---|

   One row per branch if the root split (e.g. inherited vs learned borrowing).
3. **Sound laws at work** — each change step by step, citing
   `languages/cheatsheet.md` sections (Grimm, second shift, ca → cha, s + cons. → ^,
   Ablaut…).
4. **Word family** — 6–10 words in the target language built on the root, with the
   meaning shift and the bridge word that makes each guessable.
5. **Trap** — a false friend or a misleading lookalike from the same root, if any.
6. **Lock it in** — 3 quick tasks: guess the meaning of 2 unseen relatives, predict
   the target-language form of 1 EN/ES word using the law shown.
