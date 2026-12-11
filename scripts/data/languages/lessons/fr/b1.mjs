// FR B1 lessons (DELF B1), in syllabus order. Format and rules: CLAUDE.md,
// "Writing a lesson". Explanations in Russian through B1, examples in French.

export const b1 = [
  // ------------------------------------------------------------------ FR-B1-17
  {
    moduleId: "FR-B1-17",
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
];
