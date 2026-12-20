// PT B1 lessons, in syllabus order. Format and rules: CLAUDE.md, "Writing a
// lesson". Explanations in Russian, examples in Brazilian Portuguese, bridges
// through Spanish where Portuguese genuinely diverges from it.

export const b1 = [
  // ------------------------------------------------------------------ PT-B1-01
  {
    moduleId: "PT-B1-01",
    goal: "Использовать pretérito perfeito composto для недавнего повторяющегося действия, а не для одного события.",
    body: `## Tenho feito ≠ испанское he hecho

Это одна из главных ловушек для говорящего на испанском: португальский **pretérito perfeito composto** (*tenho feito, tenho trabalhado*) выглядит как испанский present perfect (*he hecho*), но значит не то же самое.

В испанском *he trabajado mucho* может означать разовое завершённое действие. В португальском *tenho trabalhado muito* означает **повторяющееся или длящееся действие в недавнем прошлом, продолжающееся до сейчас**: «я (всё это время) много работаю/работал» — не разовое событие.

| Что нужно сказать | Время |
|---|---|
| разовое прошлое событие | pretérito perfeito simples: *Trabalhei ontem.* |
| повторяющееся недавнее действие | pretérito perfeito composto: *Tenho trabalhado muito (últimamente).* |

## Образование

**ter** (в настоящем) + причастие: *tenho feito, tenho trabalhado, tenho estudado.*

## Слова урока

| Слово | Значение |
|---|---|
| tenho feito, tenho trabalhado | я (всё это время) делаю/работаю |
| últimamente, nos últimos dias | в последнее время, в последние дни |`,
    traps: `- **tenho feito ≠ испанское he hecho для разового события**: для разового прошлого используйте простой перфект (*fiz*), не composto.
- **composto подразумевает повторение/длительность**, почти всегда с маркерами типа *últimamente, nos últimos dias*.
- **ter в настоящем + причастие**, не субжунтив и не какая-то другая форма ter.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, разовое это событие или повторяющееся недавнее действие: *Tenho estudado muito. Estudei ontem. Tenho dormido mal esta semana.*",
        reference: "1) повторяющееся (composto). 2) разовое (perfeito simples). 3) повторяющееся (composto).",
        points: ["composto для повторения", "perfeito simples для разового события"],
      },
      {
        kind: "transform",
        prompt: "Исправьте ошибку говорящего по-испански, который использовал composto для разового события: *Tenho visitado Paris no ano passado.*",
        reference: "*Visitei Paris no ano passado* — разовое событие, нужен perfeito simples, не composto.",
        points: ["замена composto на simples для разового события"],
      },
      {
        kind: "produce",
        prompt: "Напишите две фразы о том, что вы делаете повторяющееся время (composto) и одну о разовом событии (simples).",
        reference: "Например: *Tenho trabalhado muito esta semana. Tenho dormido pouco. Ontem, terminei um projeto importante.*",
        points: ["composto для повторения", "simples для разового события"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «В последнее время я много работаю. Вчера я закончил проект.»",
        reference: "*Últimamente, tenho trabalhado muito. Ontem, terminei um projeto.*",
        points: ["tenho trabalhado (composto)", "terminei (simples)"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите, что вы делали в последнее время, используя tenho + причастие.",
        reference: "Например: *Últimamente, tenho estudado português e tenho lido bastante.*",
        points: ["правильная форма composto для повторяющегося действия"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-01-composto-vs-simples",
        cardType: "grammar",
        prompt: "Чем Tenho trabalhado отличается от Trabalhei?",
        shortAnswer: "*Tenho trabalhado* — повторяющееся/длящееся недавнее действие. *Trabalhei* — разовое законченное событие.",
        answer: "Это главная ловушка для испаноговорящих: испанский he trabajado может означать и разовое событие, португальский composto — нет.",
        say: "Tenho trabalhado muito. Trabalhei ontem.",
        tags: ["present-perfect"],
      },
      {
        slug: "pt-b1-01-composto-formation",
        cardType: "grammar",
        prompt: "Как образуется pretérito perfeito composto?",
        shortAnswer: "ter в настоящем + причастие: *tenho feito, tenho estudado.*",
        answer: "Причастие не меняется по лицу — только форма ter: *tenho feito, temos feito.*",
        say: "Tenho estudado muito este mês.",
        tags: ["present-perfect"],
      },
      {
        slug: "pt-b1-01-ultimamente",
        cardType: "grammar",
        prompt: "С какими словами обычно сочетается composto?",
        shortAnswer: "últimamente, nos últimos dias/meses — маркеры недавнего повторяющегося периода.",
        answer: "Эти маркеры помогают понять, что речь не о разовом событии, а о повторении/длительности.",
        say: "Últimamente, tenho dormido mal.",
        tags: ["present-perfect"],
      },
      {
        slug: "pt-b1-01-spanish-trap",
        cardType: "false-friend",
        prompt: "Почему испанское he visitado Paris не переводится буквально как tenho visitado Paris?",
        shortAnswer: "Визит в Париж — разовое событие, поэтому нужен perfeito simples: *Visitei Paris.*",
        answer: "Composto требует повторения/длительности, которых в разовом визите нет.",
        say: "Visitei Paris no ano passado.",
        tags: ["present-perfect", "false-friend"],
      },
      {
        slug: "pt-b1-01-ultimamente-origin",
        cardType: "etymology",
        prompt: "Откуда слово «últimamente», и с чем оно связано в английском?",
        shortAnswer: "От лат. *ultimus* «последний, крайний» — тот же корень, что EN *ultimate, ultimatum*.",
        answer: `*ultimus* — превосходная степень от утраченного в романских языках корня, означавшая «самый дальний, последний». Отсюда *último* «последний» и наречие *últimamente* «в последнее время» (буквально «самым последним образом»).

EN *ultimate* сохранило смысл «предельный, окончательный»; *ultimatum* — «последнее условие, после которого нет уступок». Любопытно, что слово, означающее «недавно, в последнее время», и слово, означающее «окончательно, навсегда», — близкие родственники: оба про «предел», только один про предел во времени назад, другой — про предел в принципе.`,
        etymologyBridge: { root: "лат. ultimus «последний, крайний»", en: "ultimate, ultimatum", es_pt: "ES últimamente ↔ PT últimamente (идентично)" },
        say: "últimamente, o último, o ultimato.",
        tags: ["present-perfect", "etymology"],
      },
      {
        slug: "pt-b1-01-busy-dialogue",
        cardType: "dialogue",
        prompt: "Как естественно сказать, что в последнее время был очень занят, не используя книжное «tenho trabalhado muito»?",
        shortAnswer: "*Ando meio enrolado ultimamente, mal durmo direito.*",
        answer: `- *Ando meio enrolado ultimamente.* — Хожу какой-то закрученный в последнее время (разговорное *andar* + прилагательное = «быть/чувствовать себя» в какой-то период, естественнее, чем *tenho estado*).
- *Mal durmo direito.* — Почти нормально не сплю.
- *Tá osso esses dias.* — Тяжело в эти дни (*tá osso* = «сложно, тяжко»).
- *Mas vai passar, né?* — Но ведь пройдёт же.`,
        say: "Ando meio enrolado ultimamente. Tá osso esses dias.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-02
  {
    moduleId: "PT-B1-02",
    goal: "Правильно отметить, какое из двух прошедших событий случилось раньше, используя плюсквамперфект.",
    body: `## Два плюсквамперфекта

**Составной** (частый): *tinha* + причастие — *Quando eu cheguei, ele já tinha saído.* («Когда я пришёл, он уже ушёл.»)
**Простой** (редкий, литературный): *falara, comera, partira* — почти не встречается в разговорной речи, но иногда в формальных текстах.

Для практики достаточно освоить составной плюсквамперфект: **tinha** + причастие — он используется в обычной разговорной и письменной речи.

## Когда он нужен

Чтобы показать, что одно событие случилось раньше другого в прошлом: *Quando o filme começou, eu já tinha comprado a pipoca.* («Когда фильм начался, я уже купил попкорн.»)

## Слова урока

| Слово | Значение |
|---|---|
| tinha feito, tinha saído | я уже сделал/он уже ушёл (к тому моменту) |
| já, ainda não | уже, ещё не |
| quando | когда |`,
    traps: `- **tinha + причастие для «уже случилось к тому моменту»** — не путайте с простым прошедшим, которое просто называет событие без привязки к другому.
- **простой плюсквамперфект (falara) практически не используется в устной речи** — достаточно знать составную форму.
- **já почти всегда сопровождает плюсквамперфект**, подчёркивая завершённость к моменту отсчёта.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, какое событие случилось раньше: *Quando eu cheguei, ele já tinha saído.*",
        reference: "Его уход (tinha saído) случился раньше моего прихода (cheguei).",
        points: ["плюсквамперфект для более раннего из двух событий"],
      },
      {
        kind: "transform",
        prompt: "Соедините два события плюсквамперфектом: *O filme começou. Eu comprei a pipoca antes.*",
        reference: "*Quando o filme começou, eu já tinha comprado a pipoca.*",
        points: ["tinha comprado для события, случившегося раньше"],
      },
      {
        kind: "produce",
        prompt: "Напишите два предложения с плюсквамперфектом о последовательности прошлых событий.",
        reference: "Например: *Quando cheguei ao aeroporto, o avião já tinha partido. Quando ela ligou, eu já tinha saído de casa.*",
        points: ["правильная последовательность с tinha + причастие"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Когда я пришёл, он уже уехал. Я уже закончил работу, когда она позвонила.»",
        reference: "*Quando eu cheguei, ele já tinha ido. Eu já tinha terminado o trabalho quando ela ligou.*",
        points: ["tinha ido", "tinha terminado"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите о случае, когда что-то уже произошло к определённому моменту, используя tinha + причастие.",
        reference: "Например: *Quando cheguei ao escritório, todos já tinham saído.*",
        points: ["правильное использование плюсквамперфекта"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-02-pluperfect-composto",
        cardType: "grammar",
        prompt: "Как образуется и используется составной плюсквамперфект?",
        shortAnswer: "tinha + причастие, для события, случившегося раньше другого прошлого события: *Ele já tinha saído.*",
        answer: "Это самая частая форма плюсквамперфекта в разговорной и письменной бразильской речи.",
        say: "Quando eu cheguei, ele já tinha saído.",
        tags: ["pluperfect"],
      },
      {
        slug: "pt-b1-02-simple-pluperfect-rare",
        cardType: "grammar",
        prompt: "Используется ли простой плюсквамперфект (falara) в разговорной речи?",
        shortAnswer: "Почти нет — он почти исключительно литературный/формальный; в быту используется составная форма (tinha falado).",
        answer: "Достаточно уметь узнавать его при чтении, но для говорения опираться на составную форму.",
        say: "Ele falara com ela antes de partir. (литературно)",
        tags: ["pluperfect"],
      },
      {
        slug: "pt-b1-02-ja",
        cardType: "grammar",
        prompt: "Какое слово обычно сопровождает плюсквамперфект?",
        shortAnswer: "já («уже») — подчёркивает, что действие завершилось к моменту отсчёта.",
        answer: "Já tinha + причастие — очень частая комбинация в рассказах о последовательности событий.",
        say: "Eu já tinha terminado quando ela chegou.",
        tags: ["pluperfect"],
      },
      {
        slug: "pt-b1-02-sequence",
        cardType: "grammar",
        prompt: "Как показать, что событие A случилось раньше события B в прошлом?",
        shortAnswer: "A — в плюсквамперфекте (tinha + причастие), B — в простом прошедшем: *Quando B aconteceu, A já tinha acontecido.*",
        answer: "Это главная функция плюсквамперфекта — упорядочить два прошлых события по времени.",
        say: "Quando o filme começou, eu já tinha comprado a pipoca.",
        tags: ["pluperfect"],
      },
      {
        slug: "pt-b1-02-ja-deja",
        cardType: "etymology",
        prompt: "Почему французское déjà звучит как усиленное «já»?",
        shortAnswer: "Потому что буквально и есть «já» дважды: *dès* «с» + *jà* (старофранцузская форма того же лат. *iam*, что дало PT/ES já.",
        answer: `Лат. *iam* «уже» почти не изменилось в ES/PT *ya/já*. Старофранцузский тоже имел форму *ja* от того же слова, но со временем усилил её предлогом *dès* «начиная с» — получилось *dès-jà* → *déjà*, буквально «начиная с уже».

Это редкий случай, когда можно увидеть одно и то же латинское наречие в трёх языках на разных стадиях «эрозии и усиления»: голое *iam* → PT *já* → французское удвоенное усиление *déjà*.`,
        etymologyBridge: { root: "лат. iam «уже»", es_pt: "ES ya ↔ PT já (идентично, без усиления)" },
        say: "já, já tinha saído.",
        tags: ["pluperfect", "etymology"],
      },
      {
        slug: "pt-b1-02-boiando-dialogue",
        cardType: "dialogue",
        prompt: "Как естественно сказать, что ты растерялся, потому что что-то уже произошло без тебя?",
        shortAnswer: "*Eu nem sabia que ele já tinha saído — fiquei boiando.*",
        answer: `- *Eu nem sabia que ele já tinha saído.* — Я даже не знал, что он уже ушёл.
- *Fiquei boiando.* — Я растерялся/выпал из контекста (буквально «остался плавать» — очень частая разговорная идиома).
- *Cheguei e já tinha acabado tudo.* — Пришёл, а всё уже закончилось.
- *Fica tranquilo, te explico depois.* — Не переживай, объясню потом.`,
        say: "Eu nem sabia que ele já tinha saído. Fiquei boiando.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-03
  {
    moduleId: "PT-B1-03",
    goal: "Правильно образовать presente do subjuntivo и использовать его после первых частых триггеров.",
    body: `## Образование presente do subjuntivo

От первого лица настоящего индикатива (*eu falo*) убираем -o и добавляем окончания subjuntivo:

| | falar | comer | partir |
|---|---|---|---|
| eu | fal**e** | com**a** | part**a** |
| ele/ela/você | fal**e** | com**a** | part**a** |
| nós | fal**emos** | com**amos** | part**amos** |
| eles | fal**em** | com**am** | part**am** |

Обратите внимание: гласная «переворачивается» — -ar глаголы получают -e, а -er/-ir глаголы получают -a.

## Первые триггеры

| Триггер | Пример |
|---|---|
| **querer que** | *Quero que você venha.* |
| **é importante que** | *É importante que ele saiba.* |
| **esperar que** | *Espero que dê certo.* |

Эти триггеры выражают желание/необходимость/надежду относительно действия **другого человека** (разный субъект в двух частях фразы) — именно это требует subjuntivo.

## Слова урока

| Слово | Значение |
|---|---|
| quero que, espero que | хочу, чтобы; надеюсь, что |
| é importante que | важно, чтобы |
| venha, saiba, dê | придёт, узнает, даст (subjuntivo) |`,
    traps: `- **subjuntivo нужен только когда субъекты двух частей фразы разные**: *Quero que você venha* (subjuntivo), но *Quero vir* (просто инфинитив, тот же субъект).
- **окончания subjuntivo «переворачивают» гласную группы**: -ar → -e, -er/-ir → -a.
- **неправильные глаголы в subjuntivo часто неправильны и в первом лице индикатива**: *saber → saiba* (от *sei*, не от *sabo*).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, нужен ли subjuntivo: *Quero que você venha. Quero vir à festa.*",
        reference: "1) subjuntivo (venha) — два разных субъекта. 2) инфинитив (vir) — один субъект.",
        points: ["subjuntivo при разных субъектах, инфинитив при одном"],
      },
      {
        kind: "transform",
        prompt: "Поставьте в subjuntivo: *É importante que ele ___ (saber) a verdade. Espero que ela ___ (poder) vir.*",
        reference: "*É importante que ele saiba a verdade. Espero que ela possa vir.*",
        points: ["saiba, possa — формы subjuntivo"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы с querer que, esperar que и é importante que.",
        reference: "Например: *Quero que você entenda. Espero que tudo dê certo. É importante que todos participem.*",
        points: ["правильные триггеры и формы subjuntivo"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Хочу, чтобы ты пришёл. Важно, чтобы он знал правду. Надеюсь, что всё получится.»",
        reference: "*Quero que você venha. É importante que ele saiba a verdade. Espero que dê tudo certo.*",
        points: ["venha", "saiba", "dê"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите две фразы с subjuntivo после querer que и esperar que.",
        reference: "Например: *Quero que você fique bem. Espero que a reunião seja produtiva.*",
        points: ["правильная форма subjuntivo для другого субъекта"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-03-subjunctive-formation",
        cardType: "grammar",
        prompt: "Как образуется presente do subjuntivo?",
        shortAnswer: "От первого лица индикатива убираем -o, добавляем «перевёрнутые» окончания: -ar → -e, -er/-ir → -a.",
        answer: "fal-o → fale; com-o → coma; part-o → parta — проверьте по первому лицу, даже у неправильных глаголов.",
        say: "Que eu fale, que ele coma, que nós partamos.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b1-03-different-subjects",
        cardType: "grammar",
        prompt: "Когда после querer нужен subjuntivo, а когда просто инфинитив?",
        shortAnswer: "Subjuntivo — когда субъекты двух частей разные (*Quero que você venha*). Инфинитив — один субъект (*Quero vir*).",
        answer: "Это ключевое правило для всех триггеров желания/надежды в этой группе.",
        say: "Quero que você venha. Quero vir.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b1-03-saber-irregular",
        cardType: "grammar",
        prompt: "Почему subjuntivo от saber — saiba, а не sabe?",
        shortAnswer: "Subjuntivo строится от первого лица индикатива (*sei*, не *sabo*), поэтому основа saiba, не sabe.",
        answer: "Неправильные в первом лице индикатива глаголы передают свою неправильность и в subjuntivo.",
        say: "É importante que ele saiba a verdade.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b1-03-esperar-que",
        cardType: "grammar",
        prompt: "Как сказать «надеюсь, что всё получится»?",
        shortAnswer: "*Espero que dê tudo certo* — esperar que + subjuntivo.",
        answer: "esperar que — один из самых частых триггеров subjuntivo в повседневной речи.",
        say: "Espero que dê tudo certo.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b1-03-subjuntivo-sub-iungere",
        cardType: "etymology",
        prompt: "Что буквально означает слово «subjuntivo»?",
        shortAnswer: "«Подчинённое, присоединённое снизу» — лат. *sub-* «под» + *iungere* «соединять, запрягать» (тот же корень, что EN *join, conjunction, junction*).",
        answer: `*iungere* «соединять» (от и.-е. *yeug-* «запрягать», родственно русскому «иго», англ. *yoke*) дало множество слов во многих языках: EN *join, junction, conjunction*; и сам термин *subjunctivus* — «то, что присоединяется снизу/подчинённо» к главной части фразы.

Название точно описывает функцию: subjuntivo почти всегда появляется в придаточной части, подчинённой главному глаголу желания/эмоции/сомнения — грамматически и буквально «пристёгнутой» к нему.`,
        etymologyBridge: { root: "лат. sub- + iungere «соединять»", en: "join, junction, conjunction", ru: "иго (тот же и.-е. корень *yeug-)" },
        say: "subjuntivo, conjunção.",
        tags: ["subjunctive", "etymology"],
      },
      {
        slug: "pt-b1-03-invite-dialogue",
        cardType: "dialogue",
        prompt: "Как пригласить кого-то мягче, чем прямое «Quero que você venha»?",
        shortAnswer: "*Seria ótimo se você pudesse vir — fica à vontade pra decidir.*",
        answer: `- *Seria ótimo se você pudesse vir.* — Было бы здорово, если бы ты смог прийти (мягче, чем прямое желание).
- *Fica à vontade pra decidir.* — Решай как тебе удобно.
- *Sem compromisso, viu?* — Без обязательств, ладно?
- *Se não rolar, sem problema.* — Если не получится, не страшно (*rolar* = «получаться, случаться», очень частый разговорный глагол).`,
        say: "Seria ótimo se você pudesse vir. Se não rolar, sem problema.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-04
  {
    moduleId: "PT-B1-04",
    goal: "Использовать subjuntivo после сомнения и отрицания, и индикатив после уверенности.",
    body: `## Сомнение/отрицание → subjuntivo, уверенность → индикатив

| Тип | Триггер | Время |
|---|---|---|
| сомнение | **duvido que, não acho que** | subjuntivo |
| отрицание | **não é verdade que, nego que** | subjuntivo |
| уверенность | **acho que, tenho certeza que, sei que** | индикатив |

*Duvido que ele venha.* («Сомневаюсь, что он придёт.») vs. *Acho que ele vem.* («Думаю, что он придёт.»)

## Тонкость с acho que

**acho que** (положительное, «думаю, что») почти всегда с индикативом, даже если есть оттенок неуверенности — grammatically это не входит в группу subjuntivo-триггеров. Но **não acho que** (отрицательное «не думаю, что») часто идёт с subjuntivo, потому что отрицание добавляет сомнение.

## Слова урока

| Слово | Значение |
|---|---|
| duvido que, não acho que | сомневаюсь, что; не думаю, что |
| tenho certeza que, sei que | уверен, что; знаю, что |
| nego que | отрицаю, что |`,
    traps: `- **acho que (положительное) = индикатив**, но **não acho que (отрицательное) часто = subjuntivo** — отрицание меняет требование к наклонению.
- **tenho certeza que и sei que = индикатив**, потому что выражают уверенность, а не сомнение.
- **duvido que всегда subjuntivo**, независимо от контекста — сомнение по определению требует subjuntivo.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите наклонение: *Acho que ele vem. Duvido que ele venha. Tenho certeza que ela sabe.*",
        reference: "1) индикатив (vem) — уверенность. 2) subjuntivo (venha) — сомнение. 3) индикатив (sabe) — уверенность.",
        points: ["индикатив для уверенности, subjuntivo для сомнения"],
      },
      {
        kind: "transform",
        prompt: "Перефразируйте с сомнением (subjuntivo): *Acho que ele vem.* → *Duvido que...*",
        reference: "*Duvido que ele venha.*",
        points: ["venha вместо vem при переходе к сомнению"],
      },
      {
        kind: "produce",
        prompt: "Напишите две фразы уверенности (индикатив) и две фразы сомнения (subjuntivo).",
        reference: "Например: *Tenho certeza que ela vai. Sei que ele trabalha muito. Duvido que chova hoje. Não acho que seja fácil.*",
        points: ["правильное наклонение по типу фразы"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Сомневаюсь, что он придёт. Уверен, что она знает. Не думаю, что это легко.»",
        reference: "*Duvido que ele venha. Tenho certeza que ela sabe. Não acho que seja fácil.*",
        points: ["venha", "sabe (индикатив)", "seja (subjuntivo после não acho que)"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и выразите сомнение и уверенность по поводу планов на завтра.",
        reference: "Например: *Tenho certeza que vou trabalhar, mas duvido que termine tudo hoje.*",
        points: ["правильное наклонение для уверенности и сомнения"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-04-duvido-que",
        cardType: "grammar",
        prompt: "Какое наклонение требует duvido que?",
        shortAnswer: "Subjuntivo: *Duvido que ele venha* — сомнение всегда требует subjuntivo.",
        answer: "В отличие от уверенности (acho que, sei que), сомнение систематически меняет наклонение.",
        say: "Duvido que ele venha hoje.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b1-04-nao-acho-que",
        cardType: "grammar",
        prompt: "Почему não acho que часто требует subjuntivo, а acho que — индикатив?",
        shortAnswer: "Отрицание добавляет сомнение: *não acho que seja* (subjuntivo), но *acho que é* (индикатив).",
        answer: "Это тонкость, которую важно отличать — одно и то же глагольное выражение меняет требование к наклонению при отрицании.",
        say: "Acho que é fácil. Não acho que seja fácil.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b1-04-tenho-certeza",
        cardType: "grammar",
        prompt: "Какое наклонение требует tenho certeza que?",
        shortAnswer: "Индикатив: *Tenho certeza que ela sabe* — уверенность не требует subjuntivo.",
        answer: "Это противоположность duvido que — обе фразы выражают отношение к факту, но с разной степенью уверенности.",
        say: "Tenho certeza que ela sabe a resposta.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b1-04-negar-que",
        cardType: "grammar",
        prompt: "Какое наклонение требует nego que?",
        shortAnswer: "Subjuntivo: *Nego que tenha feito isso* — отрицание факта требует subjuntivo, как и сомнение.",
        answer: "nego que работает по той же логике, что duvido que и não é verdade que.",
        say: "Nego que tenha feito isso.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b1-04-duvidar-dubitare",
        cardType: "etymology",
        prompt: "Почему в английском doubt пишется с немой «b», а в португальском duvidar эту «b» слышно как «v»?",
        shortAnswer: "Оба от лат. *dubitāre* «колебаться, сомневаться». Английское написание искусственно вернуло «b» в XVI веке для красоты, хотя она никогда не произносилась; португальское же честно отразило звуковой переход b→v между гласными.",
        answer: `*dubitāre* дало старофранцузское *douter* (без b, как и произносится), заимствованное в английский как *doute*. В эпоху Возрождения учёные-пуристы вписали обратно букву «b», чтобы показать латинское происхождение — хотя никто её так и не стал произносить. Результат: EN *doubt* [daʊt], немая буква ради этимологической «красоты».

Португальский пошёл честным фонетическим путём: интервокальное -b- в народной латыни озвончилось в -v- (регулярный звуковой закон), и получилось *duvidar* — «v» здесь реальная, услышанная, а не орфографический памятник.`,
        etymologyBridge: { root: "лат. dubitāre «сомневаться»", en: "doubt, dubious, doubtful", es_pt: "ES dudar ↔ PT duvidar (PT сохранил -v- из -b-)" },
        say: "duvidar, duvido.",
        tags: ["subjunctive", "etymology"],
      },
      {
        slug: "pt-b1-04-hedge-dialogue",
        cardType: "dialogue",
        prompt: "Как естественно выразить неуверенность, не звуча слишком формально («duvido que»)?",
        shortAnswer: "*Sei lá, acho que não vai dar certo dessa vez.*",
        answer: `- *Sei lá.* — Кто знает/без понятия (буквально «знаю там» — одна из самых частых разговорных фраз неуверенности).
- *Acho que não vai dar certo dessa vez.* — Думаю, на этот раз не получится.
- *Pode ser que sim, pode ser que não.* — Может быть да, может быть нет.
- *Vai saber, né?* — Кто ж знает, да?`,
        say: "Sei lá, acho que não vai dar certo. Vai saber, né?",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-05
  {
    moduleId: "PT-B1-05",
    goal: "Реагировать на новость или оценивать ситуацию, используя subjuntivo после эмоции и оценки.",
    body: `## Эмоция/оценка → subjuntivo

| Триггер | Пример |
|---|---|
| **fico feliz que** | *Fico feliz que você tenha vindo.* |
| **é uma pena que** | *É uma pena que ele não possa ir.* |
| **é bom/ruim que** | *É bom que você saiba disso.* |
| **tenho medo que** | *Tenho medo que chova.* |

Эти триггеры выражают реакцию или оценку действия, а не его вероятность — но португальский всё равно требует subjuntivo, как и после сомнения.

## С причастием прошедшего в subjuntivo (presente do subjuntivo composto)

Когда реакция относится к уже случившемуся событию: *tenha vindo, tenha feito* — ter в subjuntivo + причастие: *Fico feliz que você tenha vindo.* («Рад, что ты пришёл» — реакция на уже случившийся приход.)

## Слова урока

| Слово | Значение |
|---|---|
| fico feliz/triste que | рад/грустно, что |
| é uma pena que | жаль, что |
| tenho medo que | боюсь, что |
| tenha vindo, tenha feito | пришёл, сделал (subjuntivo composto) |`,
    traps: `- **эмоция/оценка требует subjuntivo, даже если факт уже точно случился** — это не про неуверенность, а грамматическое требование конструкции.
- **tenha + причастие для реакции на прошлое событие**, не presente simples subjuntivo.
- **é uma pena que, а не é uma pena de**: фиксированная конструкция без предлога de перед que.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите триггер и форму: *Fico feliz que você tenha vindo. É uma pena que ele não possa ir.*",
        reference: "1) fico feliz que + tenha vindo (subjuntivo composto, реакция на прошлое). 2) é uma pena que + possa (subjuntivo).",
        points: ["правильное определение триггера и формы subjuntivo"],
      },
      {
        kind: "transform",
        prompt: "Поставьте в subjuntivo composto: *É bom que ele ___ (terminar) o projeto.* (уже случилось)",
        reference: "*É bom que ele tenha terminado o projeto.*",
        points: ["tenha terminado — subjuntivo composto для прошлого события"],
      },
      {
        kind: "produce",
        prompt: "Напишите три реакции на новости, используя fico feliz que, é uma pena que и tenho medo que.",
        reference: "Например: *Fico feliz que tudo tenha dado certo. É uma pena que ela não possa vir. Tenho medo que chova no fim de semana.*",
        points: ["правильные триггеры эмоции/оценки с subjuntivo"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Рад, что ты пришёл. Жаль, что он не может прийти. Боюсь, что пойдёт дождь.»",
        reference: "*Fico feliz que você tenha vindo. É uma pena que ele não possa vir. Tenho medo que chova.*",
        points: ["tenha vindo", "possa vir", "chova"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и отреагируйте на вымышленную новость, используя fico feliz que или é uma pena que.",
        reference: "Например: *Fico feliz que você tenha conseguido o emprego!*",
        points: ["правильная форма subjuntivo (простая или составная)"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-05-emotion-subjunctive",
        cardType: "grammar",
        prompt: "Почему после fico feliz que нужен subjuntivo, если факт точно случился?",
        shortAnswer: "Это грамматическое требование конструкции эмоции/оценки, а не выражение неуверенности.",
        answer: "В отличие от русского, где эмоциональная реакция не меняет наклонение, португальский требует subjuntivo именно из-за самой структуры fico feliz que.",
        say: "Fico feliz que você tenha vindo.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b1-05-composto-subjunctive",
        cardType: "grammar",
        prompt: "Как образуется subjuntivo для реакции на уже случившееся событие?",
        shortAnswer: "ter в subjuntivo (tenha) + причастие: *tenha vindo, tenha feito.*",
        answer: "Это «составной» subjuntivo — параллель составному индикативу (tenho feito), но с tenha вместо tenho.",
        say: "É bom que ele tenha terminado o projeto.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b1-05-pena-que",
        cardType: "grammar",
        prompt: "Как сказать «жаль, что» и какое наклонение после?",
        shortAnswer: "*É uma pena que* + subjuntivo: *É uma pena que ele não possa ir.*",
        answer: "Без предлога de перед que — это фиксированная конструкция.",
        say: "É uma pena que ele não possa ir.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b1-05-medo-que",
        cardType: "grammar",
        prompt: "Как сказать «боюсь, что пойдёт дождь»?",
        shortAnswer: "*Tenho medo que chova* — tenho medo que + subjuntivo.",
        answer: "medo (страх) — тоже эмоция, поэтому требует subjuntivo, как fico feliz/triste que.",
        say: "Tenho medo que chova no fim de semana.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b1-05-medo-meticulous",
        cardType: "etymology",
        prompt: "Что общего у «medo» (страх) с английским словом meticulous?",
        shortAnswer: "Оба от лат. *metus* «страх»: *meticulosus* буквально «полный страха/боязливый» — отсюда EN *meticulous* «дотошный» (изначально «робкий, осторожный из страха ошибиться»).",
        answer: `*metus* «страх» дало PT/ES *medo/miedo* напрямую. Но от него же латынь образовала прилагательное *meticulosus* «боязливый, робкий» — и именно в этом значении слово попало в английский как *meticulous*.

Смысл сместился: из «робкий из страха ошибиться» в «чрезмерно аккуратный, дотошный» — то есть meticulous человек не боится в прямом смысле, но исторически это слово про страх совершить ошибку, который превратился в добродетель внимательности к деталям.`,
        etymologyBridge: { root: "лат. metus «страх» → meticulosus", en: "meticulous (через значение «боязливый»)", es_pt: "ES miedo ↔ PT medo" },
        say: "medo, meticuloso.",
        tags: ["subjunctive", "etymology"],
      },
      {
        slug: "pt-b1-05-good-news-dialogue",
        cardType: "dialogue",
        prompt: "Как естественно и живо отреагировать на хорошую новость друга?",
        shortAnswer: "*Que bom! Fico super feliz por você, sério!*",
        answer: `- *Que bom!* — Как здорово!
- *Fico super feliz por você, sério!* — Я очень рад(а) за тебя, серьёзно! (*super* как разговорный усилитель перед прилагательным, очень частотно в Бразилии).
- *Nossa, que notícia incrível!* — Ничего себе, какая невероятная новость!
- *Tenho que comemorar isso com você!* — Надо это с тобой отметить!`,
        say: "Que bom! Fico super feliz por você, sério!",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-06
  {
    moduleId: "PT-B1-06",
    goal: "Строить условные предложения типа 1 (реальное) и типа 2 (гипотетическое).",
    body: `## Тип 1: реальное условие

**se + presente do indicativo, ... presente/futuro**: *Se eu tiver tempo, eu viajo/vou viajar.* («Если у меня будет время, я поеду» — реально возможно.)

Обратите внимание: после **se** в условии часто используется **futuro do subjuntivo** (не presente do indicativo!) — *se eu tiver*, не *se eu tenho* — это особенность португальского условного предложения, отличающаяся от испанского *si tengo*.

## Тип 2: гипотетическое, нереальное сейчас

**se + imperfeito do subjuntivo, ... futuro do pretérito (condicional)**: *Se eu tivesse tempo, eu viajaria.* («Если бы у меня было время, я бы поехал» — сейчас нет времени.)

| Тип | se + | Результат |
|---|---|---|
| 1 (реально) | futuro do subjuntivo (tiver) | presente/futuro (viajo/vou viajar) |
| 2 (гипотетически) | imperfeito do subjuntivo (tivesse) | condicional (viajaria) |

## Слова урока

| Слово | Значение |
|---|---|
| se eu tiver, se eu tivesse | если у меня будет, если бы у меня было |
| viajaria, faria | поехал бы, сделал бы |`,
    traps: `- **se + futuro do subjuntivo для реального условия**, не presente do indicativo: *se eu tiver*, не *se eu tenho* — отличие от испанского *si tengo*.
- **se + imperfeito do subjuntivo для гипотезы**: *se eu tivesse*, не *se eu tenho*.
- **результат гипотезы — condicional (-ia), не futuro simples**: *viajaria*, не *viajarei*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите тип условия: *Se eu tiver tempo, eu viajo. Se eu tivesse tempo, eu viajaria.*",
        reference: "1) тип 1, реальное условие (tiver + presente). 2) тип 2, гипотетическое (tivesse + condicional).",
        points: ["различие реального и гипотетического условия"],
      },
      {
        kind: "transform",
        prompt: "Превратите реальное условие в гипотетическое: *Se eu tiver dinheiro, eu compro.* → гипотетически",
        reference: "*Se eu tivesse dinheiro, eu compraria.*",
        points: ["tivesse вместо tiver", "compraria (condicional) вместо compro"],
      },
      {
        kind: "produce",
        prompt: "Напишите одно реальное условие и одно гипотетическое о путешествии.",
        reference: "Например: *Se eu tiver férias, vou viajar para o Nordeste. Se eu tivesse mais dinheiro, viajaria para a Europa.*",
        points: ["правильные формы для обоих типов условия"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Если у меня будет время, я позвоню тебе. Если бы у меня было больше времени, я бы путешествовал больше.»",
        reference: "*Se eu tiver tempo, eu te ligo. Se eu tivesse mais tempo, eu viajaria mais.*",
        points: ["se eu tiver (тип 1)", "se eu tivesse... viajaria (тип 2)"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите одно реальное и одно гипотетическое условие о своих планах.",
        reference: "Например: *Se eu tiver tempo neste fim de semana, vou descansar. Se eu tivesse um mês de férias, viajaria pelo Brasil.*",
        points: ["правильные формы futuro do subjuntivo и imperfeito do subjuntivo"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-06-tipo1",
        cardType: "grammar",
        prompt: "Какую форму использует se в реальном условии (тип 1)?",
        shortAnswer: "futuro do subjuntivo: *se eu tiver*, не presente do indicativo (*se eu tenho*).",
        answer: "Это отличается от испанского *si tengo* — одна из самых заметных грамматических особенностей португальских условных предложений.",
        say: "Se eu tiver tempo, eu viajo.",
        tags: ["conditionals"],
      },
      {
        slug: "pt-b1-06-tipo2",
        cardType: "grammar",
        prompt: "Какие формы использует гипотетическое условие (тип 2)?",
        shortAnswer: "se + imperfeito do subjuntivo (tivesse), результат в condicional (viajaria).",
        answer: "Обе части меняются по сравнению с типом 1 — и условие, и результат.",
        say: "Se eu tivesse tempo, eu viajaria.",
        tags: ["conditionals"],
      },
      {
        slug: "pt-b1-06-vs-spanish",
        cardType: "false-friend",
        prompt: "Чем португальское se eu tiver отличается от испанского si tengo?",
        shortAnswer: "Португальский использует futuro do subjuntivo (tiver) там, где испанский использует простое настоящее (tengo).",
        answer: "Это систематическое грамматическое отличие, которое легко забыть по привычке из испанского.",
        say: "Se eu tiver tempo. (не: se eu tenho tempo)",
        tags: ["conditionals", "false-friend"],
      },
      {
        slug: "pt-b1-06-condicional-result",
        cardType: "grammar",
        prompt: "В какой форме стоит результат гипотетического условия?",
        shortAnswer: "Condicional (futuro do pretérito): *viajaria*, не futuro simples (*viajarei*).",
        answer: "Condicional и imperfeito do subjuntivo всегда идут парой в гипотетическом условии.",
        say: "Se eu tivesse dinheiro, eu viajaria.",
        tags: ["conditionals"],
      },
      {
        slug: "pt-b1-06-se-si",
        cardType: "etymology",
        prompt: "Почему «se» (если) звучит почти одинаково в испанском, французском и португальском?",
        shortAnswer: "Все три — прямые потомки лат. *sī* «если», одного из самых устойчивых, почти неизменных служебных слов в романских языках.",
        answer: `Лат. *sī* «если» перешло практически без изменений: ES/PT/IT *si/se*, FR *si*. Это один из примеров того, насколько консервативны короткие, часто используемые служебные слова — они меняются гораздо медленнее полнозначных слов вроде существительных и глаголов, потому что их нужно узнавать мгновенно, без раздумий.

Интересно, что английское *if* — совсем другого, германского происхождения, никак не связанного с латинским *sī* — языковая семья определяет не только грамматику, но и такие базовые слова.`,
        etymologyBridge: { root: "лат. sī «если»", es_pt: "ES si ↔ PT se (идентичный источник)" },
        say: "se eu tivesse, se eu pudesse.",
        tags: ["conditionals", "etymology"],
      },
      {
        slug: "pt-b1-06-regret-dialogue",
        cardType: "dialogue",
        prompt: "Как естественно выразить лёгкое сожаление о пропущенной возможности?",
        shortAnswer: "*Se eu soubesse, não tinha ido. Mas pois é, já foi.*",
        answer: `- *Se eu soubesse, não tinha ido.* — Если бы я знал, не пошёл бы (смешение condicional/plusquamperfeito — очень частое в разговорной речи вместо строгого *não teria ido*).
- *Mas pois é, já foi.* — Но что уж, дело сделано (*pois é* — филлер смирения, невероятно частый).
- *Fazer o quê, né?* — Что ж поделать, да?
- *Da próxima eu penso melhor.* — В следующий раз подумаю получше.`,
        say: "Se eu soubesse, não tinha ido. Mas pois é, já foi.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-07
  {
    moduleId: "PT-B1-07",
    goal: "Использовать личный инфинитив, чтобы отметить, кто совершает действие в инфинитивной фразе.",
    body: `## Личный инфинитив: уникальная конструкция португальского

Испанский и русский этого не имеют: португальский инфинитив может **спрягаться**, чтобы показать, кто совершает действие, даже оставаясь инфинитивом:

| | falar |
|---|---|
| eu/ele/ela | falar |
| nós | falar**mos** |
| vocês/eles | falar**em** |

*É importante vocês chegarem cedo.* («Важно, чтобы вы пришли рано» — буквально «важно вам прийти рано», с инфинитивом, спрягаемым под «вы».)

## Когда он используется

Когда субъект инфинитивной фразы отличается от субъекта главного предложения и не хочется/не нужно использовать subjuntivo: *É melhor nós irmos juntos.* («Лучше нам поехать вместе.»)

Это альтернатива subjuntivo-конструкциям вроде *é importante que vocês cheguem* — личный инфинитив звучит немного более естественно/компактно в некоторых контекстах, особенно после «para», «é importante», «é melhor».

## Слова урока

| Слово | Значение |
|---|---|
| chegarmos, chegarem | (нам) прийти, (вам/им) прийти |
| é importante, é melhor | важно, лучше |
| para + личный инфинитив | для того, чтобы (кто-то сделал) |`,
    traps: `- **личный инфинитив — не ошибка и не опечатка**, это грамматически правильная уникальная конструкция, которой нет в испанском или русском.
- **окончания -mos и -em совпадают с nós/vocês-eles в обычных глаголах**, что помогает запомнить.
- **личный инфинитив можно заменить subjuntivo-конструкцией**, но не наоборот всегда — иногда личный инфинитив звучит более естественно.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, кто совершает действие: *É importante vocês chegarem cedo. É melhor nós irmos juntos.*",
        reference: "1) vocês (вы) — chegarem. 2) nós (мы) — irmos.",
        points: ["правильное определение субъекта через окончание личного инфинитива"],
      },
      {
        kind: "transform",
        prompt: "Перепишите с личным инфинитивом: *É importante que vocês cheguem cedo.*",
        reference: "*É importante vocês chegarem cedo.*",
        points: ["chegarem вместо cheguem — личный инфинитив вместо subjuntivo"],
      },
      {
        kind: "produce",
        prompt: "Напишите две фразы с личным инфинитивом, используя é importante и é melhor.",
        reference: "Например: *É importante todos participarem. É melhor vocês decidirem agora.*",
        points: ["правильные окончания личного инфинитива"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Важно, чтобы вы пришли рано. Лучше нам поехать вместе.»",
        reference: "*É importante vocês chegarem cedo. É melhor nós irmos juntos.*",
        points: ["chegarem", "irmos"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите фразу с личным инфинитивом о планах группы.",
        reference: "Например: *É importante todos nós chegarmos na hora para a reunião.*",
        points: ["правильное окончание личного инфинитива"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-07-personal-infinitive",
        cardType: "grammar",
        prompt: "Что такое личный инфинитив, и чем он уникален?",
        shortAnswer: "Инфинитив, который спрягается по лицу (chegarmos, chegarem), показывая, кто совершает действие — конструкция, которой нет в испанском.",
        answer: "Это одна из самых характерных грамматических особенностей португальского языка.",
        say: "É importante vocês chegarem cedo.",
        tags: ["personal-infinitive"],
      },
      {
        slug: "pt-b1-07-endings",
        cardType: "grammar",
        prompt: "Какие окончания получает личный инфинитив для nós и vocês/eles?",
        shortAnswer: "-mos для nós (chegarmos), -em для vocês/eles (chegarem).",
        answer: "Эти окончания совпадают с окончаниями этих же лиц в обычных спрягаемых временах.",
        say: "Chegarmos, chegarem.",
        tags: ["personal-infinitive"],
      },
      {
        slug: "pt-b1-07-vs-subjunctive",
        cardType: "grammar",
        prompt: "Как личный инфинитив связан с конструкциями subjuntivo?",
        shortAnswer: "Он часто заменяет их: *É importante vocês chegarem* ≈ *É importante que vocês cheguem.*",
        answer: "Оба варианта правильны; личный инфинитив часто звучит чуть более естественно в разговорной речи.",
        say: "É importante vocês chegarem cedo. (= que vocês cheguem)",
        tags: ["personal-infinitive"],
      },
      {
        slug: "pt-b1-07-unique-to-portuguese",
        cardType: "false-friend",
        prompt: "Есть ли эквивалент личного инфинитива в испанском?",
        shortAnswer: "Нет — это уникальная конструкция португальского, которой нет ни в испанском, ни в русском.",
        answer: "Испанский использует только subjuntivo или другие обороты для той же идеи.",
        say: "É melhor nós irmos juntos.",
        tags: ["personal-infinitive", "false-friend"],
      },
      {
        slug: "pt-b1-07-importante-importare",
        cardType: "etymology",
        prompt: "Что общего у importante с английским import?",
        shortAnswer: "Оба от лат. *importāre* «вносить, приносить внутрь» (*in-* + *portāre* «нести») — значение сместилось от «ввозить товар» к «иметь вес/значение».",
        answer: `*portāre* «нести» (EN *port, portable, transport*) с приставкой *in-* дало *importāre* «вносить, привозить извне» — отсюда и коммерческий смысл EN *import* (ввозить товары), и переносный смысл «иметь значение, нести вес»: то, что «ввозит» последствия в ситуацию, важно.

PT *importante*, EN *important* — оба причастия того же глагола, просто разошлись по тому, какое из двух значений (буквальное «ввоз» или переносное «значимость») каждый язык сохранил как основное.`,
        etymologyBridge: { root: "лат. importāre (in- + portāre «нести»)", en: "import, important, portable, transport", es_pt: "ES importante ↔ PT importante (идентично)" },
        say: "importante, importar.",
        tags: ["personal-infinitive", "etymology"],
      },
      {
        slug: "pt-b1-07-advice-dialogue",
        cardType: "dialogue",
        prompt: "Как дать совет естественно, без книжного «é importante que vocês»?",
        shortAnswer: "*Olha, o ideal é a gente conversar com calma antes de decidir.*",
        answer: `- *Olha, o ideal é a gente conversar com calma antes de decidir.* — Слушай, идеально было бы спокойно поговорить перед решением.
- *Acho melhor a gente não se precipitar.* — Думаю, лучше нам не торопиться.
- *Vale a pena pensar com cuidado nisso.* — Стоит хорошенько это обдумать.
- *No seu lugar, eu esperaria um pouco.* — На твоём месте я бы подождал(а) немного.`,
        say: "O ideal é a gente conversar com calma. No seu lugar, eu esperaria.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-08
  {
    moduleId: "PT-B1-08",
    goal: "Соединять два предложения в одно с правильным относительным местоимением.",
    body: `## Основные относительные местоимения

| Местоимение | Используется для | Пример |
|---|---|---|
| **que** | людей и вещей, самый частый | *O livro que comprei é bom.* |
| **quem** | людей, после предлога | *A pessoa com quem falei.* |
| **o qual / a qual** | формально, после предлога, устраняет неоднозначность | *O relatório, o qual li ontem, é longo.* |
| **cujo/cuja** | «чей», согласуется с существительным после себя | *O autor cujo livro li é brasileiro.* |

**cujo** согласуется по роду и числу с тем, что принадлежит, а не с владельцем: *o autor cujo livro* («автор, чья книга» — livro мужской, поэтому cujo).

## Que — универсальный выбор по умолчанию

Если не уверены, какое местоимение использовать — **que** почти всегда работает для людей и вещей без предлога: *A pessoa que conheço. O livro que li.*

## Слова урока

| Слово | Значение |
|---|---|
| que, quem | который/которая; кто (после предлога) |
| o qual, a qual | который (формально) |
| cujo, cuja | чей, чья |`,
    traps: `- **cujo никогда не переводится буквально через «который» — оно работает как «чей»**, согласуясь с объектом владения, не с владельцем.
- **quem используется после предлога для людей**, не самостоятельно вместо que: *a pessoa com quem*, не просто *quem* в начале определительного предложения.
- **que — самый безопасный выбор по умолчанию**, когда не уверены между que/quem/o qual.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, правильно ли использовано местоимение: *O livro que comprei. A pessoa com quem falei. O autor cujo livro li.*",
        reference: "Все три использованы правильно: que (вещь, без предлога), quem (человек, после предлога), cujo (принадлежность).",
        points: ["правильное распознавание функции каждого местоимения"],
      },
      {
        kind: "transform",
        prompt: "Соедините два предложения местоимением que: *Comprei um livro. O livro é muito bom.*",
        reference: "*O livro que comprei é muito bom.*",
        points: ["que для соединения двух предложений"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы: с que, с quem (после предлога) и с cujo.",
        reference: "Например: *O filme que vi é ótimo. A pessoa com quem trabalho é simpática. O escritor cujo livro li ganhou um prêmio.*",
        points: ["правильное использование всех трёх местоимений"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Книга, которую я прочитал, интересная. Человек, с которым я говорил, был вежлив.»",
        reference: "*O livro que li é interessante. A pessoa com quem falei foi educada.*",
        points: ["que", "com quem"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и опишите фильм или книгу, используя относительное местоимение que.",
        reference: "Например: *O filme que vi ontem foi muito bom, mas o final que eles escolheram foi estranho.*",
        points: ["правильное использование que для соединения предложений"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-08-que-default",
        cardType: "grammar",
        prompt: "Какое относительное местоимение использовать по умолчанию, если не уверены?",
        shortAnswer: "que — работает для людей и вещей без предлога, самый частый и безопасный выбор.",
        answer: "Более специфичные местоимения (quem, o qual, cujo) нужны только в определённых случаях.",
        say: "O livro que comprei é bom.",
        tags: ["relative-pronouns"],
      },
      {
        slug: "pt-b1-08-quem-after-preposition",
        cardType: "grammar",
        prompt: "Когда используется quem вместо que?",
        shortAnswer: "После предлога, для людей: *a pessoa com quem falei*, не *a pessoa com que falei*.",
        answer: "Que обычно не используется напрямую после предлога для людей — там нужен quem.",
        say: "A pessoa com quem falei é simpática.",
        tags: ["relative-pronouns"],
      },
      {
        slug: "pt-b1-08-cujo",
        cardType: "grammar",
        prompt: "С чем согласуется cujo — с владельцем или с тем, что принадлежит?",
        shortAnswer: "С тем, что принадлежит (объектом владения): *o autor cujo livro* — livro мужской, поэтому cujo, независимо от рода автора.",
        answer: "Это частая ошибка переноса логики с русского «чей», где согласование интуитивно иное.",
        say: "O autor cujo livro li é brasileiro.",
        tags: ["relative-pronouns"],
      },
      {
        slug: "pt-b1-08-o-qual",
        cardType: "grammar",
        prompt: "Когда используется o qual/a qual вместо que?",
        shortAnswer: "В формальном регистре, особенно после предлога, когда que было бы неоднозначным.",
        answer: "O qual/a qual указывает род и число явно, что устраняет неоднозначность, невозможную с que.",
        say: "O relatório, o qual li ontem, é longo.",
        tags: ["relative-pronouns"],
      },
      {
        slug: "pt-b1-08-que-who-kwo",
        cardType: "etymology",
        prompt: "Есть ли родство между португальским «que/quem» и английским «who/what»?",
        shortAnswer: "Да, далёкое: оба восходят к общему индоевропейскому вопросительному корню *kwo-/*kwi-, хотя латинская и германская ветви развили его совсем по-разному.",
        answer: `И.-е. корень *kwo-/*kwi- (вопросительный/относительный) дал в латыни *quis/quid/qui* (откуда PT *que, quem, quem*), а в прагерманском — *hwaz/hwat* (откуда EN *who, what, which*, с характерным переходом k→h в германских языках, описанным законом Гримма).

Это объясняет, почему вопросительные слова так похожи по роли, но совсем не похожи по звучанию: que/who, quem/what — не заимствования друг у друга, а параллельное развитие одного очень древнего общего предка на разных ветвях индоевропейской семьи.`,
        etymologyBridge: { root: "и.-е. *kwo-/*kwi- (вопросительный корень)", en: "who, what, which (германская ветвь, закон Гримма: k→h)", es_pt: "ES que/quien ↔ PT que/quem" },
        say: "que, quem, cujo.",
        tags: ["relative-pronouns", "etymology"],
      },
      {
        slug: "pt-b1-08-cujo-avoidance-dialogue",
        cardType: "dialogue",
        prompt: "Cujo звучит слишком литературно — как носители перестраивают фразу в живой речи, чтобы его избежать?",
        shortAnswer: "Вместо «a pessoa cujo carro quebrou» скажут: «o carro dela quebrou, da pessoa que eu te falei».",
        answer: `- *O carro dela quebrou, da pessoa que eu te falei.* — У неё машина сломалась, у той, про кого я тебе рассказывал.
- *Lembra daquela pessoa? O carro dela quebrou.* — Помнишь того человека? У него машина сломалась.
- В живой бразильской речи *cujo* почти не звучит — его заменяют притяжательным (*dela, dele*) и отдельной фразой, даже если это длиннее.`,
        say: "Lembra daquela pessoa? O carro dela quebrou.",
        tags: ["naturalness", "spoken-register"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-09
  {
    moduleId: "PT-B1-09",
    goal: "Понимать и использовать пассивный залог и местоименный пассив (se).",
    body: `## Пассивный залог с ser

**ser** + причастие (согласуется в роде/числе с подлежащим): *O livro foi escrito por ela.* («Книга была написана ею.»)

## Местоименный пассив (se): без указания, кто делает

Когда не важно или не нужно называть, кто совершает действие, используется **se + глагол в третьем лице**: *Vende-se a casa.* («Дом продаётся» — объявление.) *Fala-se que ele vai sair.* («Говорят, что он уйдёт.»)

Эта конструкция очень частотна в объявлениях, инструкциях и общих утверждениях: *Aqui se fala português.* («Здесь говорят по-португальски.»)

## Разница с пассивом ser

Пассив с ser подчёркивает, что действие было совершено (кем-то, явно или неявно): *A casa foi vendida.* («Дом был продан» — факт продажи.) Se-конструкция чаще используется для общих утверждений, инструкций, объявлений: *Vende-se a casa.* («Дом продаётся» — предложение/объявление.)

## Слова урока

| Слово | Значение |
|---|---|
| foi escrito, foi vendida | был написан, была продана |
| vende-se, fala-se | продаётся, говорят |
| aqui se fala | здесь говорят |`,
    traps: `- **ser-пассив для конкретного факта совершённого действия**, se-конструкция для общих утверждений и объявлений — не взаимозаменяемы без изменения оттенка.
- **se + третье лицо, не первое или второе**: *vende-se*, не *vendo-se*.
- **причастие в ser-пассиве согласуется с подлежащим по роду/числу**: *A casa foi vendida* (ж.р.), *O carro foi vendido* (м.р.).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите тип пассива: *A casa foi vendida ontem. Vende-se uma casa no centro.*",
        reference: "1) ser-пассив — конкретный факт продажи. 2) se-конструкция — объявление, обобщённое.",
        points: ["различие между ser-пассивом и se-конструкцией"],
      },
      {
        kind: "transform",
        prompt: "Переведите в se-конструкцию: *As pessoas falam português aqui.*",
        reference: "*Aqui se fala português.*",
        points: ["se + третье лицо вместо явного подлежащего"],
      },
      {
        kind: "produce",
        prompt: "Напишите одно объявление с se-конструкцией и одно предложение с ser-пассивом о конкретном событии.",
        reference: "Например: *Aluga-se apartamento no centro. O livro foi publicado no ano passado.*",
        points: ["правильное использование обеих конструкций"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Дом продаётся. Книга была написана известным автором.»",
        reference: "*Vende-se a casa. O livro foi escrito por um autor famoso.*",
        points: ["vende-se", "foi escrito"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите объявление, используя se-конструкцию.",
        reference: "Например: *Aluga-se quarto para estudante. Aceita-se cartão de crédito.*",
        points: ["правильная форма se + третье лицо"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-09-ser-passive",
        cardType: "grammar",
        prompt: "Как образуется пассивный залог с ser?",
        shortAnswer: "ser + причастие, согласованное по роду/числу с подлежащим: *A casa foi vendida.*",
        answer: "Подчёркивает конкретный факт совершённого действия, в отличие от se-конструкции.",
        say: "A casa foi vendida ontem.",
        tags: ["passive-voice"],
      },
      {
        slug: "pt-b1-09-se-passive",
        cardType: "grammar",
        prompt: "Как образуется местоименный пассив с se, и для чего он используется?",
        shortAnswer: "se + глагол в третьем лице: *Vende-se a casa.* Для объявлений и общих утверждений.",
        answer: "Очень частотная конструкция для инструкций, объявлений и общих фактов без указания деятеля.",
        say: "Vende-se a casa. Aqui se fala português.",
        tags: ["passive-voice"],
      },
      {
        slug: "pt-b1-09-por",
        cardType: "grammar",
        prompt: "Какой предлог вводит деятеля в ser-пассиве?",
        shortAnswer: "por: *O livro foi escrito por ela.*",
        answer: "Этот предлог можно опустить, если деятель не важен или неизвестен.",
        say: "O livro foi escrito por ela.",
        tags: ["passive-voice"],
      },
      {
        slug: "pt-b1-09-agreement",
        cardType: "grammar",
        prompt: "Как причастие согласуется в ser-пассиве?",
        shortAnswer: "По роду и числу с подлежащим: *A casa foi vendida* (ж.р.), *Os carros foram vendidos* (мн.ч., м.р.).",
        answer: "Это отличается от составного перфекта с ter, где причастие не меняется.",
        say: "Os carros foram vendidos rapidamente.",
        tags: ["passive-voice"],
      },
      {
        slug: "pt-b1-09-vender-venum-dare",
        cardType: "etymology",
        prompt: "Из каких двух слов исторически состоит «vender»?",
        shortAnswer: "Из лат. *vēnum dare* «давать на продажу» (*vēnum* «товар на продажу» + *dare* «давать»), стянувшихся в один глагол *vēndere*.",
        answer: `*vēnum* (винительный падеж от несохранившегося существительного, означавшего «то, что продаётся») плюс *dare* «давать» — изначально это было словосочетание «давать [что-то] на продажу», которое со временем срослось в единый глагол ещё в классической латыни: *vēndere*.

EN *vendor, vend, vending machine* — прямые заимствования того же латинского глагола, пришедшие через французский. Так что «продавец» и «торговый автомат» по-английски и «vender» по-португальски исторически одно и то же слово, просто взятое на разных этапах его жизни.`,
        etymologyBridge: { root: "лат. vēnum dare → vēndere", en: "vendor, vend, vending machine", es_pt: "ES vender ↔ PT vender (идентично)" },
        say: "vender, vendido, vendedor.",
        tags: ["passive-voice", "etymology"],
      },
      {
        slug: "pt-b1-09-active-preference-dialogue",
        cardType: "dialogue",
        prompt: "Звучит ли «A casa foi vendida» естественно в разговоре, или лучше перестроить фразу?",
        shortAnswer: "В живой речи чаще скажут активно: «Venderam a casa» или «Já venderam aquela casa, sabia?»",
        answer: `- *Venderam a casa, sabia?* — Продали дом, знаешь? (безличное «они», без называния кто именно — естественнее пассива в быту).
- *Já saiu a notícia sobre isso.* — Новость об этом уже вышла.
- *Aqui se fala português.* — Пассив с se куда частотнее в разговоре, чем пассив с ser, который звучит более письменно/официально.`,
        say: "Venderam a casa, sabia? Já saiu a notícia.",
        tags: ["naturalness", "spoken-register"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-10
  {
    moduleId: "PT-B1-10",
    goal: "Правильно сдвигать время при передаче чужой речи.",
    body: `## Сдвиг времён в косвенной речи

| Прямая речь | Косвенная речь (после «disse que») |
|---|---|
| presente (*Estou cansado*) | imperfeito (*Disse que estava cansado*) |
| pretérito perfeito (*Fui ao mercado*) | mais-que-perfeito (*Disse que tinha ido/fora ao mercado*) |
| futuro (*Vou viajar*) | futuro do pretérito (*Disse que ia/iria viajar*) |

*Ela disse: «Estou cansada.»* → *Ela disse que estava cansada.*
*Ele disse: «Vou viajar.»* → *Ele disse que ia viajar.* (разговорный вариант сдвига будущего: ia + инфинитив вместо строгого iria)

## Вопросы в косвенной речи

Вопросительное слово сохраняется, но порядок утвердительный: *Ele perguntou: «Onde você mora?»* → *Ele perguntou onde eu morava.*

## Слова урока

| Слово | Значение |
|---|---|
| disse que, perguntou se/onde | сказал, что; спросил, есть ли/где |
| estava, tinha ido, ia viajar | был (тогда), уже ходил, собирался поехать |`,
    traps: `- **presente → imperfeito, не остаётся presente**: *Disse que estava*, не *Disse que está* (если момент речи в прошлом и не актуален больше).
- **futuro → ia + инфинитив в разговорной речи**, а не только строгий futuro do pretérito (iria) — оба варианта верны, ia проще и чаще.
- **вопросительное слово сохраняется, но порядок утвердительный, без вопросительного знака**: *perguntou onde eu morava*, не *perguntou onde eu moro?*`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите сдвиг времени: *«Estou cansada.» → Disse que estava cansada.*",
        reference: "Presente (estou) сдвигается в imperfeito (estava) при передаче в косвенной речи.",
        points: ["правильное распознавание сдвига presente → imperfeito"],
      },
      {
        kind: "transform",
        prompt: "Передайте косвенной речью: *Ele disse: «Vou viajar amanhã.»*",
        reference: "*Ele disse que ia viajar no dia seguinte.* (amanhã → no dia seguinte, при передаче позже)",
        points: ["futuro → ia + инфинитив", "amanhã → no dia seguinte при необходимости"],
      },
      {
        kind: "produce",
        prompt: "Передайте косвенной речью вопрос: *Ela perguntou: «Onde você mora?»*",
        reference: "*Ela perguntou onde eu morava.*",
        points: ["вопросительное слово сохранено, порядок утвердительный, без знака вопроса"],
      },
      {
        kind: "translate",
        prompt: "Переведите в косвенную речь: «Он сказал, что был занят. Она спросила, где я живу.»",
        reference: "*Ele disse que estava ocupado. Ela perguntou onde eu morava.*",
        points: ["disse que estava", "perguntou onde... morava"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и передайте косвенной речью то, что кто-то вам сказал вчера.",
        reference: "Например: *Ela me disse que estava cansada e que ia dormir mais cedo.*",
        points: ["правильный сдвиг времени в пересказе"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-10-presente-shift",
        cardType: "grammar",
        prompt: "Как сдвигается presente при передаче в косвенную речь?",
        shortAnswer: "В imperfeito: *«Estou cansada» → Disse que estava cansada.*",
        answer: "Это стандартный сдвиг времени, похожий на правило в других языках с согласованием времён.",
        say: "Disse que estava cansada.",
        tags: ["reported-speech"],
      },
      {
        slug: "pt-b1-10-futuro-shift",
        cardType: "grammar",
        prompt: "Как сдвигается futuro при передаче чужих слов?",
        shortAnswer: "В разговорной речи — ia + инфинитив: *«Vou viajar» → Disse que ia viajar.*",
        answer: "Строгая норма предлагает futuro do pretérito (iria viajar), но ia + инфинитив намного частотнее в быту.",
        say: "Disse que ia viajar no dia seguinte.",
        tags: ["reported-speech"],
      },
      {
        slug: "pt-b1-10-questions",
        cardType: "grammar",
        prompt: "Как передать вопрос в косвенной речи?",
        shortAnswer: "Вопросительное слово сохраняется, порядок становится утвердительным, знак вопроса убирается: *perguntou onde eu morava.*",
        answer: "Это работает так же, как в русском и английском сдвиге прямых вопросов в косвенные.",
        say: "Ela perguntou onde eu morava.",
        tags: ["reported-speech"],
      },
      {
        slug: "pt-b1-10-perfeito-shift",
        cardType: "grammar",
        prompt: "Как сдвигается pretérito perfeito при передаче в косвенную речь?",
        shortAnswer: "В mais-que-perfeito: *«Fui ao mercado» → Disse que tinha ido ao mercado.*",
        answer: "Это ставит переданное действие ещё дальше в прошлое относительно момента disse.",
        say: "Disse que tinha ido ao mercado.",
        tags: ["reported-speech"],
      },
      {
        slug: "pt-b1-10-mesmo-metipsimus",
        cardType: "etymology",
        prompt: "Откуда взялось «mesmo», и почему оно такое длинное для простого слова «тот же»?",
        shortAnswer: "От нар.-лат. *metipsimus* — усиленной формы *ipse* «сам» (*met-* усилительная частица + *ipse* + превосходная степень *-issimus*). Три слоя усиления в одном слове.",
        answer: `Классическая латынь имела *ipse* «сам, тот же самый», которое уже само по себе было довольно выразительным. Народная латынь усилила его ещё двумя способами одновременно: частицей *-met* (как в *egomet* «я сам») и превосходной степенью *-issimus* — получилось *met-ips-issimus*, «самый-самый сам», стянувшееся в PT/ES *mesmo/mismo*.

Это объясняет, почему слово так часто используется как универсальный интенсификатор в разговорной речи (*é mesmo?*, *eu mesmo fiz*, *agora mesmo*) — оно исторически и есть концентрат усиления.`,
        etymologyBridge: { root: "лат. ipse «сам» + -met + -issimus (тройное усиление)", es_pt: "ES mismo ↔ PT mesmo (идентичный источник)" },
        say: "mesmo, agora mesmo, eu mesmo.",
        tags: ["reported-speech", "etymology"],
      },
      {
        slug: "pt-b1-10-gossip-dialogue",
        cardType: "dialogue",
        prompt: "Как естественно передать слух, не будучи уверенным, что это правда?",
        shortAnswer: "*Ele falou que ia chegar tarde, mas sei lá se é verdade mesmo.*",
        answer: `- *Ele falou que ia chegar tarde.* — Он сказал, что приедет поздно.
- *Mas sei lá se é verdade mesmo.* — Но кто знает, правда ли это на самом деле.
- *Foi isso mesmo que ele disse, juro.* — Именно это он и сказал, клянусь.
- *Não sei, né, pode ter mudado de ideia.* — Не знаю, может, он передумал.`,
        say: "Ele falou que ia chegar tarde, mas sei lá se é verdade mesmo.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-11
  {
    moduleId: "PT-B1-11",
    goal: "Использовать правильный предлог после частых глаголов, не переводя предлог буквально с русского или испанского.",
    body: `## Глаголы с фиксированным предлогом

| Глагол | Предлог | Пример |
|---|---|---|
| **pensar em** | em | *Penso em você.* |
| **sonhar com** | com | *Sonhei com você ontem.* |
| **consistir em** | em | *O trabalho consiste em revisar textos.* |
| **concordar com** | com | *Concordo com você.* |
| **insistir em** | em | *Ela insistiu em pagar.* |
| **confiar em** | em | *Confio em você.* |

Эти предлоги нужно запоминать с глаголом как единое целое — буквальный перевод с русского («думать о» → *de*? «мечтать о» → *de*?) часто подводит.

## Почему нельзя переводить предлог буквально

Русское «думать о» наводит на *de*, но португальский требует *em*: *Penso em você*, не *Penso de você*. Это систематическая ловушка для переводящего с русского напрямую.

## Слова урока

| Слово | Значение |
|---|---|
| pensar em, sonhar com | думать о, мечтать о |
| consistir em, insistir em | заключаться в, настаивать на |
| confiar em, concordar com | доверять, соглашаться с |`,
    traps: `- **pensar em, не pensar de**: буквальный перевод с русского «о» подводит.
- **sonhar com, не sonhar de или sonhar em**: отдельный предлог, не связанный с pensar.
- **каждый глагол нужно запоминать с его собственным предлогом** — нет общего правила, покрывающего все случаи.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите правильный предлог: *Penso ___ você. Sonhei ___ você. Confio ___ você.*",
        reference: "*Penso em você. Sonhei com você. Confio em você.*",
        points: ["em для pensar/confiar", "com для sonhar"],
      },
      {
        kind: "transform",
        prompt: "Исправьте ошибки перевода с русского: *Penso de você. Concordo de você.*",
        reference: "*Penso em você. Concordo com você.*",
        points: ["em вместо de для pensar", "com вместо de для concordar"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы с pensar em, sonhar com и confiar em.",
        reference: "Например: *Penso em mudar de emprego. Sonhei com minha família. Confio em meus amigos.*",
        points: ["правильный предлог в каждом случае"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я думаю о тебе. Я согласен с тобой. Я доверяю ей.»",
        reference: "*Penso em você. Concordo com você. Confio nela.*",
        points: ["penso em", "concordo com", "confio em (nela = em + ela)"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите три фразы, используя pensar em, sonhar com и confiar em правильно.",
        reference: "Например: *Penso em viajar, sonho com férias longas e confio que vai dar certo.*",
        points: ["правильные предлоги для каждого глагола"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-11-pensar-em",
        cardType: "grammar",
        prompt: "Какой предлог требует pensar, и почему это ловушка для русскоговорящего?",
        shortAnswer: "em, не de: *Penso em você* — русское «думать о» наводит на de, но это неверно.",
        answer: "Предлоги с глаголами нужно запоминать как единое целое, не переводя с родного языка.",
        say: "Penso em você todos os dias.",
        tags: ["verb-prepositions"],
      },
      {
        slug: "pt-b1-11-sonhar-com",
        cardType: "grammar",
        prompt: "Какой предлог требует sonhar?",
        shortAnswer: "com: *Sonhei com você ontem* — отдельный предлог, не связанный с pensar em.",
        answer: "Разные глаголы эмоции/мысли берут разные предлоги — нет общей закономерности.",
        say: "Sonhei com você ontem.",
        tags: ["verb-prepositions"],
      },
      {
        slug: "pt-b1-11-confiar-em",
        cardType: "grammar",
        prompt: "Какой предлог требует confiar?",
        shortAnswer: "em: *Confio em você.*",
        answer: "С местоимением em+ela/ele стягивается в nela/nele: *Confio nela.*",
        say: "Confio em você. Confio nela.",
        tags: ["verb-prepositions"],
      },
      {
        slug: "pt-b1-11-consistir-em",
        cardType: "grammar",
        prompt: "Какой предлог требует consistir?",
        shortAnswer: "em: *O trabalho consiste em revisar textos.*",
        answer: "Этот глагол часто встречается в описаниях процессов и обязанностей.",
        say: "O trabalho consiste em revisar textos.",
        tags: ["verb-prepositions"],
      },
      {
        slug: "pt-b1-11-confiar-confidere",
        cardType: "etymology",
        prompt: "Что общего у confiar с английским confidence и faith?",
        shortAnswer: "Все от лат. *fidere/fides* «доверять/вера»: *con-fidere* «полностью доверять» дало и PT *confiar*, и EN *confidence*, а сам корень *fides* дал *faith*.",
        answer: `*fidere* «доверять» и существительное *fides* «вера, доверие» — очень продуктивный латинский корень. С приставкой *con-* «вместе, полностью» получилось *confidere* «всецело доверять» → PT *confiar*, EN *confide, confidence*.

*fides* само по себе, через старофранцузское посредство, дало EN *faith* — то есть «доверие» и «вера» в английском разошлись на два разных слова (*confidence* и *faith*) из одного и того же латинского семейства, тогда как в португальском *confiar/fé* сохраняют ту же связь более прозрачно.`,
        etymologyBridge: { root: "лат. fidere/fides «доверять/вера»", en: "confidence, confide, faith", es_pt: "ES confiar ↔ PT confiar (идентично)" },
        say: "confiar, confiança, fé.",
        tags: ["verb-prepositions", "etymology"],
      },
      {
        slug: "pt-b1-11-trust-dialogue",
        cardType: "dialogue",
        prompt: "Как естественно заверить друга, что он может на тебя рассчитывать?",
        shortAnswer: "*Pode confiar em mim, eu dou um jeito nisso.*",
        answer: `- *Pode confiar em mim.* — Можешь на меня положиться.
- *Eu dou um jeito nisso.* — Я с этим разберусь (*dar um jeito* = «найти способ, решить вопрос», ключевое бразильское выражение).
- *Pode deixar comigo.* — Можешь оставить это мне.
- *Fica tranquilo que eu resolvo.* — Не переживай, я решу.`,
        say: "Pode confiar em mim, eu dou um jeito nisso.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-12
  {
    moduleId: "PT-B1-12",
    goal: "Структурировать короткий письменный текст с помощью частых дискурсивных маркеров.",
    body: `## Маркеры организации текста

| Маркер | Функция | Пример |
|---|---|---|
| **em primeiro lugar** | первое | *Em primeiro lugar, quero agradecer.* |
| **além disso** | кроме того | *Além disso, o preço é justo.* |
| **no entanto, porém** | однако | *No entanto, há um problema.* |
| **portanto, por isso** | поэтому | *Portanto, decidimos esperar.* |
| **em resumo, enfim** | в итоге | *Em resumo, o projeto foi um sucesso.* |

## Разница между no entanto и mas

**no entanto** — более формальный/письменный способ сказать «однако», обычно в начале фразы с запятой после: *No entanto, há um problema.* **mas** — разговорный, в середине фразы: *Quero ir, mas estou cansado.*

## Слова урока

| Слово | Значение |
|---|---|
| em primeiro lugar, além disso | во-первых, кроме того |
| no entanto, portanto | однако, поэтому |
| em resumo, enfim | в итоге, наконец |`,
    traps: `- **no entanto — формальнее mas**, используйте его в письменных/формальных текстах, mas — в разговорной речи.
- **portanto и por isso почти синонимы**, но portanto звучит чуть более формально.
- **маркеры организации обычно начинают фразу с запятой после себя** — отличие от mas, который стоит в середине.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите функцию маркера: *Em primeiro lugar, quero agradecer. No entanto, há um problema. Portanto, decidimos esperar.*",
        reference: "1) организация (первое). 2) противопоставление (однако). 3) следствие (поэтому).",
        points: ["правильное определение функции каждого маркера"],
      },
      {
        kind: "transform",
        prompt: "Замените разговорное mas на формальное no entanto: *O projeto é bom, mas é caro.*",
        reference: "*O projeto é bom. No entanto, é caro.*",
        points: ["no entanto с запятой после, в начале новой фразы"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткий абзац (3-4 фразы), используя em primeiro lugar, além disso и em resumo.",
        reference: "Например: *Em primeiro lugar, o produto é de boa qualidade. Além disso, o preço é justo. Em resumo, recomendo a compra.*",
        points: ["правильная структура с тремя маркерами"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Во-первых, спасибо за приглашение. Однако у меня есть вопрос. Поэтому я подожду ответа.»",
        reference: "*Em primeiro lugar, obrigado pelo convite. No entanto, tenho uma pergunta. Portanto, vou esperar a resposta.*",
        points: ["em primeiro lugar", "no entanto", "portanto"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и структурируйте короткий устный ответ, используя хотя бы два дискурсивных маркера.",
        reference: "Например: *Em primeiro lugar, acho que a ideia é boa. No entanto, precisamos de mais tempo.*",
        points: ["правильное использование маркеров в устной речи"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-12-no-entanto-vs-mas",
        cardType: "grammar",
        prompt: "Чем no entanto отличается от mas по регистру?",
        shortAnswer: "no entanto — формальный/письменный, обычно в начале новой фразы. mas — разговорный, в середине фразы.",
        answer: "Выбор между ними зависит от регистра текста, не от смысла — оба означают «однако/но».",
        say: "O projeto é bom. No entanto, é caro.",
        tags: ["discourse-markers"],
      },
      {
        slug: "pt-b1-12-portanto",
        cardType: "grammar",
        prompt: "Что означает portanto?",
        shortAnswer: "«Поэтому» — вводит следствие, похоже на por isso, но чуть более формально.",
        answer: "Часто используется в заключениях и формальных текстах для связи причины и следствия.",
        say: "Portanto, decidimos esperar.",
        tags: ["discourse-markers"],
      },
      {
        slug: "pt-b1-12-em-primeiro-lugar",
        cardType: "grammar",
        prompt: "Как начать структурированный список аргументов?",
        shortAnswer: "em primeiro lugar («во-первых»), далее além disso («кроме того»), в конце em resumo («в итоге»).",
        answer: "Эта последовательность маркеров помогает организовать и формальный письменный текст, и устный ответ.",
        say: "Em primeiro lugar, quero agradecer.",
        tags: ["discourse-markers"],
      },
      {
        slug: "pt-b1-12-alem-disso",
        cardType: "grammar",
        prompt: "Что означает além disso?",
        shortAnswer: "«Кроме того» — добавляет дополнительный аргумент к уже сказанному.",
        answer: "Частый маркер для расширения аргументации в письменном и устном тексте.",
        say: "Além disso, o preço é justo.",
        tags: ["discourse-markers"],
      },
      {
        slug: "pt-b1-12-portanto-pourtant",
        cardType: "etymology",
        prompt: "Французское pourtant и португальское portanto выглядят почти одинаково — значат ли они одно и то же?",
        shortAnswer: "Нет! Оба из лат. *pro tanto* «за столь многое/в той мере», но PT *portanto* значит «следовательно», а FR *pourtant* — «тем не менее, однако» — почти противоположные логические связки.",
        answer: `*prō tantō* «ради такого количества, в такой мере» — абстрактное указание на пропорцию/меру, которое каждый язык переосмыслил по-своему: португальский развил из него следствие («в такой мере [как сказано], поэтому»), французский — уступку («несмотря на такую меру [обстоятельств], однако»).

Это один из самых обманчивых примеров среди романских языков: одинаковое латинское происхождение, одинаковое написание почти, а логическая функция в тексте — причина vs. уступка — противоположная.`,
        etymologyBridge: { root: "лат. prō tantō «в такой мере»", es_pt: "FR pourtant «однако» ↔ PT portanto «следовательно» (ложные друзья, не ES)" },
        say: "portanto, por tanto.",
        tags: ["discourse-markers", "etymology"],
      },
      {
        slug: "pt-b1-12-entao-dialogue",
        cardType: "dialogue",
        prompt: "Как сказать «следовательно» в устной речи, не используя формальное «portanto»?",
        shortAnswer: "*Então* — разговорный эквивалент portanto, используется постоянно в живой речи.",
        answer: `- *O trânsito tava feio, então cheguei atrasado.* — Пробки были жуткие, поэтому я опоздал.
- *Então, vamos fazer assim.* — Так, давай сделаем так (então также как связка «итак» в начале фразы).
- *Aí eu pensei, então resolvi ligar.* — И тут я подумал, вот и решил позвонить.
- Formal *portanto* практически не звучит в разговоре — его место полностью занимает *então*.`,
        say: "O trânsito tava feio, então cheguei atrasado.",
        tags: ["naturalness", "spoken-register"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-13
  {
    moduleId: "PT-B1-13",
    goal: "Распознавать главные лексические и грамматические различия между бразильским и европейским португальским.",
    body: `## Лексические различия

| Бразильский | Европейский | Значение |
|---|---|---|
| ônibus | autocarro | автобус |
| celular | telemóvel | мобильный телефон |
| trem | comboio | поезд |
| geladeira | frigorífico | холодильник |
| sorvete | gelado | мороженое |
| café da manhã | pequeno-almoço | завтрак |

## Грамматические различия

- **você vs. tu**: Бразилия использует você как основную неформальную форму (третье лицо); Португалия использует tu (своё спряжение) как обычную неформальную форму.
- **герундий vs. estar a + infinitivo**: Бразилия — *estou falando*; Португалия — *estou a falar*.
- **местоимения перед/после глагола**: бразильская речь ставит местоимение перед глаголом чаще (*te vejo*), европейская — чаще после (*vejo-te*).

## Слова урока

| Слово (BR) | Слово (PT) | Значение |
|---|---|---|
| ônibus, celular | autocarro, telemóvel | автобус, мобильный |
| trem, geladeira | comboio, frigorífico | поезд, холодильник |`,
    traps: `- **это не «правильный» и «неправильный» вариант** — оба легитимны, просто разные национальные нормы, как британский и американский английский.
- **курс учит бразильский вариант как основной**, но важно узнавать европейские слова и формы при встрече.
- **ônibus/autocarro, celular/telemóvel — самые частые источники недопонимания** между носителями двух вариантов.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, какой вариант (бразильский или европейский) использован: *Vou pegar o ônibus. Vou apanhar o autocarro.*",
        reference: "1) бразильский (ônibus, pegar). 2) европейский (autocarro, apanhar).",
        points: ["распознавание национального варианта по лексике"],
      },
      {
        kind: "transform",
        prompt: "Переведите на европейский вариант: *Vou usar meu celular para ligar.*",
        reference: "*Vou usar o meu telemóvel para telefonar.*",
        points: ["celular → telemóvel"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы о повседневной жизни, используя бразильские слова: ônibus, celular, café da manhã.",
        reference: "Например: *Tomo café da manhã às 7h. Pego o ônibus para o trabalho. Uso o celular para trabalhar.*",
        points: ["правильное использование бразильской лексики"],
      },
      {
        kind: "translate",
        prompt: "Переведите (бразильский вариант): «Я еду на автобусе. У меня есть мобильный. Холодильник пустой.»",
        reference: "*Vou de ônibus. Tenho um celular. A geladeira está vazia.*",
        points: ["ônibus, celular, geladeira — бразильская лексика"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и опишите свой день, используя хотя бы два бразильских слова из этого списка.",
        reference: "Например: *De manhã, tomo café da manhã e pego o ônibus. Depois, uso meu celular para trabalhar.*",
        points: ["уверенное использование бразильской лексики"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-13-onibus-autocarro",
        cardType: "false-friend",
        prompt: "Как сказать «автобус» в бразильском и европейском вариантах?",
        shortAnswer: "ônibus (Бразилия), autocarro (Португалия) — оба правильны, разные нормы.",
        answer: "Это один из самых известных примеров лексической разницы между двумя вариантами.",
        say: "Vou pegar o ônibus. / Vou apanhar o autocarro.",
        tags: ["dialects"],
      },
      {
        slug: "pt-b1-13-celular-telemovel",
        cardType: "false-friend",
        prompt: "Как сказать «мобильный телефон» в бразильском и европейском вариантах?",
        shortAnswer: "celular (Бразилия), telemóvel (Португалия).",
        answer: "Знание обоих вариантов полезно для понимания носителей из разных стран.",
        say: "Meu celular. / O meu telemóvel.",
        tags: ["dialects"],
      },
      {
        slug: "pt-b1-13-gerund-vs-a-infinitivo",
        cardType: "grammar",
        prompt: "Как выражается действие в процессе в двух вариантах?",
        shortAnswer: "Бразилия: estar + герундий (*estou falando*). Португалия: estar a + infinitivo (*estou a falar*).",
        answer: "Обе конструкции грамматически правильны, это главное грамматическое различие двух вариантов.",
        say: "Estou falando. / Estou a falar.",
        tags: ["dialects"],
      },
      {
        slug: "pt-b1-13-not-wrong",
        cardType: "grammar",
        prompt: "Является ли европейский вариант «более правильным», чем бразильский?",
        shortAnswer: "Нет — оба легитимны, как британский и американский английский, просто разные национальные нормы.",
        answer: "Курс учит бразильский вариант как основной (цель учащегося), но распознавание европейского важно для понимания.",
        say: "Ônibus e autocarro são ambos corretos.",
        tags: ["dialects"],
      },
      {
        slug: "pt-b1-13-onibus-omnibus",
        cardType: "etymology",
        prompt: "Что общего у бразильского «ônibus» с английским словом bus?",
        shortAnswer: "Это одно и то же латинское слово: *omnibus* «для всех» (дательный мн.ч. от *omnis*). Португальский заимствовал его целиком, английский урезал до одного слога.",
        answer: `В XIX веке во Франции появились первые городские многоместные экипажи, которые рекламировали как транспорт *omnibus* — «для всех [пассажиров]», от лат. *omnis* «весь, каждый» (EN *omnipresent, omniscient*). Слово быстро разошлось по языкам мира для обозначения общественного транспорта.

Английский со временем «откусил» только последний слог — *omnibus* → *bus* — обычное явление для очень частых в быту слов (ср. *taxicab* → *taxi*). Португальский, напротив, заимствовал слово целиком и использует его так до сих пор: *ônibus* — буквально «[транспорт] для всех».`,
        etymologyBridge: { root: "лат. omnibus (дат. мн.ч. от omnis «весь»)", en: "bus (клипированное omnibus), omnipresent, omniscient", es_pt: "ES autobús (похожая, но не идентичная адаптация) ↔ PT ônibus (целиком)" },
        say: "ônibus, omnipresente.",
        tags: ["dialects", "etymology"],
      },
      {
        slug: "pt-b1-13-code-switch-dialogue",
        cardType: "dialogue",
        prompt: "Как подстроиться, если собеседник — португалец, а не бразилец?",
        shortAnswer: "*Ah, com vocês em Portugal é 'autocarro', né? Aqui a gente fala 'ônibus'.*",
        answer: `- *Ah, com vocês em Portugal é 'autocarro', né?* — А, у вас в Португалии это «autocarro», да?
- *Aqui a gente fala 'ônibus'.* — Здесь говорят «ônibus».
- *É tipo britânico e americano, cada um com seu jeito.* — Это как британский и американский, у каждого свой стиль.
- *Mas a gente se entende numa boa.* — Но мы прекрасно понимаем друг друга.`,
        say: "Aqui a gente fala ônibus, mas a gente se entende numa boa.",
        tags: ["naturalness", "dialects"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-14
  {
    moduleId: "PT-B1-14",
    goal: "Распознавать и использовать уменьшительные и увеличительные формы с их эмоциональным оттенком.",
    body: `## Уменьшительные (-inho/-inha)

Не просто «маленький» — часто выражают ласку, нежность или уменьшение интенсивности: *cafezinho* («кофеёк», уменьшительно-ласкательно, не буквально «маленький кофе»), *um minutinho* («минуточка», просьба подождать чуть-чуть).

*Que gatinho bonito!* («Какой симпатичный котёнок!» — ласково, не обязательно маленький котёнок.)

## Увеличительные (-ão/-ona)

Часто выражают не только размер, но и интенсивность или фамильярность: *um carrão* («крутая тачка», не просто «большая машина»), *solteirona* («старая дева», с оттенком).

## Когда это важно понимать

В разговорной бразильской речи уменьшительные встречаются постоянно — не только с существительными, но и с прилагательными/наречиями: *rapidinho* («быстренько»), *pertinho* («совсем рядом»).

## Слова урока

| Слово | Значение |
|---|---|
| cafezinho, minutinho | кофеёк (ласково), минуточка |
| rapidinho, pertinho | быстренько, совсем рядом |
| carrão | крутая тачка |`,
    traps: `- **-inho не всегда означает маленький размер** — часто это нежность, ласка, или смягчение просьбы.
- **-ão не всегда означает большой размер** — может выражать интенсивность, восхищение или фамильярность.
- **уменьшительные с прилагательными/наречиями (rapidinho, pertinho) очень частотны в разговорной речи** — не ограничивайтесь существительными.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите оттенок: *Um cafezinho, por favor. Que gatinho bonito! Espera um minutinho.*",
        reference: "Все три — ласка/смягчение, не буквальный маленький размер.",
        points: ["распознавание эмоционального оттенка -inho"],
      },
      {
        kind: "transform",
        prompt: "Добавьте уменьшительную форму для смягчения просьбы: *Espera um minuto. Me dá um café.*",
        reference: "*Espera um minutinho. Me dá um cafezinho.*",
        points: ["minutinho, cafezinho для смягчения/ласки"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы с уменьшительными формами -inho/-inha, выражающими ласку или смягчение.",
        reference: "Например: *Vem aqui, gatinho! Só um segundinho. Está pertinho de casa.*",
        points: ["правильное использование -inho для оттенка, не только размера"],
      },
      {
        kind: "translate",
        prompt: "Переведите разговорно: «Минуточку! Это совсем рядом. Какая крутая тачка!»",
        reference: "*Um minutinho! É pertinho. Que carrão!*",
        points: ["minutinho", "pertinho", "carrão"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и используйте два уменьшительных слова в естественной фразе.",
        reference: "Например: *Espera um minutinho, já vou te dar um cafezinho.*",
        points: ["естественное использование уменьшительных форм"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-14-inho-not-just-size",
        cardType: "grammar",
        prompt: "Всегда ли -inho означает «маленький»?",
        shortAnswer: "Нет — часто выражает ласку, нежность или смягчение просьбы: *cafezinho, minutinho.*",
        answer: "Это один из самых характерных регистровых приёмов бразильской разговорной речи.",
        say: "Um cafezinho, por favor.",
        tags: ["diminutives"],
      },
      {
        slug: "pt-b1-14-ao-intensity",
        cardType: "grammar",
        prompt: "Что может выражать увеличительное -ão кроме размера?",
        shortAnswer: "Интенсивность, восхищение или фамильярность: *um carrão* («крутая тачка»).",
        answer: "Как и -inho, -ão несёт эмоциональный оттенок, не только физический размер.",
        say: "Que carrão!",
        tags: ["diminutives"],
      },
      {
        slug: "pt-b1-14-adverbs",
        cardType: "grammar",
        prompt: "Можно ли использовать -inho с наречиями?",
        shortAnswer: "Да, очень часто: *rapidinho* («быстренько»), *pertinho* («совсем рядом»).",
        answer: "Это выходит за рамки существительных — уменьшительное может применяться к любой части речи в разговорной речи.",
        say: "Vou fazer isso rapidinho.",
        tags: ["diminutives"],
      },
      {
        slug: "pt-b1-14-softening-request",
        cardType: "grammar",
        prompt: "Как уменьшительное может смягчить просьбу?",
        shortAnswer: "*Espera um minutinho* звучит мягче и вежливее, чем *Espera um minuto.*",
        answer: "Это частая стратегия вежливости в бразильском разговорном регистре.",
        say: "Espera um minutinho, por favor.",
        tags: ["diminutives"],
      },
      {
        slug: "pt-b1-14-inho-vs-ito-origin",
        cardType: "etymology",
        prompt: "Почему у португальского уменьшительное -inho, а у испанского -ito, если это родственные языки?",
        shortAnswer: "Латынь имела несколько конкурирующих уменьшительных суффиксов (*-inus, -ittus, -ellus*...); испанский и португальский просто «выбрали» разные из них как основной.",
        answer: `Классическая и народная латынь экспериментировала с несколькими уменьшительными суффиксами одновременно: *-īnus/-īna* (ср. *parvulus → ladino*), *-ittus/-itta*, *-ellus/-ella*. Разные романские языки со временем «проголосовали» за разные варианты как за главный, продуктивный суффикс.

Испанский обобщил *-ittus* → *-ito*; португальский — *-īnus* → *-inho* (с характерной палатализацией n→nh). Это не расхождение в правилах, а расхождение в том, какой из нескольких уже существовавших в латыни вариантов «победил» в каждом языке — похожая история на выбор ter/haver или gostar/complacer в других модулях.`,
        etymologyBridge: { root: "лат. -īnus/-īna (выбран в PT) vs. -ittus/-itta (выбран в ES)", es_pt: "ES -ito/-ita ↔ PT -inho/-inha (разные суффиксы, не родственные формально)" },
        say: "cafezinho, minutinho.",
        tags: ["diminutives", "etymology"],
      },
      {
        slug: "pt-b1-14-softening-invite-dialogue",
        cardType: "dialogue",
        prompt: "Как мягко предложить короткую прогулку/перерыв, используя уменьшительное для непринуждённости?",
        shortAnswer: "*Vamos dar uma saidinha pra tomar um arzinho?*",
        answer: `- *Vamos dar uma saidinha pra tomar um arzinho?* — Сходим ненадолго подышать воздухом? (уменьшительные делают предложение лёгким, необязывающим).
- *Só um pouquinho, prometo.* — Совсем чуть-чуть, обещаю.
- *Vamos lá, vai ser rapidinho.* — Пойдём, это будет быстро.
- Уменьшительные здесь не про размер — они смягчают просьбу и создают ощущение непринуждённости.`,
        say: "Vamos dar uma saidinha pra tomar um arzinho? Vai ser rapidinho.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-15
  {
    moduleId: "PT-B1-15",
    goal: "Использовать частые идиоматические выражения с ficar и levar.",
    body: `## Ficar: становление, оставание, нахождение

| Выражение | Значение |
|---|---|
| **ficar de pé** | стоять (на ногах) |
| **ficar sabendo** | узнать (случайно/со временем) |
| **ficar com** | остаться с/оставить себе |
| **ficar à vontade** | чувствовать себя свободно |
| **ficar bem/mal** | хорошо/плохо смотреться, подходить |

*Fiquei sabendo que ele se mudou.* («Я узнал, что он переехал» — не «я остался знающим», а «узнал».)

## Levar: нести, занимать время, приводить к

| Выражение | Значение |
|---|---|
| **levar a sério** | принимать всерьёз |
| **levar tempo** | занимать время |
| **levar em conta** | учитывать |
| **levar uma vida** | вести жизнь (определённого типа) |

*Isso vai levar duas horas.* («Это займёт два часа» — не физически «нести», а продолжительность.)

## Слова урока

| Слово | Значение |
|---|---|
| ficar sabendo, ficar à vontade | узнать, чувствовать себя свободно |
| levar a sério, levar em conta | принимать всерьёз, учитывать |
| levar tempo | занимать время |`,
    traps: `- **ficar sabendo ≠ «остаться знающим»** — буквальный перевод не работает, это идиома «узнать».
- **levar tempo ≠ физически нести время** — идиома «занимать/требовать время».
- **эти выражения нужно запоминать целиком**, а не собирать из отдельных значений слов.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите значение идиомы: *Fiquei sabendo da notícia. Isso vai levar duas horas. Preciso levar isso em conta.*",
        reference: "1) узнал новость. 2) займёт два часа. 3) нужно учесть это.",
        points: ["правильное идиоматическое значение каждого выражения"],
      },
      {
        kind: "transform",
        prompt: "Замените буквальный перевод на правильную идиому: «Я остался знающим о новости» (ошибочный буквальный перевод).",
        reference: "*Fiquei sabendo da notícia* — естественная португальская идиома для «узнал».",
        points: ["ficar sabendo вместо буквального перевода"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы с ficar sabendo, levar a sério и levar em conta.",
        reference: "Например: *Fiquei sabendo que ela se casou. Preciso levar isso a sério. Vou levar seu conselho em conta.*",
        points: ["правильное использование идиом в контексте"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я узнал, что он уехал. Это займёт неделю. Я приму это всерьёз.»",
        reference: "*Fiquei sabendo que ele viajou. Isso vai levar uma semana. Vou levar isso a sério.*",
        points: ["fiquei sabendo", "vai levar", "levar a sério"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и используйте ficar sabendo и levar a sério в естественной фразе.",
        reference: "Например: *Fiquei sabendo do problema ontem e vou levar isso a sério.*",
        points: ["правильное и естественное использование обоих выражений"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-15-ficar-sabendo",
        cardType: "grammar",
        prompt: "Что означает ficar sabendo?",
        shortAnswer: "«Узнать» (со временем/случайно), не буквально «остаться знающим».",
        answer: "Это идиоматическая конструкция, которую нужно запомнить целиком, не собирать по частям.",
        say: "Fiquei sabendo que ele se mudou.",
        tags: ["idioms"],
      },
      {
        slug: "pt-b1-15-levar-tempo",
        cardType: "grammar",
        prompt: "Что означает levar tempo?",
        shortAnswer: "«Занимать/требовать время»: *Isso vai levar duas horas.*",
        answer: "Levar в этом контексте не про физическое «нести», а про продолжительность процесса.",
        say: "Isso vai levar duas horas.",
        tags: ["idioms"],
      },
      {
        slug: "pt-b1-15-levar-a-serio",
        cardType: "grammar",
        prompt: "Что означает levar a sério?",
        shortAnswer: "«Принимать всерьёз»: *Preciso levar isso a sério.*",
        answer: "Частая идиома для описания отношения к проблеме или задаче.",
        say: "Preciso levar isso a sério.",
        tags: ["idioms"],
      },
      {
        slug: "pt-b1-15-ficar-a-vontade",
        cardType: "grammar",
        prompt: "Что означает ficar à vontade?",
        shortAnswer: "«Чувствовать себя свободно/непринуждённо», часто как приглашение гостю.",
        answer: "Частая фраза хозяина дома, предлагающего гостю не стесняться.",
        say: "Fique à vontade, por favor.",
        tags: ["idioms"],
      },
      {
        slug: "pt-b1-15-levar-levare",
        cardType: "etymology",
        prompt: "Что общего у «levar» (нести) с английским словом lever?",
        shortAnswer: "Оба от лат. *levāre* «поднимать, облегчать» — «нести» по-португальски исторически про «поднять и унести», не просто про перемещение.",
        answer: `*levāre* «поднимать, делать лёгким» (от *levis* «лёгкий», EN *levity, relieve, elevate*) дало PT *levar* в значении «нести, брать с собой» — логика простая: чтобы унести вещь, её сперва нужно поднять.

EN *lever* — приспособление для поднятия тяжестей, от того же корня. *Relevar/relevante* — тоже родственники: буквально «поднимать заново/снова», отсюда переносное «иметь вес, быть значимым». Так что levar, lever и relevante — одна большая семья слов про «поднятие».`,
        etymologyBridge: { root: "лат. levāre «поднимать» (← levis «лёгкий»)", en: "lever, levity, relieve, elevate, relevant", es_pt: "ES llevar ↔ PT levar (идентично)" },
        say: "levar, lever, elevar.",
        tags: ["idioms", "etymology"],
      },
      {
        slug: "pt-b1-15-offer-ride-dialogue",
        cardType: "dialogue",
        prompt: "Как естественно предложить подвезти кого-то?",
        shortAnswer: "*Deixa eu te levar, não custa nada e fica no caminho.*",
        answer: `- *Deixa eu te levar.* — Давай я тебя подвезу.
- *Não custa nada e fica no caminho.* — Не составит труда, и мне по пути.
- *Vou nessa direção mesmo, saca?* — Я как раз еду в ту сторону, понимаешь?
- *Pode entrar, fica à vontade.* — Садись, чувствуй себя свободно.`,
        say: "Deixa eu te levar, fica no caminho mesmo.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B1-16
  {
    moduleId: "PT-B1-16",
    goal: "Понимать общий смысл и ключевые факты в бытовых текстах и аудио уровня B1.",
    body: `## Стратегия чтения на B1

Не переводите каждое слово — ищите **структуру текста**: заголовок/тема → основные факты → детали. В неформальных письмах и объявлениях важны: кто, что, когда, почему.

## Частые форматы B1-текстов

- **неформальные письма/сообщения**: обычно начинаются с приветствия, затем новость/просьба, заканчиваются прощанием.
- **объявления**: короткие, с ключевой информацией в начале (что продаётся/предлагается, цена, контакт).
- **короткие новости**: кто, что произошло, когда, где — обычно в первом абзаце.

## Стратегия аудирования

Слушайте сначала для общего смысла (gist), затем для деталей. Не паникуйте, если не поняли каждое слово — бразильская разговорная речь часто сокращает окончания и сливает слова.

## Слова урока

| Слово | Значение |
|---|---|
| anúncio, carta informal | объявление, неформальное письмо |
| resumo, ideia principal | краткое содержание, основная идея |`,
    traps: `- **не пытайтесь перевести каждое слово** — это замедляет понимание общего смысла и часто не нужно для задачи.
- **разговорная речь на аудио сильно отличается от письменного текста** — слова сливаются, окончания ослабляются.
- **структура текста (кто/что/когда) почти всегда в начале** — используйте это, чтобы быстро найти ключевую информацию.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "В объявлении *«Vende-se apartamento, 2 quartos, no centro, R$ 300.000. Contato: (11) 99999-9999»* найдите: что продаётся, цену, контакт.",
        reference: "Что: apartamento (2 quartos, no centro). Цена: R$ 300.000. Контакт: (11) 99999-9999.",
        points: ["быстрое нахождение ключевых фактов в объявлении"],
      },
      {
        kind: "transform",
        prompt: "Сократите неформальное письмо до одного предложения с основной идеей: «Oi! Como você está? Eu queria te contar que consegui um novo emprego! Estou muito feliz. Vamos nos encontrar em breve?»",
        reference: "Основная идея: автор получил новую работу и рад этому, предлагает встретиться.",
        points: ["извлечение главной идеи без перевода каждого слова"],
      },
      {
        kind: "produce",
        prompt: "Напишите короткое неформальное письмо другу (4-5 фраз) с новостью и просьбой встретиться.",
        reference: "Например: *Oi! Tudo bem? Queria te contar uma novidade: vou me mudar para São Paulo! Podemos nos encontrar antes? Me avisa quando puder. Abraço!*",
        points: ["правильная структура неформального письма"],
      },
      {
        kind: "translate",
        prompt: "Переведите основную идею (не слово в слово): «Короткая новость сообщает, что в городе откроется новый парк в следующем месяце.»",
        reference: "*Uma notícia curta informa que um novo parque vai abrir na cidade no mês que vem.*",
        points: ["передача основной идеи своими словами"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и кратко пересскажите содержание воображаемого объявления о продаже квартиры.",
        reference: "Например: *O anúncio é sobre um apartamento de dois quartos no centro, custando trezentos mil reais.*",
        points: ["правильное извлечение и пересказ ключевых фактов"],
      },
    ],
    cards: [
      {
        slug: "pt-b1-16-reading-strategy",
        cardType: "grammar",
        prompt: "Какая стратегия чтения эффективна для бытовых B1-текстов?",
        shortAnswer: "Искать структуру (кто/что/когда/почему), а не переводить каждое слово.",
        answer: "Ключевая информация в объявлениях и новостях почти всегда в начале текста.",
        say: "Vende-se apartamento no centro.",
        tags: ["reading"],
      },
      {
        slug: "pt-b1-16-informal-letter-structure",
        cardType: "grammar",
        prompt: "Какая типичная структура у неформального письма?",
        shortAnswer: "Приветствие → новость/просьба → прощание.",
        answer: "Узнавание этой структуры помогает быстро находить главную информацию без перевода всего текста.",
        say: "Oi! Tudo bem? Queria te contar uma novidade...",
        tags: ["reading"],
      },
      {
        slug: "pt-b1-16-listening-gist",
        cardType: "grammar",
        prompt: "Какая стратегия эффективна для аудирования на B1?",
        shortAnswer: "Слушать сначала для общего смысла (gist), затем возвращаться за деталями.",
        answer: "Паника из-за непонятого слова мешает улавливать общий смысл — лучше продолжать слушать.",
        say: "Primeiro, escute para a ideia geral.",
        tags: ["listening"],
      },
      {
        slug: "pt-b1-16-connected-speech",
        cardType: "pronunciation",
        prompt: "Почему разговорная бразильская речь на аудио звучит сложнее, чем написанный текст?",
        shortAnswer: "Слова сливаются, окончания ослабляются — это нормальная особенность быстрой речи, не ошибка произношения.",
        answer: "С практикой слуховое распознавание связной речи улучшается, даже если письменный текст уже понятен.",
        say: "Vamos? (звучит быстро и слитно в разговорной речи)",
        tags: ["listening"],
      },
      {
        slug: "pt-b1-16-novidade-novitas",
        cardType: "etymology",
        prompt: "Что общего у «novidade» с английским словом novelty?",
        shortAnswer: "Оба от лат. *novitas* «новизна» (← *novus* «новый») — одна из самых прозрачных романских параллелей, почти без изменения формы.",
        answer: `*novus* «новый» — очень устойчивый корень, давший множество слов во всех романских языках и заимствований в английском: *novel, novelty, innovate, renovate*. *novitas, novitatem* (вин.п.) дало напрямую PT *novidade*, ES *novedad*, FR *nouveauté*.

Любопытно, что «novidade» в бразильской речи часто означает не просто «новость» в смысле новостей СМИ, а именно «новость из личной жизни, что-то, чем хочется поделиться» — сдвиг в сторону более тёплого, личного значения по сравнению с нейтральным EN *novelty*.`,
        etymologyBridge: { root: "лат. novitas (← novus «новый»)", en: "novelty, novel, innovate, renovate", es_pt: "ES novedad ↔ PT novidade" },
        say: "novidade, novo, inovar.",
        tags: ["listening", "etymology"],
      },
      {
        slug: "pt-b1-16-casual-closing-dialogue",
        cardType: "dialogue",
        prompt: "Как естественно закончить неформальное сообщение или звонок?",
        shortAnswer: "*Bom, é isso! Um abraço, qualquer coisa me chama.*",
        answer: `- *Bom, é isso!* — Ну, вот и всё! (частый способ завершить рассказ/сообщение).
- *Um abraço.* — Обнимаю (стандартное тёплое прощание, не буквальное объятие).
- *Qualquer coisa, me chama.* — Если что, напиши/позвони.
- *Beijo, até mais!* — Целую, до скорого!`,
        say: "Bom, é isso! Um abraço, qualquer coisa me chama.",
        tags: ["naturalness", "survival"],
      },
    ],
  },
];
