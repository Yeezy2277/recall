---
name: pronunciation
description: Pronunciation and accent coach for EN, FR, DE, ES or PT. Without a file, five phonetically dense phrases for typical Russian-speaker errors and a prompt for Gemini Live or ChatGPT Voice; with a recording from languages/audio/, runs the local faster-whisper script, reads word confidence and gives articulation fixes. Recurring errors become pronunciation cards in Recall, which can be listened to in the app. Use for /pronunciation or when the user records themselves.
argument-hint: "[EN|FR|DE|ES|PT] [path to audio]"
---

# /pronunciation — hear what the model hears

`$2` is a recording in `languages/audio/` (m4a, mp3, wav, ogg, webm). Recordings are
git-ignored: never commit or upload them.

## Without a file

1. Pick the 2–3 problems most likely at the track's level from the cheatsheet
   (`sounds-en`, `sounds-fr`, `sounds-de`, `sounds-es`, `sounds-pt`) and earlier
   feedback in this conversation. For ES, Latin American seseo and the tapped vs
   trilled r are the highest-value targets; for PT, nasal vowels and the reduced
   final vowels are (see the cheatsheet's Brazilian Portuguese section).
2. **Five phrases**, 6–12 words each, each packing one target contrast 2–3 times; IPA
   for the hard parts; one articulation cue per phrase (lips, tongue, jaw). The
   Listen button on a Recall card (browser speech synthesis) gives a quick model.
3. **A voice-AI prompt** to paste into Gemini Live or ChatGPT Voice:

   > You are a strict <language> pronunciation coach. I'm a native Russian speaker.
   > I'll read 5 phrases. After each, tell me which sounds were off (focus on
   > <targets>), model it slowly, then at normal speed, and make me repeat until it's
   > right. Don't praise; correct. Speak only <language>.

4. Ask for a recording of the five phrases into `languages/audio/`.

## With a file

1. Run `python3 scripts/transcribe.py <path> --lang <en|fr|de|es|pt> --json`. If it prints
   the install hint, relay it and stop (don't install without a yes). The first run
   downloads the model; say so.
2. Compare with the intended text (ask for it if it wasn't your phrases). Suspects:
   words recognized as something else, and words with probability < 0.6.
3. Report a table `intended | heard | p | likely cause | fix` (articulation cue, a
   minimal pair), rhythm notes, two minimal-pair drills, one phrase to re-record.
4. Be honest about limits: low ASR confidence flags unclear speech, not accent alone.

## Save to Recall

Each error that recurs becomes a `cardType: "pronunciation"` card (format in
`CLAUDE.md`) with `phoneticsHint` (the articulation cue) and `say` (the minimal pair
or phrase). Run `npm run validate`, then `npm run lang -- step <ID> mouth`.
