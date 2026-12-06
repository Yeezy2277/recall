---
name: voice-prep
description: Prepares a live conversation in EN, FR or DE — a model dialogue for the situation, a "mouth cheat sheet" (linking, reductions, intonation), ready-made active phrases, and an opening message to find a partner on Tandem or HelloTalk or to brief a mock interviewer. Use for /voice-prep or before a tandem call, a tutor session, a mock interview or a real call.
argument-hint: "[EN|FR|DE] [situation]"
---

# /voice-prep — before you open your mouth

Arguments: `$1` language, `$2` situation (default: a tandem intro call at the track's
level; for EN, a mock interview).

## Output

1. **Scenario** — who, where, goal, 10–15 minutes. One line.
2. **Model dialogue** — 12–16 turns at the user's level, natural spoken register
   (contractions, fillers natives use, FR dropped *ne*, DE modal particles from B1).
3. **Mouth cheat sheet**:
   - linking and liaison points marked with `‿` in 5 key phrases,
   - reductions (EN *gonna, wanna, kinda* — when acceptable; FR *j'sais pas, y a*;
     DE *haste, hab ich, 'n*),
   - intonation of questions, lists and contrast (rising/falling arrows),
   - 3 Russian-speaker traps for this situation (from `languages/cheatsheet.md` §3).
4. **Active phrases** — 10–12 chunks to say, not to read: opening, asking to repeat or
   slow down, buying time, disagreeing, closing. Grouped by function.
5. **Rescue lines** — 4 phrases for when you're lost, in the target language.
6. **Opening message** — a ready-to-paste message for Tandem / HelloTalk (target
   language + a line in English, what you offer in return: RU / EN / ES-PT
   practice), or a one-paragraph
   brief for a mock interviewer (EN).
7. **After the call** — 3 questions to note: what I couldn't say, what I heard and
   didn't understand, one phrase I'll steal. Offer `/anki-export` for them.

Never send a message for the user; they paste it themselves.
