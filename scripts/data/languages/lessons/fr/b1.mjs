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
  // ------------------------------------------------------------------ FR-B1-73
  {
    moduleId: "FR-B1-73",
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
];
