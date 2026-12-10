// Français cards. A1–B1 explanations are in Russian (the module rule), the
// examples always in French. Every etymology here is inherited or borrowed as
// stated; reconstructed forms carry *.

export const frCards = [
  {
    slug: "fr-a1-01-nasal-vowels",
    topic: "lang-fr",
    kind: "technical",
    difficulty: "easy",
    domain: "fr",
    cefrLevel: "A1",
    moduleId: "FR-A1-01",
    cardType: "pronunciation",
    prompt: "Как читаются «bon», «vin», «blanc»? Где ловушка для русского уха?",
    shortAnswer: "Это носовые гласные [bɔ̃], [vɛ̃], [blɑ̃]: **n не произносится**, гласный идёт в нос.",
    answer: `Буква **n** (или **m**) после гласной в конце слога не звучит как согласный: она только делает гласный носовым.

| Пишется | Звук | Пример |
|---|---|---|
| on / om | [ɔ̃] | bon, nom |
| in / ain / ein | [ɛ̃] | vin, pain, plein |
| an / en | [ɑ̃] | blanc, enfant |

Мост: португальский уже знает носовые гласные (*bom*, *pão*), это тот же механизм.

Ловушка: если за **n** идёт гласная, носового нет: *bonne* [bɔn], *une* [yn].`,
    phoneticsHint: "Скажите «бо», не смыкая язык для «н», и пустите воздух через нос. В bonne [bɔn] n снова настоящий.",
    say: "bon, vin, blanc. Une bonne idée.",
    tags: ["sounds"],
  },
  {
    slug: "fr-a1-02-nation",
    topic: "lang-fr",
    kind: "technical",
    difficulty: "easy",
    domain: "fr",
    cefrLevel: "A1",
    moduleId: "FR-A1-02",
    cardType: "etymology",
    prompt: "Какой французский суффикс соответствует испанскому «-ción» и португальскому «-ção»? Пример.",
    shortAnswer: "**-tion**: nación / nação → **la nation**. Все такие слова женского рода.",
    answer: `Латинское *-tio, -tionem* дало:

- ES **-ción**, PT **-ção**, FR и EN **-tion**.
- Род во французском всегда женский: *la nation, la solution, la communication*.
- Произношение: [sjɔ̃], на конце носовой гласный, ударение на последнем слоге.

Сотни слов открываются сразу: *information, situation, question* ([kɛstjɔ̃], здесь t после s читается как [t]).`,
    etymologyBridge: {
      root: "Latin natio, nationem (from nasci, to be born)",
      ru: "нация (заимствование)",
      en: "nation",
      es_pt: "nación / nação",
      phoneticRule: "Latin -tionem → FR -tion [sjɔ̃]; ES -ción, PT -ção",
    },
    phoneticsHint: "-tion читается [sjɔ̃]: «сьо» в нос, без «н».",
    say: "la nation, la solution, la question",
    tags: ["suffixes", "cognates"],
  },
  {
    slug: "fr-a1-02-liberte",
    topic: "lang-fr",
    kind: "technical",
    difficulty: "easy",
    domain: "fr",
    cefrLevel: "A1",
    moduleId: "FR-A1-02",
    cardType: "etymology",
    prompt: "«libertad / liberdade» → по-французски? Какое правило за этим стоит?",
    shortAnswer: "**la liberté**: ES *-dad* / PT *-dade* → FR **-té**, EN *-ty*.",
    answer: `Латинское *-tas, -tatem* потеряло во французском конечные слоги:

| Latin | ES | PT | FR | EN |
|---|---|---|---|---|
| libertatem | libertad | liberdade | liberté | liberty |
| civitatem | ciudad | cidade | cité | city |
| qualitatem | calidad | qualidade | qualité | quality |

Род женский: *la qualité*. Ударение на **-té**.`,
    etymologyBridge: {
      root: "Latin libertas, libertatem",
      ru: "либерал (через франц.)",
      en: "liberty",
      es_pt: "libertad / liberdade",
      phoneticRule: "Latin -tatem → ES -dad, PT -dade, FR -té, EN -ty",
    },
    say: "la liberté, la qualité, la cité",
    tags: ["suffixes", "cognates"],
  },
  {
    slug: "fr-a1-02-actuellement",
    topic: "lang-fr",
    kind: "technical",
    difficulty: "medium",
    domain: "fr",
    cefrLevel: "A1",
    moduleId: "FR-A1-02",
    cardType: "false-friend",
    prompt: "Что значит «actuellement»? Почему английский здесь подводит, а испанский нет?",
    shortAnswer: "**сейчас, в настоящее время**, как ES *actualmente*. Не «actually» (= *en fait*).",
    answer: `- FR **actuellement** = currently, ES/PT *actualmente / atualmente*: здесь мост через испанский верный.
- EN **actually** = на самом деле, по-французски **en fait**.

Почему: латинское *actualis* («деятельный, текущий») в романских языках осталось «текущим», а в английском сдвинулось к «фактическому».

> Je travaille **actuellement** à distance. — I'm **currently** working remotely.
> **En fait**, c'est plus simple. — **Actually**, it's simpler.`,
    etymologyBridge: {
      root: "Late Latin actualis",
      en: "actually (≠, means en fait)",
      es_pt: "actualmente / atualmente (=)",
      phoneticRule: "same root, meaning shifted in English only",
    },
    say: "Actuellement, je travaille. En fait, c'est simple.",
    tags: ["false-friends"],
  },
];
