---
name: voice-prep
description: Prepares a live conversation in EN, FR or DE — a model dialogue, a mouth cheat sheet (linking, reductions, intonation), active phrases, rescue lines, and an opening message for Tandem or HelloTalk or a brief for a mock interviewer; the phrases become dialogue cards in Recall. Use for /voice-prep before a tandem call, a tutor session, a mock interview or a real call.
argument-hint: "[EN|FR|DE] [situation]"
---

# /voice-prep — before you open your mouth

`$1` language, `$2` situation (default: a tandem intro call at the track's level; for
EN, a mock interview built from Recall's interview cards).

1. **Scenario** in one line: who, where, goal, 10–15 minutes.
2. **Model dialogue**, 12–16 turns, natural spoken register (contractions, FR dropped
   *ne*, DE modal particles from B1).
3. **Mouth cheat sheet**: linking/liaison marked `‿` in 5 key phrases, acceptable
   reductions (EN *gonna*; FR *j'sais pas*, *y a*; DE *haste*, *hab ich*), intonation of
   questions, lists and contrast, three Russian-speaker traps from the cheatsheet
   (`sounds-en`, `sounds-fr`, `sounds-de`).
4. **Active phrases**, 10–12 chunks by function: opening, asking to repeat or slow down,
   buying time, disagreeing, closing. **Rescue lines**: 4.
5. **Opening message**, ready to paste: target language plus one English line, what
   the user offers in return (Russian, English, Spanish/Portuguese practice). Or a
   one-paragraph brief for a mock interviewer (EN). Never send it for the user.
6. **After the call**: what I couldn't say, what I didn't understand, one phrase to steal.

## Save to Recall

The active phrases and rescue lines as `cardType: "dialogue"` cards (prompt = the
situation in Russian or English, answer = the phrase, `say` = the phrase), format in
`CLAUDE.md`. After the call, the "couldn't say" items too. Run `npm run validate`;
`npm run lang -- step <ID> mouth` once the call happened.
