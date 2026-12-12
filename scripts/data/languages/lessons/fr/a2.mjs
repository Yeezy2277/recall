// FR A2 lessons (DELF A2), in syllabus order. Format and rules: CLAUDE.md,
// "Writing a lesson". Explanations in Russian through B1, examples in French.

export const a2 = [
  // ------------------------------------------------------------------ FR-A2-09
  {
    moduleId: "FR-A2-09",
    videos: [
      { id: "53Zl79_stIE", title: "When the PAST PARTICIPLE agrees - PASSÉ COMPOSÉ with AVOIR // French conjugation course // Lesson 23", channel: "The perfect French with Dylane" },
      { id: "R7CMGVsanu8", title: "Être or Avoir in the Passé Composé in French... French PAST TENSE explained!", channel: "Learn French With Alexa" },
      { id: "97VoMBmaDYk", title: "Être & Avoir in the Passé Composé? | French Conjugation Lesson", channel: "The perfect French with Dylane" },
    ],
    goal: "Рассказать о прошлом событии, правильно выбрав avoir или être и согласовав причастие.",
    body: `## Passé composé: avoir + причастие (большинство глаголов)

*J'ai mangé. Tu as fini. Il a pris le train.* Причастие **не согласуется** с подлежащим при avoir — согласуется только с прямым дополнением, поставленным перед глаголом (тонкость для более высокого уровня).

## Глаголы движения/изменения состояния: être + причастие

Небольшая, но частая группа (DR & MRS VANDERTRAMP: devenir, revenir, monter, rester, sortir, venir, aller, naître, descendre, entrer, rentrer, tomber, retourner, arriver, mourir, partir) спрягается с **être**, и причастие **согласуется** с подлежащим в роде/числе:

*Elle est allée au marché. Ils sont partis tôt. Je suis né(e) à Paris.*

Это похоже на итальянский/немецкий выбор auxiliaries, но не на испанский/португальский, где все перфектные формы идут через haber/ter.

## Слова урока

| Слово | Значение |
|---|---|
| j'ai mangé, j'ai fini | я поел, я закончил |
| elle est allée, ils sont partis | она пошла, они уехали |
| je suis né(e) | я родился/родилась |`,
    traps: `- **être-глаголы согласуют причастие с подлежащим**: *elle est allée* (ж.р.), *ils sont partis* (мн.ч.) — не забывайте -e/-s.
- **avoir-причастие не согласуется с подлежащим** (только с дополнением перед глаголом, тема для позже) — *elle a mangé*, не *elle a mangée*.
- **список être-глаголов нужно просто выучить** — он не выводится по смыслу полностью интуитивно (например, *rester* «оставаться» входит в группу, хотя не кажется движением).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите вспомогательный глагол: *manger, aller, finir, partir, prendre, venir*.",
        reference: "avoir: manger, finir, prendre. être: aller, partir, venir.",
        points: ["правильное распределение глаголов по вспомогательному"],
      },
      {
        kind: "transform",
        prompt: "Согласуйте причастие: *Elle est (allé) au marché. Ils sont (parti) tôt.*",
        reference: "*Elle est allée au marché. Ils sont partis tôt.*",
        points: ["allée (ж.р.)", "partis (мн.ч.)"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы о прошедшем дне: одну с avoir, одну с être (ж.р.), одну с être (мн.ч.).",
        reference: "Например: *J'ai mangé au restaurant. Ma sœur est allée au cinéma. Mes amis sont partis en vacances.*",
        points: ["правильный выбор вспомогательного глагола и согласование"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я поел. Она пошла на рынок. Они уехали рано.»",
        reference: "*J'ai mangé. Elle est allée au marché. Ils sont partis tôt.*",
        points: ["j'ai mangé", "elle est allée", "ils sont partis"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите о вчерашнем дне, используя хотя бы один avoir- и один être-глагол.",
        reference: "Например: *Hier, j'ai travaillé toute la journée, puis je suis allé(e) au cinéma avec des amis.*",
        points: ["правильное согласование причастия с être"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-09-etre-agreement",
        cardType: "grammar",
        prompt: "Как согласуется причастие с être в passé composé?",
        shortAnswer: "По роду и числу с подлежащим: *elle est allée, ils sont partis.*",
        answer: "В отличие от avoir-причастий, которые не согласуются с подлежащим напрямую.",
        say: "Elle est allée au marché. Ils sont partis.",
        tags: ["passe-compose"],
      },
      {
        slug: "fr-a2-09-vandertramp",
        cardType: "grammar",
        prompt: "Какая группа глаголов спрягается с être, а не avoir?",
        shortAnswer: "Глаголы движения/изменения состояния (aller, venir, partir, arriver, naître, mourir и др. — DR & MRS VANDERTRAMP).",
        answer: "Этот список нужно выучить — он не полностью интуитивен (например, rester в нём).",
        say: "Je suis né(e) à Paris. Il est resté chez lui.",
        tags: ["passe-compose"],
      },
      {
        slug: "fr-a2-09-avoir-no-agreement",
        cardType: "grammar",
        prompt: "Согласуется ли avoir-причастие с подлежащим?",
        shortAnswer: "Нет: *elle a mangé*, не *elle a mangée.*",
        answer: "Согласование с прямым дополнением перед глаголом — отдельная, более сложная тема для позже.",
        say: "Elle a mangé. Il a fini.",
        tags: ["passe-compose"],
      },
      {
        slug: "fr-a2-09-vs-spanish",
        cardType: "false-friend",
        prompt: "Чем выбор auxiliaries во французском отличается от испанского/португальского?",
        shortAnswer: "Французский выбирает между avoir и être по глаголу; испанский/португальский используют только haber/ter для всех перфектных форм.",
        answer: "Это систематическое грамматическое отличие, которое легко забыть по привычке из испанского.",
        say: "Elle est allée. (ES: Ella ha ido — только haber)",
        tags: ["passe-compose", "false-friend"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-55
  {
    moduleId: "FR-A2-55",
    videos: [
      { id: "1y9azfgCEsw", title: "Agreement of Reflexive Verbs | The Weird French Rule that you Should Know 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "mo4MHIQan1s", title: "French reflexive verbs | How to conjugate them in Passé Composé | French grammar", channel: "The perfect French with Dylane" },
      { id: "omfE-kwxYyc", title: "Verbes Pronominaux 2", channel: "Français avec Pierre" },
    ],
    goal: "Спрягать возвратные глаголы в passé composé и рассказать о дне, который пошёл не так.",
    body: `## Возвратные глаголы в прошедшем: всегда être

Все местоименные (возвратные) глаголы спрягаются с **être**, и причастие согласуется с подлежащим так же, как у être-глаголов движения:

*Je me suis levé(e) à 7h. Elle s'est habillée rapidement. Ils se sont disputés.*

## Структура: местоимение + être + причастие

| | se lever |
|---|---|
| je | me suis levé(e) |
| tu | t'es levé(e) |
| il/elle | s'est levé(e) |
| nous | nous sommes levé(e)s |
| ils/elles | se sont levé(e)s |

## Рассказ о плохом дне

*Je me suis réveillé(e) en retard. Je me suis dépêché(e), mais j'ai raté le bus. Je me suis énervé(e).* («Я проснулся с опозданием. Поторопился, но пропустил автобус. Разозлился.»)

## Слова урока

| Слово | Значение |
|---|---|
| se lever, s'habiller | вставать, одеваться |
| se dépêcher, se disputer | торопиться, ссориться |
| rater, en retard | пропустить, опоздавший |`,
    traps: `- **все возвратные глаголы в прошедшем идут через être**, без исключений, независимо от того, движение это или нет.
- **причастие согласуется с подлежащим**, как и у других être-глаголов: *elle s'est levée*, *ils se sont levés*.
- **местоимение (me/te/se) ставится перед être**, не после: *je me suis levé(e)*, не *je suis me levé(e)*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите подлежащее и согласование: *Elle s'est levée tôt. Ils se sont disputés.*",
        reference: "elle (ж.р., ед.ч.) — levée. ils (мн.ч.) — disputés.",
        points: ["правильное согласование причастия в возвратных глаголах"],
      },
      {
        kind: "transform",
        prompt: "Поставьте в passé composé: *Je (se réveiller) en retard. Nous (se dépêcher).*",
        reference: "*Je me suis réveillé(e) en retard. Nous nous sommes dépêché(e)s.*",
        points: ["правильная форма с être и согласование"],
      },
      {
        kind: "produce",
        prompt: "Расскажите о плохом утре, используя три возвратных глагола в passé composé.",
        reference: "Например: *Je me suis réveillé(e) en retard, je me suis dépêché(e), et je me suis énervé(e) dans le métro.*",
        points: ["правильное спряжение и согласование трёх возвратных глаголов"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я встал рано. Она быстро оделась. Они поссорились.»",
        reference: "*Je me suis levé(e) tôt. Elle s'est habillée rapidement. Ils se sont disputés.*",
        points: ["me suis levé(e)", "s'est habillée", "se sont disputés"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите о дне, который пошёл не так, используя хотя бы два возвратных глагола.",
        reference: "Например: *Ce matin, je me suis réveillé(e) en retard et je me suis dépêché(e) pour ne pas rater le bus.*",
        points: ["правильное использование возвратных глаголов в прошедшем"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-55-reflexive-etre",
        cardType: "grammar",
        prompt: "С каким вспомогательным глаголом спрягаются возвратные глаголы в прошедшем?",
        shortAnswer: "Всегда с être: *je me suis levé(e).*",
        answer: "Это правило без исключений, независимо от значения глагола.",
        say: "Je me suis levé(e) à 7h.",
        tags: ["reflexive-past"],
      },
      {
        slug: "fr-a2-55-agreement",
        cardType: "grammar",
        prompt: "Как согласуется причастие у возвратных глаголов?",
        shortAnswer: "С подлежащим по роду/числу: *elle s'est levée, ils se sont disputés.*",
        answer: "Тот же принцип, что у être-глаголов движения.",
        say: "Elle s'est levée tôt. Ils se sont disputés.",
        tags: ["reflexive-past"],
      },
      {
        slug: "fr-a2-55-pronoun-position",
        cardType: "grammar",
        prompt: "Где стоит местоимение (me/te/se) в возвратном passé composé?",
        shortAnswer: "Перед être: *je me suis levé(e)*, не после.",
        answer: "Это структурный порядок, который нужно запомнить: местоимение + être + причастие.",
        say: "Je me suis dépêché(e).",
        tags: ["reflexive-past"],
      },
      {
        slug: "fr-a2-55-bad-day",
        cardType: "grammar",
        prompt: "Как рассказать, что день пошёл не так, используя se réveiller, se dépêcher, rater?",
        shortAnswer: "*Je me suis réveillé(e) en retard, je me suis dépêché(e), mais j'ai raté le bus.*",
        answer: "rater — обычный avoir-глагол, не возвратный, поэтому согласование с être здесь не нужно.",
        say: "J'ai raté le bus ce matin.",
        tags: ["reflexive-past"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-10
  {
    moduleId: "FR-A2-10",
    videos: [
      { id: "aYuww8THJTQ", title: "Passé-composé ou imparfait? Faire la différence entre ces deux temps du passé. Niveau A2 de FLE", channel: "La prof Elisabeth" },
      { id: "AN-klPEr1Jo", title: "L’imparfait vs. Passe Compose for Spoken French", channel: "Comme une Française" },
      { id: "gkXIrcyYs1w", title: "Imparfait vs Passé composé in French - What are the differences ?", channel: "The perfect French with Dylane" },
    ],
    goal: "Выбрать между imparfait и passé composé, рассказывая историю из прошлого.",
    body: `## Два прошедших времени, разная функция

**Passé composé** — законченное событие: *Je suis allé(e) au cinéma.* **Imparfait** — фон, привычка, описание: *Il faisait beau. J'allais souvent au cinéma quand j'étais jeune.*

| | passé composé | imparfait |
|---|---|---|
| parler | j'ai parlé | je parlais |
| être | j'ai été | j'étais |
| avoir | j'ai eu | j'avais |

## Типичная структура рассказа

Imparfait задаёт сцену, passé composé называет событие на этом фоне: *Il faisait beau et les gens se promenaient dans le parc. Soudain, il a commencé à pleuvoir.* («Было хорошо, люди гуляли в парке. Внезапно начался дождь.»)

Эта логика совпадает с испанским imperfecto/pretérito.

## Слова урока

| Слово | Значение |
|---|---|
| hier, l'année dernière | вчера, в прошлом году |
| tout à coup, soudain | внезапно |
| quand j'étais jeune | когда я был молодым |`,
    traps: `- **imparfait для фона и привычки, passé composé для разового события** — выбирайте по функции, не по длительности.
- **être в imparfait (j'étais) для описаний в прошлом**: *Il était fatigué* — состояние, не событие.
- **passé composé с soudain/tout à coup**: эти маркеры сигнализируют о событии, прерывающем фон.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите время и функцию: *Il faisait beau. Soudain, il a commencé à pleuvoir.*",
        reference: "Imparfait (faisait) — фон. Passé composé (a commencé) — событие.",
        points: ["распознавание фона и события по времени"],
      },
      {
        kind: "transform",
        prompt: "Поставьте в правильное время: *Quand j'(être) jeune, j'(aller) souvent à la plage. Un jour, je (rencontrer) mon meilleur ami.*",
        reference: "*Quand j'étais jeune, j'allais souvent à la plage. Un jour, j'ai rencontré mon meilleur ami.*",
        points: ["étais, allais — imparfait для фона", "ai rencontré — passé composé для события"],
      },
      {
        kind: "produce",
        prompt: "Напишите три предложения о детстве: привычку (imparfait) и разовое событие (passé composé).",
        reference: "Например: *Je jouais dans le jardin tous les jours. Un jour, j'ai cassé la fenêtre.*",
        points: ["правильное распределение времён по функции"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Было хорошо. Внезапно начался дождь. Я был молод.»",
        reference: "*Il faisait beau. Tout à coup, il a commencé à pleuvoir. J'étais jeune.*",
        points: ["faisait, étais — imparfait", "a commencé — passé composé"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите короткую историю, используя оба времени.",
        reference: "Например: *Il faisait beau ce jour-là. Nous nous promenions dans le parc quand nous avons vu un ami.*",
        points: ["imparfait для фона, passé composé для ключевого события"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-10-imparfait-vs-pc",
        cardType: "grammar",
        prompt: "Когда использовать imparfait, а когда passé composé?",
        shortAnswer: "imparfait — фон/привычка/описание. passé composé — законченное разовое событие.",
        answer: "Та же логика, что в испанском imperfecto/pretérito.",
        say: "Il faisait beau. Soudain, il a commencé à pleuvoir.",
        tags: ["past-tenses"],
      },
      {
        slug: "fr-a2-10-etre-imparfait",
        cardType: "grammar",
        prompt: "Почему для описания в прошлом («он был усталым») используется était, а не a été?",
        shortAnswer: "Описание состояния — функция imparfait, а не разовое событие.",
        answer: "*A été fatigué* звучало бы странно, если речь о длящемся состоянии, а не о разовом факте.",
        say: "Il était fatigué.",
        tags: ["past-tenses"],
      },
      {
        slug: "fr-a2-10-story-structure",
        cardType: "grammar",
        prompt: "Как imparfait и passé composé сочетаются в типичном рассказе?",
        shortAnswer: "Imparfait задаёт сцену, passé composé называет ключевое событие на этом фоне.",
        answer: "Эта структура работает почти одинаково в испанском и французском.",
        say: "Il faisait beau et les gens se promenaient. Soudain, il a commencé à pleuvoir.",
        tags: ["past-tenses"],
      },
      {
        slug: "fr-a2-10-markers",
        cardType: "grammar",
        prompt: "Какие слова часто сигнализируют о passé composé в рассказе?",
        shortAnswer: "soudain, tout à coup, un jour — маркеры разового события, прерывающего фон.",
        answer: "Эти маркеры помогают быстро определить, какое время нужно в контексте.",
        say: "Un jour, j'ai rencontré mon meilleur ami.",
        tags: ["past-tenses"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-53
  {
    moduleId: "FR-A2-53",
    videos: [
      { id: "H9BCEF2ZMWE", title: "When to use Depuis Pendant Pour // Prepositions of time in French // + QUIZ", channel: "The perfect French with Dylane" },
      { id: "ouMgBquhU3I", title: "French Prepositions of Time: Depuis, Pour, Pendant", channel: "Comme une Française" },
      { id: "FsrTcqek5A4", title: "French Prepositions Of Time - À Dans En Pendant Durant ... // French Grammar Course // Lesson 19 🇫🇷", channel: "The perfect French with Dylane" },
    ],
    goal: "Использовать depuis, il y a, pendant и en для разных временных отношений.",
    body: `## Четыре маркера времени, разные функции

| Маркер | Функция | Пример |
|---|---|---|
| **depuis** | с какого момента, длится до сейчас | *J'habite ici depuis 2020.* («Я живу здесь с 2020» — и сейчас тоже) |
| **il y a** | сколько времени назад (событие прошло) | *Je suis arrivé il y a deux ans.* («Приехал два года назад») |
| **pendant** | продолжительность, может быть в любом времени | *J'ai travaillé pendant trois heures.* |
| **en** | за какое время (выполнено) | *J'ai fini le projet en deux heures.* («Закончил за два часа») |

## Venir de + infinitif и être en train de

**venir de** + инфинитив — недавнее прошлое: *Je viens de manger.* («Я только что поел.»)
**être en train de** + инфинитив — действие в процессе сейчас: *Je suis en train de manger.* («Я сейчас ем.»)

## Слова урока

| Слово | Значение |
|---|---|
| depuis, il y a | с (какого момента), (столько) назад |
| pendant, en | в течение, за (время) |
| venir de, être en train de | только что, сейчас (в процессе) |`,
    traps: `- **depuis — для действия, длящегося до сейчас**, не для разового события в прошлом.
- **il y a — для события, которое закончилось**: *il y a deux ans* («два года назад»), не «в течение двух лет».
- **en — за какое время выполнено**, pendant — просто продолжительность, не привязанная к завершённости.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите функцию: *J'habite ici depuis 2020. Je suis arrivé il y a deux ans. J'ai fini en deux heures.*",
        reference: "depuis — длится до сейчас. il y a — сколько назад (закончилось). en — за какое время выполнено.",
        points: ["правильное определение функции каждого маркера"],
      },
      {
        kind: "transform",
        prompt: "Выберите маркер: *J'étudie le français ___ deux ans (и ещё учу). Il est parti ___ une heure (назад).*",
        reference: "*J'étudie le français depuis deux ans. Il est parti il y a une heure.*",
        points: ["depuis для длящегося действия", "il y a для прошедшего события"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы: с depuis, il y a и en.",
        reference: "Например: *J'habite à Paris depuis cinq ans. Je suis arrivé il y a trois jours. J'ai lu le livre en une semaine.*",
        points: ["правильное использование всех трёх маркеров"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я учу французский уже два года. Я только что поел. Я сейчас работаю.»",
        reference: "*J'apprends le français depuis deux ans. Je viens de manger. Je suis en train de travailler.*",
        points: ["depuis", "viens de", "être en train de"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите, сколько времени вы делаете что-то, используя depuis.",
        reference: "Например: *J'habite dans cette ville depuis trois ans et j'apprends le français depuis six mois.*",
        points: ["правильное использование depuis для длящегося действия"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-53-depuis",
        cardType: "grammar",
        prompt: "Для чего используется depuis?",
        shortAnswer: "Для действия, начавшегося в прошлом и длящегося до сейчас: *J'habite ici depuis 2020.*",
        answer: "В отличие от il y a, которое указывает на завершённое событие.",
        say: "J'habite ici depuis 2020.",
        tags: ["time-markers"],
      },
      {
        slug: "fr-a2-53-il-y-a",
        cardType: "grammar",
        prompt: "Для чего используется il y a?",
        shortAnswer: "Чтобы сказать, сколько времени назад произошло событие: *Je suis arrivé il y a deux ans.*",
        answer: "Событие с il y a обычно завершено, не длится до сейчас.",
        say: "Je suis arrivé il y a deux ans.",
        tags: ["time-markers"],
      },
      {
        slug: "fr-a2-53-en-vs-pendant",
        cardType: "grammar",
        prompt: "В чём разница между en и pendant?",
        shortAnswer: "en — за сколько времени что-то выполнено (*en deux heures*). pendant — просто продолжительность (*pendant deux heures*).",
        answer: "en подчёркивает завершённость в заданный срок, pendant — просто длительность.",
        say: "J'ai fini en deux heures. J'ai travaillé pendant deux heures.",
        tags: ["time-markers"],
      },
      {
        slug: "fr-a2-53-venir-de",
        cardType: "grammar",
        prompt: "Что означает venir de + инфинитив?",
        shortAnswer: "«Только что» — недавнее прошлое: *Je viens de manger.*",
        answer: "Эта конструкция не переводится буквально («приходить от»), это идиоматическая формула.",
        say: "Je viens de manger.",
        tags: ["time-markers"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-11
  {
    moduleId: "FR-A2-11",
    videos: [
      { id: "4h7qBm6-oAo", title: "The near future in French | Le futur proche | Learn French | French grammar", channel: "The perfect French with Dylane" },
      { id: "DvjDxL_PtFM", title: "FUTUR PROCHE en FRANÇAIS - A2 - Exercices de compréhension orale (dans la DESCRIPTION)", channel: "French with Clémence" },
      { id: "UlW3OHHkD5I", title: "The FUTUR PROCHE = going to in English // French conjugation course // Lesson 32", channel: "The perfect French with Dylane" },
    ],
    goal: "Говорить о планах, используя futur proche и futur simple, и понять латинское происхождение futur simple.",
    body: `## Futur proche: разговорное будущее

**aller** (в настоящем) + инфинитив: *Je vais partir. Nous allons voyager.* Это самое частое будущее в разговорной речи для близких планов.

## Futur simple: от латинского cantare habeo

Futur simple образуется от **инфинитива + сокращённые формы avoir**: *parler + ai → je parlerai.* Это не случайность — латинское «cantare habeo» («у меня есть [что] петь» → «я буду петь») со временем стянулось в одно слово, и окончания futur simple — это остатки спряжения avoir:

| | -ai (ai) | -as (as) | -a (a) | -ons (avons) | -ont (ont) |
|---|---|---|---|---|---|
| parler | parlerai | parleras | parlera | parlerons | parleront |

Испанский (*hablaré*) и португальский (*falarei*) прошли тот же путь из той же латинской конструкции — узнаваемое сходство окончаний не случайно.

## Когда какое будущее

**futur proche** — близкие, конкретные планы, разговорная речь. **futur simple** — более отдалённое будущее, письменная речь, обещания, предсказания.

## Слова урока

| Слово | Значение |
|---|---|
| je vais partir | я собираюсь уехать |
| je parlerai, j'irai | я буду говорить, я пойду |`,
    traps: `- **futur simple окончания — это стянутые формы avoir**: -ai, -as, -a, -ons, -ez, -ont — узнаваемы, если знать это происхождение.
- **futur proche для близких конкретных планов**, futur simple — для более общего/отдалённого будущего или обещаний.
- **неправильные основы futur simple** (être → se-, avoir → au-, aller → i-, faire → fe-) не выводятся из инфинитива напрямую.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите время: *Je vais partir demain. Je parlerai avec elle un jour.*",
        reference: "1) futur proche — близкий конкретный план. 2) futur simple — более общее/отдалённое будущее.",
        points: ["различие futur proche и futur simple по контексту"],
      },
      {
        kind: "transform",
        prompt: "Поставьте в futur simple: *Je (parler) avec lui. Nous (aller) à Paris.* (неправильная основа ir-)",
        reference: "*Je parlerai avec lui. Nous irons à Paris.*",
        points: ["parlerai (регулярно)", "irons (неправильная основа ir-)"],
      },
      {
        kind: "produce",
        prompt: "Напишите два плана на завтра (futur proche) и один обещание на будущее (futur simple).",
        reference: "Например: *Je vais appeler ma mère. Nous allons dîner ensemble. Un jour, je parlerai français couramment.*",
        points: ["правильное использование обеих форм будущего"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я собираюсь уехать завтра. Однажды я буду говорить по-французски свободно.»",
        reference: "*Je vais partir demain. Un jour, je parlerai français couramment.*",
        points: ["futur proche для близкого плана", "futur simple для отдалённого будущего"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите о планах на завтра (futur proche) и мечте на будущее (futur simple).",
        reference: "Например: *Demain, je vais travailler toute la journée. Un jour, j'irai vivre en France.*",
        points: ["правильное различие между близким и отдалённым будущим"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-11-futur-proche",
        cardType: "grammar",
        prompt: "Как образуется futur proche, и когда его использовать?",
        shortAnswer: "aller в настоящем + инфинитив. Для близких, конкретных планов: *Je vais partir.*",
        answer: "Самое частое будущее в разговорной французской речи.",
        say: "Je vais partir demain.",
        tags: ["future"],
      },
      {
        slug: "fr-a2-11-futur-simple-origin",
        cardType: "etymology",
        prompt: "Откуда взялись окончания futur simple (-ai, -as, -a, -ons, -ont)?",
        shortAnswer: "Из латинской конструкции «инфинитив + habeo» («cantare habeo» → «буду петь»), стянутой в одно слово; окончания — остатки спряжения avoir.",
        answer: "Испанский (hablaré) и португальский (falarei) прошли тот же путь из той же латинской конструкции.",
        say: "Je parlerai. (от parler + ai, как cantare habeo)",
        tags: ["future"],
      },
      {
        slug: "fr-a2-11-irregular-stems",
        cardType: "grammar",
        prompt: "Какие глаголы имеют неправильную основу в futur simple?",
        shortAnswer: "être → ser-, avoir → aur-, aller → ir-, faire → fer- — не выводятся напрямую из инфинитива.",
        answer: "Эти основы нужно запомнить отдельно, остальные окончания регулярны.",
        say: "Je serai, j'aurai, j'irai, je ferai.",
        tags: ["future"],
      },
      {
        slug: "fr-a2-11-choosing",
        cardType: "grammar",
        prompt: "Как выбрать между futur proche и futur simple?",
        shortAnswer: "futur proche — близкие конкретные планы, разговорная речь. futur simple — отдалённое будущее, обещания, письменная речь.",
        answer: "Оба верны для большинства контекстов, выбор часто зависит от регистра и дистанции во времени.",
        say: "Je vais partir demain. Un jour, je parlerai couramment.",
        tags: ["future"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-12
  {
    moduleId: "FR-A2-12",
    videos: [
      { id: "sB3aNrcSbVQ", title: "Je décris ma ville en français -  Niveau A2 de FLE - English subtitles available! 😍", channel: "La prof Elisabeth" },
      { id: "9dGgw5kcWDA", title: "Je décris ma chambre. Description adaptée au niveau A2 de FLE.", channel: "La prof Elisabeth" },
      { id: "2TEm_1U6Yag", title: "French Vocabulary: Pour décrire une personne :Parler du physique, Parler du caractère", channel: "Français Facile - Easy French" },
    ],
    goal: "Сравнивать и описывать людей и города, используя наречия на -ment.",
    body: `## Сравнение

| Тип | Конструкция | Пример |
|---|---|---|
| больше | **plus... que** | *Elle est plus grande que moi.* |
| меньше | **moins... que** | *C'est moins cher que ça.* |
| так же | **aussi... que** | *Il est aussi intelligent que elle.* |

Неправильные формы: **bon → meilleur** (не *plus bon*), **mauvais → pire/plus mauvais**.

## Наречия на -ment: от латинского mente

Французские наречия на **-ment** образуются от прилагательного (обычно женской формы) + -ment: *rapide → rapidement, lente → lentement, heureuse → heureusement.* Это восходит к латинскому **mente** («умом, способом»): аблатив от *mens* — буквально «быстрым способом» → «быстро». Испанское -mente и итальянское -mente прошли тот же путь.

*Elle parle rapidement. Il conduit lentement.*

## Слова урока

| Слово | Значение |
|---|---|
| plus... que, moins... que | больше... чем, меньше... чем |
| meilleur, pire | лучше, хуже |
| rapidement, heureusement | быстро, к счастью |`,
    traps: `- **meilleur, не plus bon** — неправильная форма сравнения, как и в испанском mejor.
- **наречие образуется от женской формы прилагательного**: *heureuse → heureusement*, не от мужской (*heureux*).
- **прилагательные на -ant/-ent меняют суффикс**: *patient → patiemment*, *courant → couramment* (не просто +ment).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите тип сравнения: *Elle est plus grande que moi. C'est moins cher. Il est aussi intelligent que elle.*",
        reference: "1) превосходство. 2) уступ. 3) равенство.",
        points: ["распознавание трёх типов сравнения"],
      },
      {
        kind: "transform",
        prompt: "Образуйте наречие: *rapide, heureuse, lente, courant* (внимание на -ant).",
        reference: "*rapidement, heureusement, lentement, couramment.*",
        points: ["couramment — особая форма от -ant"],
      },
      {
        kind: "produce",
        prompt: "Сравните два города, которые вы знаете, используя plus... que и один из вариантов превосходной степени.",
        reference: "Например: *Paris est plus grand que Lyon. C'est la ville la plus visitée de France.*",
        points: ["правильные конструкции сравнения"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Она умнее меня. Это лучше, чем то. Он говорит быстро.»",
        reference: "*Elle est plus intelligente que moi. C'est meilleur que ça. Il parle rapidement.*",
        points: ["plus... que", "meilleur", "rapidement"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и сравните двух людей, используя plus/moins/aussi... que и одно наречие на -ment.",
        reference: "Например: *Mon frère est plus grand que moi, mais je cours plus rapidement que lui.*",
        points: ["правильное сравнение и использование наречия"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-12-meilleur",
        cardType: "grammar",
        prompt: "Как сказать «лучше» по-французски, не используя plus bon?",
        shortAnswer: "*meilleur* — неправильная форма сравнения от bon.",
        answer: "Как и в испанском (bueno → mejor), эти базовые прилагательные имеют неправильную сравнительную форму.",
        say: "C'est meilleur que ça.",
        tags: ["comparatives"],
      },
      {
        slug: "fr-a2-12-ment-etymology",
        cardType: "etymology",
        prompt: "Откуда происходит французский суффикс -ment в наречиях?",
        shortAnswer: "От латинского *mente* (аблатив от mens, «умом/способом»): *rapide + mente → rapidement* («быстрым способом» → «быстро»).",
        answer: "Испанское и итальянское -mente прошли тот же путь из того же латинского корня.",
        say: "Elle parle rapidement.",
        tags: ["comparatives"],
      },
      {
        slug: "fr-a2-12-feminine-base",
        cardType: "grammar",
        prompt: "От какой формы прилагательного образуется наречие на -ment?",
        shortAnswer: "От женской формы: *heureuse → heureusement*, не от мужской heureux.",
        answer: "Это общее правило, хотя конечный звук часто совпадает для обоих родов у многих прилагательных.",
        say: "Heureusement, tout va bien.",
        tags: ["comparatives"],
      },
      {
        slug: "fr-a2-12-ant-ent-adverbs",
        cardType: "grammar",
        prompt: "Как образуются наречия от прилагательных на -ant/-ent?",
        shortAnswer: "Особый суффикс: -ant → -amment (*courant → couramment*), -ent → -emment (*patient → patiemment*).",
        answer: "Это исключение из общего правила +ment от женской формы.",
        say: "Je parle couramment français.",
        tags: ["comparatives"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-13
  {
    moduleId: "FR-A2-13",
    videos: [
      { id: "cSvC_aYvoAg", title: "LE, LUI, LES, LEUR ? Les pronoms personnels COD et COI en français (+ Fiche PDF)", channel: "Français avec Pierre" },
      { id: "Rp8RgpKNMys", title: "Direct and Indirect object pronouns in the same sentence | COD COI - DOP DOI | French grammar", channel: "The perfect French with Dylane" },
      { id: "ias_lZDHeCg", title: "Les pronoms COD et COI en français : LE/LUI - LES/ LEUR - Etc.", channel: "Français avec Pierre" },
    ],
    goal: "Заменять существительные местоимениями le/la/lui/leur в правильном порядке.",
    body: `## COD (прямое дополнение): le, la, les

Заменяет вещь/человека напрямую, без предлога: *Je vois le film → Je le vois.* *Je vois Marie → Je la vois.*

## COI (косвенное дополнение): lui, leur

Заменяет «кому» (обычно предлог à в исходной фразе): *Je parle à Marie → Je lui parle.* *Je donne le livre aux enfants → Je leur donne le livre.*

## Порядок, когда есть оба

COD перед COI: *Je donne le livre à Marie → Je le lui donne.* («Я ей его даю.»)

Но для me/te/nous/vous порядок обратный (эти местоимения идут перед le/la/les): *Il me le donne.* («Он мне это даёт.»)

## Слова урока

| Слово | Значение |
|---|---|
| le, la, les | его, её, их (прямое) |
| lui, leur | ему/ей, им (косвенное) |`,
    traps: `- **lui обслуживает и «ему», и «ей»** — род не различается, в отличие от le/la.
- **порядок COD+COI: le/la/les перед lui/leur**, но me/te/nous/vous перед le/la/les — два разных правила порядка.
- **COI заменяет только людей с предлогом à** в этом базовом паттерне — для вещей с à используется y (отдельная тема).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, COD или COI: *Je le vois. Je lui parle. Je les invite.*",
        reference: "le, les — COD (прямое). lui — COI (косвенное, «ему/ей»).",
        points: ["распознавание COD и COI"],
      },
      {
        kind: "transform",
        prompt: "Замените местоимением: *Je vois Marie. Je parle à Pierre. Je donne le livre à Marie.*",
        reference: "*Je la vois. Je lui parle. Je le lui donne.*",
        points: ["la (COD)", "lui (COI)", "le lui (порядок COD+COI)"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы с местоимениями le/la, lui и комбинацией le lui.",
        reference: "Например: *Je le connais bien. Je lui écris souvent. Je le lui explique.*",
        points: ["правильное использование и порядок местоимений"],
      },
      {
        kind: "translate",
        prompt: "Переведите, заменив существительные местоимениями: «Я его вижу. Я ей звоню. Я им это даю.»",
        reference: "*Je le vois. Je lui téléphone. Je le leur donne.*",
        points: ["le", "lui", "le leur"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите три фразы, используя le/la и lui вместо существительных.",
        reference: "Например: *Je la connais depuis dix ans et je lui parle souvent.*",
        points: ["правильное и естественное использование местоимений"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-13-cod-coi",
        cardType: "grammar",
        prompt: "В чём разница между COD (le/la/les) и COI (lui/leur)?",
        shortAnswer: "COD заменяет прямое дополнение (без предлога). COI заменяет «кому» (с предлогом à в исходной фразе).",
        answer: "Je vois Marie → la (COD). Je parle à Marie → lui (COI).",
        say: "Je la vois. Je lui parle.",
        tags: ["object-pronouns"],
      },
      {
        slug: "fr-a2-13-lui-gender",
        cardType: "grammar",
        prompt: "Различается ли lui по роду (ему/ей)?",
        shortAnswer: "Нет — lui используется и для мужчин, и для женщин, в отличие от le/la.",
        answer: "Род различается только у прямого дополнения (le/la), не у косвенного.",
        say: "Je lui parle. (о мужчине или женщине)",
        tags: ["object-pronouns"],
      },
      {
        slug: "fr-a2-13-order",
        cardType: "grammar",
        prompt: "В каком порядке ставятся le/la/les и lui/leur, когда оба присутствуют?",
        shortAnswer: "COD перед COI: *Je le lui donne.*",
        answer: "Но с me/te/nous/vous порядок меняется — эти местоимения идут перед le/la/les.",
        say: "Je le lui donne. Il me le donne.",
        tags: ["object-pronouns"],
      },
      {
        slug: "fr-a2-13-me-te-order",
        cardType: "grammar",
        prompt: "Какой порядок у me/te/nous/vous относительно le/la/les?",
        shortAnswer: "me/te/nous/vous идут перед le/la/les: *Il me le donne.*",
        answer: "Это противоположно порядку le/la/les + lui/leur, поэтому нужно помнить оба правила отдельно.",
        say: "Il me le donne.",
        tags: ["object-pronouns"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-56
  {
    moduleId: "FR-A2-56",
    videos: [
      { id: "WoCnq6l_oU0", title: "The Pronoun 'Y' in French: Places, Things, Verbs, and Expressions 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "qDlBFrgIUKI", title: "The French Relative Pronouns QUI QUE DONT OÙ and LEQUEL // French Grammar Course // Lesson 40 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "GxxyR8P0pOI", title: "Practise your French Relative Pronouns \"Qui vs Que\"", channel: "Learn French With Alexa" },
    ],
    goal: "Соединять два предложения относительными местоимениями qui, que и où.",
    body: `## Qui: подлежащее относительного предложения

*J'ai un ami. Il habite à Paris.* → *J'ai un ami qui habite à Paris.* (qui = подлежащее «il»)

## Que: прямое дополнение относительного предложения

*J'ai un livre. Je lis ce livre.* → *J'ai un livre que je lis.* (que = прямое дополнение «ce livre»)

## Où: место

*C'est la ville. Je suis né dans cette ville.* → *C'est la ville où je suis né.* (où заменяет «dans cette ville»)

## Как выбрать: проверьте функцию

Задайте вопрос: кто делает действие в придаточном? → **qui**. Что действие затрагивает? → **que**. Где происходит? → **où**.

## Слова урока

| Слово | Значение |
|---|---|
| qui, que, où | который (подлежащее), который (дополнение), где |`,
    traps: `- **qui никогда не сокращается перед гласной** (qui habite, не *qu'habite*), а que сокращается (*que* → *qu'*): *que j'aime*.
- **выбор между qui и que зависит от роли в придаточном предложении**, а не от того, человек это или вещь — оба работают для обоих.
- **où для места, а не только буквально «где»** — может заменять «в котором», «куда», если речь о месте.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите местоимение и его функцию: *J'ai un ami qui habite à Paris. C'est le livre que je lis.*",
        reference: "qui — подлежащее (il habite). que — прямое дополнение (je lis ce livre).",
        points: ["правильное определение функции qui и que"],
      },
      {
        kind: "transform",
        prompt: "Соедините местоимением: *C'est la maison. Je suis né dans cette maison.*",
        reference: "*C'est la maison où je suis né.*",
        points: ["où для места"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы, используя qui, que и où.",
        reference: "Например: *J'ai une amie qui parle trois langues. C'est le film que j'ai vu hier. C'est la ville où j'ai grandi.*",
        points: ["правильное использование всех трёх местоимений"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «У меня есть друг, который живёт в Лионе. Это книга, которую я читаю. Это город, где я родился.»",
        reference: "*J'ai un ami qui habite à Lyon. C'est le livre que je lis. C'est la ville où je suis né.*",
        points: ["qui", "que", "où"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и опишите друга и город, используя qui и où.",
        reference: "Например: *J'ai un ami qui habite dans la ville où je suis né.*",
        points: ["правильное использование qui и où в одной фразе"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-56-qui-subject",
        cardType: "grammar",
        prompt: "Когда используется qui?",
        shortAnswer: "Когда оно заменяет подлежащее придаточного предложения: *J'ai un ami qui habite à Paris.*",
        answer: "Qui не сокращается перед гласной, в отличие от que.",
        say: "J'ai un ami qui habite à Paris.",
        tags: ["relative-pronouns"],
      },
      {
        slug: "fr-a2-56-que-object",
        cardType: "grammar",
        prompt: "Когда используется que?",
        shortAnswer: "Когда оно заменяет прямое дополнение придаточного предложения: *C'est le livre que je lis.*",
        answer: "Que сокращается перед гласной: *que j'aime.*",
        say: "C'est le livre que je lis.",
        tags: ["relative-pronouns"],
      },
      {
        slug: "fr-a2-56-ou-place",
        cardType: "grammar",
        prompt: "Когда используется où?",
        shortAnswer: "Для места: *C'est la ville où je suis né.*",
        answer: "Où заменяет любое выражение места (dans cette ville, à cet endroit).",
        say: "C'est la ville où je suis né.",
        tags: ["relative-pronouns"],
      },
      {
        slug: "fr-a2-56-how-to-choose",
        cardType: "grammar",
        prompt: "Как определить, какое местоимение нужно?",
        shortAnswer: "Спросите: кто делает действие? → qui. Что затрагивает действие? → que. Где происходит? → où.",
        answer: "Этот тест по функции работает независимо от того, человек это или вещь.",
        say: "Qui fait l'action? Que touche l'action? Où ça se passe?",
        tags: ["relative-pronouns"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-54
  {
    moduleId: "FR-A2-54",
    videos: [
      { id: "uwIZHmbiMIE", title: "The complete guide of French negation - Part 2 - Ne plus, Ne que, Ne jamais, ne personne, etc", channel: "The perfect French with Dylane" },
      { id: "DDvV9PTlvfM", title: "La négation précise en français : ne rien, ne jamais, ne personne.... English captions available.😉", channel: "La prof Elisabeth" },
      { id: "-3a0XjIoK9w", title: "Le superlatif en français, niveau A2 de FLE. Le plus et le moins.", channel: "La prof Elisabeth" },
    ],
    goal: "Использовать отрицательные конструкции шире, чем простое ne... pas.",
    body: `## Отрицательные конструкции

| Конструкция | Значение | Пример |
|---|---|---|
| **ne... jamais** | никогда | *Je ne mange jamais de viande.* |
| **ne... rien** | ничего | *Je ne vois rien.* |
| **ne... personne** | никого | *Je ne connais personne ici.* |
| **ne... plus** | больше не | *Je ne fume plus.* |
| **ne... ni... ni** | ни... ни | *Je n'aime ni le café ni le thé.* |
| **ne... que** | только | *Je n'ai que deux euros.* |

## Два слова, которые не всегда «отрицательные»

**ne... que** не выражает отрицание по смыслу — это способ сказать «только»: *Je n'ai que deux euros* = «У меня только два евро», не «У меня нет двух евро».

## Порядок с pronoms

При наличии местоимения-дополнения, **ne** ставится перед ним: *Je ne le vois jamais.* («Я его никогда не вижу.»)

## Слова урока

| Слово | Значение |
|---|---|
| jamais, rien, personne | никогда, ничего, никого |
| plus, ni... ni | больше не, ни... ни |
| ne... que | только |`,
    traps: `- **ne... que = «только», не отрицание по смыслу** — не переводите буквально как «не... что».
- **personne и rien могут быть подлежащим**: *Personne ne vient.* («Никто не приходит» — personne перед ne.)
- **ne ставится перед местоимением-дополнением**, не перед глаголом напрямую, если местоимение есть: *Je ne le vois jamais.*`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите значение: *Je ne mange jamais de viande. Je n'ai que deux euros. Je ne connais personne ici.*",
        reference: "jamais — никогда. que — только (не отрицание по смыслу). personne — никого.",
        points: ["правильное значение каждой конструкции"],
      },
      {
        kind: "transform",
        prompt: "Переформулируйте с ne... que: *J'ai seulement deux euros.*",
        reference: "*Je n'ai que deux euros.*",
        points: ["ne... que как эквивалент seulement"],
      },
      {
        kind: "produce",
        prompt: "Напишите три отрицательные фразы, используя jamais, rien и personne.",
        reference: "Например: *Je ne bois jamais d'alcool. Je ne comprends rien. Je ne connais personne dans cette ville.*",
        points: ["правильное использование трёх отрицательных конструкций"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я больше не курю. У меня только десять минут. Я никого не знаю здесь.»",
        reference: "*Je ne fume plus. Je n'ai que dix minutes. Je ne connais personne ici.*",
        points: ["ne... plus", "ne... que", "ne... personne"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите две отрицательные фразы, используя jamais и que.",
        reference: "Например: *Je ne mange jamais après 20h et je n'ai que trente minutes pour déjeuner.*",
        points: ["правильное произношение и использование конструкций"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-54-ne-que",
        cardType: "false-friend",
        prompt: "Что означает ne... que, и почему это не обычное отрицание?",
        shortAnswer: "«Только»: *Je n'ai que deux euros* = «У меня только два евро», не отрицание наличия денег.",
        answer: "Это одна из самых частых ловушек — грамматическая форма отрицания, но смысл ограничительный.",
        say: "Je n'ai que deux euros.",
        tags: ["negation"],
      },
      {
        slug: "fr-a2-54-personne-subject",
        cardType: "grammar",
        prompt: "Может ли personne быть подлежащим?",
        shortAnswer: "Да: *Personne ne vient* («Никто не приходит») — personne перед ne в этом случае.",
        answer: "То же верно для rien как подлежащего: *Rien ne va.*",
        say: "Personne ne vient à la fête.",
        tags: ["negation"],
      },
      {
        slug: "fr-a2-54-ni-ni",
        cardType: "grammar",
        prompt: "Как сказать «я не люблю ни кофе, ни чай»?",
        shortAnswer: "*Je n'aime ni le café ni le thé* — ne... ni... ni.",
        answer: "Артикль перед каждым существительным сохраняется в этой конструкции.",
        say: "Je n'aime ni le café ni le thé.",
        tags: ["negation"],
      },
      {
        slug: "fr-a2-54-ne-pronoun-order",
        cardType: "grammar",
        prompt: "Где ставится ne, если есть местоимение-дополнение?",
        shortAnswer: "Перед местоимением: *Je ne le vois jamais*, не *Je le ne vois jamais.*",
        answer: "ne всегда стоит прямо перед спрягаемым глаголом и перед любыми местоимениями-дополнениями.",
        say: "Je ne le vois jamais.",
        tags: ["negation"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-57
  {
    moduleId: "FR-A2-57",
    videos: [
      { id: "QveatlX6cug", title: "DELF A2 - Compréhension des écrits - Writing  Comprehension Level A2 - Video 02", channel: "Français Facile - Easy French" },
      { id: "RLkB8yuIy6U", title: "DELF A2 - Compréhension des écrits - Writing  Comprehension Level A2 - Video 04", channel: "Français Facile - Easy French" },
      { id: "F_Hf0vb9Prg", title: "Exercices de compréhension orale du français. Niveau A2 de FLE. Delf A2.French Listening Exercises", channel: "La prof Elisabeth" },
    ],
    goal: "Понять объявление об аренде квартиры и объяснить проблему с жильём, используя il faut и devoir.",
    body: `## Сокращения в объявлениях о жилье

| Сокращение | Значение |
|---|---|
| **appt** | appartement (квартира) |
| **ch.** | chambre (комната) |
| **sdb** | salle de bains (ванная) |
| **cuis. équ.** | cuisine équipée (оборудованная кухня) |
| **charges comprises** | коммунальные включены |
| **2 pièces, T2** | квартира с двумя комнатами (без кухни и ванной в счёте) |

*Loue appt T3, 3 ch., cuis. équ., charges comprises, 850€/mois.*

## Il faut и devoir: необходимость

**il faut** (безличное) + инфинитив/существительное: *Il faut payer le loyer avant le 5.* («Нужно платить аренду до 5 числа.»)
**devoir** (спрягается по лицу) + инфинитив: *Je dois appeler le propriétaire.* («Я должен позвонить владельцу.»)

## Жалоба на проблему с жильём

*Il y a un problème avec le chauffage. Le robinet fuit. Il faudrait réparer ça rapidement.*

## Слова урока

| Слово | Значение |
|---|---|
| le loyer, le propriétaire | аренда, владелец |
| le chauffage, le robinet | отопление, кран |
| il faut, je dois | нужно, я должен |`,
    traps: `- **сокращения в объявлениях нужно просто выучить** — они не всегда очевидны (T2/T3 означает количество комнат, не этаж).
- **il faut безличное**, не меняется по лицу: *il faut que je parte* (с subjonctif, если дальше идёт que).
- **devoir спрягается и меняет смысл по контексту**: обязанность (*je dois*) vs. предположение (*il doit être tard* — «должно быть, уже поздно»).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Расшифруйте объявление: *Loue appt T2, cuis. équ., charges comprises.*",
        reference: "Сдаётся квартира с 2 комнатами, оборудованной кухней, коммунальные включены в цену.",
        points: ["правильная расшифровка сокращений"],
      },
      {
        kind: "transform",
        prompt: "Выразите необходимость двумя способами: «Нужно позвонить владельцу.»",
        reference: "*Il faut appeler le propriétaire. / Je dois appeler le propriétaire.*",
        points: ["il faut (безличное) и devoir (спрягаемое)"],
      },
      {
        kind: "produce",
        prompt: "Напишите жалобу на проблему с квартирой (3-4 фразы), используя il faut или devoir.",
        reference: "Например: *Le chauffage ne fonctionne pas. Il faut le réparer rapidement. Je dois en parler au propriétaire.*",
        points: ["правильная структура жалобы с необходимостью"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Кран течёт. Нужно это отремонтировать. Я должен позвонить владельцу.»",
        reference: "*Le robinet fuit. Il faut réparer ça. Je dois appeler le propriétaire.*",
        points: ["il faut", "je dois"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и опишите проблему в своей квартире, используя il faut.",
        reference: "Например: *Il y a un problème avec le chauffage, il faut le réparer rapidement.*",
        points: ["правильное использование il faut для необходимости"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-57-abbreviations",
        cardType: "grammar",
        prompt: "Что означают сокращения T2/T3 в объявлениях о жилье?",
        shortAnswer: "Количество комнат без кухни и ванной: T2 — две комнаты, T3 — три.",
        answer: "Эти сокращения стандартны во французских объявлениях об аренде.",
        say: "Loue appt T2, charges comprises.",
        tags: ["housing"],
      },
      {
        slug: "fr-a2-57-il-faut-vs-devoir",
        cardType: "grammar",
        prompt: "В чём разница между il faut и devoir по форме?",
        shortAnswer: "il faut — безличное, не спрягается по лицу. devoir — спрягается: je dois, tu dois, il doit.",
        answer: "Оба выражают необходимость, но с разной грамматической структурой.",
        say: "Il faut payer le loyer. Je dois appeler le propriétaire.",
        tags: ["housing"],
      },
      {
        slug: "fr-a2-57-devoir-probability",
        cardType: "grammar",
        prompt: "Может ли devoir выражать не обязанность, а предположение?",
        shortAnswer: "Да: *Il doit être tard* означает «должно быть, уже поздно», а не обязанность.",
        answer: "Контекст подсказывает, идёт ли речь об обязанности или о вероятности.",
        say: "Il doit être tard maintenant.",
        tags: ["housing"],
      },
      {
        slug: "fr-a2-57-charges-comprises",
        cardType: "grammar",
        prompt: "Что означает «charges comprises» в объявлении о жилье?",
        shortAnswer: "Коммунальные платежи включены в указанную цену аренды.",
        answer: "Важное уточнение при сравнении объявлений — без этой фразы могут быть дополнительные расходы.",
        say: "850€/mois, charges comprises.",
        tags: ["housing"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-58
  {
    moduleId: "FR-A2-58",
    videos: [
      { id: "qpMegO7eW54", title: "Décrire sa journée en français dans un registre familier", channel: "Français avec Pierre" },
      { id: "C3nQDGEXqpw", title: "How To Talk About Your Jobs in French - Les métiers | French Vocabulary Lesson 4", channel: "The perfect French with Dylane" },
      { id: "Jds0Rzx_Mvw", title: "IMPARFAIT en FRANÇAIS - A2 - Exercice de compréhension orale (exercices dans la description)", channel: "French with Clémence" },
    ],
    goal: "Описать свою работу или учёбу и понять простое объявление о вакансии.",
    body: `## Описание работы

*Je travaille comme développeur dans une entreprise de technologie.* («Я работаю разработчиком в технологической компании.»)
*Je suis étudiant(e) en informatique.* («Я студент по информатике.»)

## Структура объявления о вакансии

| Раздел | Содержание |
|---|---|
| **poste** | название должности |
| **missions** | обязанности |
| **profil recherché** | требуемые качества/опыт |
| **avantages** | льготы |

*Recherche développeur Python, 2 ans d'expérience minimum, télétravail possible.*

## Короткое CV: ключевые разделы

**formation** (образование), **expérience professionnelle** (опыт работы), **compétences** (навыки), **langues** (языки).

## Слова урока

| Слово | Значение |
|---|---|
| le poste, les missions | должность, обязанности |
| l'expérience, les compétences | опыт, навыки |
| le télétravail | удалённая работа |`,
    traps: `- **comme для профессии, не en**: *je travaille comme développeur*, не *je travaille en développeur*.
- **étudiant en + предмет**: *étudiant en informatique*, не *étudiant de informatique*.
- **объявления о работе используют инфинитив или существительные**, а не полные предложения — короткий, телеграфный стиль.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Расшифруйте структуру объявления: *Poste: développeur. Missions: créer des applications. Profil: 2 ans d'expérience.*",
        reference: "Должность — разработчик. Обязанности — создавать приложения. Требование — 2 года опыта.",
        points: ["правильное понимание разделов объявления"],
      },
      {
        kind: "transform",
        prompt: "Исправьте: *Je travaille en développeur. Je suis étudiant de informatique.*",
        reference: "*Je travaille comme développeur. Je suis étudiant en informatique.*",
        points: ["comme для профессии", "en для предмета учёбы"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткое описание своей работы или учёбы (3-4 фразы).",
        reference: "Например: *Je travaille comme ingénieur dans une entreprise de logiciels. J'ai cinq ans d'expérience. Mes compétences incluent la programmation et la gestion de projet.*",
        points: ["правильная структура описания работы"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я работаю учителем в школе. У меня три года опыта. Я ищу работу с удалённой возможностью.»",
        reference: "*Je travaille comme professeur dans une école. J'ai trois ans d'expérience. Je cherche un travail avec possibilité de télétravail.*",
        points: ["comme professeur", "trois ans d'expérience", "télétravail"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и описайте свою работу или учёбу за 30 секунд.",
        reference: "Например: *Je travaille comme développeur depuis trois ans. J'aime mon travail parce qu'il est créatif.*",
        points: ["правильное описание работы, естественная речь"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-58-comme-profession",
        cardType: "grammar",
        prompt: "Как сказать «я работаю инженером», правильно используя предлог?",
        shortAnswer: "*Je travaille comme ingénieur* — comme перед названием профессии.",
        answer: "en здесь было бы ошибкой — comme используется для профессии/роли.",
        say: "Je travaille comme développeur.",
        tags: ["work"],
      },
      {
        slug: "fr-a2-58-etudiant-en",
        cardType: "grammar",
        prompt: "Как сказать «студент по информатике»?",
        shortAnswer: "*étudiant en informatique* — en перед предметом учёбы.",
        answer: "Этот предлог отличается от comme, используемого для профессии.",
        say: "Je suis étudiant en informatique.",
        tags: ["work"],
      },
      {
        slug: "fr-a2-58-job-ad-structure",
        cardType: "grammar",
        prompt: "Какие основные разделы есть в объявлении о вакансии?",
        shortAnswer: "poste (должность), missions (обязанности), profil recherché (требования), avantages (льготы).",
        answer: "Знание этой структуры помогает быстро находить нужную информацию в объявлении.",
        say: "Poste: développeur. Missions: créer des applications.",
        tags: ["work"],
      },
      {
        slug: "fr-a2-58-cv-sections",
        cardType: "grammar",
        prompt: "Какие разделы есть в коротком французском CV?",
        shortAnswer: "formation (образование), expérience professionnelle (опыт), compétences (навыки), langues (языки).",
        answer: "Эта структура стандартна для французских резюме.",
        say: "Formation, expérience professionnelle, compétences, langues.",
        tags: ["work"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-59
  {
    moduleId: "FR-A2-59",
    videos: [
      { id: "eNSgQ2ATBsk", title: "Production orale Delf A2 - Demander de l'aide au voisin et rendre service.😍English subtitles !", channel: "La prof Elisabeth" },
      { id: "HCoWTBojvsA", title: "Parler au téléphone en français. Niveau A2 de FLE. 5 conversations. 😍English subtitles available !", channel: "La prof Elisabeth" },
      { id: "VViQSH8ZA1M", title: "GCSE French Speaking: Would you like a new mobile phone?", channel: "Learn French With Alexa" },
    ],
    goal: "Объяснить простую проблему в банке или на почте и вежливо попросить решение по телефону.",
    body: `## Вежливые формулы для сервисных ситуаций

**je voudrais** (вместо je veux): *Je voudrais ouvrir un compte.* («Я хотел бы открыть счёт.»)
**pourriez-vous** (вместо pouvez-vous): *Pourriez-vous m'aider?* («Не могли бы вы мне помочь?»)

Обе формы используют условное наклонение для смягчения просьбы — как русское «не могли бы вы».

## Объяснение проблемы

*J'ai un problème avec ma carte bancaire, elle ne fonctionne pas.* («У меня проблема с банковской картой, она не работает.»)
*Mon colis n'est pas arrivé.* («Моя посылка не пришла.»)

## Структура телефонного звонка с жалобой

1. Приветствие: *Bonjour, je vous appelle parce que...*
2. Объяснение проблемы
3. Просьба о решении: *Je voudrais savoir ce qu'on peut faire.*
4. Благодарность: *Je vous remercie.*

## Слова урока

| Слово | Значение |
|---|---|
| je voudrais, pourriez-vous | я хотел бы, не могли бы вы |
| le compte, la carte bancaire | счёт, банковская карта |
| le colis | посылка |`,
    traps: `- **je voudrais вежливее, чем je veux** — используйте его для просьб к сотрудникам банка/почты.
- **pourriez-vous смягчает вопрос**, как русское «не могли бы вы» — прямое pouvez-vous звучит более требовательно.
- **структура звонка с жалобой (приветствие → проблема → просьба → благодарность) помогает не растеряться** в реальной ситуации.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите степень вежливости: *Je veux un compte. Je voudrais ouvrir un compte. Pouvez-vous m'aider? Pourriez-vous m'aider?*",
        reference: "je veux/pouvez-vous — прямее. je voudrais/pourriez-vous — вежливее (условное наклонение).",
        points: ["различие вежливости через условное наклонение"],
      },
      {
        kind: "transform",
        prompt: "Сделайте вежливее: *Je veux savoir pourquoi mon colis n'est pas arrivé. Pouvez-vous vérifier?*",
        reference: "*Je voudrais savoir pourquoi mon colis n'est pas arrivé. Pourriez-vous vérifier?*",
        points: ["voudrais, pourriez-vous — вежливые формы"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткий диалог (3-4 фразы), объясняющий проблему с банковской картой по телефону.",
        reference: "Например: *Bonjour, j'ai un problème avec ma carte, elle ne fonctionne pas. Pourriez-vous m'aider? Je voudrais savoir ce qu'on peut faire.*",
        points: ["правильная структура и вежливость в объяснении проблемы"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «У меня проблема с посылкой. Не могли бы вы помочь? Я хотел бы знать, что можно сделать.»",
        reference: "*J'ai un problème avec mon colis. Pourriez-vous m'aider? Je voudrais savoir ce qu'on peut faire.*",
        points: ["pourriez-vous", "je voudrais"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и объясните проблему с банковским счётом, используя je voudrais и pourriez-vous.",
        reference: "Например: *Bonjour, j'ai un problème avec mon compte. Pourriez-vous m'aider? Je voudrais comprendre ce qui s'est passé.*",
        points: ["правильное использование вежливых формул по телефону"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-59-je-voudrais",
        cardType: "grammar",
        prompt: "Почему je voudrais вежливее, чем je veux?",
        shortAnswer: "Условное наклонение (voudrais) смягчает просьбу, в отличие от прямого настоящего (veux).",
        answer: "Это похоже на русское «хотел бы» в сравнении с прямым «хочу».",
        say: "Je voudrais ouvrir un compte.",
        tags: ["services"],
      },
      {
        slug: "fr-a2-59-pourriez-vous",
        cardType: "grammar",
        prompt: "Чем pourriez-vous вежливее, чем pouvez-vous?",
        shortAnswer: "Условное наклонение смягчает вопрос — похоже на русское «не могли бы вы».",
        answer: "Обе формы работают, но pourriez-vous звучит менее требовательно в сервисных ситуациях.",
        say: "Pourriez-vous m'aider, s'il vous plaît?",
        tags: ["services"],
      },
      {
        slug: "fr-a2-59-phone-structure",
        cardType: "grammar",
        prompt: "Какая структура у телефонного звонка с жалобой?",
        shortAnswer: "Приветствие → объяснение проблемы → просьба о решении → благодарность.",
        answer: "Эта структура помогает организовать звонок и не забыть ключевые части разговора.",
        say: "Bonjour, je vous appelle parce que...",
        tags: ["services"],
      },
      {
        slug: "fr-a2-59-colis-not-arrive",
        cardType: "grammar",
        prompt: "Как сказать «моя посылка не пришла»?",
        shortAnswer: "*Mon colis n'est pas arrivé* — passé composé с être (arriver — être-глагол).",
        answer: "Частая фраза для жалоб на почте или в службе доставки.",
        say: "Mon colis n'est pas arrivé.",
        tags: ["services"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-60
  {
    moduleId: "FR-A2-60",
    videos: [
      { id: "-4rKgpbywfo", title: "The IMPÉRATIF with direct and indirect pronouns // French Conjugation Course // Lesson 35", channel: "The perfect French with Dylane" },
      { id: "LHpGwB5lZPA", title: "Chez le médecin. 2 dialogues pour la production orale du DELF A2. 😍English subtitles available !", channel: "La prof Elisabeth" },
      { id: "uCT8Bgm7VOo", title: "L’impératif en Français: Give Orders Advice & More", channel: "Comme une Française" },
    ],
    goal: "Описать симптомы у врача и понять совет с il faut/devoir и повелительным наклонением с местоимениями.",
    body: `## Описание симптомов

*J'ai mal à la tête/au ventre/à la gorge.* («У меня болит голова/живот/горло.») *J'ai de la fièvre. Je me sens fatigué(e).*

## Советы врача: il faut / devoir

*Il faut vous reposer. Vous devez prendre ce médicament trois fois par jour.*

## Повелительное наклонение с местоимениями

Утвердительное: местоимение **после** глагола с дефисом: *Prenez-le trois fois par jour.* («Принимайте его три раза в день.»)
Отрицательное: местоимение **перед** глаголом: *Ne le prenez pas avec de l'alcool.* («Не принимайте его с алкоголем.»)

## Слова урока

| Слово | Значение |
|---|---|
| j'ai mal à, la fièvre | у меня болит, температура |
| le médicament, se reposer | лекарство, отдыхать |
| prenez-le, ne le prenez pas | принимайте его, не принимайте его |`,
    traps: `- **avoir mal à + часть тела**, не être mal: *j'ai mal à la tête*, не *je suis mal à la tête*.
- **утвердительное повелительное: местоимение после глагола с дефисом** (*prenez-le*), отрицательное — перед (*ne le prenez pas*).
- **à сливается с артиклем**: à + le → au (*j'ai mal au ventre*), à + la остаётся à la (*à la tête*).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите симптом: *J'ai mal à la tête. J'ai de la fièvre. Je me sens fatigué(e).*",
        reference: "головная боль, температура, усталость.",
        points: ["правильное понимание симптомов"],
      },
      {
        kind: "transform",
        prompt: "Поставьте местоимение правильно: утверждение *Prenez (ce médicament) trois fois par jour* и отрицание *Ne prenez pas (ce médicament) avec de l'alcool.*",
        reference: "*Prenez-le trois fois par jour. Ne le prenez pas avec de l'alcool.*",
        points: ["после глагола в утверждении, перед глаголом в отрицании"],
      },
      {
        kind: "produce",
        prompt: "Напишите диалог с врачом (3-4 фразы): симптом, совет с il faut, совет в повелительном наклонении.",
        reference: "Например: *J'ai mal à la gorge. Il faut vous reposer. Prenez ce médicament trois fois par jour.*",
        points: ["правильная структура диалога с врачом"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «У меня болит живот. У меня температура. Отдыхайте и принимайте это лекарство.»",
        reference: "*J'ai mal au ventre. J'ai de la fièvre. Reposez-vous et prenez ce médicament.*",
        points: ["mal au ventre (au = à + le)", "reposez-vous", "prenez"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и опишите симптом, используя avoir mal à.",
        reference: "Например: *J'ai mal à la tête depuis ce matin et je me sens très fatigué(e).*",
        points: ["правильное использование avoir mal à с частью тела"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-60-avoir-mal-a",
        cardType: "grammar",
        prompt: "Как сказать «у меня болит голова»?",
        shortAnswer: "*J'ai mal à la tête* — avoir mal à + часть тела, не être mal.",
        answer: "à сливается с артиклем le в au: *j'ai mal au ventre*, но остаётся à la: *à la tête*.",
        say: "J'ai mal à la tête. J'ai mal au ventre.",
        tags: ["health"],
      },
      {
        slug: "fr-a2-60-imperative-pronoun-affirmative",
        cardType: "grammar",
        prompt: "Где стоит местоимение в утвердительном повелительном наклонении?",
        shortAnswer: "После глагола с дефисом: *Prenez-le trois fois par jour.*",
        answer: "Это отличается от отрицательной формы, где местоимение стоит перед глаголом.",
        say: "Prenez-le trois fois par jour.",
        tags: ["health"],
      },
      {
        slug: "fr-a2-60-imperative-pronoun-negative",
        cardType: "grammar",
        prompt: "Где стоит местоимение в отрицательном повелительном наклонении?",
        shortAnswer: "Перед глаголом: *Ne le prenez pas avec de l'alcool.*",
        answer: "Противоположно утвердительной форме — важно не перепутать порядок.",
        say: "Ne le prenez pas avec de l'alcool.",
        tags: ["health"],
      },
      {
        slug: "fr-a2-60-au-contraction",
        cardType: "grammar",
        prompt: "Почему говорят «au ventre», а не «à le ventre»?",
        shortAnswer: "à + le стягивается в au: *j'ai mal au ventre.*",
        answer: "Это обязательное слитное написание, как du от de + le.",
        say: "J'ai mal au ventre.",
        tags: ["health"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-61
  {
    moduleId: "FR-A2-61",
    videos: [
      { id: "eN6LLOvd2MI", title: "How to Choose a Past Tense in French", channel: "Comme une Française" },
      { id: "-1mZ8ouKsqA", title: "Aimer (to like/love) — Past Tense (French verbs conjugated by Learn French With Alexa)", channel: "Learn French With Alexa" },
      { id: "0TwPPnWTT5k", title: "Acheter (to buy) — Past Tense (French verbs conjugated by Learn French With Alexa)", channel: "Learn French With Alexa" },
    ],
    goal: "Рассказать историю поездки, включая то, что пошло не так.",
    body: `## Структура рассказа о поездке

Фон (imparfait) + ключевые события (passé composé): *Il faisait beau quand nous sommes arrivés. Nous avons visité la ville, mais le train était en retard.*

## Частые проблемы в поездке

*J'ai raté le train.* («Я опоздал на поезд.») *La réservation n'était pas dans le système.* («Бронирование не было в системе.») *Mes bagages ont été perdus.* («Мой багаж был потерян» — пассив.)

## Лексика транспорта

| Слово | Значение |
|---|---|
| le quai, le billet | платформа, билет |
| en retard, annulé | опоздавший, отменённый |
| la correspondance | пересадка |

## Слова урока

| Слово | Значение |
|---|---|
| rater le train, la réservation | опоздать на поезд, бронирование |
| les bagages, perdus | багаж, потерянный |`,
    traps: `- **imparfait для фона поездки (было, когда мы приехали), passé composé для событий** — та же логика, что в общем рассказе.
- **rater — обычный avoir-глагол**, несмотря на связь с движением/транспортом: *j'ai raté le train*, не être.
- **пассив être + причастие для багажа/вещей**: *les bagages ont été perdus* (с avoir, потому что это обычный пассив, не être-движение).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите время и функцию: *Il faisait beau quand nous sommes arrivés. J'ai raté le train.*",
        reference: "faisait — imparfait, фон. sommes arrivés, ai raté — passé composé, события.",
        points: ["правильное распределение imparfait/passé composé в рассказе о поездке"],
      },
      {
        kind: "transform",
        prompt: "Расскажите о проблеме в поездке, используя passé composé: *(rater) le train, (perdre) les bagages.*",
        reference: "*J'ai raté le train. J'ai perdu les bagages.* (или: *Mes bagages ont été perdus* — пассив)",
        points: ["правильное спряжение в passé composé"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткий рассказ о поездке (4-5 фраз), включая фон и хотя бы одну проблему.",
        reference: "Например: *Il faisait très chaud ce jour-là. Nous avons pris le train, mais il était en retard. Finalement, nous avons raté notre correspondance.*",
        points: ["правильная структура рассказа с фоном и событиями"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Было жарко, когда мы приехали. Мы опоздали на поезд. Багаж был потерян.»",
        reference: "*Il faisait chaud quand nous sommes arrivés. Nous avons raté le train. Les bagages ont été perdus.*",
        points: ["faisait (imparfait)", "sommes arrivés, avons raté (passé composé)", "ont été perdus (пассив)"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите о поездке, где что-то пошло не так.",
        reference: "Например: *L'année dernière, je suis allé(e) en Italie. Tout allait bien jusqu'à ce que je rate mon train de retour.*",
        points: ["правильное сочетание imparfait и passé composé в рассказе"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-61-travel-story-structure",
        cardType: "grammar",
        prompt: "Какая структура времён типична для рассказа о поездке?",
        shortAnswer: "Imparfait для фона (погода, обстановка), passé composé для событий (что произошло).",
        answer: "Та же логика, что и в любом рассказе о прошлом на французском.",
        say: "Il faisait beau quand nous sommes arrivés.",
        tags: ["travel"],
      },
      {
        slug: "fr-a2-61-rater",
        cardType: "grammar",
        prompt: "Какой вспомогательный глагол использует rater в passé composé?",
        shortAnswer: "avoir: *j'ai raté le train* — несмотря на транспортную тему, rater не входит в группу être-глаголов.",
        answer: "Не все глаголы, связанные с движением, входят в список être — только конкретный закрытый список.",
        say: "J'ai raté le train.",
        tags: ["travel"],
      },
      {
        slug: "fr-a2-61-passive-bagages",
        cardType: "grammar",
        prompt: "Как сказать «багаж был потерян» в пассивном залоге?",
        shortAnswer: "*Les bagages ont été perdus* — être в passé composé (ont été) + причастие.",
        answer: "Это обычный пассивный залог (être + participe), а не être-глагол движения — отдельная конструкция.",
        say: "Les bagages ont été perdus.",
        tags: ["travel"],
      },
      {
        slug: "fr-a2-61-correspondance",
        cardType: "grammar",
        prompt: "Что означает la correspondance в контексте поездки?",
        shortAnswer: "Пересадка (между поездами/рейсами), не «корреспонденция».",
        answer: "Частое слово в объявлениях на вокзалах и в аэропортах.",
        say: "J'ai raté ma correspondance à Lyon.",
        tags: ["travel"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-14
  {
    moduleId: "FR-A2-14",
    videos: [
      { id: "2SdjK6S0zn8", title: "Devoir - Vouloir - Pouvoir // Present tense // French conjugation Course // Lesson 16", channel: "The perfect French with Dylane" },
      { id: "1fk712BYxYg", title: "Grammaire facile : la différence entre \"JE VOULAIS\" et \"JE VOUDRAIS\" en français !", channel: "Français avec Pierre" },
      { id: "c6dTOU6vmS8", title: "Vouloir (to want) — Future Tense (French verbs conjugated by Learn French With Alexa)", channel: "Learn French With Alexa" },
    ],
    goal: "Пригласить кого-то, принять или отклонить приглашение, и извиниться.",
    body: `## Приглашение

*Tu veux venir à ma fête samedi? / Ça te dirait d'aller au cinéma?* («Хочешь прийти на мою вечеринку в субботу? / Как насчёт пойти в кино?»)

## Принятие

*Avec plaisir! / Oui, bonne idée, je viens.*

## Отклонение (вежливо, с причиной)

*Je suis désolé(e), mais je ne peux pas, j'ai déjà quelque chose prévu.* («Мне жаль, но я не могу, у меня уже что-то запланировано.»)

## Извинение

*Je suis désolé(e) pour le retard. / Excuse-moi, je n'ai pas pu venir.*

## Модальные глаголы вежливости

**pouvoir** (возможность), **vouloir** (желание), **devoir** (обязанность) + инфинитив — основа для вежливых формул: *Je voudrais t'inviter. Tu peux venir? Je dois partir tôt, désolé.*

## Слова урока

| Слово | Значение |
|---|---|
| ça te dirait de, avec plaisir | как насчёт, с удовольствием |
| je suis désolé(e), prévu | мне жаль, запланированный |`,
    traps: `- **отклонение с объяснением звучит вежливее**, чем просто «нет» — всегда добавляйте причину.
- **désolé(e) согласуется по роду** с говорящим: *je suis désolé* (м.р.), *je suis désolée* (ж.р.).
- **ça te dirait de + инфинитив — разговорная, дружелюбная форма приглашения**, менее формальная, чем vouloir.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите функцию: *Ça te dirait d'aller au cinéma? Avec plaisir! Je suis désolé(e), mais je ne peux pas.*",
        reference: "1) приглашение. 2) принятие. 3) вежливое отклонение.",
        points: ["распознавание приглашения, принятия и отклонения"],
      },
      {
        kind: "transform",
        prompt: "Сделайте отклонение вежливее, добавив причину: *Non, je ne peux pas.*",
        reference: "*Je suis désolé(e), mais je ne peux pas, j'ai déjà quelque chose prévu.*",
        points: ["добавление извинения и причины"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткий диалог: приглашение, принятие или отклонение с причиной.",
        reference: "Например: *— Ça te dirait de dîner ensemble vendredi? — Je suis désolé(e), j'ai déjà un rendez-vous, mais samedi, ça marche?*",
        points: ["естественный диалог с вежливыми формулами"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Хочешь прийти на вечеринку? С удовольствием! Мне жаль, но я не могу.»",
        reference: "*Tu veux venir à la fête? Avec plaisir! Je suis désolé(e), mais je ne peux pas.*",
        points: ["avec plaisir", "je suis désolé(e)"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и пригласите кого-то, затем откажитесь от воображаемого приглашения с извинением.",
        reference: "Например: *Ça te dirait de venir au restaurant samedi? ... Je suis désolé(e), mais je ne peux pas, j'ai déjà quelque chose prévu.*",
        points: ["правильное и вежливое использование формул приглашения и отказа"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-14-ca-te-dirait",
        cardType: "grammar",
        prompt: "Как неформально предложить что-то сделать вместе?",
        shortAnswer: "*Ça te dirait de + инфинитив?*: *Ça te dirait d'aller au cinéma?*",
        answer: "Более разговорная и дружелюбная форма приглашения, чем прямое «tu veux».",
        say: "Ça te dirait d'aller au cinéma?",
        tags: ["invitations"],
      },
      {
        slug: "fr-a2-14-desole-agreement",
        cardType: "grammar",
        prompt: "Согласуется ли désolé(e) по роду?",
        shortAnswer: "Да: *je suis désolé* (говорящий мужчина), *je suis désolée* (говорящая женщина).",
        answer: "Это обычное прилагательное, согласующееся как любое другое.",
        say: "Je suis désolé(e) pour le retard.",
        tags: ["invitations"],
      },
      {
        slug: "fr-a2-14-polite-refusal",
        cardType: "grammar",
        prompt: "Как вежливо отказаться от приглашения?",
        shortAnswer: "Извинение + причина: *Je suis désolé(e), mais je ne peux pas, j'ai déjà quelque chose prévu.*",
        answer: "Простое «non» звучит резко — добавление причины делает отказ вежливым.",
        say: "Je suis désolé(e), mais je ne peux pas.",
        tags: ["invitations"],
      },
      {
        slug: "fr-a2-14-avec-plaisir",
        cardType: "grammar",
        prompt: "Как с энтузиазмом принять приглашение?",
        shortAnswer: "*Avec plaisir!* («С удовольствием!») — тёплый и естественный ответ.",
        answer: "Более выразительно, чем простое «oui».",
        say: "Avec plaisir! J'adore cette idée.",
        tags: ["invitations"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-63
  {
    moduleId: "FR-A2-63",
    videos: [
      { id: "99ucxEXsIgI", title: "Les fêtes du mois de mai en France - Niveau A1/A2 de FLE", channel: "La prof Elisabeth" },
      { id: "G007oJqPNZY", title: "French GCSE level with HARRY - Writing A2/B1 Level - part 1", channel: "Learn French With Alexa" },
      { id: "v-2aEHrWVXs", title: "DELF A2 - Compréhension des écrits - Writing  Comprehension Level A2 - Video 01", channel: "Français Facile - Easy French" },
    ],
    goal: "Написать короткое поздравление, благодарность или пожелание по случаю праздника.",
    body: `## Частые праздники и их пожелания

| Праздник/случай | Пожелание |
|---|---|
| **anniversaire** (день рождения) | *Joyeux anniversaire! / Bon anniversaire!* |
| **mariage** (свадьба) | *Félicitations pour votre mariage! Tous mes voeux de bonheur.* |
| **naissance** (рождение ребёнка) | *Félicitations pour la naissance de votre enfant!* |
| **Noël, nouvel an** | *Joyeux Noël! Bonne année!* |
| **nouveau travail** | *Félicitations pour ton nouveau poste!* |

## Благодарность в письменном виде

*Merci beaucoup pour ton cadeau, ça me touche beaucoup.* («Спасибо за твой подарок, это меня очень трогает.»)

## Структура короткого сообщения

1. Поздравление/пожелание
2. Личная деталь (почему это важно)
3. Тёплое завершение (*Bises! / Je t'embrasse.*)

## Слова урока

| Слово | Значение |
|---|---|
| félicitations, les voeux | поздравления, пожелания |
| ça me touche, bises | это меня трогает, целую |`,
    traps: `- **félicitations используется для достижений** (свадьба, рождение, новая работа), **joyeux/bon для дат** (день рождения, Новый год, Рождество) — не путайте эти два типа.
- **voeux (пожелания) — существительное мужского рода множественного числа**: *tous mes voeux*, не *toutes mes voeux*.
- **bises/je t'embrasse — тёплое неформальное завершение**, используется только с близкими людьми.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите подходящее пожелание: день рождения, свадьба, рождение ребёнка.",
        reference: "*Joyeux anniversaire!* (день рождения). *Félicitations pour votre mariage!* (свадьба). *Félicitations pour la naissance!* (рождение).",
        points: ["правильный выбор пожелания по случаю"],
      },
      {
        kind: "transform",
        prompt: "Напишите благодарность за подарок: «Спасибо за подарок, это меня очень трогает.»",
        reference: "*Merci beaucoup pour ton cadeau, ça me touche beaucoup.*",
        points: ["правильная структура благодарности"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткое поздравительное сообщение (3 фразы) другу по случаю новой работы.",
        reference: "Например: *Félicitations pour ton nouveau poste! Je suis très content(e) pour toi. Je sais que tu vas réussir. Bises!*",
        points: ["правильная структура поздравления с личной деталью и завершением"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Поздравляю со свадьбой! Желаю вам счастья. Целую!»",
        reference: "*Félicitations pour votre mariage! Tous mes voeux de bonheur. Bises!*",
        points: ["félicitations", "tous mes voeux", "bises"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и поздравьте воображаемого друга с днём рождения.",
        reference: "Например: *Joyeux anniversaire! J'espère que tu passes une excellente journée. Bises!*",
        points: ["правильное и тёплое поздравление"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-63-felicitations-vs-joyeux",
        cardType: "grammar",
        prompt: "Когда используется félicitations, а когда joyeux/bon?",
        shortAnswer: "félicitations — для достижений (свадьба, рождение, работа). joyeux/bon — для дат (день рождения, Рождество, Новый год).",
        answer: "Эти два типа пожеланий не взаимозаменяемы — важно различать случаи.",
        say: "Félicitations pour ton nouveau poste! Joyeux anniversaire!",
        tags: ["celebrations"],
      },
      {
        slug: "fr-a2-63-voeux",
        cardType: "grammar",
        prompt: "Какого рода слово voeux, и как с ним согласуется tous?",
        shortAnswer: "Мужской род, множественное число: *tous mes voeux*, не toutes.",
        answer: "Легко ошибиться, учитывая, что «пожелания» по-русски может звучать нейтрально по роду.",
        say: "Tous mes voeux de bonheur.",
        tags: ["celebrations"],
      },
      {
        slug: "fr-a2-63-ca-me-touche",
        cardType: "grammar",
        prompt: "Как сказать «это меня трогает» по-французски?",
        shortAnswer: "*Ça me touche* — частая формула благодарности за тёплый жест или подарок.",
        answer: "Естественная и тёплая фраза, более искренняя, чем просто «merci».",
        say: "Merci pour ton cadeau, ça me touche beaucoup.",
        tags: ["celebrations"],
      },
      {
        slug: "fr-a2-63-message-structure",
        cardType: "grammar",
        prompt: "Какая типичная структура короткого поздравительного сообщения?",
        shortAnswer: "Поздравление/пожелание → личная деталь → тёплое завершение (bises, je t'embrasse).",
        answer: "Эта структура делает сообщение искренним, а не формальным шаблоном.",
        say: "Joyeux anniversaire! J'espère que tu passes une excellente journée. Bises!",
        tags: ["celebrations"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-65
  {
    moduleId: "FR-A2-65",
    videos: [
      { id: "17JDLG9UarA", title: "La place des adjectifs 2. C'est la deuxième capsule vidéo sur le sujet. Niveau A1/A2 de FLE", channel: "La prof Elisabeth" },
      { id: "j7EB4gNHb1U", title: "Comment parler au téléphone en français? 📞😀", channel: "Français avec Pierre" },
      { id: "qmUjc6jYmzE", title: "Dictée en français + conseils pratiques. \"Mail à un ami\"", channel: "Français avec Pierre" },
    ],
    goal: "Провести простой телефонный разговор, написать e-mail/SMS в правильном регистре и следовать инструкциям.",
    body: `## Телефонный этикет

*Allô?* (только при ответе на звонок, не при встрече лично) *C'est [имя] à l'appareil. / Ne quittez pas, je vous le passe.* («Это [имя] у телефона. / Не отключайтесь, я вас соединю.»)

## Регистр email и SMS

| Формальный email | Неформальное SMS |
|---|---|
| *Bonjour Madame/Monsieur,* | *Salut! / Coucou!* |
| *Je vous contacte au sujet de...* | *Dis, tu es libre ce soir?* |
| *Cordialement,* | *À plus! / Bisous.* |

Французский SMS часто использует сокращения: **stp** (s'il te plaît), **bcp** (beaucoup), **auj** (aujourd'hui), **mdr** (mort de rire, аналог «лол»).

## Следование инструкциям

*Il faut cliquer sur "Suivant", puis remplir le formulaire.* («Нужно нажать на "Далее", затем заполнить форму.»)

## Слова урока

| Слово | Значение |
|---|---|
| allô, ne quittez pas | алло, не отключайтесь |
| cordialement, stp | с уважением, пожалуйста (SMS) |`,
    traps: `- **allô только по телефону**, не при личной встрече — при встрече говорят bonjour.
- **регистр email/SMS должен соответствовать получателю**: формальный Bonjour Madame для незнакомого/начальника, Salut для друга.
- **сокращения SMS (stp, bcp, mdr) недопустимы в формальном письме** — смешение регистров звучит непрофессионально.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите регистр: *Bonjour Madame, je vous contacte au sujet de... Salut! Tu es libre ce soir?*",
        reference: "1) формальный email. 2) неформальное SMS.",
        points: ["правильное распознавание регистра"],
      },
      {
        kind: "transform",
        prompt: "Переведите SMS-сокращения: *stp, bcp, mdr.*",
        reference: "*s'il te plaît, beaucoup, mort de rire.*",
        points: ["правильная расшифровка сокращений"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткий формальный email (3-4 фразы), используя правильное приветствие и завершение.",
        reference: "Например: *Bonjour Madame, je vous contacte au sujet de ma commande. Pourriez-vous me donner des informations? Cordialement, [Nom]*",
        points: ["правильный формальный регистр от начала до конца"],
      },
      {
        kind: "translate",
        prompt: "Переведите инструкцию: «Нужно нажать на \"Отправить\", затем подождать подтверждение.»",
        reference: "*Il faut cliquer sur \"Envoyer\", puis attendre la confirmation.*",
        points: ["il faut cliquer sur"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и ответьте на телефонный звонок, используя allô и представившись.",
        reference: "Например: *Allô? Oui, c'est [prénom] à l'appareil. Comment puis-je vous aider?*",
        points: ["правильное использование телефонного этикета"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-65-allo",
        cardType: "grammar",
        prompt: "Когда используется allô?",
        shortAnswer: "Только при ответе на телефонный звонок — не при личной встрече (там bonjour).",
        answer: "Это специфичное для телефона слово, не замена обычному приветствию.",
        say: "Allô? C'est Marie à l'appareil.",
        tags: ["phone-email"],
      },
      {
        slug: "fr-a2-65-register-matching",
        cardType: "grammar",
        prompt: "Почему важно соответствие регистра в email/SMS получателю?",
        shortAnswer: "Формальное Bonjour Madame для незнакомого/начальника, Salut для друга — смешение регистров звучит неуместно.",
        answer: "Выбор приветствия и завершения сигнализирует об уважении к собеседнику и ситуации.",
        say: "Bonjour Madame, (формально) / Salut! (неформально)",
        tags: ["phone-email"],
      },
      {
        slug: "fr-a2-65-sms-abbreviations",
        cardType: "grammar",
        prompt: "Что означают SMS-сокращения stp, bcp, mdr?",
        shortAnswer: "stp = s'il te plaît, bcp = beaucoup, mdr = mort de rire (аналог «лол»).",
        answer: "Эти сокращения недопустимы в формальном письме, только в неформальных SMS/чатах.",
        say: "Merci bcp, stp réponds vite, mdr c'est trop drôle.",
        tags: ["phone-email"],
      },
      {
        slug: "fr-a2-65-instructions",
        cardType: "grammar",
        prompt: "Как дать пошаговую инструкцию, используя il faut?",
        shortAnswer: "*Il faut cliquer sur..., puis...*: «нужно нажать на..., затем...»",
        answer: "Безличная форма il faut подходит для общих инструкций, не привязанных к конкретному человеку.",
        say: "Il faut cliquer sur \"Suivant\", puis remplir le formulaire.",
        tags: ["phone-email"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-62
  {
    moduleId: "FR-A2-62",
    videos: [
      { id: "gdWLvwh0oJQ", title: "Exercices de compréhension orale du français. Niveau A2 de FLE. Delf A2. French Listening Exercises", channel: "La prof Elisabeth" },
      { id: "7WvsiCRQXY8", title: "Exercices de compréhension orale du français Niveau A2 de FLE - French Listening Exercises Delf a2", channel: "La prof Elisabeth" },
      { id: "nYkgRUaXI3s", title: "DELF A2 - Compréhension de l'oral (28) French Listening DELF A2 Exercises #delfa2 #learnfrench", channel: "Français Facile - Easy French" },
    ],
    goal: "Понять общий смысл и ключевые детали коротких новостей, объявлений и статей уровня DELF A2.",
    body: `## Стратегия для коротких новостей

Французские радионовости обычно следуют структуре: **тема → ключевой факт → деталь/контекст**. Первая фраза почти всегда содержит самую важную информацию (кто, что, когда).

## Реклама/объявления

Ищите: **что предлагается**, **цена/условия**, **как связаться**. Не нужно понимать каждое слово — фокусируйтесь на этих трёх элементах.

## Короткие статьи

Заголовок обычно резюмирует тему; первый абзац разворачивает детали. Если заголовок непонятен, первый абзац часто разъясняет его.

## Подход к заданиям DELF A2 Compréhension orale/écrite

Сначала прочитайте/прослушайте вопросы, **затем** слушайте/читайте текст, ориентируясь на то, что спрашивают — это экономит время и фокусирует внимание.

## Слова урока

| Слово | Значение |
|---|---|
| le titre, le résumé | заголовок, краткое содержание |
| l'idée principale | основная идея |`,
    traps: `- **не пытайтесь перевести каждое слово** — для DELF A2 достаточно понять общий смысл и ключевые факты.
- **заголовок не всегда полностью ясен сам по себе** — первый абзац обычно его разъясняет.
- **сначала читайте вопросы, потом текст** — это экономит время на экзамене DELF.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "В новости «Le prix du pain a augmenté de 10% ce mois-ci à Paris» найдите: тему, факт, деталь.",
        reference: "Тема: цена хлеба. Факт: увеличилась на 10%. Деталь: в этом месяце, в Париже.",
        points: ["правильное извлечение структуры новости"],
      },
      {
        kind: "transform",
        prompt: "Сократите объявление до трёх ключевых элементов: «Vends vélo, bon état, 80 euros, contactez-moi au 06-XX-XX-XX-XX.»",
        reference: "Что: vélo (bon état). Цена: 80 euros. Контакт: 06-XX-XX-XX-XX.",
        points: ["извлечение трёх ключевых элементов объявления"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткое объявление (3 фразы) о продаже чего-либо, включая предмет, цену и контакт.",
        reference: "Например: *Vends table en bois, très bon état, 50 euros. Contactez-moi par email.*",
        points: ["правильная структура короткого объявления"],
      },
      {
        kind: "translate",
        prompt: "Передайте основную идею (не слово в слово): «Короткая статья рассказывает, что новый парк откроется в городе в следующем месяце.»",
        reference: "*Un court article annonce qu'un nouveau parc va ouvrir dans la ville le mois prochain.*",
        points: ["передача основной идеи своими словами"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и кратко передайте содержание воображаемого объявления.",
        reference: "Например: *L'annonce propose un vélo en bon état pour 80 euros.*",
        points: ["правильное извлечение и пересказ ключевых фактов"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-62-news-structure",
        cardType: "grammar",
        prompt: "Какая типичная структура у короткой новости?",
        shortAnswer: "Тема → ключевой факт → деталь/контекст, обычно в первой фразе.",
        answer: "Это помогает быстро находить главную информацию без перевода каждого слова.",
        say: "Le prix du pain a augmenté de 10% ce mois-ci.",
        tags: ["reading-listening"],
      },
      {
        slug: "fr-a2-62-ad-elements",
        cardType: "grammar",
        prompt: "Какие три элемента нужно искать в объявлении?",
        shortAnswer: "Что предлагается, цена/условия, как связаться.",
        answer: "Фокус на этих трёх элементах экономит время при чтении объявлений.",
        say: "Vends vélo, bon état, 80 euros, contactez-moi.",
        tags: ["reading-listening"],
      },
      {
        slug: "fr-a2-62-questions-first",
        cardType: "grammar",
        prompt: "Какая стратегия эффективна для заданий DELF A2 по аудированию/чтению?",
        shortAnswer: "Сначала прочитать вопросы, затем слушать/читать текст, ориентируясь на то, что спрашивают.",
        answer: "Это экономит время и фокусирует внимание на нужной информации.",
        say: "D'abord les questions, ensuite le texte.",
        tags: ["reading-listening"],
      },
      {
        slug: "fr-a2-62-headline-clarified",
        cardType: "grammar",
        prompt: "Что делать, если заголовок статьи неясен?",
        shortAnswer: "Читать первый абзац — он обычно разъясняет заголовок подробнее.",
        answer: "Заголовки часто компактны и требуют контекста первого абзаца для полного понимания.",
        say: "Le titre n'est pas clair? Lisez le premier paragraphe.",
        tags: ["reading-listening"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-15
  {
    moduleId: "FR-A2-15",
    videos: [
      { id: "wmGfJRtpcx0", title: "Let’s Read French Together 🇫🇷 | Beginner-Friendly Practice [A2 Level]", channel: "Learn French With Alexa" },
      { id: "OwWO059KtMA", title: "Improve your French Speaking and Conversational skills (Beginner Friendly)", channel: "Learn French with Lexie" },
      { id: "sWTxsPa9Y2Y", title: "Improve your French Speaking and Conversational Skills with Me | Beginner Friendly", channel: "Learn French with Lexie" },
    ],
    goal: "Написать личное письмо (60-80 слов) другу или коллеге о событии и своих впечатлениях.",
    body: `## Структура личного письма

1. **Приветствие**: *Cher/Chère [Prénom],*
2. **Вступление**: *Comment vas-tu? J'espère que tout va bien.*
3. **Основная часть**: рассказ о событии + впечатления (*C'était incroyable! J'étais vraiment content(e).*)
4. **Завершение**: *À bientôt! / Grosses bises,*
5. **Подпись**: имя

## Выражение впечатлений

| Фраза | Значение |
|---|---|
| **c'était génial/incroyable** | это было отлично/невероятно |
| **j'étais content(e)/surpris(e)** | я был(а) рад(а)/удивлён(а) |
| **je ne m'attendais pas à ça** | я не ожидал(а) этого |

## Пример короткого письма (60-80 слов)

*Cher Thomas, Comment vas-tu? Je voulais te raconter mon week-end. Je suis allé(e) à un concert incroyable samedi soir! La musique était géniale et l'ambiance était parfaite. J'étais vraiment content(e). Et toi, qu'as-tu fait? À bientôt! Marie*

## Слова урока

| Слово | Значение |
|---|---|
| c'était génial, j'étais content(e) | это было отлично, я был(а) рад(а) |
| grosses bises | крепко целую (неформальное завершение) |`,
    traps: `- **письмо на 60-80 слов должно быть компактным** — не растягивайте детали, фокусируйтесь на одном событии.
- **содержание должно включать и факты, и впечатления** — не только «что случилось», но и «что я почувствовал».
- **завершение должно соответствовать близости отношений**: grosses bises для близкого друга, à bientôt более нейтрально.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите часть письма: *Cher Thomas, Comment vas-tu? C'était incroyable! À bientôt!*",
        reference: "1) приветствие. 2) вступление. 3) впечатление в основной части. 4) завершение.",
        points: ["правильное распознавание структуры письма"],
      },
      {
        kind: "transform",
        prompt: "Добавьте впечатление к факту: «Je suis allé(e) à un concert.»",
        reference: "*Je suis allé(e) à un concert, c'était incroyable!*",
        points: ["добавление впечатления к факту"],
      },
      {
        kind: "produce",
        prompt: "Напишите личное письмо (60-80 слов) другу о недавнем событии и своих впечатлениях.",
        reference: "Текст должен включать приветствие, рассказ о событии с впечатлением, и завершение, например в стиле примера из урока.",
        points: ["полная структура письма, правильный объём"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я ходил(а) на концерт в субботу. Это было потрясающе! Я был(а) очень рад(а).»",
        reference: "*Je suis allé(e) à un concert samedi. C'était incroyable! J'étais très content(e).*",
        points: ["c'était incroyable", "j'étais content(e)"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите о недавнем событии, добавив своё впечатление.",
        reference: "Например: *Le week-end dernier, je suis allé(e) à la plage. C'était vraiment agréable et je me suis beaucoup amusé(e).*",
        points: ["правильное сочетание факта и впечатления"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-15-letter-structure",
        cardType: "grammar",
        prompt: "Какая структура у личного письма на 60-80 слов?",
        shortAnswer: "Приветствие → вступление → основная часть (событие + впечатление) → завершение → подпись.",
        answer: "Эта структура помогает уложиться в заданный объём, не упустив ключевые элементы.",
        say: "Cher Thomas, ... À bientôt! Marie",
        tags: ["writing"],
      },
      {
        slug: "fr-a2-15-cetait-incroyable",
        cardType: "grammar",
        prompt: "Как выразить сильное впечатление от события?",
        shortAnswer: "*C'était incroyable/génial!* — imparfait для оценки в прошлом.",
        answer: "Imparfait используется для описаний и оценок, как и в других контекстах прошлого времени.",
        say: "C'était incroyable!",
        tags: ["writing"],
      },
      {
        slug: "fr-a2-15-facts-and-feelings",
        cardType: "grammar",
        prompt: "Что должно включать содержание личного письма о событии?",
        shortAnswer: "И факты (что случилось), и впечатления (что я почувствовал).",
        answer: "Письмо только с фактами без впечатлений звучит сухо и неполно для этого жанра.",
        say: "Je suis allé(e) au concert, et j'étais vraiment content(e).",
        tags: ["writing"],
      },
      {
        slug: "fr-a2-15-closing-choice",
        cardType: "grammar",
        prompt: "Как выбрать подходящее завершение письма?",
        shortAnswer: "grosses bises — для близкого друга; à bientôt — более нейтрально, для коллеги или менее близкого знакомого.",
        answer: "Завершение должно соответствовать степени близости с получателем письма.",
        say: "Grosses bises, / À bientôt,",
        tags: ["writing"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-16
  {
    moduleId: "FR-A2-16",
    videos: [
      { id: "LrUWLrgeTMg", title: "Learn to SPEAK FRENCH in 5 minutes - a dialogue for A2 level in French!", channel: "Learn French With Alexa" },
      { id: "NzLKGAr-7DU", title: "20 Minutes de Dialogues sur Noël en Français Niveau A2-C1", channel: "Français avec Pierre" },
      { id: "-SFALklE-fQ", title: "Dialogues en français (style karaoké) écoutez et répétez, no 43", channel: "Français Facile - Easy French" },
    ],
    goal: "Говорить о себе 1.5-2 минуты и разрешить практическую проблему в диалоге.",
    body: `## Структура монолога о себе (DELF A2, часть 1)

1. **Представление**: имя, возраст, откуда
2. **Работа/учёба**
3. **Семья**
4. **Увлечения**
5. **Планы** (с futur proche/simple)

*Je m'appelle [prénom]. J'ai [âge] ans et j'habite à [ville]. Je travaille comme... J'ai une sœur et un frère. J'aime beaucoup... Dans le futur, je voudrais...*

## Диалог, решающий практическую проблему (DELF A2, часть 3)

Типичная ситуация: что-то сломалось/не работает/нужно поменять. Структура:
1. Объяснение проблемы
2. Предложение решения от собеседника
3. Согласование деталей (время, место, цена)

*— Bonjour, j'ai un problème avec ma réservation. — Pas de problème, je peux vous proposer une autre date. — D'accord, ça marche pour moi.*

## Слова урока

| Слово | Значение |
|---|---|
| je m'appelle, j'habite | меня зовут, я живу |
| dans le futur, je voudrais | в будущем, я хотел(а) бы |
| ça marche (pour moi) | это мне подходит |`,
    traps: `- **монолог должен покрывать все пункты** (кто я, работа, семья, увлечения, планы) для полных 1.5-2 минут — не зацикливайтесь на одном пункте.
- **в диалоге важно не только изложить проблему, но и согласовать решение** — упражнение не заканчивается на жалобе.
- **ça marche — разговорное согласие**, подходящее для завершения переговоров о деталях.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите пункт монолога: *Je m'appelle Marie. Je travaille comme infirmière. J'aime la lecture. Je voudrais voyager plus.*",
        reference: "представление, работа, увлечение, планы.",
        points: ["правильное распознавание структуры монолога"],
      },
      {
        kind: "transform",
        prompt: "Завершите диалог согласованием: «J'ai un problème avec ma réservation.» → предложите решение и согласуйте.",
        reference: "*Je peux vous proposer une autre date. — D'accord, ça marche pour moi.*",
        points: ["предложение решения и согласование"],
      },
      {
        kind: "produce",
        prompt: "Напишите план монолога о себе на 1.5-2 минуты, с пятью пунктами из урока.",
        reference: "Например: *Je m'appelle [prénom], j'ai [âge] ans... Je travaille comme... J'ai une famille... J'aime... Dans le futur, je voudrais...*",
        points: ["все пять пунктов присутствуют"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «У меня проблема с бронированием. Я могу предложить другую дату. Хорошо, это мне подходит.»",
        reference: "*J'ai un problème avec ma réservation. Je peux vous proposer une autre date. D'accord, ça marche pour moi.*",
        points: ["j'ai un problème", "je peux vous proposer", "ça marche pour moi"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите о себе за 1.5-2 минуты, покрывая все пять пунктов.",
        reference: "Например: *Je m'appelle [prénom]. J'ai trente ans et j'habite à Lyon. Je travaille comme ingénieur(e). J'ai deux frères. J'aime le sport et la musique. Dans le futur, je voudrais voyager plus.*",
        points: ["полное покрытие всех пунктов монолога"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-16-monologue-structure",
        cardType: "grammar",
        prompt: "Какие пять пунктов должен покрывать монолог о себе на DELF A2?",
        shortAnswer: "Представление, работа/учёба, семья, увлечения, планы.",
        answer: "Эта структура помогает уложиться в требуемые 1.5-2 минуты, не упустив ничего важного.",
        say: "Je m'appelle Marie. Je travaille comme infirmière.",
        tags: ["delf-a2"],
      },
      {
        slug: "fr-a2-16-dialogue-structure",
        cardType: "grammar",
        prompt: "Какая структура у диалога, решающего практическую проблему на DELF A2?",
        shortAnswer: "Объяснение проблемы → предложение решения → согласование деталей.",
        answer: "Упражнение не считается завершённым, если проблема не доходит до согласованного решения.",
        say: "J'ai un problème avec ma réservation. Je peux vous proposer une autre date.",
        tags: ["delf-a2"],
      },
      {
        slug: "fr-a2-16-ca-marche",
        cardType: "grammar",
        prompt: "Что означает «ça marche» в разговорной речи?",
        shortAnswer: "«Это подходит/договорились» — разговорное выражение согласия.",
        answer: "Частая и естественная формула для завершения переговоров о деталях.",
        say: "D'accord, ça marche pour moi.",
        tags: ["delf-a2"],
      },
      {
        slug: "fr-a2-16-future-plans",
        cardType: "grammar",
        prompt: "Какое время обычно используется для пункта «планы» в монологе о себе?",
        shortAnswer: "Futur proche или futur simple: *Je voudrais voyager plus* (условное) или *je vais voyager* (futur proche).",
        answer: "Выбор времени зависит от того, насколько конкретен план.",
        say: "Dans le futur, je voudrais voyager plus.",
        tags: ["delf-a2"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A2-64
  {
    moduleId: "FR-A2-64",
    videos: [
      { id: "_6ct_IPJx80", title: "DELF A1 - Compréhension de l'oral (no 27)", channel: "Français Facile - Easy French" },
      { id: "89qNgTpC6Gw", title: "Comprendre ce qui est dit - Exercices d'oral | Niveau Delf A1 - Vidéo 02", channel: "Français Facile - Easy French" },
      { id: "wH2bZ2zY7xc", title: "🗣️ Production Orale DELF A2 : Présenter son Métier et son Quotidien (FLE)", channel: "La prof Elisabeth" },
    ],
    goal: "Понять формат и систему оценки каждой части экзамена DELF A2.",
    body: `## Структура DELF A2

| Часть | Что проверяет | Время/баллы |
|---|---|---|
| **Compréhension de l'oral** | понимание аудио (объявления, диалоги) | 25 мин, 25 баллов |
| **Compréhension des écrits** | понимание письменных текстов | 30 мин, 25 баллов |
| **Production écrite** | письмо/сообщение | 45 мин, 25 баллов |
| **Production orale** | устная часть (три подзадачи) | ~6-8 мин, 25 баллов |

## Три устные подзадачи (Production orale)

1. **Entretien dirigé**: ответы на вопросы о себе (без подготовки).
2. **Monologue suivi**: короткий монолог на заданную тему (с подготовкой).
3. **Exercice en interaction**: диалог-ролевая игра, решающая практическую проблему (с партнёром/экзаменатором).

## Критерии оценки Production écrite/orale

Оцениваются: выполнение задачи, лексика, грамматика (точность и диапазон), связность. Проходной балл — **50/100** суммарно (минимум по частям не всегда обязателен, но полезно не проваливать ни одну секцию).

## Слова урока

| Слово | Значение |
|---|---|
| l'entretien dirigé, le monologue suivi | направленное интервью, связный монолог |
| l'exercice en interaction | упражнение-взаимодействие (ролевая игра) |`,
    traps: `- **DELF A2 состоит из четырёх частей с равным весом** (25 баллов каждая) — не фокусируйтесь только на одной.
- **устная часть состоит из трёх разных подзадач**, каждая со своим форматом — важно знать, что ожидается в каждой.
- **проходной балл — 50/100 суммарно** — не нужно набрать максимум в каждой части, достаточно общего балла.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите часть экзамена: «Écoutez un dialogue et répondez aux questions.» «Écrivez un message à un ami.»",
        reference: "1) Compréhension de l'oral. 2) Production écrite.",
        points: ["правильное распознавание частей экзамена"],
      },
      {
        kind: "transform",
        prompt: "Сопоставьте подзадачу устной части с её описанием: Entretien dirigé, Monologue suivi, Exercice en interaction.",
        reference: "Entretien dirigé — вопросы о себе. Monologue suivi — монолог на тему. Exercice en interaction — ролевая игра.",
        points: ["правильное сопоставление трёх подзадач"],
      },
      {
        kind: "produce",
        prompt: "Опишите своими словами, что происходит в каждой из трёх устных подзадач DELF A2.",
        reference: "Например: *D'abord, je réponds à des questions sur moi sans préparation. Ensuite, je parle sur un sujet donné après préparation. Enfin, je fais un jeu de rôle pour résoudre un problème.*",
        points: ["правильное описание трёх подзадач своими словами"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Устная часть состоит из трёх заданий: интервью, монолог и ролевая игра.»",
        reference: "*La partie orale comprend trois exercices: l'entretien, le monologue et le jeu de rôle.*",
        points: ["правильный перевод терминов экзамена"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и объясните, какой проходной балл нужен на DELF A2 и из чего складывается итоговая оценка.",
        reference: "Например: *Il faut obtenir cinquante points sur cent au total, répartis entre les quatre parties de l'examen.*",
        points: ["правильное объяснение системы оценки"],
      },
    ],
    cards: [
      {
        slug: "fr-a2-64-four-parts",
        cardType: "grammar",
        prompt: "Какие четыре части составляют экзамен DELF A2?",
        shortAnswer: "Compréhension de l'oral, Compréhension des écrits, Production écrite, Production orale — по 25 баллов каждая.",
        answer: "Равный вес каждой части означает, что нельзя игнорировать ни одну из них при подготовке.",
        say: "Les quatre parties du DELF A2.",
        tags: ["delf-a2"],
      },
      {
        slug: "fr-a2-64-three-oral-tasks",
        cardType: "grammar",
        prompt: "Какие три подзадачи входят в Production orale на DELF A2?",
        shortAnswer: "Entretien dirigé (вопросы о себе), Monologue suivi (монолог на тему), Exercice en interaction (ролевая игра).",
        answer: "Каждая подзадача имеет свой формат и своё время подготовки.",
        say: "L'entretien dirigé, le monologue suivi, l'exercice en interaction.",
        tags: ["delf-a2"],
      },
      {
        slug: "fr-a2-64-passing-score",
        cardType: "grammar",
        prompt: "Какой проходной балл нужен для сдачи DELF A2?",
        shortAnswer: "50 из 100 баллов суммарно, по всем четырём частям.",
        answer: "Это означает, что слабый результат в одной части можно компенсировать сильным в другой.",
        say: "Il faut cinquante points sur cent pour réussir.",
        tags: ["delf-a2"],
      },
      {
        slug: "fr-a2-64-written-criteria",
        cardType: "grammar",
        prompt: "По каким критериям оценивается письменная и устная продукция на DELF A2?",
        shortAnswer: "Выполнение задачи, лексика, грамматика (точность и диапазон), связность.",
        answer: "Понимание этих критериев помогает фокусировать подготовку на том, что действительно оценивается.",
        say: "La tâche, le lexique, la grammaire, la cohérence.",
        tags: ["delf-a2"],
      },
    ],
  },
];
