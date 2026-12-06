---
name: decode-text
description: Generates a 120–200 word French or German text dense with cognates for reading without a dictionary, with 3 questions and the decoding key hidden in a details block; the words the user couldn't decode become etymology cards in Recall. Use for /decode-text or when the user wants reading practice.
argument-hint: "[FR|DE] [A1-C1] [topic]"
---

# /decode-text — read without translating

`$1` FR or DE, `$2` level (default: the current module's band), `$3` topic (default:
the current module's topic; work and tech topics welcome).

## The text

- 120–200 words at the level's grammar, written fresh (never reproduce an existing text).
- Cognate density: A1–A2 ≥ ~40% of content words guessable via EN or ES/PT (FR) / EN
  (DE); B1+ ~25%, the rest from context.
- Two or three forms from the current module's grammar, and one false friend used
  correctly as a trap. No glosses.

## Output

1. Title and text. 2. Three questions in the target language: gist, detail, inference.
3. The key, collapsed:

```html
<details>
<summary>Decoding key</summary>

| Word | Bridge | Law / pattern | Meaning |
|---|---|---|---|

The false friend and why it misleads. Answers to the three questions.
</details>
```

4. Ask for answers before the key; check them. Offer a read-aloud recording for
   `/pronunciation`.

## Save to Recall

The 2–5 words the user missed become `etymology` cards (the false friend a
`false-friend` card), format in `CLAUDE.md`, on the current module. Run `npm run validate`.
