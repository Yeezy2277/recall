// Foundation Check (EN-A2-*): see a1.mjs's header comment.
export const a2 = [
  // ------------------------------------------------------------------ EN-A2-90
  {
    moduleId: "EN-A2-90",
    goal: "Produce the past-tense form of the most common irregular English verbs without hesitating mid-sentence.",
    body: `## Why this specific list matters

A handful of irregular verbs — *go, have, say, make, get, see, come,
take, know, think* and roughly thirty more — appear constantly in
everyday and professional speech. Hesitating on any of them mid-sentence
breaks fluency far more often than a rare word would, precisely because
they're so frequent.

## The patterns that do exist

Irregular doesn't always mean random — there are partial patterns worth
noticing, even though each verb still needs to be memorized individually:

| Pattern | Examples |
|---|---|
| Vowel change only | sing→sang, drink→drank, begin→began |
| No change at all | put→put, cut→cut, let→let |
| -ought/-aught | bring→brought, catch→caught, think→thought |
| -t ending (from -d) | send→sent, spend→spent, build→built |

## The highest-frequency 20, for quick reference

*go→went, have→had, say→said, make→made, get→got, see→saw, come→came,
take→took, know→knew, think→thought, find→found, give→gave, tell→told,
feel→felt, become→became, leave→left, put→put, mean→meant, keep→kept,
let→let.*

## Why fluency, not just accuracy, is the point here

A learner who knows the correct form but pauses for a second to recall
it ("I... uh... I go— I went there") disrupts the listener's attention
far more than a learner who confidently uses a slightly wrong but
quickly delivered form. The goal of this module is automatic recall, not
just passive recognition.`,
    traps: `- Regularizing an irregular verb under pressure ("I goed there", "I thinked about it") — this happens even to otherwise fluent speakers when reaching quickly for a less automatic verb.
- Pausing mid-sentence to recall a common irregular form — the goal is automatic recall for the highest-frequency verbs specifically, since hesitation on these disrupts fluency the most.
- Confusing similar-looking irregular pairs (lay/lie → laid/lay; the past of 'lie' meaning recline is 'lay', which is also the present of 'lay' meaning to put down) — these genuinely confuse native speakers too, but are worth flagging.
- Assuming a verb follows a pattern it doesn't ('bring' → 'brang' by false analogy with 'sing'→'sang') — the vowel-change pattern applies to some verbs, not all, and over-applying it creates a new error.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which is the correct past tense: A) 'I thinked about it for a while.' B) 'I thought about it for a while.'",
        reference: "B — 'think' is irregular; its past form is 'thought', not the regularized 'thinked'.",
        points: ["recognizing the correct irregular form over a regularized one"],
      },
      {
        kind: "transform",
        prompt: "Correct the regularized errors: 'I goed to the meeting and seed the new report.'",
        reference: "*I went to the meeting and saw the new report.*",
        points: ["corrects both 'goed' to 'went' and 'seed' to 'saw'"],
      },
      {
        kind: "produce",
        prompt: "Write two sentences about yesterday, each using a different irregular past verb from the high-frequency list.",
        reference: "For example: *I took the early train and found a seat near the window.*",
        points: ["uses at least two different irregular past forms correctly"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, using irregular past forms correctly: «Я нашёл отчёт, прочитал его и сказал команде о результатах.»",
        reference: "*I found the report, read it, and told the team about the results.*",
        points: ["found, read, and told all correctly used as irregular past forms"],
      },
      {
        kind: "speak",
        prompt: "In 20-30 seconds, describe what you did yesterday, using at least four different irregular past-tense verbs, without pausing to search for any of them.",
        reference: "For example: *Yesterday I went to work early, saw a colleague I hadn't met before, took on a new task, and left a bit later than usual because of it.*",
        points: ["uses at least four irregular past verbs correctly and fluently", "no regularized errors"],
      },
    ],
    cards: [
      { slug: "en-a2-90-high-frequency-20", cardType: "grammar", prompt: "Give the past tense of: go, have, say, make, get.", shortAnswer: "Went, had, said, made, got.", answer: "These five are among the most frequent irregular verbs in English; automatic, hesitation-free recall of their past forms matters more for fluency than rarer, regular vocabulary, simply because of how often they come up in everyday speech." },
      { slug: "en-a2-90-regularizing-error", cardType: "grammar", prompt: "What's the error of 'regularizing' an irregular verb, and give an example?", shortAnswer: "Applying the regular -ed ending to an irregular verb — 'goed' instead of 'went'.", answer: "This happens even to fluent speakers under pressure, reaching for a verb's past form quickly and defaulting to the regular pattern instead of the memorized irregular one — the fix is enough repeated practice that the irregular form becomes the automatic choice." },
      { slug: "en-a2-90-vowel-change-pattern", cardType: "grammar", prompt: "What partial pattern exists in some irregular verbs, and why is it risky to over-apply?", shortAnswer: "Vowel change only (sing→sang, begin→began) — but not every verb follows it (bring is NOT 'brang').", answer: "Some irregular verbs share a vowel-change pattern, which can help with memorization, but assuming every similar-looking verb follows the same pattern creates new errors — each verb's actual form still needs individual confirmation." },
      { slug: "en-a2-90-fluency-goal", cardType: "grammar", prompt: "Why does this module focus on automatic recall rather than just recognizing the correct form when you see it?", shortAnswer: "A hesitation-free wrong form often disrupts fluency less than a correct form recalled with a long pause.", answer: "For the highest-frequency verbs specifically, the pause itself — not just the eventual accuracy — is what breaks the listener's sense of fluency, so the practical goal is making these forms automatic, not just passively recognizable." },
    ],
  },

  // ------------------------------------------------------------------ EN-A2-91
  {
    moduleId: "EN-A2-91",
    goal: "Compare two or more things correctly using comparatives and superlatives, including the irregular forms.",
    body: `## The regular patterns

- **Short adjectives** (1 syllable, or 2 ending in -y): add *-er* / *-est*.
  *fast → faster → fastest*, *happy → happier → happiest*.
- **Longer adjectives**: use *more* / *most*.
  *interesting → more interesting → most interesting*.

## The irregular forms worth memorizing explicitly

| Adjective | Comparative | Superlative |
|---|---|---|
| good | better | best |
| bad | worse | worst |
| far | further/farther | furthest/farthest |
| little (amount) | less | least |
| many/much | more | most |

*"gooder"* and *"bestest"* are errors that even otherwise strong
speakers occasionally slip into, usually under time pressure — these
forms don't follow the regular pattern at all.

## Than and the: the two connectors that make comparison work

- **than** connects a comparative to what it's being compared against:
  *"This option is better than that one."* Forgetting *than* ("This
  option is better that one") is a common slip.
- **the** is required before a superlative: *"This is the best option,"*
  not *"This is best option"* — Russian has no article, which is exactly
  why *the* gets dropped here.

## Comparing equally, and comparing by degree

- Equal comparison: *as...as* — *"This is as fast as that one."*
- Comparing by a specific margin: *"This is far better than that,"*
  *"slightly faster," "considerably more expensive."*`,
    traps: `- Using the regular -er/-est pattern on an irregular adjective ("gooder", "bestest", "farer") — good/bad/far don't follow the regular comparative pattern at all.
- Forgetting 'than' after a comparative ("This is better that one") — the comparative word alone isn't enough; 'than' is required to introduce what it's being compared against.
- Dropping 'the' before a superlative ("This is best option") — English requires the article here, unlike Russian, which has no articles at all.
- Mixing -er/-est with more/most on the same adjective ("more faster", "most biggest") — pick one pattern per adjective, never both together.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which is correct: A) 'This solution is gooder than the last one.' B) 'This solution is better than the last one.'",
        reference: "B — 'good' is irregular; its comparative is 'better', never the regular 'gooder'.",
        points: ["recognizing the irregular comparative form of 'good'"],
      },
      {
        kind: "transform",
        prompt: "Fix the errors: 'This option is best, and it's more faster than that one.'",
        reference: "*This option is the best, and it's faster than that one.*",
        points: ["adds 'the' before the superlative", "removes the doubled comparative (more faster → faster)"],
      },
      {
        kind: "produce",
        prompt: "Write one sentence comparing two work tools or approaches, using 'than', and one sentence naming the best of three options, using 'the' + superlative.",
        reference: "For example: *This approach is faster than the old one. Of the three options, this is the most reliable.*",
        points: ["correctly uses 'than' in the comparative sentence", "correctly uses 'the' before the superlative"],
      },
      {
        kind: "translate",
        prompt: "Translate into English: «Этот вариант лучше, чем предыдущий, но третий вариант — самый лучший из всех.»",
        reference: "*This option is better than the previous one, but the third option is the best of all.*",
        points: ["uses 'better than' correctly", "uses 'the best' with the article, not just 'best'"],
      },
      {
        kind: "speak",
        prompt: "In 20-30 seconds, compare three things you use regularly (tools, apps, approaches), using at least one comparative with 'than' and one superlative with 'the'.",
        reference: "For example: *Of the three note-taking apps I've tried, this one is by far the most reliable. It's also considerably faster than the one I used before, though the interface is a bit less polished than the most expensive option.*",
        points: ["uses at least one comparative correctly with 'than'", "uses at least one superlative correctly with 'the'"],
      },
    ],
    cards: [
      { slug: "en-a2-91-irregular-comparatives", cardType: "grammar", prompt: "Give the comparative and superlative of 'good' and 'bad'.", shortAnswer: "Good → better → best. Bad → worse → worst.", answer: "These are among the most frequent adjectives in English, and their comparative forms are irregular — 'gooder' and 'bestest' are errors even fluent speakers occasionally slip into under time pressure, since the regular -er/-est pattern doesn't apply here at all." },
      { slug: "en-a2-91-than-required", cardType: "grammar", prompt: "Why does 'This is better that one' need fixing, and how?", shortAnswer: "A comparative needs 'than' to introduce the comparison — 'This is better than that one.'", answer: "The comparative word alone (better, faster, more expensive) doesn't state what it's being compared against — 'than' is the required connector, and dropping it is a common slip, especially since Russian comparative structures don't need an equivalent word in the same position." },
      { slug: "en-a2-91-the-superlative", cardType: "grammar", prompt: "Why does English need 'the' before a superlative ('the best', not just 'best')?", shortAnswer: "English requires an article before a superlative; Russian has no articles, which is why this one gets dropped.", answer: "'Best option' without 'the' is simply ungrammatical in standard English — the superlative always needs the definite article, a rule that has no equivalent to transfer from Russian, since Russian doesn't use articles at all." },
      { slug: "en-a2-91-no-double-comparative", cardType: "grammar", prompt: "Why is 'more faster' wrong?", shortAnswer: "It doubles the comparative — pick either -er (faster) or more (more rapid), never both on the same adjective.", answer: "Short adjectives like 'fast' already form their comparative with -er ('faster'); adding 'more' on top doubles the comparative marking, which is redundant and ungrammatical — only longer adjectives use 'more' instead of -er, never both together." },
    ],
  },

  // ------------------------------------------------------------------ EN-A2-92
  {
    moduleId: "EN-A2-92",
    goal: "Express basic ability, obligation and advice correctly with can/could, must/have to and should, before B2's finer distinctions.",
    body: `## The three basic jobs these modals do

- **Ability**: *can / could* — *"I can speak French." / "I could swim
  when I was five."* (could = past ability)
- **Obligation**: *must / have to* — *"You must submit this by Friday."*
  / *"I have to leave early today."*
- **Advice**: *should* — *"You should check that before sending it."*

## Must vs. have to: a distinction worth noticing even at this level

Both express obligation, but *must* often signals the speaker's own
authority or strong personal feeling (a rule you're imposing or strongly
believe in), while *have to* more often signals an external obligation
(a rule imposed by someone or something else).

*"I must finish this today"* (my own determination) vs. *"I have to
finish this today"* (the deadline isn't mine, it's imposed).

In everyday speech, this distinction is often blurred and both are used
somewhat interchangeably — but noticing it helps avoid an odd-sounding
*must* where *have to* fits the situation better (and vice versa).

## Negative obligation: a trap worth flagging early

*"must not"* (mustn't) means **forbidden** — *"You mustn't share this
password."*
*"don't have to"* means **not required, but allowed** — *"You don't have
to come to this meeting."*

These are opposite meanings, and confusing them (saying *mustn't* when
you mean *don't have to*) completely reverses what you're communicating.

## Should: advice, not obligation

*Should* is weaker than *must/have to* — it's a recommendation, not a
requirement. *"You should back up your files"* (a good idea) is much
softer than *"You must back up your files"* (a strict requirement).`,
    traps: `- Confusing 'mustn't' (forbidden) with 'don't have to' (not required, but allowed) — these are opposite meanings, and mixing them up reverses the intended message entirely.
- Using 'must' for every obligation, including mild, externally-imposed ones where 'have to' fits the situation better (and vice versa) — the distinction isn't always strict, but an odd-feeling must/have to choice is worth noticing.
- Treating 'should' as equal in strength to 'must' — should is advice/recommendation, noticeably weaker than the obligation expressed by must or have to.
- Using 'could' for present ability instead of 'can' ("I could speak English" meaning right now) — 'could' for ability specifically refers to the past, or to a hypothetical/conditional ability, not present ability.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Which correctly expresses 'this meeting is optional for you': A) 'You mustn't come to this meeting.' B) 'You don't have to come to this meeting.'",
        reference: "B — 'don't have to' means not required but allowed; 'mustn't' means forbidden, which would wrongly say the meeting is off-limits.",
        points: ["correctly distinguishing 'don't have to' (optional) from 'mustn't' (forbidden)"],
      },
      {
        kind: "transform",
        prompt: "Fix the reversed meaning: the speaker means the document is optional reading, but says 'You mustn't read this document.'",
        reference: "*You don't have to read this document.*",
        points: ["correctly replaces 'mustn't' with 'don't have to' to express optional, not forbidden"],
      },
      {
        kind: "produce",
        prompt: "Write one sentence giving advice (should) and one sentence stating a strict obligation (must or have to) about a work task.",
        reference: "For example: *You should review the report before sending it. You have to submit it by 5pm today.*",
        points: ["correctly uses 'should' for advice, weaker than the obligation sentence", "correctly uses must/have to for a genuine requirement"],
      },
      {
        kind: "translate",
        prompt: "Translate into English, choosing correctly between must/have to and should: «Тебе не обязательно приходить, но я бы советовал зарегистрироваться заранее.»",
        reference: "*You don't have to come, but I'd advise registering in advance.* (or: *you should register in advance*)",
        points: ["correctly uses 'don't have to' for the optional part", "uses 'should' or equivalent advice language for the recommendation"],
      },
      {
        kind: "speak",
        prompt: "In 20-30 seconds, explain a simple workplace rule using 'must' or 'have to' for a strict requirement, 'mustn't' for something forbidden, and 'should' for a recommendation, clearly keeping them distinct.",
        reference: "For example: *You have to badge in before 9am. You mustn't leave the building without checking out first — that's a strict security rule. You should also let your manager know if you'll be late, though that's more of a courtesy than a hard rule.*",
        points: ["clearly distinguishes a strict requirement, a forbidden action, and a softer recommendation"],
      },
    ],
    cards: [
      { slug: "en-a2-92-mustnt-vs-dont-have-to", cardType: "grammar", prompt: "What's the difference between 'mustn't' and 'don't have to'?", shortAnswer: "Mustn't = forbidden. Don't have to = not required, but allowed.", answer: "These look similar but mean opposite things — confusing them reverses the message entirely, telling someone something is forbidden when you meant it was simply optional, or vice versa, which is why this pair is worth flagging explicitly rather than assuming it's intuitive." },
      { slug: "en-a2-92-must-vs-have-to", cardType: "grammar", prompt: "What's the subtle distinction between 'must' and 'have to' for obligation?", shortAnswer: "Must often signals the speaker's own authority/strong feeling; have to often signals an externally imposed obligation.", answer: "'I must finish this today' suggests the speaker's own determination, while 'I have to finish this today' suggests an external deadline — the distinction is often blurred in everyday speech, but noticing it helps the choice feel more natural in context." },
      { slug: "en-a2-92-should-weaker", cardType: "grammar", prompt: "How does 'should' differ in strength from 'must' or 'have to'?", shortAnswer: "Should expresses advice/recommendation; must/have to express an actual requirement.", answer: "'You should back up your files' is a suggestion the listener can reasonably ignore; 'you must back up your files' presents it as non-negotiable — mixing up the two misrepresents how strongly something is actually required." },
      { slug: "en-a2-92-could-ability", cardType: "grammar", prompt: "Why doesn't 'could' express present ability the way 'can' does?", shortAnswer: "'Could' refers to past ability or a hypothetical one — present ability uses 'can'.", answer: "'I could speak English' describes an ability in the past (or a conditional/hypothetical one), not a current ability — using 'could' to mean 'I am currently able to' is a common but incorrect substitution for 'can'." },
    ],
  },
];
