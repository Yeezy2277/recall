// Foundation Check (EN-B1-*): see a1.mjs's header comment.
export const b1 = [
  // ------------------------------------------------------------------ EN-B1-90
  {
    moduleId: "EN-B1-90",
    goal: "Report what someone said or asked, correctly shifting the tense back and choosing between say and tell.",
    body: `## Tense backshift: the core mechanic

When you report what someone said in the past, the original tense
usually shifts one step back into the past:

| Direct speech | Reported speech |
|---|---|
| "I **work** here." | She said she **worked** there. |
| "I **am working** on it." | She said she **was working** on it. |
| "I **have finished**." | She said she **had finished**. |
| "I **will call** you." | She said she **would call** me. |

Notice *here → there* and *you → me* also shift, since the reporting
happens from a different place and perspective than the original
statement.

## Say vs. tell: who gets mentioned

- **say**: doesn't need a listener mentioned. *"She said (that) she was
  tired."* — *"She said me she was tired"* is wrong; *say* doesn't take a
  direct person object this way.
- **tell**: needs the listener named. *"She told me (that) she was
  tired."* — *"She told that she was tired"* (missing *me*) is wrong;
  *tell* requires who was told.

## Reporting a question: statement word order, not question word order

This is the single biggest structural trap: a reported question keeps
**statement word order**, not question word order, and drops the
question mark.

| Direct question | Reported question |
|---|---|
| "Where **do you live**?" | She asked where **I lived**. |
| "**Are you** coming?" | She asked if/whether **I was** coming. |

Notice: no *do/does/did*, and the subject comes before the verb, exactly
like a statement — *"She asked where did I live"* is a very common and
very noticeable error.

## When backshift doesn't apply

If the original statement is still generally true or very recent, the
tense sometimes doesn't need to shift: *"She said she works in finance"*
(still true now) is acceptable alongside *"She said she worked in
finance."*`,
    traps: `- Keeping question word order in a reported question ("She asked where did I live", "He asked was I coming") — a reported question uses statement word order, with no do/does/did and the subject before the verb.
- Forgetting to shift the tense back at all ("She said she works here" meaning a past, one-time remark) — when reporting a specific past statement, the tense usually needs to move one step into the past.
- Using 'say' with a direct person object ("She said me she was tired") — 'say' doesn't take this structure; 'tell' does ('She told me').
- Dropping the listener after 'tell' ("She told that she was tired") — 'tell' requires naming who was told; 'say' is the one that doesn't need it.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which correctly reports the question 'Where do you live?': A) 'She asked where did I live.' B) 'She asked where I lived.'",
        reference: "B — a reported question uses statement word order (subject before verb, no do/does/did), not question word order.",
        points: ["recognizing statement word order as correct for a reported question"],
      },
      {
        kind: "transform",
        prompt: "Fix this error: 'She said me she would be late.'",
        reference: "*She told me she would be late.* (or: *She said she would be late*, without naming the listener)",
        points: ["corrects 'said me' to either 'told me' or 'said' without a listener"],
      },
      {
        kind: "produce",
        prompt: "Report this direct question in reported speech: 'Are you coming to the meeting?' (she asked)",
        reference: "*She asked if I was coming to the meeting.* (or 'whether')",
        points: ["uses if/whether correctly for a yes/no question", "shifts the tense back (am → was)"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, as reported speech: «Она спросила, где я живу.» (she asked)",
        reference: "*She asked where I lived.*",
        points: ["uses statement word order (where I lived, not where did I live)", "shifts the tense back correctly"],
      },
      {
        kind: "speak",
        prompt: "In 20-30 seconds, report a short conversation (real or imagined): what someone told you, and a question they asked you, using correct tense backshift and word order throughout.",
        reference: "For example: *My colleague told me she was running late for the meeting. She asked if I could start without her, and I said I would.*",
        points: ["correctly uses tell/told with a named listener", "correctly reports a question with statement word order"],
      },
    ],
    cards: [
      { slug: "en-b1-90-backshift", cardType: "grammar", prompt: "What happens to the tense when reporting what someone said in the past?", shortAnswer: "It usually shifts one step back: present → past, present perfect → past perfect, will → would.", answer: "This 'backshift' reflects that the reporting happens later, from a different point in time than the original statement — present simple ('I work here') becomes past simple ('she said she worked there') in the most common case." },
      { slug: "en-b1-90-say-vs-tell", cardType: "grammar", prompt: "What's the structural difference between 'say' and 'tell' when reporting speech?", shortAnswer: "Say doesn't take a direct listener object (she said [that]...); tell requires one (she told me [that]...).", answer: "'She said me' is wrong because 'say' simply doesn't take this structure; 'tell' is the verb built to include who was told — mixing them up (saying 'said me' or 'told that' without a listener) is a very common structural error." },
      { slug: "en-b1-90-reported-question-order", cardType: "grammar", prompt: "What word order does a reported question use, and why is this the biggest trap?", shortAnswer: "Statement word order (subject before verb, no do/does/did) — not question word order.", answer: "'She asked where did I live' keeps the original question's inverted word order, which is incorrect — once a question becomes reported speech, it follows the same word order as any other statement, which feels counterintuitive since it's still grammatically a question in meaning." },
      { slug: "en-b1-90-if-whether", cardType: "grammar", prompt: "How do you report a yes/no question (one with no question word like where/what/why)?", shortAnswer: "Use 'if' or 'whether' to introduce it — 'She asked if/whether I was coming.'", answer: "A yes/no question has no question word to carry over into reported speech, so 'if' or 'whether' takes that role, followed by statement word order, exactly as with a wh-question." },
    ],
  },

  // ------------------------------------------------------------------ EN-B1-91
  {
    moduleId: "EN-B1-91",
    goal: "Turn an active sentence into the passive correctly, and recognize when English actually prefers the passive to an active sentence.",
    body: `## The mechanics: be + past participle

Passive voice is formed with a form of **be** plus the main verb's
**past participle** — the object of the active sentence becomes the
subject of the passive one.

| Active | Passive |
|---|---|
| **The team** wrote the report. | The report **was written** (by the team). |
| **Someone** is reviewing the code. | The code **is being reviewed**. |
| **They** have fixed the bug. | The bug **has been fixed**. |

The *"by [agent]"* part is optional — and in practice, often left out
entirely, which is the whole point of using passive in the first place
(see below).

## When English actually prefers the passive

Unlike some learners' instinct to avoid passive voice entirely ("it
sounds weak"), English uses it deliberately in specific, common
situations:

- **The actor is unknown or irrelevant**: *"The window was broken
  last night."* (we don't know or don't care who)
- **The actor is obvious from context**: *"The suspect was arrested
  yesterday."* (obviously the police)
- **The focus should stay on the thing affected, not the doer**: in a
  process description or a report, *"The config was updated"* keeps the
  focus on the config, not on tracking down who clicked the button.

## A common error: forming the passive without 'be'

*"The report written by the team"* is not a complete sentence — it's
missing *was/is/has been*. The passive always needs a form of *be*
(or *get*, informally) as well as the past participle; the participle
alone doesn't carry the full verb meaning.

## Overusing passive: the other extreme

Passive voice used for every single sentence, including when the actor
is both known and relevant, reads as unnecessarily vague or evasive —
*"Mistakes were made"* (with no stated actor) when the actor is in fact
known and should be named is a classic example of passive voice used to
dodge responsibility, not for a genuine grammatical reason.`,
    traps: `- Forming a passive sentence without 'be' ("The report written by the team" instead of "was written") — the past participle alone isn't a full verb; it needs a form of be.
- Avoiding passive voice entirely out of a sense that "active is always better" — English specifically prefers passive when the actor is unknown, irrelevant, or obvious from context, and avoiding it there sounds unnatural.
- Overusing passive to avoid naming a known, relevant actor ("mistakes were made") — this is a real but different issue (evasiveness), not a grammar error, and worth noticing in your own writing.
- Forgetting to change the verb to its past participle form when converting to passive (using the base form or past simple form instead) — "the report was write" or "was wrote" are both incorrect; it needs the past participle, "written".`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which situation is a good natural fit for passive voice: A) 'I fixed the bug yesterday' where you want to highlight your own work. B) 'The window was broken last night' where nobody knows who did it.",
        reference: "B — when the actor is genuinely unknown, passive voice is the natural, idiomatic choice; A is a case where active voice (naming yourself) is more natural since the actor is known and relevant.",
        points: ["recognizing unknown/irrelevant actor as the natural case for passive"],
      },
      {
        kind: "transform",
        prompt: "Convert this active sentence to passive, dropping the actor since it's obvious from context: 'Someone arrested the suspect yesterday.'",
        reference: "*The suspect was arrested yesterday.*",
        points: ["correctly forms the passive with 'was' + past participle", "drops the obvious/irrelevant actor"],
      },
      {
        kind: "produce",
        prompt: "Write one passive sentence correctly, including 'be' and the past participle, describing a change made to a document (don't name who made it).",
        reference: "For example: *The document was updated earlier today.*",
        points: ["includes a form of 'be'", "uses the correct past participle form"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, using passive voice since the actor is unknown: «Конфигурация была обновлена вчера вечером.»",
        reference: "*The configuration was updated last night.*",
        points: ["correctly uses 'was' + past participle", "no unnecessary actor added since it wasn't in the original"],
      },
      {
        kind: "speak",
        prompt: "In 20-30 seconds, describe a workplace event using passive voice at least twice, for situations where the actor is either unknown or not the point.",
        reference: "For example: *The server was restarted overnight, and a few configuration files were changed as part of the update. By morning, everything had been tested and the issue was resolved.*",
        points: ["uses passive voice correctly (be + past participle) at least twice", "appropriately omits the actor where it's unknown or irrelevant"],
      },
    ],
    cards: [
      { slug: "en-b1-91-passive-formation", cardType: "grammar", prompt: "What two elements does a passive sentence need?", shortAnswer: "A form of 'be', plus the main verb's past participle.", answer: "The past participle alone ('written', 'fixed') isn't a complete verb on its own — it needs a form of 'be' (was, is, has been) to carry the tense, which is the piece most often missing in an incorrectly formed passive sentence." },
      { slug: "en-b1-91-when-passive-fits", cardType: "grammar", prompt: "Name two situations where English specifically prefers passive voice over active.", shortAnswer: "The actor is unknown or irrelevant, or the actor is obvious from context.", answer: "Passive voice isn't just a stylistic option to avoid — English uses it deliberately in these cases, and insisting on active voice ('Someone broke the window' when nobody knows who) can actually sound less natural than the passive alternative." },
      { slug: "en-b1-91-dodge-responsibility", cardType: "grammar", prompt: "Why is 'Mistakes were made' (with no stated actor) sometimes criticized, even though it's grammatically correct?", shortAnswer: "It can dodge naming a known, relevant actor — a style/honesty issue, not a grammar error.", answer: "This is a famous example of passive voice used specifically to avoid attributing responsibility when the actor is actually known; the grammar is fine, but the choice to omit the actor here is a deliberate evasion worth recognizing in both reading and your own writing." },
      { slug: "en-b1-91-past-participle-not-base", cardType: "grammar", prompt: "What's wrong with 'The report was write' as a passive sentence?", shortAnswer: "It uses the base form instead of the past participle — should be 'was written'.", answer: "Passive voice specifically needs the past participle form of the main verb (written, not write or wrote) — using the base form or the simple past form instead of the participle is a common error when converting an active sentence to passive." },
    ],
  },
];
