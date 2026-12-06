---
name: pronunciation
description: Pronunciation and accent coach for EN, FR or DE. Without a file it gives 5 phonetically dense phrases targeting typical Russian-speaker errors plus a prompt for Gemini Live or ChatGPT Voice; with an audio file from languages/audio/ it runs scripts/transcribe.py (local faster-whisper), reads word-level confidence and gives articulation fixes. Use for /pronunciation or when the user records themselves or asks about their accent.
argument-hint: "[EN|FR|DE] [path to audio]"
---

# /pronunciation — hear what the model hears

Arguments: `$1` language, `$2` optional path to a recording (in `languages/audio/`;
`.m4a`, `.mp3`, `.wav`, `.ogg`, `.webm`). Audio files are git-ignored; never commit
or upload them.

## Without a file

1. Pick the 2–3 problems most likely at the track's level from
   `languages/cheatsheet.md` §3 (and from earlier `/pronunciation` feedback in this
   conversation).
2. Give **5 phrases** (each 6–12 words), meaningful, each packing one target
   contrast 2–3 times; IPA for the hard parts; a one-line articulation cue (lips,
   tongue, jaw) per phrase.
3. Give a **voice-AI prompt** to paste into Gemini Live or ChatGPT Voice, e.g.:

   > You are a strict <language> pronunciation coach. I'm a native Russian speaker.
   > I will read 5 phrases. After each, tell me which sounds were off (focus on
   > <targets>), model the phrase slowly, then at normal speed, and make me repeat
   > until it's right. Don't praise; correct. Speak only <language>.

4. Ask the user to record the 5 phrases into `languages/audio/` and run
   `/pronunciation <LANG> languages/audio/<file>`.

## With a file

1. Check the file exists. Run:

   ```bash
   python3 scripts/transcribe.py <path> --lang <en|fr|de> --json
   ```

   If it exits with the install hint (no `faster-whisper`), relay the install
   command from its message and stop; don't install packages without the user's yes.
   The first run downloads the model (default `small`); say so.
2. Compare the transcript with the intended text (ask for it if the recording wasn't
   one of your phrases). Words recognized as something else, and words with
   probability < 0.6, are the suspects.
3. Report:
   - a table `intended | heard | p | likely cause | fix` (articulation cue, minimal
     pair to practise),
   - rhythm and stress notes if many function words dropped or merged,
   - 2 minimal-pair drills and 1 phrase to re-record.
4. Be honest about limits: ASR confidence flags unclear speech, not accent alone;
   a native-like but fast word can score low. Treat it as a pointer, then judge by
   the phonetics.
