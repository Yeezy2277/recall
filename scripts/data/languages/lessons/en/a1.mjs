// Foundation Check (EN-A1-*): the sentence-level mechanics an unevenly
// self-taught speaker often never drilled, even at B1+/B2 conversational
// fluency. See CLAUDE.md "Languages module" and the Foundation check group
// in syllabus.mjs for why this exists.
export const a1 = [
  // ------------------------------------------------------------------ EN-A1-90
  {
    moduleId: "EN-A1-90",
    goal: "Build an English question or negative correctly with do/does/did, every time, without translating Russian word order directly.",
    body: `## The rule English never breaks

A statement and a question in English don't just change word order —
most of the time, they need a helping word: **do / does / did**. Russian
doesn't have this, which is exactly why it's easy to forget it even at a
fairly advanced level.

| Statement | Question | Negative |
|---|---|---|
| She **works** here. | **Does** she work here? | She **doesn't work** here. |
| They **left** early. | **Did** they leave early? | They **didn't leave** early. |

Notice: the main verb (*work*, *leave*) goes back to its plain form once
*do/does/did* appears — it's *does she work*, never *does she works*.

## Choosing do, does, or did

- **do** — with *I / you / we / they* (or plural nouns), present tense.
- **does** — with *he / she / it* (or singular nouns), present tense.
- **did** — with anyone, past tense (replaces *do/does* entirely).

## The exception: *be* and modal verbs don't need do/does/did

*"Is she here?"*, not *"Does she be here?"* — **be**, and modals like
*can/must/should*, form questions and negatives on their own, by simply
moving to the front (*Is she...?*) or adding *not* (*She can't...*).
This module covers the *do/does/did* pattern; EN-A1-91 covers *be/have/do*
as auxiliaries more fully.

## Word order: subject, verb, object — no exceptions

English word order is far stricter than Russian's, which allows much
more freedom. *"Yesterday I saw him"* and *"I saw him yesterday"* are
both fine (time expressions move), but the core **subject — verb —
object** order itself never changes for emphasis the way Russian can
reorder a sentence.`,
    traps: `- Forgetting *do/does/did* entirely in a question, and relying only on word order or intonation ("You go there?") — this is the single most common calque from Russian, where intonation alone can turn a statement into a question.
- Adding *do/does/did* and then keeping the main verb in its conjugated form ("Does she works?") — once the helper verb appears, the main verb must return to its plain form.
- Using *do/does/did* with *be* ("Does she be happy?") — *be* never takes *do/does/did*; it moves to the front of the sentence instead (*Is she happy?*).
- Reordering a sentence for emphasis the way Russian allows ("Him I saw yesterday") — English keeps subject-verb-object fixed and uses stress or a different structure for emphasis instead.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which question is correctly formed: A) 'She works here?' B) 'Does she work here?'",
        reference: "B — English needs 'does' to form this question, with the main verb returning to its plain form (work, not works).",
        points: ["recognizing that do/does/did is required, not just word order or intonation"],
      },
      {
        kind: "transform",
        prompt: "Turn this statement into a question and a negative: 'They finished the project.'",
        reference: "Question: *Did they finish the project?* Negative: *They didn't finish the project.*",
        points: ["uses 'did' correctly", "returns the main verb to its plain form (finish, not finished) after did"],
      },
      {
        kind: "produce",
        prompt: "Write a question asking whether your colleague checked the email, using 'did' correctly.",
        reference: "For example: *Did you check the email?*",
        points: ["uses 'did' at the front", "main verb (check) in plain form"],
      },
      {
        kind: "translate",
        prompt: "Translate into English: «Она работает в этой компании?»",
        reference: "*Does she work at this company?*",
        points: ["uses 'does' (she = singular, present)", "main verb 'work' in plain form, not 'works'"],
      },
      {
        kind: "speak",
        prompt: "In 20-30 seconds, ask three questions about a colleague's typical workday, using do/does/did correctly at least once each in present and past tense.",
        reference: "For example: *Does she usually start early? Did she finish the report yesterday? Do they normally work from home on Fridays?*",
        points: ["uses do/does/did correctly across the questions", "main verbs stay in plain form after the helper verb"],
      },
    ],
    cards: [
      { slug: "en-a1-90-do-does-did", cardType: "grammar", prompt: "When do you use 'do' vs. 'does' vs. 'did' to form a question?", shortAnswer: "Do: I/you/we/they, present. Does: he/she/it, present. Did: any subject, past.", answer: "English needs this helping verb to form most questions and negatives, unlike Russian, which can rely on word order or intonation alone — picking the right one depends only on the subject and the tense, never on the main verb's own form." },
      { slug: "en-a1-90-main-verb-plain", cardType: "grammar", prompt: "Once 'does' or 'did' appears in a sentence, what form does the main verb take?", shortAnswer: "Its plain form — 'does she work', never 'does she works'.", answer: "The helping verb (do/does/did) carries the tense and the subject agreement by itself, so the main verb no longer needs its own -s or -ed ending — adding both is a very common, very noticeable error." },
      { slug: "en-a1-90-be-exception", cardType: "grammar", prompt: "Why doesn't 'Does she be happy?' work, and what's the correct form?", shortAnswer: "'Be' never takes do/does/did — it moves to the front instead: 'Is she happy?'", answer: "Be (and modal verbs like can, must, should) form questions and negatives on their own, by inversion or adding 'not', without needing do/does/did at all — this is a separate rule from the one covered by this module." },
      { slug: "en-a1-90-fixed-word-order", cardType: "grammar", prompt: "Why is 'Him I saw yesterday' wrong English, even though Russian allows similar reordering?", shortAnswer: "English keeps subject-verb-object order fixed; Russian's freer word order doesn't transfer.", answer: "Russian can reorder a sentence for emphasis while keeping it grammatical; English's stricter word order doesn't allow this — emphasis in English comes from stress, intonation, or a different structure (like a cleft sentence), not from moving words around." },
    ],
  },

  // ------------------------------------------------------------------ EN-A1-91
  {
    moduleId: "EN-A1-91",
    goal: "Tell when be, have and do are the main verb of a sentence and when they're only helping another verb.",
    body: `## The same three words, two different jobs

*Be*, *have* and *do* can each be the **main verb** of a sentence (the
actual action or state), or an **auxiliary** (a helper that supports
another verb). Mixing these two jobs up is a common source of confusion.

| Verb | As a main verb | As an auxiliary |
|---|---|---|
| **be** | *She **is** a doctor.* (state) | *She **is** working.* (helps form the continuous) |
| **have** | *I **have** two cats.* (possession) | *I **have** finished.* (helps form the perfect) |
| **do** | *I **do** the dishes.* (action) | *I **do not** like it.* (helps form the negative) |

## Why this matters for questions and negatives

A sentence with *be* as the **main verb** forms its question by moving
*be* itself to the front: *"Is she a doctor?"* — no extra *do/does/did*
needed.

A sentence with *have* as the **main verb** of possession is trickier:
in modern English, *"Do you have a car?"* (with *do*) is now standard,
even though *"Have you a car?"* exists in older/British usage.

A sentence with any **other** main verb (not be/have/do) needs
*do/does/did* as a separate auxiliary, as covered in EN-A1-90.

## Double auxiliary mistakes

A classic error: adding *do* to a sentence that already has *be* as its
main verb. *"Does she is happy?"* is wrong — *be* doesn't need *do* at
all; it moves to the front on its own: *"Is she happy?"*`,
    traps: `- Adding 'do/does/did' to a sentence where 'be' is already the main verb ("Does she is happy?") — be forms its own questions by moving to the front, never needs do/does/did as a helper.
- Confusing 'have' meaning possession with 'have' as the perfect auxiliary, and treating them the same grammatically — "Have you a car?" (older style) and "Have you finished?" (perfect auxiliary) follow different modern conventions; "Do you have a car?" is the standard modern form.
- Using 'do' as a main verb and an auxiliary in the same clause without realizing it ("I do do my homework every day" is actually correct for emphasis, but many learners avoid it incorrectly, assuming it must be a mistake, when it's simply doubled for emphasis).
- Treating all three verbs (be/have/do) as always auxiliaries, forgetting they each have an independent main-verb meaning (state, possession, action).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "In 'She is working today,' is 'is' the main verb or an auxiliary? What's the main verb?",
        reference: "'Is' is the auxiliary here, helping form the present continuous; 'working' is the main verb.",
        points: ["correctly identifies 'is' as an auxiliary, not the main verb, in this sentence"],
      },
      {
        kind: "transform",
        prompt: "Fix this double-auxiliary mistake: 'Does she is happy?'",
        reference: "*Is she happy?* — 'be' moves to the front on its own; it never needs do/does/did.",
        points: ["removes the incorrect 'does'", "correctly moves 'is' to the front instead"],
      },
      {
        kind: "produce",
        prompt: "Write one sentence where 'have' is the main verb (possession) and one where 'have' is an auxiliary (perfect tense).",
        reference: "For example: *I have a meeting at 3pm.* (main verb, possession) *I have already finished the report.* (auxiliary, perfect)",
        points: ["correctly distinguishes the two uses of 'have' in two separate sentences"],
      },
      {
        kind: "translate",
        prompt: "Translate into English: «У тебя есть машина?» (using the standard modern form)",
        reference: "*Do you have a car?*",
        points: ["uses 'do you have' as the standard modern English form, rather than 'have you'"],
      },
      {
        kind: "speak",
        prompt: "In 20-30 seconds, say three sentences about yourself: one where 'be' is the main verb, one where 'have' is the main verb, and one where either is used as an auxiliary.",
        reference: "For example: *I am a software engineer. I have two years of experience in this role. I have been working remotely since last year.*",
        points: ["correctly uses be/have as a main verb in at least two sentences", "correctly uses one as an auxiliary"],
      },
    ],
    cards: [
      { slug: "en-a1-91-be-main-vs-aux", cardType: "grammar", prompt: "How does 'be' form a question when it's the main verb, compared to when it's an auxiliary?", shortAnswer: "The same way in both cases — it moves to the front on its own; never needs do/does/did.", answer: "Whether 'be' is the main verb (She is a doctor → Is she a doctor?) or an auxiliary (She is working → Is she working?), it always forms questions by moving to the front, never by adding do/does/did — this is one rule, not two." },
      { slug: "en-a1-91-have-possession", cardType: "grammar", prompt: "What's the standard modern way to ask about possession with 'have'?", shortAnswer: "Do you have...? (using 'do', not 'Have you...?')", answer: "'Have you a car?' is older or more British usage; modern standard English, especially American, forms this question with 'do' — 'Do you have a car?' — treating 'have' like any other main verb in this specific use." },
      { slug: "en-a1-91-double-auxiliary", cardType: "grammar", prompt: "Why is 'Does she is happy?' wrong?", shortAnswer: "It mistakenly adds 'does' to a sentence where 'be' is already the main verb, which needs no extra auxiliary.", answer: "This is a common error from assuming every question needs do/does/did; 'be' is the one major exception that forms its own questions by inversion (moving to the front), so adding 'does' on top of it creates a double, incorrect auxiliary." },
      { slug: "en-a1-91-two-jobs", cardType: "grammar", prompt: "What are the two different jobs that 'be', 'have' and 'do' can each do in a sentence?", shortAnswer: "Main verb (the actual state/possession/action) or auxiliary (helping another verb).", answer: "Each of these three verbs carries an independent meaning as a main verb (a state for be, possession for have, an action for do) but can also act purely as a grammatical helper for another verb — recognizing which job a given instance is doing is the key to using them correctly." },
    ],
  },

  // ------------------------------------------------------------------ EN-A1-92
  {
    moduleId: "EN-A1-92",
    goal: "Choose correctly between present simple and present continuous, including with verbs that resist the -ing form.",
    body: `## The core distinction

**Present simple**: habits, facts, routines, things generally true.
*"I work in finance."* *"Water boils at 100°C."*

**Present continuous**: happening right now, or around now (a temporary
situation), not a permanent habit.
*"I'm working on a report right now."* *"She's living with her parents
while she looks for an apartment."* (temporary, not permanent)

## Why this is a common gap even for fluent speakers

Russian doesn't distinguish these two with separate verb forms the way
English does — the context carries the distinction in Russian, which
means it's genuinely possible to speak fluent English for years while
still defaulting to present simple for things that should be continuous,
or vice versa, without ever drilling the distinction explicitly.

## Stative verbs: the ones that resist -ing

Some verbs describe a *state*, not an *action*, and don't normally take
the continuous form, even when describing something happening right now:
*know, want, believe, understand, love, hate, belong, own, seem.*

| Wrong | Correct |
|---|---|
| *I'm knowing the answer.* | **I know the answer.** |
| *I'm wanting a coffee.* | **I want a coffee.** |
| *I'm understanding now.* | **I understand now.** |

A few of these verbs *can* take -ing with a different, more active
meaning: *"I'm thinking about it"* (actively considering, fine) vs. *"I
think it's true"* (an opinion/state, no -ing).

## Time signals that hint at which one to use

| Present simple signals | Present continuous signals |
|---|---|
| always, usually, every day, often | right now, at the moment, currently, these days |`,
    traps: `- Using present continuous for a stative verb ("I'm knowing", "I'm wanting") — know, want, understand, believe, love, hate and similar verbs almost never take -ing.
- Defaulting to present simple for something genuinely temporary or happening right now ("I work on this report" instead of "I'm working on this report"), since Russian doesn't force this distinction with a separate verb form.
- Treating 'think' as always stative — "I'm thinking about it" (active consideration) is correct and common; only the opinion sense ("I think it's true") stays in present simple.
- Using present continuous for a true habit just because it feels more "active" or emphatic ("I'm working in finance" as a permanent job) — a permanent routine stays in present simple.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which is correct: A) 'I'm knowing the answer.' B) 'I know the answer.'",
        reference: "B — 'know' is a stative verb and doesn't take the continuous form, even though the knowing is happening right now.",
        points: ["recognizing 'know' as a stative verb that resists -ing"],
      },
      {
        kind: "transform",
        prompt: "Fix this sentence: 'I'm wanting a coffee right now.'",
        reference: "*I want a coffee right now.*",
        points: ["removes the incorrect continuous form from the stative verb 'want'"],
      },
      {
        kind: "produce",
        prompt: "Write one sentence with present simple for a true habit and one with present continuous for a temporary situation, both about work.",
        reference: "For example: *I usually work from the office.* (habit) *I'm working from home this week while it's being renovated.* (temporary)",
        points: ["correctly uses simple for a permanent habit", "correctly uses continuous for a temporary situation"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, choosing the correct tense: «Обычно я работаю в офисе, но сейчас я работаю из дома.»",
        reference: "*I usually work in the office, but I'm working from home right now.*",
        points: ["present simple for the habit (usually work)", "present continuous for the temporary/current situation (working from home right now)"],
      },
      {
        kind: "speak",
        prompt: "In 20-30 seconds, describe your typical routine (present simple) and then what's different about it this specific week (present continuous), using at least one stative verb correctly in present simple.",
        reference: "For example: *I usually start work at 9. This week, though, I'm starting later because of a dentist appointment. I know it's a small change, but it's thrown off my whole morning routine.*",
        points: ["uses present simple for the habit and continuous for the temporary change", "uses a stative verb (know, understand, etc.) correctly in simple form"],
      },
    ],
    cards: [
      { slug: "en-a1-92-simple-vs-continuous", cardType: "grammar", prompt: "What's the core distinction between present simple and present continuous?", shortAnswer: "Simple: habits, facts, permanent routines. Continuous: happening now, or a temporary situation.", answer: "Russian doesn't mark this distinction with separate verb forms, which is exactly why it's easy for an otherwise fluent speaker to default to one tense inconsistently — English requires picking based on whether something is a general habit or a current/temporary state." },
      { slug: "en-a1-92-stative-verbs", cardType: "grammar", prompt: "Name four common stative verbs that resist the -ing form.", shortAnswer: "Know, want, understand, believe (also: love, hate, belong, own, seem).", answer: "These verbs describe a state rather than an action, so even when the state is happening right now, they stay in present simple — 'I'm knowing' or 'I'm wanting' are errors regardless of how immediate the meaning feels." },
      { slug: "en-a1-92-think-exception", cardType: "grammar", prompt: "Why is 'I'm thinking about it' correct, while 'I'm knowing it' isn't?", shortAnswer: "'Think' has an active sense (actively considering) that does take -ing, distinct from its stative opinion sense ('I think it's true').", answer: "'Think' is unusual among near-stative verbs because it has two senses: an active one (actively considering something, which takes -ing) and a stative one (holding an opinion, which doesn't) — most other stative verbs like 'know' or 'want' have no such active alternative." },
      { slug: "en-a1-92-temporary-signal", cardType: "grammar", prompt: "Give two time signals each for present simple and present continuous.", shortAnswer: "Simple: always, usually. Continuous: right now, these days.", answer: "These signal words are a useful shortcut while still learning the tense distinction — 'always' and 'usually' point to a general habit (simple), while 'right now' and 'these days' point to something current or temporary (continuous)." },
    ],
  },
];
