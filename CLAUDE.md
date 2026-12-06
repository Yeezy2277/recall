# Recall

Private interview-prep app (Next.js + Contentful). The portfolio rules in the
parent `CLAUDE.md` apply to the app code. This file adds the languages module.

## Languages module (`languages/`, `.claude/skills/`)

A self-study track for English B2 → C1+, French A1 → C1 and German A1 → C1.
Spec: `languages/PRD_LANGUAGES.md`. It is content and skills only; the Next app
doesn't read it, so app checks (`lint`, `typecheck`, `test`, `validate`, `build`)
are unaffected by changes here.

### Files

| Path | Role |
|---|---|
| `languages/roadmap.md` | the single source of progress: status table, modules `[ ]`/`[x]`, AUDIT checkpoints every 4 modules, audit log |
| `languages/cheatsheet.md` | sound laws, shifts, suffix maps, pronunciation traps, false friends; lessons cite its sections |
| `languages/media-library.md` | resource ladder per language and level + the 6-step listening protocol |
| `languages/notes/<LANG>_<Level>_<Num>_<slug>.md` | lesson notes (`FR_A1_03_etre-avoir-articles.md`) |
| `languages/notes/anki/*.csv` | Anki imports (UTF-8, `;`); moved to `imported/` after import |
| `languages/audio/` | local recordings for `/pronunciation`; git-ignored, never commit or upload |
| `scripts/transcribe.py` | local faster-whisper transcription with word probabilities |
| `.claude/skills/*/SKILL.md` | the 13 commands: `/next`, `/plan`, `/en-upgrade`, `/cognates-lesson`, `/etymology-map`, `/grammar-drill`, `/decode-text`, `/false-friends`, `/media`, `/voice-prep`, `/pronunciation`, `/anki-export`, `/audit` |

### Rules for every language session

- **One target language per session.** The others appear only as bridges (a cognate,
  a parallel structure), never as a second thing to learn.
- **Explanation language**: EN track entirely in English. FR/DE: explanations in
  Russian through B1, then in the target language from B2 (examples are always in
  the target language).
- **Bridges**: FR through ES/PT (B1 vocabulary only) for grammar and core words, and
  through EN for abstract/Latinate vocabulary. DE through EN for the Germanic core
  and through Russian for cases. Every rule gets its *why* (PIE, Latin,
  Proto-Germanic, sound law), never "just memorize".
- **Every FR/DE lesson has a traps block**: false friends and pronunciation traps
  for Russian speakers.
- **Practice comes without answers.** Wait for the user's attempt, then correct with
  the reason.
- **Etymology must be real.** Mark reconstructed forms with `*`, say "disputed"
  when it is, never invent a cognate. Distinguish inherited words from borrowings.
- **Progress lives in `roadmap.md` only.** `/next … done` and `/audit` are the only
  writers of the status table; keep its counts consistent with the checkboxes.
- **EN content about the user's career** comes from the Recall cards
  (`scripts/data/*.mjs`); upgrade the language, never the claims.
- Don't commit on the user's behalf; roadmap, notes and CSVs are committed by the
  user (through a branch and PR, like the rest of the repo).
