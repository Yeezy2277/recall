---
name: etymology-map
description: Comparative breakdown of one word or root (PIE / Latin / Proto-Germanic → RU → EN → ES/PT B1 → FR → DE) with the sound laws behind each step and the word family it unlocks, saved as an etymology card in Recall. Use for /etymology-map or when the user asks where a French, German or English word comes from.
argument-hint: "[FR|DE|EN] <word>"
---

# /etymology-map — one root, every language

Explanations in Russian for FR/DE below B2, otherwise in the target language; EN
in English.

## Accuracy first

- Give the ancestor with its stage (PIE, Proto-Germanic, Latin, Vulgar Latin, Old
  French, OHG); reconstructed forms carry `*`.
- Uncertain or disputed: say so and why. Never invent a cognate to fill a cell:
  write "—" and, if useful, name the real word and its different root (as the
  starter cards do: *agua* is from Latin *aqua*, not a cognate of *water*).
- Separate inherited words from borrowings (EN *beef* is Old French, not a cognate
  of *Rind*). ES/PT examples stay at B1 vocabulary.

## Output

1. The word: meaning, IPA, one example.
2. Evolution table: Ancestor | RU | EN | ES / PT | FR | DE (one row per branch if the
   root split into inherited and learned forms).
3. Sound laws, step by step, citing cheatsheet ids (`grimm`, `second-shift`,
   `ablaut`, `latin-to-french`, `suffix-map`, `doublets`).
4. Word family: 6–10 target-language words on the root, each with the bridge that
   makes it guessable.
5. The trap: a false friend or misleading lookalike from the same root, if any.
6. Three quick tasks (guess 2 unseen relatives, predict 1 form by the law). Wait, check.

## Save to Recall

One `cardType: "etymology"` card (format in `CLAUDE.md`) with a full
`etymologyBridge { root, ru, en, es_pt, phoneticRule }` (omit a row rather than
invent it) and `say`, on the current module of the track. Add a `false-friend`
card for the trap if there is one. Run `npm run validate`.
