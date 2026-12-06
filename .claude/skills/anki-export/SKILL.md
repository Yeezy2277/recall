---
name: anki-export
description: Packs a lesson into a note at languages/notes/<LANG>_<Level>_<Num>_<slug>.md and generates a UTF-8, semicolon-separated CSV for Anki in languages/notes/anki/ — with etymological bridges for FR/DE and C1 synonyms and collocations for EN. Use for /anki-export or when the user wants to save a lesson, notes or cards.
argument-hint: "[EN|FR|DE] <topic>"
---

# /anki-export — note + cards

Arguments: `$1` language, `$2` topic. The content comes from this conversation's
lesson; if there is none, ask what to export instead of inventing a lesson.

## File names

- Module id from the roadmap line the lesson belongs to (e.g. `FR-A1-03` →
  `FR_A1_03`; EN → `EN_C1_07`). For material outside a module (a `/false-friends`
  or `/en-upgrade` session), use the current module's id and a distinct slug.
- `slug`: lowercase ASCII, hyphens, 2–5 words (`etre-avoir-articles`).
- Note: `languages/notes/<LANG>_<Level>_<Num>_<slug>.md`.
- Cards: `languages/notes/anki/<LANG>_<Level>_<Num>_<slug>.csv`.
- If the note exists, update it (merge new sections); don't overwrite.

## Note format

```markdown
# <MODULE-ID> · <Topic>

- Date: YYYY-MM-DD · Level: <A1–C1> · Bridges: <EN, ES/PT, RU>

## Pattern
## Forms / vocabulary (table)
## Examples
## Traps (false friends, sounds)
## My mistakes        <!-- from the practice corrections, verbatim pairs wrong → right -->
## Media              <!-- item used and mined phrases -->
```

## CSV format

UTF-8, `;` separator, Anki header lines first:

```text
#separator:semicolon
#html:true
#notetype:Basic (and reversed card)
#deck:Languages::<LANG>::<Level>
#tags column:5
#columns:Front;Back;Bridge;Example;Tags
```

- **FR / DE**: Front = target word or pattern (with article and gender for nouns,
  principal parts for strong verbs); Back = meaning (RU or EN); Bridge = the
  cognate chain and law (`water → Wasser · t→ss`); Example = one sentence; Tags =
  `<module-id> <topic-slug>` (spaces separate tags).
- **EN**: Front = the B2 default or the situation ("make better (a process)");
  Back = 2–3 C1 options; Bridge = collocation or register note; Example = a
  software-context sentence.
- Quote any field containing `;`, `"` or a line break with double quotes and
  double the inner quotes. Use `<br>` for line breaks inside a field.
- 10–30 cards; one fact per card; include each "My mistakes" pair as a card.

After writing, validate: every data row has exactly 5 fields. Tell the user to
import into Anki (File → Import) and then move the CSV into
`languages/notes/anki/imported/`.
