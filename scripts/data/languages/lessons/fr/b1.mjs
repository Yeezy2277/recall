// FR B1 lessons (DELF B1), in syllabus order. Format and rules: CLAUDE.md,
// "Writing a lesson". Explanations in Russian through B1, examples in French.

export const b1 = [
  // ------------------------------------------------------------------ FR-B1-17
  {
    moduleId: "FR-B1-17",
    videos: [
      { id: "_BFqZEhL5HU", title: "Le conditionnel présent en français. English captions available!😉", channel: "La prof Elisabeth" },
      { id: "HzS994bm_DI", title: "Hypothèses (si + imparfait + conditionnel présent) - A2 - Compréhension orale", channel: "French with Clémence" },
      { id: "Po2A10Wz63g", title: "Les dictées au collège, 5e - Le conditionnel présent (140 mots)", channel: "Français Facile - Easy French" },
    ],
    goal: "Использовать conditionnel présent для гипотез, советов и вежливости.",
    body: `## Образование

Инфинитив + окончания imparfait (-ais, -ais, -ait, -ions, -iez, -aient): *parler → je parlerais.* Те же неправильные основы, что у futur simple: *être → serais, avoir → aurais, aller → irais, faire → ferais.*

## Три функции

- **гипотеза**: *Si j'avais le temps, je voyagerais.* («Если бы у меня было время, я бы путешествовал.»)
- **совет**: *Tu devrais te reposer. À ta place, je parlerais avec elle.*
- **вежливость**: *Je voudrais un café. Pourriez-vous m'aider?*

## Слова урока

| Слово | Значение |
|---|---|
| je voudrais, tu devrais | я хотел бы, тебе следовало бы |
| à ta place, je parlerais | на твоём месте, я бы поговорил |`,
    traps: `- **conditionnel présent образуется от основы futur simple + окончания imparfait** — не путайте с самим imparfait.
- **devrais — совет, не обязательство**: мягче, чем *dois*.
- **неправильные основы совпадают с futur simple**: serais, aurais, irais, ferais.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите функцию: *Je voudrais un café. Tu devrais te reposer. Si j'avais le temps, je voyagerais.*",
        reference: "1) вежливость. 2) совет. 3) гипотеза.",
        points: ["три функции conditionnel"],
      },
      {
        kind: "transform",
        prompt: "Поставьте в conditionnel: *Je (vouloir) un café. Nous (devoir) partir.*",
        reference: "*Je voudrais un café. Nous devrions partir.*",
        points: ["voudrais, devrions"],
      },
      {
        kind: "produce",
        prompt: "Дайте совет другу, используя devrais и à ta place.",
        reference: "Например: *Tu devrais parler avec ton chef. À ta place, je lui expliquerais la situation.*",
        points: ["правильная форма conditionnel для совета"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я хотел бы помочь. Ты должен бы отдохнуть. Если бы у меня было время, я бы пришёл.»",
        reference: "*Je voudrais aider. Tu devrais te reposer. Si j'avais le temps, je viendrais.*",
        points: ["voudrais", "devrais", "viendrais"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и дайте совет, используя devrais.",
        reference: "Например: *Tu devrais dormir plus et manger mieux.*",
        points: ["правильная форма conditionnel"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-17-formation",
        cardType: "grammar",
        prompt: "Как образуется conditionnel présent?",
        shortAnswer: "Основа futur simple + окончания imparfait: *parler → je parlerais.*",
        answer: "Неправильные основы те же, что у futur simple: serais, aurais, irais, ferais.",
        say: "Je parlerais, tu serais, nous aurions.",
        tags: ["conditionnel"],
      },
      {
        slug: "fr-b1-17-devrais",
        cardType: "grammar",
        prompt: "Чем devrais мягче, чем dois?",
        shortAnswer: "devrais — совет (conditionnel), dois — обязательство (présent).",
        answer: "Это смягчение похоже на разницу между русским «следовало бы» и «должен».",
        say: "Tu devrais te reposer.",
        tags: ["conditionnel"],
      },
      {
        slug: "fr-b1-17-hypothesis",
        cardType: "grammar",
        prompt: "Как построить гипотезу с si + conditionnel?",
        shortAnswer: "si + imparfait, результат в conditionnel: *Si j'avais le temps, je voyagerais.*",
        answer: "Это тип 2 условного предложения, подробнее разбирается в следующем модуле.",
        say: "Si j'avais le temps, je voyagerais.",
        tags: ["conditionnel"],
      },
      {
        slug: "fr-b1-17-politeness",
        cardType: "grammar",
        prompt: "Как вежливо попросить что-то, используя conditionnel?",
        shortAnswer: "*Je voudrais... / Pourriez-vous...?* — смягчение прямого vouloir/pouvoir.",
        answer: "Та же логика вежливости, что в испанском/португальском condicional.",
        say: "Je voudrais un café, s'il vous plaît.",
        tags: ["conditionnel"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-70
  {
    moduleId: "FR-B1-70",
    videos: [
      { id: "o-hxMuZwVzI", title: "How and When to use the CONDITIONNEL PASSÉ in French // French Conjugation Course // Lesson 44", channel: "The perfect French with Dylane" },
      { id: "zsBJ2qtBzhw", title: "Passé composé ou imparfait en français ?", channel: "Français avec Pierre" },
      { id: "3rpQ5xeFneg", title: "La question à 1 million : passé composé ou imparfait ?", channel: "innerFrench" },
    ],
    goal: "Выразить гипотезу о прошлом и сожаление, используя conditionnel passé.",
    body: `## Гипотеза о прошлом: si + plus-que-parfait → conditionnel passé

*Si j'avais su, je ne serais pas venu(e).* («Если бы я знал, я бы не пришёл.») Условие относится к прошлому (plus-que-parfait), результат — тоже к прошлому, но гипотетически (conditionnel passé = avoir/être в conditionnel + причастие).

## Сожаление: j'aurais dû

**aurais dû** + инфинитив — «должен был бы (но не сделал)»: *J'aurais dû étudier plus.* («Мне следовало бы учиться больше.»)

## Сравнение трёх типов условия

| Тип | si + | результат |
|---|---|---|
| реальное | présent | présent/futur |
| гипотеза сейчас | imparfait | conditionnel présent |
| гипотеза о прошлом | plus-que-parfait | conditionnel passé |

## Слова урока

| Слово | Значение |
|---|---|
| si j'avais su | если бы я знал |
| j'aurais dû | мне следовало бы (но не сделал) |`,
    traps: `- **conditionnel passé = avoir/être в conditionnel + причастие**: *j'aurais fait, je serais allé(e).*
- **j'aurais dû выражает сожаление о несделанном**, не обычную обязанность.
- **обе части гипотезы о прошлом составные**: plus-que-parfait (условие), conditionnel passé (результат).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите тип: *Si j'avais su, je ne serais pas venu(e).*",
        reference: "Гипотеза о прошлом, оба события не случились.",
        points: ["распознавание гипотезы о прошлом"],
      },
      {
        kind: "transform",
        prompt: "Поставьте: *Si je (savoir), je (ne pas venir).*",
        reference: "*Si j'avais su, je ne serais pas venu(e).*",
        points: ["avais su, serais venu(e)"],
      },
      {
        kind: "produce",
        prompt: "Напишите сожаление с j'aurais dû о прошлом решении.",
        reference: "Например: *J'aurais dû étudier plus avant l'examen.*",
        points: ["правильная форма aurais dû + инфинитив"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Если бы я знал об этом, я бы тебе сказал. Мне следовало бы прийти раньше.»",
        reference: "*Si j'avais su ça, je te l'aurais dit. J'aurais dû venir plus tôt.*",
        points: ["conditionnel passé"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и выразите сожаление о прошлом решении, используя j'aurais dû.",
        reference: "Например: *J'aurais dû commencer à apprendre le français plus tôt.*",
        points: ["правильная форма сожаления"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-70-conditionnel-passe",
        cardType: "grammar",
        prompt: "Как образуется conditionnel passé?",
        shortAnswer: "avoir/être в conditionnel présent + причастие: *j'aurais fait, je serais allé(e).*",
        answer: "Используется для гипотетического результата о прошлом.",
        say: "Je serais allé(e) si j'avais pu.",
        tags: ["conditionnel-passe"],
      },
      {
        slug: "fr-b1-70-aurais-du",
        cardType: "grammar",
        prompt: "Что означает j'aurais dû + инфинитив?",
        shortAnswer: "«Мне следовало бы» — сожаление о несделанном в прошлом.",
        answer: "Это не обычное devoir, а именно сожаление о прошлом решении.",
        say: "J'aurais dû étudier plus.",
        tags: ["conditionnel-passe"],
      },
      {
        slug: "fr-b1-70-three-conditionals",
        cardType: "grammar",
        prompt: "Какие три типа условных предложений во французском?",
        shortAnswer: "si + présent (реально), si + imparfait (гипотеза сейчас), si + plus-que-parfait (гипотеза о прошлом).",
        answer: "Каждый тип требует своего результата: présent/futur, conditionnel présent, conditionnel passé.",
        say: "Si j'avais su, je ne serais pas venu(e).",
        tags: ["conditionnel-passe"],
      },
      {
        slug: "fr-b1-70-both-compound",
        cardType: "grammar",
        prompt: "Почему обе части гипотезы о прошлом составные?",
        shortAnswer: "Условие в plus-que-parfait (avais su), результат в conditionnel passé (serais venu) — оба указывают на прошлое.",
        answer: "Это параллельно гипотезе о прошлом в испанском/португальском.",
        say: "Si j'avais su, je ne serais pas venu(e).",
        tags: ["conditionnel-passe"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-66
  {
    moduleId: "FR-B1-66",
    videos: [
      { id: "w70nD6DNcTw", title: "Le plus-que-parfait en français est un temps du passé. Première partie. FLE . Niveau B1", channel: "La prof Elisabeth" },
      { id: "jaDCV37skV0", title: "How and When to use the PLUS-QUE-PARFAIT in French // French Conjugation Course // Lesson 42", channel: "The perfect French with Dylane" },
      { id: "y0Hy6K6wtuI", title: "Learn the Passé Composé and Plus-Que-Parfait", channel: "Learn French With Alexa" },
    ],
    goal: "Упорядочить прошлые события с plus-que-parfait, avant de и après avoir.",
    body: `## Plus-que-parfait: что случилось раньше

avoir/être в imparfait + причастие: *Quand je suis arrivé(e), il était déjà parti.* («Когда я пришёл, он уже уехал.»)

## avant de + infinitif / après avoir + participe

**avant de** + инфинитив — «до того как»: *Avant de partir, j'ai fermé la porte.*
**après avoir/être** + причастие — «после того как»: *Après avoir mangé, nous sommes sortis.*

Оба субъекта должны совпадать с главным предложением в этих конструкциях.

## Слова урока

| Слово | Значение |
|---|---|
| il était déjà parti | он уже уехал |
| avant de partir, après avoir mangé | до отъезда, после того как поел |`,
    traps: `- **plus-que-parfait для события раньше другого прошлого события** — как в испанском pluscuamperfecto.
- **avant de + infinitif, не avant que + subjonctif**, если субъект тот же.
- **après avoir/être, не après + participe без avoir/être**.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите последовательность: *Quand je suis arrivé(e), il était déjà parti.*",
        reference: "Его уход случился раньше моего прихода.",
        points: ["plus-que-parfait для более раннего события"],
      },
      {
        kind: "transform",
        prompt: "Соедините: *J'ai fermé la porte. Je suis parti(e).* (avant de)",
        reference: "*Avant de partir, j'ai fermé la porte.*",
        points: ["avant de + infinitif"],
      },
      {
        kind: "produce",
        prompt: "Напишите два события в правильном порядке, используя après avoir.",
        reference: "Например: *Après avoir fini le travail, je suis rentré(e) chez moi.*",
        points: ["правильная форма après avoir + причастие"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Когда я пришёл, он уже уехал. До отъезда я позвонил ей.»",
        reference: "*Quand je suis arrivé(e), il était déjà parti. Avant de partir, je l'ai appelée.*",
        points: ["plus-que-parfait", "avant de"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите о последовательности двух прошлых событий.",
        reference: "Например: *Après avoir terminé mes études, j'ai cherché un travail.*",
        points: ["правильный порядок событий"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-66-plus-que-parfait",
        cardType: "grammar",
        prompt: "Как образуется plus-que-parfait?",
        shortAnswer: "avoir/être в imparfait + причастие: *il était parti, j'avais fini.*",
        answer: "Показывает, что действие случилось раньше другого прошлого события.",
        say: "Il était déjà parti quand je suis arrivé(e).",
        tags: ["pluperfect"],
      },
      {
        slug: "fr-b1-66-avant-de",
        cardType: "grammar",
        prompt: "Что требует avant de?",
        shortAnswer: "Инфинитив, когда субъект тот же: *Avant de partir, j'ai fermé la porte.*",
        answer: "Если субъекты разные, нужна другая конструкция (avant que + subjonctif).",
        say: "Avant de partir, j'ai fermé la porte.",
        tags: ["pluperfect"],
      },
      {
        slug: "fr-b1-66-apres-avoir",
        cardType: "grammar",
        prompt: "Как сказать «после того как поел»?",
        shortAnswer: "*Après avoir mangé* — après avoir/être + причастие.",
        answer: "être используется для être-глаголов: *après être parti(e).*",
        say: "Après avoir mangé, nous sommes sortis.",
        tags: ["pluperfect"],
      },
      {
        slug: "fr-b1-66-same-subject",
        cardType: "grammar",
        prompt: "Какое условие нужно для avant de/après avoir?",
        shortAnswer: "Субъект инфинитивной части должен совпадать с субъектом главного предложения.",
        answer: "Иначе нужны другие конструкции с собственным субъектом в каждой части.",
        say: "Avant de partir, j'ai fermé la porte. (même sujet: je)",
        tags: ["pluperfect"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-18
  {
    moduleId: "FR-B1-18",
    videos: [
      { id: "j-jbOpRGnb8", title: "Le subjonctif présent en français. Partie 2: l'emploi du subjonctif. English captions available 😉", channel: "La prof Elisabeth" },
      { id: "OEXyYoIqmO0", title: "Le subjonctif présent en français. Partie 1: la formation du subjonctif. English captions available!", channel: "La prof Elisabeth" },
      { id: "X6o9sVPDiNQ", title: "Vouloir (to want) — Present Tense (French verbs conjugated by Learn French With Alexa)", channel: "Learn French With Alexa" },
    ],
    goal: "Использовать subjonctif présent после необходимости, желания и эмоции.",
    body: `## Образование

От третьего лица мн.ч. настоящего индикатива (*ils parlent*) убираем -ent, добавляем окончания subjonctif: -e, -es, -e, -ions, -iez, -ent (для nous/vous — как imparfait).

| | parler |
|---|---|
| je | parle |
| nous | parlions |
| ils | parlent |

## Триггеры

**il faut que** (необходимость), **vouloir que** (желание), **être content/triste que** (эмоция) — все требуют subjonctif, когда субъекты разные:

*Il faut que tu viennes. Je veux que tu saches. Je suis content que tu sois là.*

## Слова урока

| Слово | Значение |
|---|---|
| il faut que, vouloir que | нужно, чтобы; хотеть, чтобы |
| je suis content(e) que | я рад(а), что |`,
    traps: `- **subjonctif нужен только при разных субъектах**: *Il faut que tu viennes* (subjonctif), но *Je veux venir* (инфинитив, тот же субъект).
- **irregular subjonctif**: être → sois, avoir → aie, aller → aille, faire → fasse.
- **окончания nous/vous совпадают с imparfait**: *que nous parlions*, как *nous parlions* (imparfait) — различить можно только по контексту.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, нужен ли subjonctif: *Il faut que tu viennes. Je veux venir.*",
        reference: "1) subjonctif (viennes) — разные субъекты. 2) инфинитив — один субъект.",
        points: ["subjonctif при разных субъектах"],
      },
      {
        kind: "transform",
        prompt: "Поставьте в subjonctif: *Il faut que tu (être) à l'heure. Je veux que tu (savoir) la vérité.*",
        reference: "*Il faut que tu sois à l'heure. Je veux que tu saches la vérité.*",
        points: ["sois, saches — неправильные формы subjonctif"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы с il faut que, vouloir que и être content que.",
        reference: "Например: *Il faut que je parte. Je veux que tu comprennes. Je suis content que tu sois venu(e).*",
        points: ["правильные триггеры и формы subjonctif"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Нужно, чтобы ты пришёл. Я рад, что ты здесь.»",
        reference: "*Il faut que tu viennes. Je suis content(e) que tu sois là.*",
        points: ["viennes", "sois"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и выразите необходимость с il faut que.",
        reference: "Например: *Il faut que je finisse ce projet avant demain.*",
        points: ["правильная форма subjonctif"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-18-formation",
        cardType: "grammar",
        prompt: "Как образуется subjonctif présent?",
        shortAnswer: "От ils + настоящее, убираем -ent, добавляем -e/-es/-e/-ions/-iez/-ent.",
        answer: "nous/vous совпадают по форме с imparfait, различаются по контексту.",
        say: "Que je parle, que nous parlions.",
        tags: ["subjonctif"],
      },
      {
        slug: "fr-b1-18-different-subjects",
        cardType: "grammar",
        prompt: "Когда нужен subjonctif после vouloir?",
        shortAnswer: "Когда субъекты разные: *Je veux que tu viennes* (subjonctif), но *Je veux venir* (инфинитив).",
        answer: "Это ключевое правило для всех триггеров желания.",
        say: "Je veux que tu viennes. Je veux venir.",
        tags: ["subjonctif"],
      },
      {
        slug: "fr-b1-18-irregular",
        cardType: "grammar",
        prompt: "Какие глаголы неправильны в subjonctif?",
        shortAnswer: "être → sois, avoir → aie, aller → aille, faire → fasse.",
        answer: "Эти формы нужно запомнить отдельно от регулярного правила.",
        say: "Il faut que tu sois à l'heure.",
        tags: ["subjonctif"],
      },
      {
        slug: "fr-b1-18-emotion",
        cardType: "grammar",
        prompt: "Требует ли être content que subjonctif?",
        shortAnswer: "Да: *Je suis content(e) que tu sois là.* Эмоция всегда требует subjonctif.",
        answer: "Так же, как в португальском/испанском, эмоция грамматически требует subjonctif.",
        say: "Je suis content que tu sois venu(e).",
        tags: ["subjonctif"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-69
  {
    moduleId: "FR-B1-69",
    videos: [
      { id: "9B0mb4Nc3lw", title: "Point de grammaire de la leçon : Exprime la cause et la conséquence", channel: "Français Facile - Easy French" },
      { id: "vq4TN1_XsGE", title: "Comment exprimer la cause et la conséquence en français. Niveau A2 de FLE. VERSION SANS MUSIQUE", channel: "La prof Elisabeth" },
      { id: "kNXBndRllRQ", title: "7 Astuces pour Parler comme un Français 👌", channel: "Français avec Pierre" },
    ],
    goal: "Объяснить причину, следствие и цель, выбрав правильный коннектор.",
    body: `## Причина

**comme** (в начале фразы), **puisque** (причина, известная собеседнику), **grâce à** (положительная причина), **à cause de** (нейтральная/отрицательная причина):

*Comme il pleuvait, nous sommes restés à la maison. Grâce à son aide, j'ai réussi. À cause de la pluie, le match a été annulé.*

## Следствие

**c'est pourquoi, donc**: *Il pleuvait, c'est pourquoi nous sommes restés.*

## Цель

**pour que + subjonctif** (разные субъекты), **afin de + infinitif** (тот же субъект, более формально, чем pour):

*Je t'explique pour que tu comprennes. J'étudie afin de réussir l'examen.*

## Слова урока

| Слово | Значение |
|---|---|
| comme, puisque | так как, поскольку |
| grâce à, à cause de | благодаря, из-за |
| pour que, afin de | чтобы (разные субъекты/тот же субъект) |`,
    traps: `- **grâce à для положительного, à cause de для нейтрального/отрицательного** — не взаимозаменяемы.
- **pour que + subjonctif (разные субъекты), afin de + infinitif (тот же субъект)**.
- **comme в начале фразы = причина**, не «как» (сравнение).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите функцию: *Grâce à son aide, j'ai réussi. À cause de la pluie, le match a été annulé.*",
        reference: "1) положительная причина. 2) отрицательная причина.",
        points: ["различие grâce à и à cause de"],
      },
      {
        kind: "transform",
        prompt: "Поставьте в subjonctif или infinitif: *Je t'explique pour que tu (comprendre). J'étudie afin de (réussir).*",
        reference: "*Je t'explique pour que tu comprennes. J'étudie afin de réussir.*",
        points: ["comprennes (subjonctif)", "réussir (infinitif)"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы: причину, следствие и цель.",
        reference: "Например: *Comme il faisait froid, j'ai mis un manteau. C'est pourquoi je suis arrivé en retard. Je me suis dépêché afin d'arriver à temps.*",
        points: ["правильное использование коннекторов"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Благодаря тебе я справился. Из-за дождя мы остались дома. Я объясняю, чтобы ты понял.»",
        reference: "*Grâce à toi, j'ai réussi. À cause de la pluie, nous sommes restés à la maison. Je t'explique pour que tu comprennes.*",
        points: ["grâce à", "à cause de", "pour que"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и объясните причину и цель вашего решения.",
        reference: "Например: *Comme j'avais peu de temps, j'ai étudié afin de réussir plus vite.*",
        points: ["правильное использование коннекторов причины и цели"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-69-grace-a-vs-a-cause-de",
        cardType: "grammar",
        prompt: "В чём разница между grâce à и à cause de?",
        shortAnswer: "grâce à — положительная причина. à cause de — нейтральная/отрицательная.",
        answer: "Выбор одного вместо другого меняет оценку причины.",
        say: "Grâce à toi, j'ai réussi. À cause de la pluie, le match a été annulé.",
        tags: ["connectors"],
      },
      {
        slug: "fr-b1-69-pour-que-vs-afin-de",
        cardType: "grammar",
        prompt: "В чём разница между pour que и afin de?",
        shortAnswer: "pour que + subjonctif (разные субъекты). afin de + infinitif (тот же субъект, более формально).",
        answer: "Выбор зависит от того, совпадают ли субъекты двух частей.",
        say: "Je t'explique pour que tu comprennes. J'étudie afin de réussir.",
        tags: ["connectors"],
      },
      {
        slug: "fr-b1-69-comme-causal",
        cardType: "false-friend",
        prompt: "Что значит comme в начале фразы?",
        shortAnswer: "Причина («так как»), не сравнение («как»).",
        answer: "В начале фразы перед запятой comme почти всегда вводит причину.",
        say: "Comme il pleuvait, nous sommes restés à la maison.",
        tags: ["connectors", "false-friend"],
      },
      {
        slug: "fr-b1-69-cest-pourquoi",
        cardType: "grammar",
        prompt: "Как ввести следствие во французском?",
        shortAnswer: "c'est pourquoi, donc: *Il pleuvait, c'est pourquoi nous sommes restés.*",
        answer: "Оба варианта вводят результат предыдущего утверждения.",
        say: "Il pleuvait, c'est pourquoi nous sommes restés.",
        tags: ["connectors"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-19
  {
    moduleId: "FR-B1-19",
    videos: [
      { id: "_a4VnNoBdDg", title: "How to pronounce PLUS in French | When to pronounce the S | French pronunciation", channel: "The perfect French with Dylane" },
      { id: "-F2qAucP5EI", title: "How to pronounce AIL - AILLE in French | Lesson 28 | French pronunciation course", channel: "The perfect French with Dylane" },
      { id: "-FHXpQeFwOk", title: "Learn All French Sounds & Pronounce Words Perfectly with the IPA", channel: "Learn French with Lexie" },
    ],
    goal: "Использовать y и en вместо повторения места и количества — местоимения, которых нет в испанском/португальском.",
    body: `## En и y: наследники латинских inde и ibi

**y** (от латинского **ibi**, «там») заменяет место или «à + вещь»: *Je vais à Paris → J'y vais.* *Je pense à ce problème → J'y pense.*

**en** (от латинского **inde**, «оттуда/из этого») заменяет «de + вещь» или количество: *Je viens de Paris → J'en viens.* *J'ai trois livres → J'en ai trois.*

Испанский и португальский потеряли эти местоимения — отсюда ощущение, что им «нет перевода» напрямую, хотя функция (избежать повторения) та же, что выражают другими средствами.

## Частые случаи

*Tu penses à l'examen? — Oui, j'y pense.* *Tu as des questions? — Oui, j'en ai.*

## Слова урока

| Слово | Значение |
|---|---|
| y | там, туда, об этом (от ibi) |
| en | оттуда, этого, из этого (от inde) |`,
    traps: `- **y заменяет à + вещь/место**, en заменяет **de + вещь** или количество — разные предлоги, разные местоимения.
- **испанский/португальский не имеют прямого эквивалента** — не ищите буквальный перевод.
- **en для количества без числа**: *J'en ai trois* («у меня их три»), en обязателен, даже если число указано.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, y или en: *Je vais à Paris. J'ai trois livres. Je pense à ce problème.*",
        reference: "y (à Paris, à ce problème), en (trois livres — количество).",
        points: ["правильный выбор y или en"],
      },
      {
        kind: "transform",
        prompt: "Замените местоимением: *Je vais à Paris. Je viens de Paris.*",
        reference: "*J'y vais. J'en viens.*",
        points: ["y для à", "en для de"],
      },
      {
        kind: "produce",
        prompt: "Напишите две фразы с y и en, заменяя существительные.",
        reference: "Например: *J'y pense souvent. J'en ai besoin.*",
        points: ["правильное использование обоих местоимений"],
      },
      {
        kind: "translate",
        prompt: "Переведите, используя y или en: «Я туда иду. У меня их три.»",
        reference: "*J'y vais. J'en ai trois.*",
        points: ["y", "en"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и ответьте на вопрос «Tu penses à l'examen?» с y.",
        reference: "*Oui, j'y pense beaucoup.*",
        points: ["правильное использование y"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-19-y-etymology",
        cardType: "etymology",
        prompt: "Откуда происходит местоимение y?",
        shortAnswer: "От латинского ibi («там»): заменяет место или à + вещь.",
        answer: "Испанский и португальский потеряли это местоимение.",
        say: "Je vais à Paris → J'y vais.",
        tags: ["y-en"],
      },
      {
        slug: "fr-b1-19-en-etymology",
        cardType: "etymology",
        prompt: "Откуда происходит местоимение en?",
        shortAnswer: "От латинского inde («оттуда/из этого»): заменяет de + вещь или количество.",
        answer: "Как и y, это местоимение исчезло в испанском и португальском.",
        say: "J'ai trois livres → J'en ai trois.",
        tags: ["y-en"],
      },
      {
        slug: "fr-b1-19-en-quantity",
        cardType: "grammar",
        prompt: "Обязателен ли en для количества, даже если число указано?",
        shortAnswer: "Да: *J'en ai trois*, en обязателен вместе с числом.",
        answer: "Это легко забыть, думая, что число само по себе достаточно.",
        say: "J'en ai trois.",
        tags: ["y-en"],
      },
      {
        slug: "fr-b1-19-no-spanish-equivalent",
        cardType: "false-friend",
        prompt: "Есть ли прямой эквивалент y/en в испанском или португальском?",
        shortAnswer: "Нет — эти языки выражают ту же идею другими средствами, обычно повторяя существительное или используя другие конструкции.",
        answer: "Поэтому не стоит искать буквальный перевод — лучше понять функцию.",
        say: "J'y vais. J'en ai besoin.",
        tags: ["y-en", "false-friend"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-72
  {
    moduleId: "FR-B1-72",
    videos: [
      { id: "11KUkGmjZ30", title: "Moi Toi Lui Elle Nous Vous Eux Elles - French Emphatic/Stressed Pronouns // French Grammar Lesson 35", channel: "The perfect French with Dylane" },
      { id: "8m2IKjm8k7U", title: "French Indirect Object & Indirect Object Pronouns (coi) // French Grammar Course // Lesson 32 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "2aFGlzmmVu4", title: "How to use Direct Object Pronouns in French 🇫🇷", channel: "Learn French With Alexa" },
    ],
    goal: "Использовать два местоимения-дополнения вместе в правильном порядке.",
    body: `## Порядок: COD + COI (le/la/les перед lui/leur), но me/te/nous/vous перед le/la/les

*Je dis la vérité à Marie → Je la lui dis.* *Il me donne le livre → Il me le donne.*

## С en

*Il parle de ce problème à Marie → Il lui en parle.* («Он с ней об этом говорит.»)

## В повелительном наклонении: обратный порядок, с дефисами

*Donne-moi le livre → Donne-le-moi.* («Дай мне его.») В утвердительном повелительном местоимение COD ставится перед COI: *donne-le-moi*, не *donne-moi-le*.

## Слова урока

| Слово | Значение |
|---|---|
| je la lui dis, il me le donne | я ей это говорю, он мне это даёт |
| donne-le-moi | дай мне его |`,
    traps: `- **порядок меняется в зависимости от набора местоимений**: le/la/les + lui/leur, но me/te/nous/vous + le/la/les.
- **в повелительном наклонении — с дефисами, COD перед COI**: *donne-le-moi*, не *donne-moi-le*.
- **en всегда идёт последним** в комбинации: *il lui en parle*, не *il en lui parle*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите порядок: *Je la lui dis. Il me le donne. Donne-le-moi.*",
        reference: "la lui (COD+COI), me le (me+COD), le-moi (COD-COI в повелительном).",
        points: ["правильное распознавание порядка в разных случаях"],
      },
      {
        kind: "transform",
        prompt: "Замените местоимениями: *Je dis la vérité à Marie. Donne le livre à moi.*",
        reference: "*Je la lui dis. Donne-le-moi.*",
        points: ["la lui", "donne-le-moi"],
      },
      {
        kind: "produce",
        prompt: "Напишите две фразы с двумя местоимениями вместе.",
        reference: "Например: *Il me le donne demain. Je la lui ai dit hier.*",
        points: ["правильный порядок местоимений"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Он мне об этом говорит. Дай мне его!»",
        reference: "*Il m'en parle. Donne-le-moi!*",
        points: ["m'en", "donne-le-moi"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите фразу с двумя местоимениями вместе.",
        reference: "Например: *Je te le promets.*",
        points: ["правильный порядок двух местоимений"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-72-order-cod-coi",
        cardType: "grammar",
        prompt: "В каком порядке идут le/la/les и lui/leur?",
        shortAnswer: "COD перед COI: *Je la lui dis.*",
        answer: "Но с me/te/nous/vous порядок обратный — эти местоимения идут первыми.",
        say: "Je la lui dis.",
        tags: ["double-pronouns"],
      },
      {
        slug: "fr-b1-72-me-te-order",
        cardType: "grammar",
        prompt: "В каком порядке идут me/te/nous/vous относительно le/la/les?",
        shortAnswer: "me/te/nous/vous идут перед le/la/les: *Il me le donne.*",
        answer: "Это противоположно порядку le/la/les + lui/leur.",
        say: "Il me le donne.",
        tags: ["double-pronouns"],
      },
      {
        slug: "fr-b1-72-imperative-order",
        cardType: "grammar",
        prompt: "Какой порядок в утвердительном повелительном наклонении с двумя местоимениями?",
        shortAnswer: "COD перед COI, с дефисами: *Donne-le-moi*, не *Donne-moi-le.*",
        answer: "Это противоположно обычному порядку me + le в неимперативных фразах.",
        say: "Donne-le-moi!",
        tags: ["double-pronouns"],
      },
      {
        slug: "fr-b1-72-en-last",
        cardType: "grammar",
        prompt: "Где стоит en в комбинации с другим местоимением?",
        shortAnswer: "Всегда последним: *il lui en parle*, не *il en lui parle.*",
        answer: "en и y всегда идут после других местоимений-дополнений.",
        say: "Il lui en parle.",
        tags: ["double-pronouns"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-20
  {
    moduleId: "FR-B1-20",
    videos: [
      { id: "at-XkQPINUs", title: "Le pronom relatif DONT en français. Niveau B1 de FLE", channel: "La prof Elisabeth" },
      { id: "HIoW_gfFpGA", title: "French Conjunctions - Mais Ou Et Donc Or Ni Car, and more // French Grammar Course // Lesson 46 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "52VBeMnTN9o", title: "🔴 LIVE: French Q&A with Alexa (includes: telling the time, numbers, alors vs donc)", channel: "Learn French With Alexa" },
    ],
    goal: "Связывать идеи логическими коннекторами и следить за логикой текста с qui/que/dont/où.",
    body: `## Логические коннекторы

| Коннектор | Функция |
|---|---|
| **cependant, pourtant** | однако |
| **donc** | поэтому |
| **alors que** | в то время как (контраст) |
| **puisque** | так как (причина, известная) |

*Il est fatigué. Pourtant, il continue à travailler.* *Elle aime le sport, alors que son frère préfère lire.*

## Dont: новое относительное местоимение

**dont** заменяет «de + вещь/человек»: *Le livre dont je parle est excellent.* («Книга, о которой я говорю, отличная» — dont = de ce livre.)

*La personne dont j'ai besoin n'est pas là.* («Человек, в котором я нуждаюсь, не здесь.»)

## Слова урока

| Слово | Значение |
|---|---|
| cependant, pourtant | однако |
| alors que, dont | в то время как; который (de) |`,
    traps: `- **dont заменяет de + существительное** — не путайте с que (прямое дополнение без предлога).
- **alors que вводит контраст**, не просто время — не переводите буквально как «тогда как» в временном смысле.
- **pourtant и cependant почти синонимы**, pourtant чуть более разговорный.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите функцию: *Il est fatigué. Pourtant, il continue. Elle aime le sport, alors que son frère préfère lire.*",
        reference: "1) противопоставление (pourtant). 2) контраст (alors que).",
        points: ["различие функций коннекторов"],
      },
      {
        kind: "transform",
        prompt: "Соедините местоимением dont: *Je parle de ce livre. Le livre est excellent.*",
        reference: "*Le livre dont je parle est excellent.*",
        points: ["dont заменяет de + существительное"],
      },
      {
        kind: "produce",
        prompt: "Напишите две фразы с коннекторами cependant и alors que.",
        reference: "Например: *Le projet est difficile. Cependant, nous allons réussir. Il travaille le matin, alors que je préfère le soir.*",
        points: ["правильное использование коннекторов"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Он устал, однако продолжает. Книга, о которой я говорю, отличная.»",
        reference: "*Il est fatigué, pourtant il continue. Le livre dont je parle est excellent.*",
        points: ["pourtant", "dont"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и свяжите две идеи, используя alors que.",
        reference: "Например: *J'aime le café, alors que mon frère préfère le thé.*",
        points: ["правильное использование alors que для контраста"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-20-dont",
        cardType: "grammar",
        prompt: "Что заменяет относительное местоимение dont?",
        shortAnswer: "de + существительное: *Le livre dont je parle* (= de ce livre).",
        answer: "Это новое местоимение дополняет qui/que/où, покрывая конструкции с de.",
        say: "Le livre dont je parle est excellent.",
        tags: ["connectors"],
      },
      {
        slug: "fr-b1-20-alors-que",
        cardType: "grammar",
        prompt: "Что означает alors que?",
        shortAnswer: "«В то время как» (контраст), не просто временное «тогда».",
        answer: "Вводит противопоставление двух фактов, а не временную последовательность.",
        say: "Elle aime le sport, alors que son frère préfère lire.",
        tags: ["connectors"],
      },
      {
        slug: "fr-b1-20-pourtant-cependant",
        cardType: "grammar",
        prompt: "Чем pourtant отличается от cependant?",
        shortAnswer: "Почти синонимы («однако»); pourtant немного более разговорный.",
        answer: "Оба можно использовать взаимозаменяемо в большинстве контекстов.",
        say: "Il est fatigué, pourtant il continue.",
        tags: ["connectors"],
      },
      {
        slug: "fr-b1-20-puisque",
        cardType: "grammar",
        prompt: "Чем puisque отличается от parce que?",
        shortAnswer: "puisque вводит причину, уже известную собеседнику; parce que — любую причину, включая новую информацию.",
        answer: "Этот нюанс важен для естественности речи на более высоком уровне.",
        say: "Puisque tu es là, aide-moi.",
        tags: ["connectors"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-71
  {
    moduleId: "FR-B1-71",
    videos: [
      { id: "VZfyG22gOFk", title: "French Demonstrative Pronouns - Celui Celle Ceux Celles // French Grammar Lesson 37 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "C0aEuTKVQHI", title: "French Possessive Pronouns - Le mien Le tien // French Grammar Lesson 36 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "lJYLiEE9a5k", title: "Les pronoms démonstratifs en français. Celui-celle-ceux-celles..Niveau A2", channel: "La prof Elisabeth" },
    ],
    goal: "Использовать указательные и притяжательные местоимения, не повторяя существительное.",
    body: `## Указательные местоимения: celui/celle + -ci/-là/qui/que

| | мужской | женский |
|---|---|---|
| этот (здесь) | celui-ci | celle-ci |
| тот (там) | celui-là | celle-là |
| тот, который | celui qui/que | celle qui/que |

*J'aime ce livre, mais celui-là est meilleur.* («Мне нравится эта книга, но та лучше.») *C'est celle qui m'a aidé.* («Это та, которая мне помогла.»)

## Притяжательные местоимения: le mien, la tienne

| | мужской | женский |
|---|---|---|
| мой | le mien | la mienne |
| твой | le tien | la tienne |
| его/её | le sien | la sienne |

*Ce livre est le mien.* («Эта книга моя.») — заменяет «mon livre».

## Слова урока

| Слово | Значение |
|---|---|
| celui-ci, celle-là | этот (здесь), та (там) |
| le mien, la tienne | мой, твоя |`,
    traps: `- **celui/celle согласуются по роду с заменяемым существительным**, не с говорящим.
- **le mien/la mienne согласуются по роду существительного**, которое заменяют, не по роду владельца.
- **celui qui/que используется для «тот, который»**, не celui-ci/là в этой функции.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, что заменяет местоимение: *J'aime celui-ci. Ce livre est le mien.*",
        reference: "celui-ci заменяет конкретный предмет (мужской род). le mien заменяет «mon livre».",
        points: ["правильное понимание функции местоимений"],
      },
      {
        kind: "transform",
        prompt: "Замените существительное местоимением: *Ce livre est mon livre. Cette voiture est sa voiture.*",
        reference: "*Ce livre est le mien. Cette voiture est la sienne.*",
        points: ["le mien, la sienne"],
      },
      {
        kind: "produce",
        prompt: "Напишите две фразы, используя celui-là и le tien.",
        reference: "Например: *Je préfère celui-là. Ce stylo est le tien?*",
        points: ["правильное использование указательных и притяжательных местоимений"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Эта книга моя. Та лучше.»",
        reference: "*Ce livre est le mien. Celui-là est meilleur.*",
        points: ["le mien", "celui-là"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и сравните два предмета, используя celui-ci/celui-là.",
        reference: "Например: *Celui-ci est plus cher que celui-là.*",
        points: ["правильное использование указательных местоимений"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-71-celui-forms",
        cardType: "grammar",
        prompt: "Какие формы у указательного местоимения celui?",
        shortAnswer: "celui (м.р. ед.ч.), celle (ж.р. ед.ч.), ceux (м.р. мн.ч.), celles (ж.р. мн.ч.) + -ci/-là/qui/que.",
        answer: "Согласуются по роду и числу с заменяемым существительным.",
        say: "Celui-ci, celle-là, ceux qui...",
        tags: ["pronouns"],
      },
      {
        slug: "fr-b1-71-possessive-pronouns",
        cardType: "grammar",
        prompt: "Как сказать «это моё» (про книгу) по-французски?",
        shortAnswer: "*C'est le mien* — le mien согласуется с родом существительного (livre — м.р.), не с полом владельца.",
        answer: "Для женского существительного: *C'est la mienne.*",
        say: "Ce livre est le mien.",
        tags: ["pronouns"],
      },
      {
        slug: "fr-b1-71-celui-qui",
        cardType: "grammar",
        prompt: "Как сказать «тот, который мне помог»?",
        shortAnswer: "*Celui qui m'a aidé* — celui qui/que для «тот, который».",
        answer: "Это комбинация указательного местоимения с относительным qui/que.",
        say: "C'est celui qui m'a aidé.",
        tags: ["pronouns"],
      },
      {
        slug: "fr-b1-71-agreement-not-owner",
        cardType: "grammar",
        prompt: "С чем согласуется притяжательное местоимение (le mien/la mienne) — с владельцем или с предметом?",
        shortAnswer: "С предметом (заменяемым существительным), не с владельцем.",
        answer: "Мужчина может сказать *la mienne* про машину (voiture — ж.р.) без изменений рода по себе.",
        say: "Cette voiture est la mienne.",
        tags: ["pronouns"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-67
  {
    moduleId: "FR-B1-67",
    videos: [
      { id: "2_Fcd1N7AcU", title: "VOIR (TO SEE) Past, Present & Future (French verbs conjugated by Learn French With Alexa)", channel: "Learn French With Alexa" },
      { id: "4i0BZ7ton-g", title: "DONNER (TO GIVE) Past, Present & Future (French verbs conjugated by Learn French With Alexa)", channel: "Learn French With Alexa" },
      { id: "SuhVeyIi3YQ", title: "Préparer et faire un entretien dirigé - DELF B1 - 96 Questions", channel: "Français Facile - Easy French" },
    ],
    goal: "Передать чужую речь и вопросы в настоящем и прошедшем времени.",
    body: `## Косвенная речь в настоящем: без сдвига времени

*Il dit: «Je suis fatigué.» → Il dit qu'il est fatigué.* (dit в настоящем — время не сдвигается)

## Косвенная речь в прошедшем: сдвиг времён

*Il a dit: «Je suis fatigué.» → Il a dit qu'il était fatigué.* (a dit в прошедшем — présent → imparfait)

| Прямая речь | После «il a dit que» |
|---|---|
| présent | imparfait |
| passé composé | plus-que-parfait |
| futur simple | conditionnel présent |

## Косвенные вопросы

*Il demande: «Où vas-tu?» → Il demande où je vais.* *Il a demandé: «Est-ce que tu viens?» → Il a demandé si je venais.*

## Слова урока

| Слово | Значение |
|---|---|
| il dit que, il a dit que | он говорит, что; он сказал, что |
| il demande si/où | он спрашивает, есть ли/где |`,
    traps: `- **сдвиг времени нужен только если глагол введения (dire) сам в прошедшем**: *il dit que* (настоящее) не сдвигает, *il a dit que* (прошедшее) сдвигает.
- **est-ce que → si в косвенном вопросе**, не остаётся est-ce que.
- **вопросительное слово сохраняется, порядок утвердительный**: *où vas-tu? → où je vais*, без инверсии.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, нужен ли сдвиг времени: *Il dit qu'il est fatigué. Il a dit qu'il était fatigué.*",
        reference: "1) без сдвига (dit в настоящем). 2) со сдвигом (a dit в прошедшем, est → était).",
        points: ["правильное определение необходимости сдвига"],
      },
      {
        kind: "transform",
        prompt: "Передайте косвенной речью (прошедшее): *Il a dit: «Je viendrai demain.»*",
        reference: "*Il a dit qu'il viendrait le lendemain.*",
        points: ["futur simple → conditionnel présent"],
      },
      {
        kind: "produce",
        prompt: "Передайте косвенный вопрос: *Il a demandé: «Est-ce que tu viens?»*",
        reference: "*Il a demandé si je venais.*",
        points: ["est-ce que → si, сдвиг времени"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Он сказал, что был занят. Она спросила, где я живу.»",
        reference: "*Il a dit qu'il était occupé. Elle a demandé où j'habitais.*",
        points: ["сдвиг времени в обоих случаях"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и передайте косвенной речью то, что кто-то вам сказал.",
        reference: "Например: *Elle m'a dit qu'elle était fatiguée et qu'elle allait se reposer.*",
        points: ["правильный сдвиг времени"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-67-shift-condition",
        cardType: "grammar",
        prompt: "Когда нужен сдвиг времени в косвенной речи?",
        shortAnswer: "Только если глагол введения сам в прошедшем: *il a dit que* сдвигает, *il dit que* — нет.",
        answer: "Это ключевое условие, определяющее, нужен ли сдвиг вообще.",
        say: "Il dit qu'il est fatigué. Il a dit qu'il était fatigué.",
        tags: ["reported-speech"],
      },
      {
        slug: "fr-b1-67-futur-shift",
        cardType: "grammar",
        prompt: "Как сдвигается futur simple в косвенной речи?",
        shortAnswer: "В conditionnel présent: *«Je viendrai» → il a dit qu'il viendrait.*",
        answer: "Этот сдвиг похож на сдвиг futuro в испанском/португальском.",
        say: "Il a dit qu'il viendrait le lendemain.",
        tags: ["reported-speech"],
      },
      {
        slug: "fr-b1-67-si-question",
        cardType: "grammar",
        prompt: "Что заменяет est-ce que в косвенном вопросе?",
        shortAnswer: "si: *«Est-ce que tu viens?» → il a demandé si je venais.*",
        answer: "Вопросительные слова (où, quand, pourquoi) сохраняются сами по себе.",
        say: "Il a demandé si je venais.",
        tags: ["reported-speech"],
      },
      {
        slug: "fr-b1-67-no-inversion",
        cardType: "grammar",
        prompt: "Сохраняется ли инверсия (vas-tu) в косвенном вопросе?",
        shortAnswer: "Нет — порядок становится утвердительным: *où vas-tu? → où je vais.*",
        answer: "Это работает так же, как в других языках при передаче прямых вопросов в косвенные.",
        say: "Il demande où je vais.",
        tags: ["reported-speech"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-21
  {
    moduleId: "FR-B1-21",
    videos: [
      { id: "_G2-RrzgDE8", title: "Exprimer la certitude, l'opinion,  la possibilité et le doute. Avec indicatif ou subjonctif. A2/B1", channel: "La prof Elisabeth" },
      { id: "odqYCLoOa8M", title: "Les expressions avec le verbe AVOIR - Partie 2 - Niveau A2/B1 de FLE - 😍English subtitles available", channel: "La prof Elisabeth" },
      { id: "RmuzWEpuP6U", title: "20 Essential French Cooking Verbs + Phrases | Kitchen Vocabulary| Verbes d’action dans la cuisine", channel: "Français Facile - Easy French" },
    ],
    goal: "Выразить, поддержать и защитить мнение, используя subjonctif после отрицания мнения.",
    body: `## Выражение мнения

*Je pense que... À mon avis,... Selon moi,...* — все с индикативом в положительной форме: *Je pense qu'il a raison.*

## Согласие и несогласие

*Je suis d'accord avec toi. Je ne suis pas d'accord. Tu as raison, mais...*

## Subjonctif после отрицания мнения

**je ne pense pas que** (отрицание мнения) требует subjonctif, в отличие от положительного *je pense que* (индикатив):

*Je pense qu'il a raison.* (индикатив) → *Je ne pense pas qu'il ait raison.* (subjonctif)

## Слова урока

| Слово | Значение |
|---|---|
| à mon avis, selon moi | по-моему, по моему мнению |
| je ne pense pas que | я не думаю, что (+ subjonctif) |`,
    traps: `- **je pense que = индикатив, je ne pense pas que = subjonctif** — отрицание меняет наклонение, как и в испанском/португальском.
- **à mon avis не требует que после себя** напрямую — это вводное выражение, не глагол с que.
- **avoir raison, не être raison**: *il a raison*, не *il est raison*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите наклонение: *Je pense qu'il a raison. Je ne pense pas qu'il ait raison.*",
        reference: "1) индикатив (a). 2) subjonctif (ait) — отрицание меняет наклонение.",
        points: ["правильное определение наклонения"],
      },
      {
        kind: "transform",
        prompt: "Поставьте в отрицательную форму с subjonctif: *Je pense que c'est vrai.*",
        reference: "*Je ne pense pas que ce soit vrai.*",
        points: ["soit — subjonctif после отрицания"],
      },
      {
        kind: "produce",
        prompt: "Напишите мнение и несогласие с ним, используя à mon avis и je ne pense pas que.",
        reference: "Например: *À mon avis, ce film est excellent. Je ne pense pas que tout le monde soit d'accord.*",
        points: ["правильное выражение мнения и отрицания"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «По-моему, он прав. Я не думаю, что это правда.»",
        reference: "*À mon avis, il a raison. Je ne pense pas que ce soit vrai.*",
        points: ["à mon avis, il a raison (индикатив)", "je ne pense pas que ce soit (subjonctif)"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и выразите мнение, а затем не согласитесь с чем-то другим, используя subjonctif.",
        reference: "Например: *À mon avis, c'est une bonne idée, mais je ne pense pas que tout le monde soit d'accord.*",
        points: ["правильное использование индикатива и subjonctif"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-21-negation-mood-shift",
        cardType: "grammar",
        prompt: "Как отрицание меняет наклонение после penser que?",
        shortAnswer: "*Je pense que* — индикатив. *Je ne pense pas que* — subjonctif.",
        answer: "Это та же логика, что в испанском/португальском после отрицания мнения.",
        say: "Je pense qu'il a raison. Je ne pense pas qu'il ait raison.",
        tags: ["opinion"],
      },
      {
        slug: "fr-b1-21-avis-expressions",
        cardType: "grammar",
        prompt: "Какие выражения используются для «по-моему»?",
        shortAnswer: "à mon avis, selon moi — вводные выражения, не требующие que после себя.",
        answer: "Их можно поставить в начале или конце фразы без изменения структуры.",
        say: "À mon avis, ce film est excellent.",
        tags: ["opinion"],
      },
      {
        slug: "fr-b1-21-avoir-raison",
        cardType: "grammar",
        prompt: "Как сказать «он прав» по-французски?",
        shortAnswer: "*Il a raison* — avoir raison, не être raison.",
        answer: "Как и возраст (avoir ... ans), «быть правым» выражается через avoir, не être.",
        say: "Il a raison. Tu as raison.",
        tags: ["opinion"],
      },
      {
        slug: "fr-b1-21-etre-daccord",
        cardType: "grammar",
        prompt: "Как сказать «я согласен» по-французски?",
        shortAnswer: "*Je suis d'accord* — être d'accord avec quelqu'un.",
        answer: "Частая формула для согласия или несогласия в дискуссии.",
        say: "Je suis d'accord avec toi.",
        tags: ["opinion"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-73
  {
    moduleId: "FR-B1-73",
    videos: [
      { id: "ejjT1hHfOkg", title: "French Short Story for A2–B1 Learners: “Un week-end en famille” | Slow & Normal Speed + Quiz", channel: "The perfect French with Dylane" },
      { id: "lC_H3uOwFVU", title: "IMPROVE Your French with this Mystery Story | B1 Listening Practice", channel: "Comme une Française" },
      { id: "VUvlkih1tAk", title: "A2–B1 French Short Story “Mes traditions de Noël” 🎅 Slow & Normal Speed + Multiple-Choice Questions", channel: "The perfect French with Dylane" },
    ],
    goal: "Рассказать запомнившуюся историю, передав чувства в каждый момент.",
    body: `## Лексика чувств

| Слово | Значение |
|---|---|
| **la joie, être ravi(e)** | радость, быть в восторге |
| **la surprise, être étonné(e)** | удивление, быть удивлённым |
| **la déception, être déçu(e)** | разочарование, быть разочарованным |
| **la colère, être énervé(e)** | гнев, быть раздражённым |

## Структура рассказа с чувствами

Фон (imparfait) + событие (passé composé) + реакция (être + прилагательное чувства): *J'étais très content(e). Soudain, j'ai appris la nouvelle. J'étais choqué(e).*

## Усиление чувства

*tellement, tant*: *J'étais tellement content(e) que j'ai pleuré.* («Я был так рад, что заплакал.»)

## Слова урока

| Слово | Значение |
|---|---|
| ravi(e), étonné(e) | в восторге, удивлённый |
| déçu(e), tellement | разочарованный, настолько |`,
    traps: `- **чувства описываются через être + прилагательное**, не глагол действия: *j'étais déçu(e)*, не *je décevais*.
- **прилагательные чувств согласуются по роду**: déçu/déçue, étonné/étonnée.
- **tellement... que вводит следствие от силы чувства** — не просто усиление без связи.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите чувство: *J'étais ravi(e). J'étais déçu(e). J'étais étonné(e).*",
        reference: "восторг, разочарование, удивление.",
        points: ["правильное распознавание чувств"],
      },
      {
        kind: "transform",
        prompt: "Согласуйте прилагательное: *Elle était (déçu). Ils étaient (surpris).*",
        reference: "*Elle était déçue. Ils étaient surpris.*",
        points: ["déçue (ж.р.), surpris (мн.ч.)"],
      },
      {
        kind: "produce",
        prompt: "Расскажите короткую историю (3-4 фразы), передав чувство в конце.",
        reference: "Например: *J'attendais les résultats depuis une semaine. Quand j'ai vu la note, j'étais tellement content(e) que j'ai appelé toute ma famille.*",
        points: ["правильная структура с фоном, событием и чувством"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я была так рада, что заплакала. Он был разочарован результатом.»",
        reference: "*J'étais tellement contente que j'ai pleuré. Il était déçu du résultat.*",
        points: ["tellement... que", "déçu"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите о запомнившемся моменте, передав ваше чувство.",
        reference: "Например: *Le jour où j'ai reçu mon diplôme, j'étais tellement fier/fière que j'ai pleuré de joie.*",
        points: ["правильное использование лексики чувств"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-73-etre-feeling",
        cardType: "grammar",
        prompt: "Как описать чувство во французском?",
        shortAnswer: "être + прилагательное чувства: *j'étais déçu(e), ravi(e), étonné(e).*",
        answer: "Прилагательные согласуются по роду с говорящим.",
        say: "J'étais ravi(e) d'apprendre la nouvelle.",
        tags: ["feelings"],
      },
      {
        slug: "fr-b1-73-tellement-que",
        cardType: "grammar",
        prompt: "Что означает конструкция tellement... que?",
        shortAnswer: "«Настолько... что»: *J'étais tellement content(e) que j'ai pleuré.*",
        answer: "Вводит следствие от силы описанного чувства.",
        say: "J'étais tellement content(e) que j'ai pleuré.",
        tags: ["feelings"],
      },
      {
        slug: "fr-b1-73-story-structure",
        cardType: "grammar",
        prompt: "Какая структура эффективна для рассказа о памятном моменте?",
        shortAnswer: "Фон (imparfait) + событие (passé composé) + реакция (être + прилагательное чувства).",
        answer: "Эта структура делает рассказ живым и показывает, как менялось состояние рассказчика.",
        say: "J'étais nerveux. Soudain, j'ai appris la nouvelle. J'étais choqué(e).",
        tags: ["feelings"],
      },
      {
        slug: "fr-b1-73-decu-agreement",
        cardType: "grammar",
        prompt: "Как согласуется прилагательное déçu?",
        shortAnswer: "По роду/числу: déçu (м.р.), déçue (ж.р.), déçus (мн.ч. м.р.), déçues (мн.ч. ж.р.).",
        answer: "Как и обычное прилагательное, оно следует стандартным правилам согласования.",
        say: "Elle était déçue du résultat.",
        tags: ["feelings"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-68
  {
    moduleId: "FR-B1-68",
    videos: [
      { id: "9drC7kPyJ_Q", title: "PARTICIPE PRÉSENT and GÉRONDIF in French // French Conjugation Course // Lesson 45", channel: "The perfect French with Dylane" },
      { id: "jnZ6XK05M-s", title: "Le gérondif en français. Niveau B1 de FLE", channel: "La prof Elisabeth" },
      { id: "iGbdNzaqv2I", title: "How to form the PRESENT PARTICIPLE in French", channel: "Learn French With Alexa" },
    ],
    goal: "Использовать gérondif для одновременности и participe présent в письменной речи.",
    body: `## Gérondif: en + participe présent

**en** + причастие на -ant: *en travaillant, en mangeant.* Выражает способ или одновременность: *Il travaille en écoutant de la musique.* («Он работает, слушая музыку.»)

## Participe présent без en: более формально, письменно

Без **en**, participe présent функционирует как причастие, часто заменяя относительное предложение в письменном стиле: *Les étudiants ayant réussi l'examen...* («Студенты, успешно сдавшие экзамен...» = qui ont réussi.)

## Образование

От nous + présent, убираем -ons, добавляем -ant: *nous parlons → parlant.* Неправильные: être → étant, avoir → ayant, savoir → sachant.

## Слова урока

| Слово | Значение |
|---|---|
| en travaillant, en mangeant | работая, (по)евши |
| ayant, étant | имея, будучи |`,
    traps: `- **en + gérondif выражает одновременность/способ**, без en — формальное причастие, заменяющее придаточное.
- **неправильные participe présent**: être → étant, avoir → ayant, savoir → sachant — не выводятся из nous-формы напрямую.
- **испанский gerundio похож, но не идентичен** по частоте использования — французский gérondif используется более ограниченно, чем испанский estar + gerundio.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите функцию: *Il travaille en écoutant de la musique. Les étudiants ayant réussi l'examen sont contents.*",
        reference: "1) одновременность (gérondif). 2) формальное причастие (= qui ont réussi).",
        points: ["различие gérondif и participe présent без en"],
      },
      {
        kind: "transform",
        prompt: "Образуйте gérondif: *travailler, manger, être, avoir.*",
        reference: "*en travaillant, en mangeant, en étant, en ayant.*",
        points: ["правильное образование gérondif"],
      },
      {
        kind: "produce",
        prompt: "Напишите фразу о способе выполнения действия, используя gérondif.",
        reference: "Например: *J'ai appris le français en regardant des films.*",
        points: ["правильное использование gérondif для способа"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Он работает, слушая музыку. Я учусь, читая много книг.»",
        reference: "*Il travaille en écoutant de la musique. J'apprends en lisant beaucoup de livres.*",
        points: ["en écoutant", "en lisant"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и опишите, как вы учите французский, используя gérondif.",
        reference: "Например: *J'apprends le français en écoutant des podcasts et en parlant avec des amis.*",
        points: ["правильное использование gérondif для способа действия"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-68-gerondif",
        cardType: "grammar",
        prompt: "Как образуется gérondif, и что он выражает?",
        shortAnswer: "en + participe présent (-ant): *en travaillant* — выражает одновременность или способ.",
        answer: "Используется более ограниченно, чем испанский estar + gerundio.",
        say: "Il travaille en écoutant de la musique.",
        tags: ["gerondif"],
      },
      {
        slug: "fr-b1-68-participe-present-formal",
        cardType: "grammar",
        prompt: "Чем participe présent без en отличается от gérondif?",
        shortAnswer: "Это более формальная письменная конструкция, заменяющая относительное предложение: *les étudiants ayant réussi* (= qui ont réussi).",
        answer: "gérondif (с en) выражает способ/одновременность, participe présent без en работает как причастие.",
        say: "Les étudiants ayant réussi l'examen sont contents.",
        tags: ["gerondif"],
      },
      {
        slug: "fr-b1-68-irregular-forms",
        cardType: "grammar",
        prompt: "Какие глаголы неправильны в participe présent?",
        shortAnswer: "être → étant, avoir → ayant, savoir → sachant.",
        answer: "Эти формы не выводятся из nous-формы напрямую, как регулярные.",
        say: "En étant fatigué, j'ai continué à travailler.",
        tags: ["gerondif"],
      },
      {
        slug: "fr-b1-68-formation",
        cardType: "grammar",
        prompt: "Как образуется регулярный participe présent?",
        shortAnswer: "От nous + présent, убираем -ons, добавляем -ant: *nous parlons → parlant.*",
        answer: "Этот же корень используется и для gérondif (en parlant), и для формального причастия.",
        say: "En parlant, en mangeant, en partant.",
        tags: ["gerondif"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-75
  {
    moduleId: "FR-B1-75",
    videos: [
      { id: "Cgf69doEZ6g", title: "ALLER (To go) - Conjugated in the 5 main tenses - Focus on French pronunciation", channel: "The perfect French with Dylane" },
      { id: "hIAaOyGK8Kk", title: "Être (to be) - Conjugated in the 5 main tenses - Focus on pronunciation", channel: "The perfect French with Dylane" },
    ],
    goal: "Выделить важную часть фразы, используя c'est... qui/que и ce qui/ce que.",
    body: `## C'est... qui/que: выделение

**c'est + элемент + qui** (если выделенный элемент — подлежащее): *C'est Marie qui a téléphoné.* («Именно Мари позвонила.»)
**c'est + элемент + que** (если выделенный элемент — дополнение): *C'est ce livre que je préfère.* («Именно эту книгу я предпочитаю.»)

## Ce qui / ce que: «то, что»

**ce qui** (подлежащее): *Ce qui m'intéresse, c'est l'histoire.* («То, что меня интересует — история.»)
**ce que** (дополнение): *Ce que je préfère, c'est le cinéma.* («То, что я предпочитаю — кино.»)

## Слова урока

| Слово | Значение |
|---|---|
| c'est... qui/que | именно... (выделение) |
| ce qui, ce que | то, что (подлежащее/дополнение) |`,
    traps: `- **выбор qui/que зависит от роли выделенного элемента** (подлежащее → qui, дополнение → que), не от того, человек это или вещь.
- **ce qui/ce que работают по той же логике**, что qui/que в обычных относительных предложениях.
- **c'est... qui/que используется для акцента**, не как обычное описательное предложение.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите роль выделенного элемента: *C'est Marie qui a téléphoné. C'est ce livre que je préfère.*",
        reference: "1) подлежащее (qui). 2) дополнение (que).",
        points: ["правильное определение роли и выбор qui/que"],
      },
      {
        kind: "transform",
        prompt: "Выделите элемент: *Marie a téléphoné.* (выделить Marie)",
        reference: "*C'est Marie qui a téléphoné.*",
        points: ["c'est... qui для подлежащего"],
      },
      {
        kind: "produce",
        prompt: "Напишите две фразы с ce qui и ce que.",
        reference: "Например: *Ce qui m'intéresse, c'est l'histoire. Ce que je préfère, c'est le cinéma.*",
        points: ["правильное использование ce qui/ce que"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Именно Пьер приготовил обед. То, что меня интересует — музыка.»",
        reference: "*C'est Pierre qui a préparé le déjeuner. Ce qui m'intéresse, c'est la musique.*",
        points: ["c'est... qui", "ce qui"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и выделите важную часть фразы, используя c'est... qui.",
        reference: "Например: *C'est mon frère qui m'a appris à jouer de la guitare.*",
        points: ["правильное использование конструкции выделения"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-75-cest-qui",
        cardType: "grammar",
        prompt: "Когда используется c'est... qui?",
        shortAnswer: "Когда выделенный элемент — подлежащее: *C'est Marie qui a téléphoné.*",
        answer: "Это главная конструкция для акцентирования подлежащего во французском.",
        say: "C'est Marie qui a téléphoné.",
        tags: ["focus"],
      },
      {
        slug: "fr-b1-75-cest-que",
        cardType: "grammar",
        prompt: "Когда используется c'est... que?",
        shortAnswer: "Когда выделенный элемент — дополнение: *C'est ce livre que je préfère.*",
        answer: "Выбор между qui и que зависит от роли, не от того, человек это или вещь.",
        say: "C'est ce livre que je préfère.",
        tags: ["focus"],
      },
      {
        slug: "fr-b1-75-ce-qui",
        cardType: "grammar",
        prompt: "Что означает ce qui?",
        shortAnswer: "«То, что» — когда это подлежащее: *Ce qui m'intéresse, c'est l'histoire.*",
        answer: "Параллельно использованию qui как подлежащего в обычных относительных предложениях.",
        say: "Ce qui m'intéresse, c'est l'histoire.",
        tags: ["focus"],
      },
      {
        slug: "fr-b1-75-ce-que",
        cardType: "grammar",
        prompt: "Что означает ce que?",
        shortAnswer: "«То, что» — когда это дополнение: *Ce que je préfère, c'est le cinéma.*",
        answer: "Параллельно использованию que как дополнения в обычных относительных предложениях.",
        say: "Ce que je préfère, c'est le cinéma.",
        tags: ["focus"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-76
  {
    moduleId: "FR-B1-76",
    videos: [
      { id: "3fKevtvr9E8", title: "TOUT TOUS TOUTE ou TOUTES ?  | Ne te trompe plus !!", channel: "Français avec Pierre" },
      { id: "KpIjnPMBck8", title: "French Indefinite Pronouns - Tous Personne Chacun ... // French Grammar Course // Lesson 39 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "05f5LB0MzHU", title: "Tout Toute Tous Toutes in French - Difference, Rules & Examples | French Grammar 🇫🇷", channel: "The perfect French with Dylane" },
    ],
    goal: "Говорить о количестве точно, используя неопределённые местоимения.",
    body: `## Неопределённые местоимения

| Местоимение | Значение | Пример |
|---|---|---|
| **quelqu'un** | кто-то | *Quelqu'un a appelé.* |
| **chacun(e)** | каждый | *Chacun a son avis.* |
| **aucun(e)** | никакой | *Aucun de mes amis n'est venu.* |
| **plusieurs** | несколько | *J'ai plusieurs questions.* |
| **certains/certaines** | некоторые | *Certains préfèrent le thé.* |
| **tout/tous/toute/toutes** | весь/все | *Tout est prêt. Tous sont venus.* |

## Aucun требует ne

**aucun** работает как отрицательная конструкция с **ne**: *Aucun de mes amis n'est venu* («Никто из моих друзей не пришёл» — буквально «ни один... не пришёл»).

## Tout: четыре формы

*tout le monde* (все, все люди — ед.ч. грамматически), *tous les jours* (каждый день, м.р. мн.ч.), *toute la journée* (весь день, ж.р. ед.ч.), *toutes les filles* (все девочки, ж.р. мн.ч.).

## Слова урока

| Слово | Значение |
|---|---|
| quelqu'un, chacun | кто-то, каждый |
| aucun, plusieurs | никакой, несколько |
| tout, tous | весь, все |`,
    traps: `- **aucun требует ne перед глаголом**: *Aucun n'est venu*, не просто *Aucun est venu*.
- **tout le monde грамматически единственное число**: *Tout le monde est content*, не *sont contents*.
- **tout/tous/toute/toutes согласуются по роду и числу** с существительным, которое определяют.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите значение: *Quelqu'un a appelé. Aucun de mes amis n'est venu. Plusieurs questions restent.*",
        reference: "кто-то, никто (из друзей), несколько.",
        points: ["правильное понимание неопределённых местоимений"],
      },
      {
        kind: "transform",
        prompt: "Согласуйте tout: *(Tout) les filles sont venues. (Tout) le monde est content.*",
        reference: "*Toutes les filles sont venues. Tout le monde est content.*",
        points: ["toutes (ж.р. мн.ч.)", "tout le monde (ед.ч.)"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы, используя chacun, aucun и certains.",
        reference: "Например: *Chacun a son opinion. Aucun de nous n'est parfait. Certains préfèrent voyager seuls.*",
        points: ["правильное использование трёх местоимений"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Кто-то позвонил. Никто из моих друзей не пришёл. У каждого своё мнение.»",
        reference: "*Quelqu'un a appelé. Aucun de mes amis n'est venu. Chacun a son avis.*",
        points: ["quelqu'un", "aucun... ne", "chacun"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и используйте chacun и plusieurs в естественной фразе.",
        reference: "Например: *Chacun a plusieurs raisons de voyager.*",
        points: ["правильное использование неопределённых местоимений"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-76-aucun-ne",
        cardType: "grammar",
        prompt: "Какую конструкцию требует aucun?",
        shortAnswer: "ne перед глаголом: *Aucun de mes amis n'est venu.*",
        answer: "aucun работает как часть отрицательной конструкции, параллельно personne/rien.",
        say: "Aucun de mes amis n'est venu.",
        tags: ["indefinites"],
      },
      {
        slug: "fr-b1-76-tout-le-monde",
        cardType: "grammar",
        prompt: "Какого числа грамматически tout le monde?",
        shortAnswer: "Единственного: *Tout le monde est content*, не sont contents.",
        answer: "Хотя по смыслу речь обо всех, грамматически это ед.ч., как русское «все» часто ведёт себя во мн.ч., а здесь — наоборот.",
        say: "Tout le monde est content.",
        tags: ["indefinites"],
      },
      {
        slug: "fr-b1-76-tout-forms",
        cardType: "grammar",
        prompt: "Как согласуется tout/tous/toute/toutes?",
        shortAnswer: "По роду и числу существительного: tous les jours (м.р. мн.ч.), toute la journée (ж.р. ед.ч.).",
        answer: "Четыре формы покрывают все комбинации рода и числа.",
        say: "Toute la journée, tous les jours.",
        tags: ["indefinites"],
      },
      {
        slug: "fr-b1-76-chacun",
        cardType: "grammar",
        prompt: "Что означает chacun(e)?",
        shortAnswer: "«Каждый/каждая» — согласуется по роду, если известен род группы: *chacune des filles.*",
        answer: "В общем смысле обычно используется мужская форма chacun.",
        say: "Chacun a son avis.",
        tags: ["indefinites"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-74
  {
    moduleId: "FR-B1-74",
    videos: [
      { id: "oWH-XpE3EgU", title: "Les dictées au collège, 6e - L'accord du participe passé employé avec être (140 mots) vidéo 01", channel: "Français Facile - Easy French" },
      { id: "2OoV6IfQ3sE", title: "French Conjugation: 6 Verbs Using Avoir AND Être", channel: "Comme une Française" },
      { id: "9Fg5Rd-vp3Q", title: "Grammaire française : Passé composé avec auxiliaire être", channel: "Français Facile - Easy French" },
    ],
    goal: "Понимать и использовать пассивный залог в новостях и формальных текстах.",
    body: `## Пассив: être + причастие

*Le président a été élu.* («Президент был избран.») Причастие согласуется с подлежащим по роду/числу: *La loi a été votée.*

## Деятель: par или de

**par** для конкретного, активного деятеля: *Le livre a été écrit par Camus.* **de** для менее активного, более описательного отношения, часто с глаголами чувства/восприятия: *Il est aimé de tous.* («Он любим всеми.»)

## On: разговорная альтернатива пассиву

В разговорной речи часто предпочитают **on** + активная конструкция вместо пассива: *On a construit ce pont en 1920* вместо *Ce pont a été construit en 1920.* Обе формы верны, но on более разговорно.

## Слова урока

| Слово | Значение |
|---|---|
| a été élu, a été écrit | был избран, был написан |
| par, de | (деятель) |
| on a construit | построили (разговорно) |`,
    traps: `- **par для активного деятеля, de для более описательного/эмоционального отношения** — не взаимозаменяемы без изменения оттенка.
- **on + активная форма — частая разговорная альтернатива пассиву**, особенно когда деятель не важен.
- **причастие в пассиве согласуется с подлежащим**: *la loi a été votée* (ж.р.), *les lois ont été votées* (мн.ч.).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите деятеля (par или de) и согласование: *Le livre a été écrit par Camus. Il est aimé de tous.*",
        reference: "par — конкретный деятель (Camus). de — описательное отношение (tous).",
        points: ["правильное различие par и de"],
      },
      {
        kind: "transform",
        prompt: "Переформулируйте пассив разговорно с on: *Ce pont a été construit en 1920.*",
        reference: "*On a construit ce pont en 1920.*",
        points: ["on + активная форма вместо пассива"],
      },
      {
        kind: "produce",
        prompt: "Напишите новость в пассивном залоге, используя être + причастие и par.",
        reference: "Например: *Le nouveau musée a été inauguré par le maire hier.*",
        points: ["правильное согласование и использование par"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Президент был избран. Эту песню любят все.»",
        reference: "*Le président a été élu. Cette chanson est aimée de tous.*",
        points: ["a été élu", "est aimée de"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите новость в пассивном залоге.",
        reference: "Например: *Un nouveau pont a été construit par la ville cette année.*",
        points: ["правильное использование пассива"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-74-passive-formation",
        cardType: "grammar",
        prompt: "Как образуется пассивный залог во французском?",
        shortAnswer: "être + причастие, согласованное по роду/числу с подлежащим: *la loi a été votée.*",
        answer: "Частотен в новостях и формальных текстах.",
        say: "Le président a été élu.",
        tags: ["passive-voice"],
      },
      {
        slug: "fr-b1-74-par-vs-de",
        cardType: "grammar",
        prompt: "В чём разница между par и de как предлогами деятеля в пассиве?",
        shortAnswer: "par — конкретный активный деятель. de — описательное/эмоциональное отношение.",
        answer: "*écrit par Camus* (конкретный автор) vs. *aimé de tous* (общее отношение).",
        say: "Le livre a été écrit par Camus. Il est aimé de tous.",
        tags: ["passive-voice"],
      },
      {
        slug: "fr-b1-74-on-alternative",
        cardType: "grammar",
        prompt: "Какая разговорная альтернатива пассиву существует во французском?",
        shortAnswer: "on + активная форма: *On a construit ce pont* вместо *Ce pont a été construit.*",
        answer: "Обе формы правильны, но on более частотно в разговорной речи.",
        say: "On a construit ce pont en 1920.",
        tags: ["passive-voice"],
      },
      {
        slug: "fr-b1-74-agreement",
        cardType: "grammar",
        prompt: "Как согласуется причастие в пассивном залоге?",
        shortAnswer: "По роду и числу с подлежащим: *la loi a été votée, les lois ont été votées.*",
        answer: "Тот же принцип согласования, что у être-глаголов в passé composé.",
        say: "La loi a été votée hier.",
        tags: ["passive-voice"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-22
  {
    moduleId: "FR-B1-22",
    videos: [
      { id: "oeohOl4ox-w", title: "The Secret to Mastering Reading in French | French Consonants Explained for Beginners", channel: "Learn French with Lexie" },
      { id: "HIlqmonYICw", title: "Learn To Pronounce French Consonants Like A Native | FRENCH PRONUNCIATION Basics", channel: "Learn French with Lexie" },
      { id: "-zNiTIOth9o", title: "How to pronounce the “euil” sound in French", channel: "Comme une Française" },
    ],
    goal: "Расшифровывать незнакомые французские слова через латинские звуковые законы.",
    body: `## ca → cha (палатализация)

Латинское **ca-** во французском перешло в **cha-**: лат. *cantare* → фр. *chanter* («петь»), лат. *camera* → фр. *chambre* («комната»), лат. *caballus* → фр. *cheval* («лошадь»). Испанский/португальский сохранили звук [k] (*cantar, cámara, caballo*) — это систематическое отличие помогает узнавать родственные слова.

## Выпадение интервокального согласного

Согласная между гласными часто выпадала: лат. *maturus* → фр. *mûr* (испанский сохранил: *maduro*). Лат. *vita* → фр. *vie* (исп. *vida*).

## s + согласная → é- (протеза) или ^

Начальное **s + согласная** в старофранцузском превратилось в **é-**: лат. *schola* → фр. *école* (исп. *escuela*). Внутри слова s перед согласной часто исчезла, оставив циркумфлекс: лат. *hospitalis* → фр. *hôpital* (исп. *hospital*).

## Слова урока

| Слово | От латинского | Испанский эквивалент |
|---|---|---|
| chanter, chambre, cheval | cantare, camera, caballus | cantar, cámara, caballo |
| mûr, vie | maturus, vita | maduro, vida |
| école, hôpital | schola, hospitalis | escuela, hospital |`,
    traps: `- **ca → cha — систематический звуковой закон**, не случайность — помогает расшифровать десятки слов.
- **циркумфлекс (^) часто сигнализирует об исчезнувшей s** — сравнение с испанским (hospital → hôpital) подтверждает это.
- **не все слова следуют этим законам одинаково** — это тенденции, а не абсолютные правила без исключений.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Используя закон ca → cha, угадайте французское слово от латинского *campus* (поле) — сравните с испанским *campo*.",
        reference: "*champ* — ca → cha, как в chanter/cantar.",
        points: ["применение закона ca → cha к новому слову"],
      },
      {
        kind: "transform",
        prompt: "Используя циркумфлекс как след s, угадайте французское слово от латинского *insula* (остров) — испанское *isla*.",
        reference: "*île* — выпадение s, циркумфлекс на месте.",
        points: ["применение закона выпадения s"],
      },
      {
        kind: "produce",
        prompt: "Найдите в тексте слово с циркумфлексом и предложите его испанский родственник.",
        reference: "Например: *forêt* (лес) — испанское *floresta* (менее очевидная связь, но оба от латинского корня с выпавшей/изменённой согласной).",
        points: ["применение звуковых законов для расшифровки"],
      },
      {
        kind: "translate",
        prompt: "Зная закон ca → cha, определите, что значит *château* (сравните с испанским *castillo*).",
        reference: "«Замок» — château от лат. castellum,ca → cha.",
        points: ["применение закона для расшифровки значения"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите три слова с ca → cha: chanter, chambre, cheval.",
        reference: "*chanter, chambre, cheval.*",
        points: ["правильное произношение"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-22-ca-cha",
        cardType: "etymology",
        prompt: "Что случилось с латинским ca- во французском?",
        shortAnswer: "Перешло в cha-: *cantare → chanter*, *caballus → cheval*. Испанский сохранил [k]: cantar, caballo.",
        answer: "Этот систематический звуковой закон помогает узнавать десятки родственных слов.",
        say: "Chanter, chambre, cheval.",
        tags: ["sound-laws"],
      },
      {
        slug: "fr-b1-22-intervocalic-loss",
        cardType: "etymology",
        prompt: "Что случилось с согласной между гласными во французском?",
        shortAnswer: "Часто выпадала: *maturus → mûr*, *vita → vie*. Испанский сохранил: maduro, vida.",
        answer: "Циркумфлекс часто отмечает место исчезнувшей согласной.",
        say: "Mûr, vie.",
        tags: ["sound-laws"],
      },
      {
        slug: "fr-b1-22-s-protese",
        cardType: "etymology",
        prompt: "Что случилось с начальным s + согласная во французском?",
        shortAnswer: "Превратилось в é-: *schola → école*. Испанский сохранил: escuela.",
        answer: "Это протетическая гласная, добавленная перед трудным для произношения сочетанием.",
        say: "École, (lat. schola, esp. escuela).",
        tags: ["sound-laws"],
      },
      {
        slug: "fr-b1-22-circonflexe-s",
        cardType: "etymology",
        prompt: "Что часто означает циркумфлекс в середине французского слова?",
        shortAnswer: "След исчезнувшей s: *hospitalis → hôpital* (исп. hospital).",
        answer: "Сравнение с испанским, сохранившим s, подтверждает эту закономерность.",
        say: "Hôpital, (esp. hospital).",
        tags: ["sound-laws"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-77
  {
    moduleId: "FR-B1-77",
    videos: [
      { id: "o1J-brvr0kE", title: "Dictée en français. La lettre de motivation.", channel: "Français avec Pierre" },
      { id: "I7vHWO0_PVQ", title: "Dialogues  en français - L'interview / l'émission à la radio Niveau B1-B2 (02)", channel: "Français Facile - Easy French" },
      { id: "jL2FPihD6b4", title: "Dictée en français. Lettre de réclamation (Niv. B1, B2...)", channel: "Français avec Pierre" },
    ],
    goal: "Пройти собеседование и написать сопроводительное письмо (lettre de motivation).",
    body: `## Структура lettre de motivation

1. **Introduction**: почему вы пишете, на какую позицию.
2. **Corps**: ваш опыт/навыки, релевантные для позиции.
3. **Motivation**: почему именно эта компания/позиция.
4. **Conclusion**: готовность к собеседованию, формула вежливости.

*Je me permets de vous écrire pour vous proposer ma candidature au poste de...*

## Частые вопросы на собеседовании

*Parlez-moi de vous. Quelles sont vos qualités/défauts? Pourquoi voulez-vous ce poste? Où vous voyez-vous dans cinq ans?*

## Формулы вежливости для письма

*Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.* (очень формальное закрытие)

## Слова урока

| Слово | Значение |
|---|---|
| la candidature, le poste | кандидатура, должность |
| les qualités, les défauts | достоинства, недостатки |`,
    traps: `- **je me permets de + infinitif — формальная вежливая формула** для начала письма, не используется в разговорной речи.
- **формулы закрытия письма фиксированы** (je vous prie d'agréer...) — их нельзя сокращать или менять порядок слов произвольно.
- **défauts на собеседовании нужно формулировать конструктивно**, не как простое признание слабости.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите часть письма: *Je me permets de vous écrire... Je vous prie d'agréer mes salutations distinguées.*",
        reference: "1) введение. 2) закрытие.",
        points: ["правильное распознавание структуры письма"],
      },
      {
        kind: "transform",
        prompt: "Переформулируйте более формально: «Je veux ce poste parce que c'est intéressant.»",
        reference: "*Je souhaite ce poste parce qu'il correspond à mes compétences et à mes objectifs professionnels.*",
        points: ["более формальная и развёрнутая формулировка"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткое сопроводительное письмо (4-5 фраз) для вакансии разработчика.",
        reference: "Например: *Je me permets de vous écrire pour vous proposer ma candidature au poste de développeur. Mon expérience en programmation correspond à vos besoins. Je suis motivé(e) par les projets de votre entreprise. Je reste à votre disposition pour un entretien.*",
        points: ["правильная структура и формальный регистр"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Расскажите о себе. Почему вы хотите эту должность?»",
        reference: "*Parlez-moi de vous. Pourquoi voulez-vous ce poste?*",
        points: ["частые вопросы собеседования"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и ответьте на вопрос «Parlez-moi de vous» за 30 секунд.",
        reference: "Например: *Je m'appelle [prénom], j'ai [âge] ans et je travaille dans le développement depuis cinq ans.*",
        points: ["правильный и профессиональный ответ"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-77-letter-structure",
        cardType: "grammar",
        prompt: "Какая структура у lettre de motivation?",
        shortAnswer: "Introduction, corps (опыт/навыки), motivation, conclusion.",
        answer: "Эта структура стандартна для французских сопроводительных писем.",
        say: "Je me permets de vous écrire pour vous proposer ma candidature.",
        tags: ["job-search"],
      },
      {
        slug: "fr-b1-77-je-me-permets",
        cardType: "grammar",
        prompt: "Что означает формула je me permets de + infinitif?",
        shortAnswer: "Формальная вежливая формула для начала письма — «позвольте мне...».",
        answer: "Используется только в письменной формальной речи, не в разговоре.",
        say: "Je me permets de vous écrire.",
        tags: ["job-search"],
      },
      {
        slug: "fr-b1-77-closing-formula",
        cardType: "grammar",
        prompt: "Какая формула используется для закрытия очень формального письма?",
        shortAnswer: "*Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.*",
        answer: "Эта формула фиксирована и не должна изменяться произвольно.",
        say: "Je vous prie d'agréer mes salutations distinguées.",
        tags: ["job-search"],
      },
      {
        slug: "fr-b1-77-interview-questions",
        cardType: "grammar",
        prompt: "Какие частые вопросы задают на собеседовании?",
        shortAnswer: "Parlez-moi de vous. Quelles sont vos qualités/défauts? Pourquoi voulez-vous ce poste?",
        answer: "Подготовка ответов на эти вопросы — стандартная часть подготовки к собеседованию.",
        say: "Parlez-moi de vous.",
        tags: ["job-search"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-78
  {
    moduleId: "FR-B1-78",
    videos: [
      { id: "9LWAjeG_dKs", title: "Le système éducatif français 👩‍🎓👨‍🎓", channel: "Français avec Pierre" },
      { id: "F5O6D8gOIQM", title: "TEF - Test d’évaluation de Français - Compréhension écrite (CE) Exercice 1 -5 13 questions (Exemple)", channel: "Français Facile - Easy French" },
      { id: "_AB5DzB7qbg", title: "DELF Pro B1 - Exemples de sujets - compréhension de l'oral", channel: "Français Facile - Easy French" },
    ],
    goal: "Говорить об образовании и понимать описание курса.",
    body: `## Французская система образования

| Уровень | Название |
|---|---|
| начальная школа | **école primaire** |
| средняя школа (младшая) | **collège** |
| средняя школа (старшая) | **lycée** |
| университет | **université** |
| диплом бакалавра (3 года) | **licence** |
| диплом магистра (2 года) | **master** |

## Учёба за границей

*J'ai étudié à l'étranger pendant un an. J'ai fait un échange universitaire.* («Я учился за границей год. Я участвовал в университетском обмене.»)

## Чтение описания курса

Частые элементы: **objectifs** (цели курса), **prérequis** (необходимые предварительные знания), **durée** (продолжительность), **modalités d'évaluation** (способ оценки).

## Слова урока

| Слово | Значение |
|---|---|
| le collège, le lycée | средняя школа (младшая/старшая) |
| la licence, le master | бакалавр, магистр |
| les prérequis | предварительные требования |`,
    traps: `- **collège ≠ колледж в русском смысле** — это именно младшая средняя школа во Франции, не высшее образование.
- **licence — степень бакалавра (3 года)**, не «лицензия» в русском смысле.
- **французская система отличается от англо-американской** — не путайте college/collège.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите уровень: collège, lycée, université.",
        reference: "младшая средняя школа, старшая средняя школа, университет.",
        points: ["правильное понимание французской системы образования"],
      },
      {
        kind: "transform",
        prompt: "Исправьте ложный друг: «J'ai étudié dans un collège» (имея в виду высшее учебное заведение).",
        reference: "*J'ai étudié dans une université.* (collège — не высшее образование во французской системе)",
        points: ["правильное использование université вместо collège"],
      },
      {
        kind: "produce",
        prompt: "Опишите своё образование (3 фразы), используя термины французской системы.",
        reference: "Например: *J'ai étudié au lycée, puis j'ai fait une licence en informatique à l'université.*",
        points: ["правильное использование терминов французской системы"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я учился за границей год. У меня диплом магистра.»",
        reference: "*J'ai étudié à l'étranger pendant un an. J'ai un master.*",
        points: ["à l'étranger", "un master"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите о своём образовании.",
        reference: "Например: *J'ai fait ma licence en économie, puis un master en gestion.*",
        points: ["правильное использование терминов образования"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-78-college-false-friend",
        cardType: "false-friend",
        prompt: "Что означает collège во французской системе образования?",
        shortAnswer: "Младшая средняя школа, не высшее учебное заведение.",
        answer: "Это ложный друг для англо- и русскоговорящих, ожидающих «колледж» как высшее образование.",
        say: "J'ai étudié au collège, puis au lycée.",
        tags: ["education", "false-friend"],
      },
      {
        slug: "fr-b1-78-licence",
        cardType: "false-friend",
        prompt: "Что означает licence в контексте образования?",
        shortAnswer: "Диплом бакалавра (3 года), не «лицензия» в обычном смысле.",
        answer: "Этот термин специфичен для французской системы высшего образования.",
        say: "J'ai une licence en informatique.",
        tags: ["education", "false-friend"],
      },
      {
        slug: "fr-b1-78-system-levels",
        cardType: "grammar",
        prompt: "Какие основные уровни французской системы образования?",
        shortAnswer: "école primaire, collège, lycée, université (licence, master).",
        answer: "Знание этой последовательности помогает понимать описания образования и курсов.",
        say: "École primaire, collège, lycée, université.",
        tags: ["education"],
      },
      {
        slug: "fr-b1-78-course-description",
        cardType: "grammar",
        prompt: "Какие элементы обычно включает описание курса?",
        shortAnswer: "objectifs (цели), prérequis (требования), durée (продолжительность), modalités d'évaluation (оценка).",
        answer: "Знание этих терминов помогает быстро понять суть курса.",
        say: "Quels sont les prérequis pour ce cours?",
        tags: ["education"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-79
  {
    moduleId: "FR-B1-79",
    videos: [
      { id: "CQ80LqQnErQ", title: "How to Agree or Disagree in French & Voice Your Opinion", channel: "Comme une Française" },
      { id: "d0oLiwmqJI0", title: "Practice Your French With My Favorite French News Outlets", channel: "Comme une Française" },
      { id: "-jsAn27LcI8", title: "Everyday French vs Traditional French w/ Chase In French!", channel: "Learn French With Alexa" },
    ],
    goal: "Обсудить экологическую проблему, высказать мнение и предложить решения.",
    body: `## Лексика экологии

| Слово | Значение |
|---|---|
| **le réchauffement climatique** | глобальное потепление |
| **les déchets, recycler** | отходы, перерабатывать |
| **les énergies renouvelables** | возобновляемая энергия |
| **l'empreinte carbone** | углеродный след |

## Высказывание мнения о проблеме

*Je pense qu'il faut agir rapidement. C'est un problème urgent.*

## Предложение решений

**il faudrait** (условное от il faut, мягче) + инфинитив: *Il faudrait réduire notre consommation d'énergie.* **on devrait**: *On devrait recycler plus.*

## Слова урока

| Слово | Значение |
|---|---|
| le réchauffement climatique, recycler | глобальное потепление, перерабатывать |
| il faudrait, on devrait | следовало бы, нам стоило бы |`,
    traps: `- **il faudrait мягче, чем il faut** — предложение, а не требование.
- **énergies renouvelables, не énergies renouvelées** — «обновляемая» не то же, что «возобновляемая».
- **empreinte carbone — устойчивое словосочетание**, не переводится буквально по частям.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите тему: *le réchauffement climatique, les énergies renouvelables, l'empreinte carbone.*",
        reference: "глобальное потепление, возобновляемая энергия, углеродный след.",
        points: ["правильное понимание экологической лексики"],
      },
      {
        kind: "transform",
        prompt: "Смягчите требование: *Il faut recycler plus.*",
        reference: "*Il faudrait recycler plus.*",
        points: ["il faudrait вместо il faut для мягкого предложения"],
      },
      {
        kind: "produce",
        prompt: "Предложите два решения экологической проблемы, используя il faudrait и on devrait.",
        reference: "Например: *Il faudrait développer plus les énergies renouvelables. On devrait réduire nos déchets.*",
        points: ["правильное использование условных предложений решения"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Нужно действовать быстро. Нам следовало бы сократить потребление энергии.»",
        reference: "*Il faut agir rapidement. Il faudrait réduire notre consommation d'énergie.*",
        points: ["il faut (прямое)", "il faudrait (мягкое предложение)"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и предложите решение экологической проблемы.",
        reference: "Например: *On devrait tous essayer de recycler plus et de consommer moins d'énergie.*",
        points: ["правильное предложение решения"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-79-il-faudrait",
        cardType: "grammar",
        prompt: "Чем il faudrait мягче, чем il faut?",
        shortAnswer: "il faudrait — conditionnel, предложение. il faut — présent, прямое требование.",
        answer: "Эта мягкость полезна при предложении решений, не навязывая их.",
        say: "Il faudrait réduire notre consommation d'énergie.",
        tags: ["environment"],
      },
      {
        slug: "fr-b1-79-energies-renouvelables",
        cardType: "false-friend",
        prompt: "Что означает énergies renouvelables?",
        shortAnswer: "«Возобновляемая энергия», не «обновляемая/обновлённая».",
        answer: "renouvelable означает «то, что можно возобновить», специфичный термин экологии.",
        say: "Il faudrait développer les énergies renouvelables.",
        tags: ["environment", "false-friend"],
      },
      {
        slug: "fr-b1-79-empreinte-carbone",
        cardType: "grammar",
        prompt: "Что означает l'empreinte carbone?",
        shortAnswer: "«Углеродный след» — устойчивое словосочетание, не переводится по частям.",
        answer: "Частый термин в экологических дискуссиях и новостях.",
        say: "Réduire son empreinte carbone.",
        tags: ["environment"],
      },
      {
        slug: "fr-b1-79-on-devrait",
        cardType: "grammar",
        prompt: "Как предложить решение, используя on devrait?",
        shortAnswer: "*On devrait recycler plus* — on + devoir в conditionnel, мягкое коллективное предложение.",
        answer: "on обобщает предложение на всех, не указывая конкретно, кто должен действовать.",
        say: "On devrait recycler plus.",
        tags: ["environment"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-80
  {
    moduleId: "FR-B1-80",
    videos: [
      { id: "ZP7DSdlq2fk", title: "Le sport est-il vraiment bon pour la santé ? - 5 minutes de français", channel: "Français avec Pierre" },
      { id: "7PLtp97T7Mk", title: "Podcast en Français : Le Sport !", channel: "Français avec Pierre" },
      { id: "5eNgEQ2ptIw", title: "Vocabulaire - Les sports + Dialogues  Français Facile - Easy French @frenchonline", channel: "Français Facile - Easy French" },
    ],
    goal: "Обсудить здоровый образ жизни и дать совет, используя conditionnel и subjonctif.",
    body: `## Лексика здоровья и образа жизни

| Слово | Значение |
|---|---|
| **le stress, se détendre** | стресс, расслабляться |
| **une alimentation équilibrée** | сбалансированное питание |
| **faire du sport, l'exercice** | заниматься спортом, упражнение |
| **le sommeil, dormir suffisamment** | сон, спать достаточно |

## Совет с conditionnel

*Tu devrais faire plus de sport. À ta place, je dormirais plus.*

## Совет с subjonctif (после il est important que, il vaut mieux que)

*Il est important que tu te reposes. Il vaut mieux que vous mangiez équilibré.*

## Слова урока

| Слово | Значение |
|---|---|
| se détendre, une alimentation équilibrée | расслабляться, сбалансированное питание |
| il vaut mieux que | лучше, чтобы |`,
    traps: `- **il vaut mieux que + subjonctif** (разные субъекты), но **il vaut mieux + infinitif** (общий совет без конкретного субъекта).
- **se détendre — возвратный глагол**: *je me détends*, не *je détends*.
- **alimentation équilibrée, не nourriture équilibrée** в этом устойчивом словосочетании.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите форму совета: *Tu devrais faire plus de sport. Il est important que tu te reposes.*",
        reference: "1) conditionnel (devrais). 2) subjonctif после il est important que.",
        points: ["правильное распознавание форм совета"],
      },
      {
        kind: "transform",
        prompt: "Поставьте в subjonctif: *Il vaut mieux que tu (manger) équilibré. Il est important que vous (dormir) suffisamment.*",
        reference: "*Il vaut mieux que tu manges équilibré. Il est important que vous dormiez suffisamment.*",
        points: ["manges, dormiez — subjonctif"],
      },
      {
        kind: "produce",
        prompt: "Дайте два совета о здоровом образе жизни: один с conditionnel, один с subjonctif.",
        reference: "Например: *Tu devrais dormir plus. Il est important que tu fasses de l'exercice régulièrement.*",
        points: ["правильное использование обеих форм совета"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Тебе следовало бы заниматься спортом. Важно, чтобы ты отдыхал.»",
        reference: "*Tu devrais faire du sport. Il est important que tu te reposes.*",
        points: ["devrais", "il est important que tu te reposes"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и дайте совет о здоровом образе жизни.",
        reference: "Например: *Il vaut mieux que tu manges équilibré et que tu dormes suffisamment.*",
        points: ["правильное использование subjonctif в совете"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-80-il-vaut-mieux-que",
        cardType: "grammar",
        prompt: "Какое наклонение требует il vaut mieux que?",
        shortAnswer: "Subjonctif: *Il vaut mieux que tu manges équilibré.*",
        answer: "Без que, с инфинитивом, субъект не указан: *Il vaut mieux manger équilibré* (общий совет).",
        say: "Il vaut mieux que tu manges équilibré.",
        tags: ["health-lifestyle"],
      },
      {
        slug: "fr-b1-80-se-detendre",
        cardType: "grammar",
        prompt: "Является ли détendre возвратным глаголом?",
        shortAnswer: "Да, в значении «расслабляться»: *je me détends*, не *je détends* (это значило бы «я расслабляю [что-то]»).",
        answer: "Без se глагол означал бы, что субъект расслабляет что-то другое, а не себя.",
        say: "Je me détends en lisant.",
        tags: ["health-lifestyle"],
      },
      {
        slug: "fr-b1-80-alimentation-equilibree",
        cardType: "grammar",
        prompt: "Как сказать «сбалансированное питание»?",
        shortAnswer: "*une alimentation équilibrée* — устойчивое словосочетание, не nourriture équilibrée.",
        answer: "alimentation относится к питанию как процессу/рациону, nourriture — к самой еде.",
        say: "Une alimentation équilibrée est importante.",
        tags: ["health-lifestyle"],
      },
      {
        slug: "fr-b1-80-advice-forms",
        cardType: "grammar",
        prompt: "Какие две формы совета рассмотрены в этом уроке?",
        shortAnswer: "conditionnel (tu devrais) и subjonctif после il est important que / il vaut mieux que.",
        answer: "Обе формы работают для совета, но с разной грамматической структурой.",
        say: "Tu devrais te reposer. Il est important que tu te reposes.",
        tags: ["health-lifestyle"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-81
  {
    moduleId: "FR-B1-81",
    videos: [
      { id: "LsN57baOrg0", title: "I Review the BEST French Online Language Schools", channel: "The perfect French with Dylane" },
      { id: "1e6gwhlD0po", title: "Dialogues en français (style karaoké) écoutez et répétez, no 37", channel: "Français Facile - Easy French" },
      { id: "h5BIBDYmcdw", title: "Dialogues en français (style karaoké) écoutez et répétez, no 1", channel: "Français Facile - Easy French" },
    ],
    goal: "Следить за основными темами новости по радио или в интернете, узнавая язык заголовков.",
    body: `## Язык заголовков

Заголовки часто опускают артикли и используют настоящее время даже для прошлых событий (présent de narration): *Le président annonce de nouvelles mesures.* («Президент объявляет новые меры» — даже если это уже произошло.)

## Введение в номинальный стиль

Новости часто используют существительные вместо глаголов для компактности: *L'augmentation des prix inquiète les consommateurs.* («Рост цен беспокоит потребителей» — вместо «Les prix augmentent et cela inquiète...»)

## Структура новости

**lead** (первая фраза с ключевыми фактами) → развитие → контекст/реакции.

## Слова урока

| Слово | Значение |
|---|---|
| annoncer, les mesures | объявлять, меры |
| l'augmentation, inquiéter | рост, беспокоить |`,
    traps: `- **présent de narration в заголовках не означает, что событие происходит сейчас** — это стилистический приём для живости.
- **номинальный стиль (существительные вместо глаголов) компактнее, но требует привыкания** при чтении.
- **первая фраза новости почти всегда содержит главную информацию** — так же, как в других языках.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите время события: *Le président annonce de nouvelles mesures.* (заголовок о прошедшем событии)",
        reference: "Présent de narration — событие уже произошло, но описано в настоящем для живости.",
        points: ["понимание présent de narration в заголовках"],
      },
      {
        kind: "transform",
        prompt: "Преобразуйте в номинальный стиль: «Les prix augmentent et cela inquiète les gens.»",
        reference: "*L'augmentation des prix inquiète les gens.*",
        points: ["номинализация для компактности"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткий заголовок новости (présent de narration) о вымышленном событии.",
        reference: "Например: *La ville inaugure un nouveau parc.*",
        points: ["правильное использование présent de narration"],
      },
      {
        kind: "translate",
        prompt: "Переведите заголовок: «Правительство объявляет новые меры по экологии.»",
        reference: "*Le gouvernement annonce de nouvelles mesures écologiques.*",
        points: ["présent de narration в заголовке"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и передайте основную идею вымышленной новости.",
        reference: "Например: *La nouvelle dit que le gouvernement va investir dans les transports publics.*",
        points: ["правильное извлечение основной идеи"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-81-present-narration",
        cardType: "grammar",
        prompt: "Что такое présent de narration в заголовках новостей?",
        shortAnswer: "Использование настоящего времени для уже произошедшего события, для живости: *Le président annonce...*",
        answer: "Это стилистический приём, а не указание на то, что событие происходит прямо сейчас.",
        say: "Le président annonce de nouvelles mesures.",
        tags: ["news"],
      },
      {
        slug: "fr-b1-81-nominal-style",
        cardType: "grammar",
        prompt: "Что такое номинальный стиль в новостях?",
        shortAnswer: "Использование существительных вместо глаголов для компактности: *l'augmentation des prix* вместо *les prix augmentent*.",
        answer: "Этот стиль часто встречается в заголовках и начале статей.",
        say: "L'augmentation des prix inquiète les consommateurs.",
        tags: ["news"],
      },
      {
        slug: "fr-b1-81-headline-articles",
        cardType: "grammar",
        prompt: "Что часто опускается в заголовках французских новостей?",
        shortAnswer: "Артикли — для компактности и стилистического эффекта.",
        answer: "Это делает заголовки короче, но иногда труднее для понимания на первый взгляд.",
        say: "Président annonce mesures. (упрощённый стиль заголовка)",
        tags: ["news"],
      },
      {
        slug: "fr-b1-81-news-structure",
        cardType: "grammar",
        prompt: "Где обычно находится ключевая информация в новости?",
        shortAnswer: "В первой фразе (lead) — кто, что, когда.",
        answer: "Это помогает быстро понять суть новости без чтения всего текста.",
        say: "Le gouvernement annonce de nouvelles mesures écologiques.",
        tags: ["news"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-88
  {
    moduleId: "FR-B1-88",
    videos: [
      { id: "thNGONuv72w", title: "Comprendre une émission/une interview de radio | DELF B1-B2 | Compréhension orale", channel: "Français Facile - Easy French" },
      { id: "-4Oiou_AeaE", title: "Entraînement au DELF B1- Compréhension oral - Exemple: les clés de l'interview + questions +corrigés", channel: "Français Facile - Easy French" },
      { id: "nvlmO9kasBc", title: "DELF B1 Compréhension Orale 🎧✍️", channel: "Français avec Pierre" },
    ],
    goal: "Понимать радиоинтервью и дебаты, отвечая на детальные вопросы (DELF B1 аудирование).",
    body: `## Стратегия для интервью и дебатов

1. Первое прослушивание: общая тема и участники.
2. Второе прослушивание: детали (цифры, имена, мнения каждого участника).

## Распознавание мнений в дебатах

*Selon [имя], ... Pour sa part, [имя] pense que... Il/elle est pour/contre...*

## Частые детальные вопросы DELF B1

Вопросы часто спрашивают: конкретную причину, цифру, имя, или «почему X думает Y» — не только общую идею.

## Слова урока

| Слово | Значение |
|---|---|
| selon, pour sa part | по мнению, со своей стороны |
| être pour/contre | быть за/против |`,
    traps: `- **детальные вопросы DELF B1 требуют второго прослушивания** — не пытайтесь всё понять с первого раза.
- **selon [имя] вводит чужое мнение**, не ваше собственное.
- **être pour/contre без de**: *il est pour cette idée*, не *il est pour de cette idée*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "В дебате «Selon Marie, il faut agir. Pour sa part, Paul pense que c'est trop tôt» определите позицию каждого.",
        reference: "Marie — за немедленные действия. Paul — считает, что слишком рано.",
        points: ["правильное распознавание позиций участников"],
      },
      {
        kind: "transform",
        prompt: "Перефразируйте: «Marie dit qu'il faut agir.» используя selon.",
        reference: "*Selon Marie, il faut agir.*",
        points: ["selon для введения чужого мнения"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткий отрывок дебата (3-4 фразы) с двумя противоположными мнениями.",
        reference: "Например: *Selon Marie, le télétravail est positif. Pour sa part, Paul pense que cela isole les employés.*",
        points: ["правильная структура с противоположными мнениями"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «По мнению Марии, нужно действовать быстро. Поль, со своей стороны, думает, что это слишком рано.»",
        reference: "*Selon Marie, il faut agir rapidement. Pour sa part, Paul pense que c'est trop tôt.*",
        points: ["selon", "pour sa part"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и представьте мнение «за» и мнение «против» по теме.",
        reference: "Например: *Certains sont pour le télétravail, d'autres sont contre, car cela peut isoler les employés.*",
        points: ["правильное представление противоположных позиций"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-88-two-listens",
        cardType: "grammar",
        prompt: "Какая стратегия эффективна для дебатов/интервью на DELF B1?",
        shortAnswer: "Первое прослушивание — общая тема; второе — детали (цифры, имена, мнения).",
        answer: "Детальные вопросы DELF B1 почти всегда требуют второго прослушивания.",
        say: "Premièrement, l'idée générale; ensuite, les détails.",
        tags: ["delf-b1"],
      },
      {
        slug: "fr-b1-88-selon",
        cardType: "grammar",
        prompt: "Что вводит выражение selon [имя]?",
        shortAnswer: "Чужое мнение, не мнение говорящего: *Selon Marie, il faut agir.*",
        answer: "Важно отличать это от собственного мнения говорящего в дебате.",
        say: "Selon Marie, il faut agir rapidement.",
        tags: ["delf-b1"],
      },
      {
        slug: "fr-b1-88-pour-contre",
        cardType: "grammar",
        prompt: "Как сказать «он за эту идею» без ошибки в предлоге?",
        shortAnswer: "*Il est pour cette idée* — без de после pour в этом значении.",
        answer: "être pour/contre + существительное напрямую, без лишнего предлога.",
        say: "Il est pour cette idée.",
        tags: ["delf-b1"],
      },
      {
        slug: "fr-b1-88-pour-sa-part",
        cardType: "grammar",
        prompt: "Что означает pour sa part?",
        shortAnswer: "«Со своей стороны» — вводит мнение одного участника в сравнении с другим.",
        answer: "Частая фраза для структурирования дебата с несколькими точками зрения.",
        say: "Pour sa part, Paul pense que c'est trop tôt.",
        tags: ["delf-b1"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-87
  {
    moduleId: "FR-B1-87",
    videos: [
      { id: "cWlsNUQ7lWc", title: "DELF B1 PRODUCTION écrite - s'entraîner - La lettre (Les Conseils + Exemple )", channel: "Français Facile - Easy French" },
      { id: "7Aqtie30Kvg", title: "DELF B1 - Compréhension de l'oral (no 6) Listening Comprehension Practice", channel: "Français Facile - Easy French" },
      { id: "YzfY69Q4BVQ", title: "DELF B1 Nouveau Format (2020) - Compréhension Orale 🎧✍️", channel: "Français avec Pierre" },
    ],
    goal: "Определить основную идею и позицию автора в статье мнения (DELF B1 чтение).",
    body: `## Поиск тезиса автора

Тезис часто в первом или последнем абзаце. Ищите глаголы мнения (*je pense, je crois, à mon avis*) и оценочные слова (*malheureusement, heureusement, il est essentiel*).

## True/False с justification

На DELF B1 нужно не только сказать true/false, но и **процитировать строку из текста**, подтверждающую ответ: *Vrai — «le texte dit que...»*

## Распознавание позиции через тон

Даже без прямого «je pense que», тон (положительные/отрицательные слова) часто выдаёт позицию автора: *Cette politique est un échec cuisant* («Эта политика — полный провал») — ясно отрицательная позиция, без явного «je pense».

## Слова урока

| Слово | Значение |
|---|---|
| à mon avis, malheureusement | по-моему, к сожалению |
| vrai/faux avec justification | правда/ложь с обоснованием |`,
    traps: `- **true/false без цитаты из текста не засчитывается на DELF B1** — обязательно нужна justification.
- **тезис не всегда в первой фразе** — иногда автор строит аргумент постепенно к выводу в конце.
- **оценочные слова выдают позицию автора**, даже без прямого «я думаю».`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите позицию автора по тону: «Cette politique est un échec cuisant.»",
        reference: "Явно отрицательная позиция, выраженная через оценочное слово «échec cuisant» (полный провал).",
        points: ["распознавание позиции через тон, не прямое мнение"],
      },
      {
        kind: "transform",
        prompt: "Обоснуйте ответ true/false цитатой: утверждение «L'auteur pense que cette politique est réussie» — определите true/false и процитируйте.",
        reference: "Faux — «le texte dit que c'est un échec cuisant».",
        points: ["правильное обоснование цитатой из текста"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткий абзац мнения (3 фразы) с явным тезисом в начале.",
        reference: "Например: *À mon avis, le télétravail est une avancée positive. Il permet plus de flexibilité. Cependant, il demande une bonne organisation.*",
        points: ["ясный тезис в начале абзаца"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «По-моему, эта политика — полный провал.»",
        reference: "*À mon avis, cette politique est un échec cuisant.*",
        points: ["à mon avis", "échec cuisant"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и выразите позицию о теме с явной оценочной лексикой.",
        reference: "Например: *À mon avis, cette décision est malheureusement une erreur.*",
        points: ["ясное выражение позиции с оценочной лексикой"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-87-thesis-location",
        cardType: "grammar",
        prompt: "Где обычно находится тезис в статье мнения?",
        shortAnswer: "Часто в первом или последнем абзаце, иногда выстраивается постепенно.",
        answer: "Нужно читать весь текст внимательно, а не полагаться только на первую фразу.",
        say: "À mon avis, le télétravail est une avancée positive.",
        tags: ["delf-b1"],
      },
      {
        slug: "fr-b1-87-justification",
        cardType: "grammar",
        prompt: "Что требуется для true/false на DELF B1?",
        shortAnswer: "Цитата из текста, подтверждающая ответ (justification), не просто «vrai» или «faux».",
        answer: "Без цитаты ответ не засчитывается полностью на этом экзамене.",
        say: "Vrai — «le texte dit que...»",
        tags: ["delf-b1"],
      },
      {
        slug: "fr-b1-87-tone-position",
        cardType: "grammar",
        prompt: "Можно ли определить позицию автора без прямого «я думаю»?",
        shortAnswer: "Да — через оценочные слова и тон: *Cette politique est un échec cuisant* выдаёт отрицательную позицию.",
        answer: "Это требует внимания к коннотации слов, не только к прямым утверждениям мнения.",
        say: "Cette politique est un échec cuisant.",
        tags: ["delf-b1"],
      },
      {
        slug: "fr-b1-87-opinion-verbs",
        cardType: "grammar",
        prompt: "Какие слова помогают найти мнение автора в тексте?",
        shortAnswer: "je pense, je crois, à mon avis, malheureusement, heureusement, il est essentiel.",
        answer: "Эти маркеры часто указывают прямо на позицию автора.",
        say: "Malheureusement, cette décision aura des conséquences négatives.",
        tags: ["delf-b1"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-82
  {
    moduleId: "FR-B1-82",
    videos: [
      { id: "8oq47pNSqnk", title: "French Vocabulary - La Technologie - Technology | Lesson 17", channel: "The perfect French with Dylane" },
      { id: "hNJKh12BrT8", title: "French Culture: The French Love of Debate", channel: "Comme une Française" },
      { id: "OG2wj0iTmyo", title: "Les réseaux sociaux sont-ils dangereux ? - 5 minutes de français", channel: "Français avec Pierre" },
    ],
    goal: "Аргументировать за и против технологии в короткой дискуссии.",
    body: `## Лексика технологий и соцсетей

| Слово | Значение |
|---|---|
| **les réseaux sociaux** | социальные сети |
| **la vie privée** | личная жизнь, приватность |
| **l'addiction aux écrans** | зависимость от экранов |
| **rester connecté(e)** | оставаться на связи |

## Структура короткого дебата

**d'un côté... de l'autre côté...** («с одной стороны... с другой стороны...»): *D'un côté, les réseaux sociaux permettent de rester connecté. De l'autre côté, ils peuvent créer une addiction.*

## Уступка перед контраргументом

*Certes, c'est pratique, mais cela a aussi des inconvénients.* («Конечно, это удобно, но у этого есть и недостатки.»)

## Слова урока

| Слово | Значение |
|---|---|
| d'un côté, de l'autre côté | с одной стороны, с другой |
| certes, mais | конечно, но |`,
    traps: `- **certes признаёт точку противника перед тем, как её оспорить** — это не простое согласие, а риторический приём.
- **d'un côté... de l'autre côté — симметричная структура**, обе части должны быть явно противопоставлены.
- **vie privée, не vie privé** — прилагательное согласуется в роде с vie (ж.р.).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите структуру аргумента: «Certes, les réseaux sociaux sont pratiques, mais ils créent une addiction.»",
        reference: "Уступка (certes) + контраргумент (mais) — риторическая структура.",
        points: ["распознавание структуры уступки и контраргумента"],
      },
      {
        kind: "transform",
        prompt: "Постройте симметричный аргумент d'un côté... de l'autre côté о социальных сетях.",
        reference: "*D'un côté, les réseaux sociaux permettent de rester connecté. De l'autre côté, ils peuvent nuire à la vie privée.*",
        points: ["правильная симметричная структура"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткий дебат (4 фразы) за и против технологии, используя certes и mais.",
        reference: "Например: *Certes, les smartphones sont très pratiques. Mais ils peuvent créer une véritable addiction aux écrans.*",
        points: ["правильное использование уступки и контраргумента"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «С одной стороны, это удобно. С другой стороны, это может навредить приватности.»",
        reference: "*D'un côté, c'est pratique. De l'autre côté, cela peut nuire à la vie privée.*",
        points: ["d'un côté... de l'autre côté"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и аргументируйте за и против соцсетей, используя certes и mais.",
        reference: "Например: *Certes, les réseaux sociaux nous permettent de rester connectés, mais ils prennent aussi beaucoup de temps.*",
        points: ["правильное использование риторических конструкций"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-82-certes-mais",
        cardType: "grammar",
        prompt: "Какую риторическую функцию выполняет certes?",
        shortAnswer: "Признаёт точку противника перед тем, как её оспорить через mais.",
        answer: "Это делает аргумент более убедительным, показывая, что говорящий учёл противоположную точку зрения.",
        say: "Certes, c'est pratique, mais cela a des inconvénients.",
        tags: ["technology"],
      },
      {
        slug: "fr-b1-82-dun-cote",
        cardType: "grammar",
        prompt: "Как построить симметричный аргумент за и против?",
        shortAnswer: "d'un côté... de l'autre côté: *D'un côté, c'est pratique. De l'autre côté, cela a des inconvénients.*",
        answer: "Эта структура помогает представить обе стороны дебата сбалансированно.",
        say: "D'un côté, les réseaux sociaux connectent les gens.",
        tags: ["technology"],
      },
      {
        slug: "fr-b1-82-vie-privee",
        cardType: "grammar",
        prompt: "Почему говорят «vie privée», а не «vie privé»?",
        shortAnswer: "Прилагательное согласуется в роде с vie (женский род): privée, не privé.",
        answer: "Частая ошибка — забыть согласование прилагательного с существительным женского рода.",
        say: "Il faut protéger sa vie privée.",
        tags: ["technology"],
      },
      {
        slug: "fr-b1-82-addiction",
        cardType: "grammar",
        prompt: "Как сказать «зависимость от экранов»?",
        shortAnswer: "*l'addiction aux écrans* — addiction à/aux + объект зависимости.",
        answer: "Частая тема в дискуссиях о технологиях и здоровье.",
        say: "L'addiction aux écrans touche beaucoup de jeunes.",
        tags: ["technology"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-83
  {
    moduleId: "FR-B1-83",
    videos: [
      { id: "AyS512Jhd1o", title: "Books in French Culture: An oral comprehension lesson", channel: "Comme une Française" },
      { id: "LDc_OS1OXpI", title: "5 Books to Read in French From A2 to B1 | There is a book for everyone 🇫🇷📘", channel: "The perfect French with Dylane" },
      { id: "zxnWAhO8Dc0", title: "French GCSE level with HARRY - Writing A2/B1 Level - part 2", channel: "Learn French With Alexa" },
    ],
    goal: "Написать рецензию (critique) на фильм, книгу или выставку с обоснованием.",
    body: `## Структура рецензии

1. **Présentation**: что это (фильм/книга/выставка), автор/режиссёр.
2. **Résumé bref**: краткое содержание без спойлеров.
3. **Avis argumenté**: мнение с конкретными причинами.
4. **Recommandation**: рекомендовать или нет, кому.

## Лексика оценки

| Положительно | Отрицательно |
|---|---|
| **captivant, réussi** | **décevant, raté** |
| **incontournable** | **ennuyeux** |
| **à ne pas manquer** | **à éviter** |

## Обоснование мнения

*Ce film est captivant parce que l'intrigue est bien construite.* («Этот фильм захватывающий, потому что сюжет хорошо построен.»)

## Слова урока

| Слово | Значение |
|---|---|
| captivant, décevant | захватывающий, разочаровывающий |
| incontournable, à éviter | обязательный к просмотру, нужно избегать |`,
    traps: `- **рецензия должна обосновывать мнение конкретными причинами**, не только давать оценку без объяснения.
- **incontournable — сильная положительная оценка** («обязательный», «не пропустите»), не нейтральное слово.
- **избегайте спойлеров в résumé** — только общее представление сюжета.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите оценку: *Ce film est captivant. Ce livre est décevant. Cette exposition est incontournable.*",
        reference: "положительная, отрицательная, сильно положительная.",
        points: ["правильное понимание оценочной лексики"],
      },
      {
        kind: "transform",
        prompt: "Обоснуйте мнение: «Ce film est décevant» — добавьте причину.",
        reference: "*Ce film est décevant parce que l'intrigue est trop prévisible.*",
        points: ["обоснование мнения через parce que"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткую рецензию (4-5 фраз) на фильм или книгу.",
        reference: "Например: *J'ai vu le dernier film de ce réalisateur. L'histoire est captivante. Les acteurs jouent très bien. Je recommande ce film à tous ceux qui aiment les thrillers.*",
        points: ["правильная структура рецензии с обоснованием"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Эта выставка потрясающая, не пропустите. Этот фильм разочаровывает.»",
        reference: "*Cette exposition est incontournable, à ne pas manquer. Ce film est décevant.*",
        points: ["incontournable", "décevant"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и дайте короткую оценку фильму или книге с обоснованием.",
        reference: "Например: *Ce livre est vraiment captivant parce que l'auteur développe des personnages très riches.*",
        points: ["правильное обоснование мнения"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-83-review-structure",
        cardType: "grammar",
        prompt: "Какая структура у рецензии (critique)?",
        shortAnswer: "Présentation, résumé bref (без спойлеров), avis argumenté, recommandation.",
        answer: "Эта структура применима к рецензиям на фильмы, книги и выставки.",
        say: "Ce film est captivant parce que l'intrigue est bien construite.",
        tags: ["culture"],
      },
      {
        slug: "fr-b1-83-incontournable",
        cardType: "grammar",
        prompt: "Что означает incontournable в контексте рецензии?",
        shortAnswer: "«Обязательный к просмотру/прочтению» — сильная положительная оценка.",
        answer: "Это слово гораздо сильнее, чем просто «bon» или «intéressant».",
        say: "Cette exposition est incontournable.",
        tags: ["culture"],
      },
      {
        slug: "fr-b1-83-argumented-opinion",
        cardType: "grammar",
        prompt: "Почему важно обосновывать мнение в рецензии?",
        shortAnswer: "Простая оценка без причины («bon» или «mauvais») менее убедительна и информативна.",
        answer: "Конкретная причина (parce que...) делает рецензию полезной для читателя.",
        say: "Ce film est décevant parce que l'intrigue est trop prévisible.",
        tags: ["culture"],
      },
      {
        slug: "fr-b1-83-no-spoilers",
        cardType: "grammar",
        prompt: "Что нужно избегать в résumé рецензии?",
        shortAnswer: "Спойлеров — только общее представление сюжета, без раскрытия ключевых поворотов.",
        answer: "Это стандартное правило для рецензий, независимо от языка.",
        say: "Sans révéler la fin, je peux dire que l'histoire est passionnante.",
        tags: ["culture"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-84
  {
    moduleId: "FR-B1-84",
    videos: [
      { id: "j_7O77fwkVI", title: "Shopping in France: Words, Phrases and Scripts You Can Use", channel: "Comme une Française" },
      { id: "pQGrg3Ndc0A", title: "Vocabulaire essentiel pour les serveurs et serveuses | French restaurant phrases |Restaurant service", channel: "Français Facile - Easy French" },
      { id: "xj3SkrkKtDg", title: "The One Letter That Will Trick You Every Time: G in French | French Consonants", channel: "Learn French with Lexie" },
    ],
    goal: "Написать письмо-жалобу и провести звонок в службу поддержки, требуя возврат средств.",
    body: `## Структура lettre de réclamation

1. **Référence**: номер заказа/даты покупки.
2. **Problème**: описание проблемы.
3. **Demande**: конкретное требование (возврат, замена).
4. **Formule de politesse formelle**.

*Je vous écris au sujet de ma commande n° [numéro], passée le [date]. Le produit reçu est défectueux. Je souhaiterais un remboursement complet.*

## Звонок в службу поддержки

*J'aimerais faire une réclamation. Le produit ne fonctionne pas correctement. Je voudrais un remboursement ou un échange.*

## Слова урока

| Слово | Значение |
|---|---|
| la réclamation, défectueux | жалоба, бракованный |
| le remboursement, l'échange | возврат денег, обмен |`,
    traps: `- **au sujet de + существительное** для указания темы письма, не à propos de в формальном письме (хотя оба верны, au sujet de чуть более формально в этом контексте).
- **remboursement — возврат денег, échange — обмен товара** — не взаимозаменяемы, выбирайте точно, что требуете.
- **défectueux согласуется по роду**: *le produit est défectueux* (м.р.), *la pièce est défectueuse* (ж.р.).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите часть письма: *Je vous écris au sujet de ma commande n° 12345. Le produit reçu est défectueux. Je souhaiterais un remboursement.*",
        reference: "референс, проблема, требование.",
        points: ["правильное распознавание структуры письма-жалобы"],
      },
      {
        kind: "transform",
        prompt: "Сформулируйте требование конкретнее: «Je ne suis pas content.» → конкретное требование.",
        reference: "*Je souhaiterais un remboursement complet ou un échange du produit.*",
        points: ["конкретизация требования"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткое письмо-жалобу (4-5 фраз) о бракованном товаре.",
        reference: "Например: *Je vous écris au sujet de ma commande n° 456, reçue le 3 mars. Le produit est défectueux. Je souhaiterais un remboursement complet. Je vous prie d'agréer mes salutations distinguées.*",
        points: ["правильная структура и формальный регистр"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Товар, который я получил, бракованный. Я хотел бы полный возврат средств.»",
        reference: "*Le produit que j'ai reçu est défectueux. Je souhaiterais un remboursement complet.*",
        points: ["défectueux", "remboursement complet"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и позвоните в службу поддержки, объяснив проблему и требование.",
        reference: "Например: *J'aimerais faire une réclamation. Le produit que j'ai reçu ne fonctionne pas. Je voudrais un remboursement.*",
        points: ["правильная структура звонка-жалобы"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-84-complaint-structure",
        cardType: "grammar",
        prompt: "Какая структура у lettre de réclamation?",
        shortAnswer: "Référence (номер заказа), problème, demande (требование), formule de politesse.",
        answer: "Эта структура делает жалобу чёткой и профессиональной.",
        say: "Je vous écris au sujet de ma commande n° 12345.",
        tags: ["consumer"],
      },
      {
        slug: "fr-b1-84-remboursement-vs-echange",
        cardType: "grammar",
        prompt: "В чём разница между remboursement и échange?",
        shortAnswer: "remboursement — возврат денег. échange — обмен товара.",
        answer: "Важно точно указывать, какое из двух требований вы предъявляете.",
        say: "Je souhaiterais un remboursement, pas un échange.",
        tags: ["consumer"],
      },
      {
        slug: "fr-b1-84-defectueux-agreement",
        cardType: "grammar",
        prompt: "Как согласуется défectueux?",
        shortAnswer: "По роду: *le produit est défectueux* (м.р.), *la pièce est défectueuse* (ж.р.).",
        answer: "Обычное прилагательное, следует стандартным правилам согласования.",
        say: "Le produit est défectueux.",
        tags: ["consumer"],
      },
      {
        slug: "fr-b1-84-je-souhaiterais",
        cardType: "grammar",
        prompt: "Как вежливо выразить требование в письме-жалобе?",
        shortAnswer: "*Je souhaiterais + существительное/infinitif* — conditionnel, смягчающий требование.",
        answer: "Вежливая форма более эффективна, чем прямое «je veux», даже в жалобе.",
        say: "Je souhaiterais un remboursement complet.",
        tags: ["consumer"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-85
  {
    moduleId: "FR-B1-85",
    videos: [
      { id: "AZgzt51Fy9Q", title: "French Vocabulary - En ville - In the city | Lesson 14", channel: "The perfect French with Dylane" },
      { id: "-m-GCjXI84M", title: "GCSE French Speaking: Town or Countryside?", channel: "Learn French With Alexa" },
      { id: "DvLPNBiIeic", title: "GCSE French Speaking: What Would You Change In Your Town?", channel: "Learn French With Alexa" },
    ],
    goal: "Написать формальное письмо в мэрию, описывая проблему в районе и предлагая решения.",
    body: `## Структура письма в мэрию

1. **Objet**: тема письма.
2. **Problème observé**: описание проблемы (транспорт, шум, безопасность).
3. **Impact**: как это влияет на жителей.
4. **Proposition(s)**: конкретные предложения решения.
5. **Formule de politesse formelle**.

*Je me permets de vous signaler un problème récurrent dans notre quartier: le manque d'éclairage public rend la rue dangereuse la nuit.*

## Лексика городской жизни

| Слово | Значение |
|---|---|
| **les transports en commun** | общественный транспорт |
| **le quartier, les habitants** | район, жители |
| **l'éclairage public** | уличное освещение |

## Предложение решения в формальном письме

*Je propose que la mairie installe davantage de lampadaires. Il serait souhaitable d'améliorer la fréquence des bus.*

## Слова урока

| Слово | Значение |
|---|---|
| signaler, récurrent | сообщать (о проблеме), повторяющийся |
| il serait souhaitable que | было бы желательно, чтобы |`,
    traps: `- **je me permets de vous signaler — формальная вступительная формула**, не используется в разговоре.
- **il serait souhaitable que + subjonctif** — вежливое формальное предложение.
- **transports en commun, не transports publics** в этом устойчивом словосочетании (хотя оба понятны, en commun — стандартная форма).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите часть письма: *Je me permets de vous signaler un problème. Le manque d'éclairage rend la rue dangereuse. Je propose d'installer plus de lampadaires.*",
        reference: "вступление, проблема/воздействие, предложение решения.",
        points: ["правильное распознавание структуры письма в мэрию"],
      },
      {
        kind: "transform",
        prompt: "Сделайте предложение более формальным: «Il faut améliorer les bus.»",
        reference: "*Il serait souhaitable d'améliorer la fréquence des bus.*",
        points: ["более формальная и мягкая формулировка"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткое письмо в мэрию (4-5 фраз) о проблеме в районе.",
        reference: "Например: *Je me permets de vous signaler un problème dans notre quartier: les trottoirs sont en mauvais état. Cela rend la circulation difficile pour les personnes à mobilité réduite. Je propose que la mairie planifie des travaux de réparation.*",
        points: ["правильная структура и формальный регистр"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я хотел бы сообщить о проблеме в моём районе. Было бы желательно улучшить освещение.»",
        reference: "*Je me permets de vous signaler un problème dans mon quartier. Il serait souhaitable d'améliorer l'éclairage.*",
        points: ["je me permets de vous signaler", "il serait souhaitable"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и опишите проблему в своём районе, предложив решение.",
        reference: "Например: *Dans mon quartier, il y a un problème de bruit la nuit. Je propose que la mairie limite les horaires des travaux.*",
        points: ["правильное описание проблемы и предложение решения"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-85-formal-letter-structure",
        cardType: "grammar",
        prompt: "Какая структура у формального письма в мэрию?",
        shortAnswer: "Objet, problème observé, impact, proposition(s), formule de politesse.",
        answer: "Эта структура делает письмо убедительным и легко читаемым для чиновника.",
        say: "Je me permets de vous signaler un problème récurrent.",
        tags: ["city-society"],
      },
      {
        slug: "fr-b1-85-il-serait-souhaitable",
        cardType: "grammar",
        prompt: "Как вежливо предложить решение в формальном письме?",
        shortAnswer: "*Il serait souhaitable que + subjonctif* или + infinitif — вежливая формальная формула.",
        answer: "Эта формула мягче прямого «il faut» и подходит для официальной переписки.",
        say: "Il serait souhaitable d'améliorer l'éclairage public.",
        tags: ["city-society"],
      },
      {
        slug: "fr-b1-85-signaler",
        cardType: "grammar",
        prompt: "Что означает je me permets de vous signaler?",
        shortAnswer: "Формальная формула «позвольте мне сообщить вам о...» для начала жалобы/предложения в письме.",
        answer: "Используется только в формальной письменной речи, не в разговоре.",
        say: "Je me permets de vous signaler un problème.",
        tags: ["city-society"],
      },
      {
        slug: "fr-b1-85-transports-en-commun",
        cardType: "grammar",
        prompt: "Как сказать «общественный транспорт» по-французски?",
        shortAnswer: "*les transports en commun* — стандартное устойчивое словосочетание.",
        answer: "Частый термин в обсуждениях городской жизни.",
        say: "Il faut améliorer les transports en commun.",
        tags: ["city-society"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-86
  {
    moduleId: "FR-B1-86",
    videos: [
      { id: "EFACwuNIm1U", title: "⁠⁠Living The French Dream? Foreigners Discuss Language and Culture | Super Easy French 166", channel: "Easy French" },
      { id: "0K1s6mq2Ln4", title: "French in REAL LIFE VS The French you're taught in schools", channel: "Learn French With Alexa" },
      { id: "b1ZoSWlYSEs", title: "MY STORY: How Culture Shock Inspired Me To Create Comme une Française", channel: "Comme une Française" },
    ],
    goal: "Сравнить культуры и рассказать о жизни в другой стране.",
    body: `## Лексика культурного шока и стереотипов

| Слово | Значение |
|---|---|
| **le choc culturel** | культурный шок |
| **un stéréotype, une généralisation** | стереотип, обобщение |
| **s'adapter à** | адаптироваться к |
| **le mode de vie** | образ жизни |

## Сравнение культур

*En France, on... alors qu'en Russie, on...* («Во Франции... тогда как в России...») *Contrairement à ce que je pensais,...* («В отличие от того, что я думал,...»)

## Избегание чрезмерного обобщения

*Certains Français... mais ce n'est pas vrai pour tout le monde.* («Некоторые французы... но это не верно для всех.») Это помогает говорить о культуре, не впадая в стереотипы.

## Слова урока

| Слово | Значение |
|---|---|
| le choc culturel, s'adapter à | культурный шок, адаптироваться к |
| contrairement à, le mode de vie | в отличие от, образ жизни |`,
    traps: `- **stéréotype и généralisation близки, но stéréotype подчёркивает упрощённое, часто ложное представление** — используйте осторожно, с нюансом.
- **s'adapter à, не s'adapter avec**: правильный предлог à.
- **certains... mais ce n'est pas vrai pour tout le monde — хорошая стратегия избегать чрезмерных обобщений** при сравнении культур.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите функцию: *Contrairement à ce que je pensais, les gens sont très accueillants. Certains Français aiment le fromage, mais ce n'est pas vrai pour tout le monde.*",
        reference: "1) противопоставление ожидания и реальности. 2) избегание обобщения.",
        points: ["правильное понимание риторических приёмов"],
      },
      {
        kind: "transform",
        prompt: "Избегайте обобщения: «Les Français sont toujours en retard.»",
        reference: "*Certains Français sont en retard, mais ce n'est pas vrai pour tout le monde.*",
        points: ["смягчение чрезмерного обобщения"],
      },
      {
        kind: "produce",
        prompt: "Сравните две культуры (3-4 фразы), используя alors que и contrairement à.",
        reference: "Например: *En France, les repas durent longtemps, alors qu'en Russie, on mange souvent plus vite. Contrairement à ce que je pensais, les Français parlent beaucoup pendant les repas.*",
        points: ["правильное сравнение культур"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Культурный шок был сильным в первый месяц. Мне пришлось адаптироваться к новому образу жизни.»",
        reference: "*Le choc culturel a été fort le premier mois. J'ai dû m'adapter à un nouveau mode de vie.*",
        points: ["le choc culturel", "s'adapter à"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и сравните культуру своей страны с другой, избегая чрезмерных обобщений.",
        reference: "Например: *En Russie, certaines personnes sont réservées au début, mais ce n'est pas vrai pour tout le monde.*",
        points: ["правильное сравнение культур без чрезмерного обобщения"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-86-choc-culturel",
        cardType: "grammar",
        prompt: "Что означает le choc culturel?",
        shortAnswer: "«Культурный шок» — дезориентация при столкновении с новой культурой.",
        answer: "Частый термин в обсуждениях жизни за границей.",
        say: "Le choc culturel a été fort le premier mois.",
        tags: ["living-abroad"],
      },
      {
        slug: "fr-b1-86-sadapter-a",
        cardType: "grammar",
        prompt: "Какой предлог требует s'adapter?",
        shortAnswer: "à: *s'adapter à un nouveau mode de vie*, не s'adapter avec.",
        answer: "Частая ошибка — использовать avec по аналогии с другими глаголами.",
        say: "J'ai dû m'adapter à un nouveau mode de vie.",
        tags: ["living-abroad"],
      },
      {
        slug: "fr-b1-86-avoiding-generalization",
        cardType: "grammar",
        prompt: "Как избежать чрезмерного обобщения при сравнении культур?",
        shortAnswer: "«Certains... mais ce n'est pas vrai pour tout le monde» — признание разнообразия внутри культуры.",
        answer: "Это помогает говорить о культурных различиях без скатывания в стереотипы.",
        say: "Certains Français aiment le fromage, mais ce n'est pas vrai pour tout le monde.",
        tags: ["living-abroad"],
      },
      {
        slug: "fr-b1-86-contrairement-a",
        cardType: "grammar",
        prompt: "Как ввести контраст между ожиданием и реальностью?",
        shortAnswer: "*Contrairement à ce que je pensais,...* («В отличие от того, что я думал,...»)",
        answer: "Частая фраза для рассказов о культурном опыте и неожиданных открытиях.",
        say: "Contrairement à ce que je pensais, les gens sont très accueillants.",
        tags: ["living-abroad"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-89
  {
    moduleId: "FR-B1-89",
    videos: [
      { id: "zpQLlNNWr20", title: "How to write a thank you email to a Francophone (like me!)", channel: "Comme une Française" },
      { id: "lbfHJrlB3QA", title: "Écrire un Mail en Français: s'excuser, demander... Avec PDF!", channel: "Français avec Pierre" },
      { id: "uppmYPvJe0E", title: "Lecture en français - Apprendre à envoyer une candidature par mail", channel: "Français Facile - Easy French" },
    ],
    goal: "Написать письмо или email в правильном регистре, с подходящими формулами открытия и закрытия.",
    body: `## Формулы открытия

| Регистр | Формула |
|---|---|
| **очень формальный** | *Madame, Monsieur,* |
| **формальный, с именем** | *Cher Monsieur Dupont,* |
| **неформальный** | *Salut [prénom],* |

## Формулы закрытия

| Регистр | Формула |
|---|---|
| **очень формальный** | *Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.* |
| **формальный, менее строгий** | *Cordialement,* |
| **неформальный** | *À bientôt! / Bises,* |

## Email уровня B1: баланс между формальным и естественным

B1 email часто полуформален: достаточно вежлив, но не перегружен сложными формулами. *Bonjour, Je me permets de vous contacter au sujet de... Je reste à votre disposition. Cordialement,*

## Слова урока

| Слово | Значение |
|---|---|
| cordialement, bien à vous | с уважением (формулы закрытия) |
| je reste à votre disposition | я к вашим услугам |`,
    traps: `- **выбор формулы открытия/закрытия зависит от регистра и известности адресата** — не смешивайте Madame/Monsieur с Bises.
- **cordialement — универсальная формула закрытия** для полуформальной переписки, безопасный выбор.
- **je reste à votre disposition — формальная формула перед закрытием**, показывающая готовность помочь дальше.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите регистр: *Madame, Monsieur, Cher Monsieur Dupont, Salut Paul,*",
        reference: "очень формальный, формальный с именем, неформальный.",
        points: ["правильное распознавание регистра по формуле открытия"],
      },
      {
        kind: "transform",
        prompt: "Подберите подходящее закрытие для полуформального email коллеге.",
        reference: "*Cordialement,*",
        points: ["cordialement для полуформального регистра"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткий полуформальный email (3-4 фразы) коллеге с вопросом.",
        reference: "Например: *Bonjour, Je me permets de vous contacter au sujet du projet. Pourriez-vous m'envoyer les derniers documents? Cordialement, [Nom]*",
        points: ["правильный полуформальный регистр от начала до конца"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я остаюсь в вашем распоряжении. С уважением.»",
        reference: "*Je reste à votre disposition. Cordialement.*",
        points: ["je reste à votre disposition", "cordialement"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите открытие и закрытие формального письма.",
        reference: "Например: *Madame, Monsieur, ... Je vous prie d'agréer mes salutations distinguées.*",
        points: ["правильные формальные формулы"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-89-opening-formulas",
        cardType: "grammar",
        prompt: "Какие формулы открытия соответствуют разным регистрам письма?",
        shortAnswer: "Madame, Monsieur (очень формально), Cher Monsieur [Nom] (формально), Salut [prénom] (неформально).",
        answer: "Выбор формулы сразу сигнализирует об уровне формальности всего письма.",
        say: "Madame, Monsieur, (очень формально)",
        tags: ["writing-register"],
      },
      {
        slug: "fr-b1-89-cordialement",
        cardType: "grammar",
        prompt: "Когда уместно использовать cordialement как закрытие?",
        shortAnswer: "В полуформальной переписке — универсальный безопасный выбор.",
        answer: "Менее строго, чем je vous prie d'agréer..., но вежливее, чем bises.",
        say: "Cordialement, [Nom]",
        tags: ["writing-register"],
      },
      {
        slug: "fr-b1-89-je-reste-a-disposition",
        cardType: "grammar",
        prompt: "Что означает je reste à votre disposition?",
        shortAnswer: "«Я остаюсь в вашем распоряжении» — формула готовности помочь дальше, перед закрытием письма.",
        answer: "Частая вежливая формула в деловой переписке на уровне B1 и выше.",
        say: "Je reste à votre disposition pour toute question.",
        tags: ["writing-register"],
      },
      {
        slug: "fr-b1-89-b1-email-balance",
        cardType: "grammar",
        prompt: "Какой баланс характерен для email уровня B1?",
        shortAnswer: "Достаточно вежливый, но не перегруженный сложными формальными конструкциями.",
        answer: "Это промежуточный регистр между полностью формальным и разговорным письмом.",
        say: "Bonjour, je me permets de vous contacter au sujet de...",
        tags: ["writing-register"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-23
  {
    moduleId: "FR-B1-23",
    videos: [
      { id: "ilIzSaO3I0g", title: "Raconter une Histoire en Français à la 1re Personne", channel: "Français avec Pierre" },
      { id: "-muc6OhocHg", title: "Donner son opinion en français", channel: "Français avec Pierre" },
      { id: "60x-HZ29xRE", title: "Essayer (to try) in 5 Main French Tenses", channel: "Learn French With Alexa" },
    ],
    goal: "Написать структурированный текст на 160-180 слов, рассказав личный опыт и аргументировав мнение.",
    body: `## Структура эссе/письма/форумного поста B1

1. **Introduction**: тема и личный опыт, который будет рассказан.
2. **Développement**: рассказ об опыте (прошедшее время) + аргументированное мнение (с коннекторами).
3. **Conclusion**: резюме позиции.

## Баланс рассказа и аргументации

Задание требует **и** личный опыт (рассказ, imparfait/passé composé), **и** аргументированное мнение (présent, коннекторы логики: *d'abord, ensuite, de plus, enfin*).

## Пример структуры (160-180 слов)

Абзац 1: введение темы + личный опыт. Абзац 2: развитие аргумента с 2-3 причинами. Абзац 3: заключение, резюмирующее позицию.

## Слова урока

| Слово | Значение |
|---|---|
| d'abord, ensuite, de plus, enfin | сначала, затем, кроме того, наконец |`,
    traps: `- **задание требует и рассказ, и аргументацию** — только личный опыт без мнения или только мнение без опыта не выполняет задачу полностью.
- **160-180 слов — довольно строгий лимит**, нужно быть лаконичным в обеих частях.
- **используйте коннекторы логики, чтобы структура была ясна читателю** — d'abord, ensuite, de plus, enfin.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите часть эссе: *Quand j'ai déménagé dans une nouvelle ville, j'ai dû m'adapter. D'abord, j'ai cherché un travail. En résumé, cette expérience m'a beaucoup appris.*",
        reference: "личный опыт (введение/развитие), аргументация (d'abord), заключение (en résumé).",
        points: ["правильное распознавание структуры эссе"],
      },
      {
        kind: "transform",
        prompt: "Добавьте коннектор для структурирования: «J'ai cherché un travail. J'ai rencontré de nouvelles personnes.»",
        reference: "*D'abord, j'ai cherché un travail. Ensuite, j'ai rencontré de nouvelles personnes.*",
        points: ["d'abord, ensuite для структурирования"],
      },
      {
        kind: "produce",
        prompt: "Напишите план эссе на 160-180 слов о личном опыте и аргументированном мнении по теме «изменения в жизни».",
        reference: "Введение с темой, развитие с личным опытом и 2-3 аргументами структурированными коннекторами, заключение.",
        points: ["полная структура, баланс рассказа и аргументации"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Сначала я искал работу. Затем я встретил новых людей. Кроме того, я выучил язык.»",
        reference: "*D'abord, j'ai cherché un travail. Ensuite, j'ai rencontré de nouvelles personnes. De plus, j'ai appris la langue.*",
        points: ["d'abord, ensuite, de plus"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и структурируйте короткий рассказ с личным опытом, используя d'abord и ensuite.",
        reference: "Например: *D'abord, j'ai eu peur du changement. Ensuite, je me suis habitué(e) petit à petit.*",
        points: ["правильное структурирование рассказа"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-23-essay-structure",
        cardType: "grammar",
        prompt: "Какая структура нужна для эссе B1 на 160-180 слов?",
        shortAnswer: "Introduction (тема + опыт), développement (рассказ + аргументы), conclusion (резюме позиции).",
        answer: "Задание требует обе части — личный опыт и аргументированное мнение.",
        say: "Quand j'ai déménagé, j'ai dû m'adapter à une nouvelle vie.",
        tags: ["delf-b1-writing"],
      },
      {
        slug: "fr-b1-23-both-required",
        cardType: "grammar",
        prompt: "Достаточно ли рассказать только личный опыт для этого задания?",
        shortAnswer: "Нет — задание требует и рассказ, и аргументированное мнение вместе.",
        answer: "Без аргументации задача выполнена лишь частично.",
        say: "Cette expérience m'a appris que le changement peut être positif.",
        tags: ["delf-b1-writing"],
      },
      {
        slug: "fr-b1-23-logical-connectors",
        cardType: "grammar",
        prompt: "Какие коннекторы структурируют аргумент в эссе?",
        shortAnswer: "d'abord, ensuite, de plus, enfin.",
        answer: "Эти коннекторы делают структуру ясной и легко читаемой.",
        say: "D'abord... Ensuite... De plus... Enfin...",
        tags: ["delf-b1-writing"],
      },
      {
        slug: "fr-b1-23-word-limit",
        cardType: "grammar",
        prompt: "Какой лимит слов типичен для этого задания DELF B1?",
        shortAnswer: "160-180 слов — довольно строгий лимит, требующий лаконичности.",
        answer: "Нужно быть кратким, не упуская обе требуемые части (опыт и мнение).",
        say: "160 à 180 mots.",
        tags: ["delf-b1-writing"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-24
  {
    moduleId: "FR-B1-24",
    videos: [
      { id: "MeOgBwAOkHE", title: "DELF B1 : Production orale - L’exercice en interaction (Les Conseils + Exemple )", channel: "Français Facile - Easy French" },
      { id: "NYO18vwMNx0", title: "🇲🇫  La production orale du DELF B1 - L’exercice en interaction - Simulation - Dialogue proposé (3)", channel: "Français Facile - Easy French" },
      { id: "srhx3KJE_N4", title: "French Phrases: 5 French Slang Words Anyone Can Use Without Sounding Awkward", channel: "Comme une Française" },
    ],
    goal: "Справиться с неожиданной ситуацией в диалоге и представить точку зрения из короткого текста (3-4 минуты).",
    body: `## Взаимодействие без подготовки: неловкая ситуация

Типичный формат: партнёр (экзаменатор) создаёт проблему (отменённая встреча, испорченный товар, недопонимание), и нужно реагировать спонтанно, предлагая решение.

*Je suis vraiment désolé(e) pour la confusion. Qu'est-ce qu'on peut faire pour arranger ça?*

## Монолог от короткого текста (3-4 минуты)

1. Прочитать текст (короткая статья/объявление).
2. Представить **главную идею** своими словами.
3. Высказать **своё мнение** по теме, с аргументами.
4. (Часто) ответить на вопросы экзаменатора по теме.

## Структура презентации мнения

*Ce texte parle de... L'idée principale est que... Personnellement, je pense que... parce que...*

## Слова урока

| Слово | Значение |
|---|---|
| arranger ça, la confusion | уладить это, путаница |
| l'idée principale, personnellement | главная идея, лично |`,
    traps: `- **в неожиданной ситуации важно и извиниться/признать проблему, и предложить решение** — не только одно из двух.
- **монолог от текста требует и резюме, и собственное мнение** — не просто пересказ без личной позиции.
- **personnellement подчёркивает, что это ваше мнение**, отличное от содержания текста.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, что должно быть в ответе на неожиданную ситуацию: отмена встречи партнёром.",
        reference: "Извинение/признание проблемы + предложение решения.",
        points: ["правильное понимание требований к спонтанному диалогу"],
      },
      {
        kind: "transform",
        prompt: "Превратите пересказ в анализ с мнением: «Le texte parle du télétravail.»",
        reference: "*Le texte parle du télétravail. Personnellement, je pense que c'est une bonne chose parce que cela donne plus de flexibilité.*",
        points: ["добавление личного мнения к пересказу"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткий план монолога (резюме + мнение) по теме «работа из дома».",
        reference: "Например: *Le texte parle des avantages et inconvénients du télétravail. Personnellement, je pense que c'est positif, car cela permet plus de flexibilité, même si cela demande de la discipline.*",
        points: ["правильная структура резюме + мнение"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Мне очень жаль за путаницу. Что мы можем сделать, чтобы это уладить?»",
        reference: "*Je suis vraiment désolé(e) pour la confusion. Qu'est-ce qu'on peut faire pour arranger ça?*",
        points: ["désolé(e) pour la confusion", "arranger ça"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и отреагируйте на неожиданную проблему (отменённую встречу), предложив решение.",
        reference: "Например: *Je suis désolé(e) pour cette confusion. On pourrait reprogrammer la réunion pour demain?*",
        points: ["правильная реакция и предложение решения"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-24-unexpected-situation",
        cardType: "grammar",
        prompt: "Что требуется в ответе на неожиданную ситуацию на DELF B1?",
        shortAnswer: "И признание проблемы (извинение), и предложение конкретного решения.",
        answer: "Одного из двух элементов недостаточно для полного ответа.",
        say: "Je suis désolé(e) pour la confusion. Qu'est-ce qu'on peut faire?",
        tags: ["delf-b1-speaking"],
      },
      {
        slug: "fr-b1-24-monologue-from-text",
        cardType: "grammar",
        prompt: "Что требует монолог от короткого текста?",
        shortAnswer: "Резюме главной идеи текста + личное мнение с аргументами.",
        answer: "Простой пересказ без собственной позиции не выполняет задачу полностью.",
        say: "Le texte parle de... Personnellement, je pense que...",
        tags: ["delf-b1-speaking"],
      },
      {
        slug: "fr-b1-24-personnellement",
        cardType: "grammar",
        prompt: "Какую функцию выполняет personnellement в монологе?",
        shortAnswer: "Подчёркивает переход от резюме текста к собственному мнению говорящего.",
        answer: "Это ясный маркер, отделяющий содержание текста от позиции говорящего.",
        say: "Personnellement, je pense que c'est une bonne chose.",
        tags: ["delf-b1-speaking"],
      },
      {
        slug: "fr-b1-24-arranger-ca",
        cardType: "grammar",
        prompt: "Что означает arranger ça в контексте решения проблемы?",
        shortAnswer: "«Уладить это» — найти способ исправить неловкую ситуацию.",
        answer: "Частое разговорное выражение для предложения решения.",
        say: "Qu'est-ce qu'on peut faire pour arranger ça?",
        tags: ["delf-b1-speaking"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B1-90
  {
    moduleId: "FR-B1-90",
    videos: [
      { id: "hhhxX_XC870", title: "Production Orale DELF B1-2 - Vocabulaire pour exprimer - Point de vue - video 4", channel: "Français Facile - Easy French" },
      { id: "jE5qYb9vVDM", title: "Production Orale DELF B1-2 -   monologue suivi  - EXPOSÉ: EXPRESSION D’UN POINT DE VUE - vidéo 6", channel: "Français Facile - Easy French" },
      { id: "Lt7mdyztf6s", title: "Un problème à l'hotel en français FLE - Dialogues DELF B1 - Production orale", channel: "La prof Elisabeth" },
    ],
    goal: "Понять формат и систему оценки каждой части экзамена DELF B1.",
    body: `## Структура DELF B1

| Часть | Что проверяет | Время/баллы |
|---|---|---|
| **Compréhension de l'oral** | понимание аудио (объявления, интервью) | 25 мин, 25 баллов |
| **Compréhension des écrits** | понимание письменных текстов (статьи мнения) | 35 мин, 25 баллов |
| **Production écrite** | эссе/письмо/форумный пост (160-180 слов) | 45 мин, 25 баллов |
| **Production orale** | устная часть (три подзадачи) | ~15 мин, 25 баллов |

## Три устные подзадачи B1

1. **Entretien dirigé**: вопросы о себе (без подготовки).
2. **Exercice en interaction**: неожиданная ситуация, диалог-ролевая игра (без подготовки).
3. **Expression d'un point de vue à partir d'un document déclencheur**: монолог от текста + вопросы (с подготовкой, 10 минут).

## Отличие от DELF A2

B1 требует более развёрнутых аргументов, работы с текстами мнения (не только фактическими), и самостоятельного структурирования мысли — не просто ответы на прямые вопросы.

## Слова урока

| Слово | Значение |
|---|---|
| le document déclencheur | текст-стимул (для монолога) |
| le point de vue | точка зрения |`,
    traps: `- **DELF B1 состоит из четырёх частей с равным весом**, как и A2, но задания сложнее и требуют более развёрнутых ответов.
- **третья устная подзадача даётся с подготовкой (10 минут)** — в отличие от первых двух, которые без подготовки.
- **проходной балл — 50/100 суммарно**, как и на A2.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите часть экзамена: «Écoutez une interview et répondez aux questions.» «Exprimez votre point de vue à partir de ce texte.»",
        reference: "1) Compréhension de l'oral. 2) Production orale, третья подзадача.",
        points: ["правильное распознавание частей экзамена B1"],
      },
      {
        kind: "transform",
        prompt: "Сопоставьте подзадачу устной части с описанием: Entretien dirigé, Exercice en interaction, Expression d'un point de vue.",
        reference: "Entretien dirigé — вопросы о себе. Exercice en interaction — неожиданная ситуация. Expression d'un point de vue — монолог от текста.",
        points: ["правильное сопоставление трёх подзадач B1"],
      },
      {
        kind: "produce",
        prompt: "Опишите своими словами, в чём B1 сложнее, чем A2.",
        reference: "Например: *Au B1, il faut développer des arguments plus longs et travailler avec des textes d'opinion, pas seulement des faits.*",
        points: ["правильное понимание различий между уровнями"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Третья часть устного экзамена даётся с подготовкой в десять минут.»",
        reference: "*La troisième partie de l'examen oral est donnée avec dix minutes de préparation.*",
        points: ["правильный перевод терминов экзамена"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и объясните, какой проходной балл нужен на DELF B1.",
        reference: "Например: *Il faut obtenir cinquante points sur cent au total pour réussir le DELF B1.*",
        points: ["правильное объяснение системы оценки"],
      },
    ],
    cards: [
      {
        slug: "fr-b1-90-four-parts",
        cardType: "grammar",
        prompt: "Какие четыре части составляют экзамен DELF B1?",
        shortAnswer: "Compréhension de l'oral, Compréhension des écrits, Production écrite, Production orale — по 25 баллов каждая.",
        answer: "Та же структура, что у A2, но с более сложными заданиями.",
        say: "Les quatre parties du DELF B1.",
        tags: ["delf-b1"],
      },
      {
        slug: "fr-b1-90-three-oral-tasks",
        cardType: "grammar",
        prompt: "Какие три подзадачи входят в Production orale на DELF B1?",
        shortAnswer: "Entretien dirigé, Exercice en interaction, Expression d'un point de vue à partir d'un document déclencheur.",
        answer: "Третья подзадача даётся с 10 минутами подготовки, в отличие от первых двух.",
        say: "L'entretien dirigé, l'exercice en interaction, l'expression d'un point de vue.",
        tags: ["delf-b1"],
      },
      {
        slug: "fr-b1-90-vs-a2-difficulty",
        cardType: "grammar",
        prompt: "Чем DELF B1 сложнее DELF A2?",
        shortAnswer: "Требует развёрнутых аргументов, работы с текстами мнения, самостоятельного структурирования мысли.",
        answer: "A2 больше фокусируется на фактической информации и простых обменах.",
        say: "Au B1, il faut argumenter de façon plus développée.",
        tags: ["delf-b1"],
      },
      {
        slug: "fr-b1-90-passing-score",
        cardType: "grammar",
        prompt: "Какой проходной балл нужен для сдачи DELF B1?",
        shortAnswer: "50 из 100 баллов суммарно, как и на A2.",
        answer: "Слабый результат в одной части можно компенсировать сильным в другой.",
        say: "Il faut cinquante points sur cent pour réussir.",
        tags: ["delf-b1"],
      },
    ],
  },
];
