// Deutsch cards. A1–B1 explanations are in Russian, examples in German.
// Sound laws are cited from the cheatsheet (grimm, second-shift).

export const deCards = [
  {
    slug: "de-a1-01-ich-ach",
    topic: "lang-de",
    kind: "technical",
    difficulty: "easy",
    domain: "de",
    cefrLevel: "A1",
    moduleId: "DE-A1-01",
    cardType: "pronunciation",
    prompt: "«ich» и «ach»: одна буква «ch», два звука. Как выбрать?",
    shortAnswer: "После a, o, u, au: **[x]** (как русское «х»). После остальных гласных и согласных: **[ç]** (мягкое «хь»).",
    answer: `| Перед ch | Звук | Примеры |
|---|---|---|
| a, o, u, au | [x], ach-Laut | ach, Buch, auch |
| e, i, ä, ö, ü, ei, eu, согласные | [ç], ich-Laut | ich, echt, Milch, leicht |

[ç] почти как русское «хь» в «хитрый», только без голоса и с языком у твёрдого нёба.

Ловушка: *-ig* на конце в стандартном произношении тоже [ç]: *wichtig* [ˈvɪçtɪç].`,
    phoneticsHint: "Скажите «хи-», остановитесь на «хь»: это [ç]. Не заменяйте его на «ш» (ich ≠ «иш»).",
    say: "ich, echt, Milch. Ach, das Buch auch.",
    tags: ["sounds"],
  },
  {
    slug: "de-a1-02-wasser",
    topic: "lang-de",
    kind: "technical",
    difficulty: "easy",
    domain: "de",
    cefrLevel: "A1",
    moduleId: "DE-A1-02",
    cardType: "etymology",
    prompt: "Почему английское «water» по-немецки «Wasser»? Угадайте «essen», «besser», «dass».",
    shortAnswer: "Второе передвижение согласных: **t после гласной → ss/ß**. essen = eat, besser = better, dass = that.",
    answer: `Английский сохранил германское **t**, верхненемецкий его сдвинул:

| EN | DE |
|---|---|
| water | Wasser |
| eat | essen |
| better | besser |
| street | Straße |
| white | weiß |

В начале слова и после согласного тот же **t** дал **z** [ts]: *ten → zehn*, *heart → Herz*.

Русский мост: *вода* того же индоевропейского корня, а испанское *agua* (из латинского *aqua*) родственником не является.`,
    etymologyBridge: {
      root: "PIE *wódr̥ → Proto-Germanic *watōr",
      ru: "вода (тот же корень)",
      en: "water",
      es_pt: "— (agua / água от латинского aqua, другой корень)",
      phoneticRule: "second consonant shift: t after a vowel → ss / ß",
    },
    say: "das Wasser, essen, besser, die Straße",
    tags: ["sound-laws", "cognates"],
  },
  {
    slug: "de-a1-02-apfel",
    topic: "lang-de",
    kind: "technical",
    difficulty: "easy",
    domain: "de",
    cefrLevel: "A1",
    moduleId: "DE-A1-02",
    cardType: "etymology",
    prompt: "«apple → Apfel», «pound → Pfund». Какое правило? Что тогда значит «Pfeffer»?",
    shortAnswer: "**p → pf** в начале слова, после согласного и в удвоении. Pfeffer = pepper.",
    answer: `Ещё одна часть второго передвижения согласных:

- начало слова: *pound → Pfund*, *pepper → Pfeffer*, *path → Pfad*;
- после согласного или в удвоении: *apple → Apfel*, *copper → Kupfer*;
- после гласной вместо pf получается **f / ff**: *ship → Schiff*, *sleep → schlafen*.

Русский мост: *яблоко* родственно *apple / Apfel*. Испанское *manzana* и португальское *maçã* к нему отношения не имеют.`,
    etymologyBridge: {
      root: "Proto-Germanic *aplaz",
      ru: "яблоко (родственное)",
      en: "apple",
      es_pt: "— (manzana / maçã, другой корень)",
      phoneticRule: "second consonant shift: p → pf at the start and after consonants, → f / ff after vowels",
    },
    phoneticsHint: "pf произносится одним движением: губы смыкаются для p и сразу раскрываются в f. Не «пэ-ф».",
    say: "der Apfel, das Pfund, der Pfeffer",
    tags: ["sound-laws", "cognates"],
  },
  {
    slug: "de-a1-02-bekommen",
    topic: "lang-de",
    kind: "technical",
    difficulty: "medium",
    domain: "de",
    cefrLevel: "A1",
    moduleId: "DE-A1-02",
    cardType: "false-friend",
    prompt: "«Ich bekomme einen Brief.» Что происходит? Почему не «I become a letter»?",
    shortAnswer: "**bekommen = получать.** «Становиться» по-немецки **werden**.",
    answer: `- DE **bekommen** = get, receive: *Ich bekomme einen Brief* — я получаю письмо.
- EN **become** = DE **werden**: *Ich werde müde* — я устаю.

Корень общий: древнеанглийское *becuman* значило «прийти, достаться». Немецкий сохранил «достаться (кому-то)» → «получить», английский ушёл к «стать».

Похожая пара: DE *Gift* = яд, а подарок — *Geschenk*.`,
    etymologyBridge: {
      root: "Proto-Germanic *bi- + *kwemaną (come)",
      en: "become (≠, means werden)",
      phoneticRule: "same root; meaning drifted in English",
    },
    say: "Ich bekomme einen Brief. Ich werde müde.",
    tags: ["false-friends"],
  },
];
