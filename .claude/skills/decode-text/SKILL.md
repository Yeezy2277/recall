---
name: decode-text
description: Generates a 120–200 word French or German text dense with cognates for reading without a dictionary, then 3 comprehension questions, with the decoding key hidden in a <details> block. Use for /decode-text or when the user wants reading practice at a given level or on a topic.
argument-hint: "[FR|DE] [A1-C1] [topic]"
---

# /decode-text — read without translating

Arguments: `$1` FR or DE, `$2` level (default: the track's "Level now", A1 if none),
`$3` topic (default: the current module's topic; tech and work topics welcome).

## Text rules

- 120–200 words, at the level's grammar. Write it fresh; never reproduce an existing
  text.
- Cognate density: at A1–A2 at least ~40 % of content words guessable via EN or
  ES/PT (FR) / EN (DE); at B1+ ~25 %, with the rest inferable from context.
- Include 2–3 forms from the current module's grammar and 1 false friend used
  correctly (a trap for the reader).
- No translation, no glosses in the text.

## Output

1. Title and the text.
2. Three questions in the target language: gist, detail, inference.
3. A collapsed key:

```html
<details>
<summary>Decoding key</summary>

| Word | Bridge | Law / pattern | Meaning |
|---|---|---|---|

- The false friend and why it misleads.
- Answers to the 3 questions.
</details>
```

4. Ask the user to answer the questions before opening the key, then check them.
5. Offer: read the text aloud and record it into `languages/audio/` for
   `/pronunciation`.
