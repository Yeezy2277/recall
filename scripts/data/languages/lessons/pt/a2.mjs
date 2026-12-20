// PT A2 lessons, in syllabus order. Format and rules: CLAUDE.md, "Writing a
// lesson". Explanations in Russian, examples in Brazilian Portuguese, bridges
// through Spanish where the learner's Spanish differs from Portuguese.

export const a2 = [
  // ------------------------------------------------------------------ PT-A2-01
  {
    moduleId: "PT-A2-01",
    goal: "Выбрать между простым прошедшим (pretérito perfeito) и имперфектом в рассказе о прошлом.",
    body: `## Два прошедших времени, разная функция

**Pretérito perfeito** — законченное действие, разовый факт: *Fui ao mercado.* («Я пошёл на рынок» — и всё, событие закончено).
**Imperfeito** — фон, привычка, описание, незаконченное действие: *Eu ia ao mercado todos os sábados.* («Я ходил на рынок каждую субботу» — привычка).

| | pretérito perfeito | imperfeito |
|---|---|---|
| falar | falei | falava |
| comer | comi | comia |
| partir | parti | partia |
| ser | fui | era |
| estar | estive | estava |
| ter | tive | tinha |

## Типичная структура рассказа

Имперфект задаёт фон («было, когда я был ребёнком...»), perfeito называет конкретное событие на этом фоне: *Quando eu era criança, morava no Rio. Um dia, mudamos para São Paulo.* («Когда я был ребёнком, жил в Рио. Однажды мы переехали в Сан-Паулу.»)

Это та же логика, что в испанском pretérito/imperfecto, и форма в основном предсказуема по тому же принципу.

## Слова урока

| Слово | Значение |
|---|---|
| ontem, a semana passada | вчера, на прошлой неделе |
| todos os dias/sábados | каждый день/субботу |
| quando eu era criança | когда я был ребёнком |
| de repente | внезапно |`,
    traps: `- **imperfeito для фона, perfeito для события на этом фоне** — не выбирайте по длительности в русском переводе, а по функции в рассказе.
- **ser в imperfeito (era) для описаний в прошлом**: *A casa era grande* — состояние, не событие.
- **одно и то же русское «было» может требовать оба времени** — ориентируйтесь на функцию (фон vs. факт), а не на перевод.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите время и функцию: 1) *Morava em São Paulo.* 2) *Um dia, mudei para o Rio.* 3) *Ela era muito tímida.*",
        reference: "1) imperfeito — фон/привычка. 2) perfeito — разовое событие. 3) imperfeito — описание.",
        points: ["imperfeito для фона и описаний", "perfeito для разового события"],
      },
      {
        kind: "transform",
        prompt: "Поставьте глагол в правильное время: *Quando eu ___ (ser) jovem, ___ (morar) no interior. Um dia, ___ (decidir) ir para a capital.*",
        reference: "*Quando eu era jovem, morava no interior. Um dia, decidi ir para a capital.*",
        points: ["era, morava — imperfeito для фона", "decidi — perfeito для события"],
      },
      {
        kind: "produce",
        prompt: "Напишите три предложения о детстве: одно с привычкой (imperfeito), одно с разовым событием (perfeito).",
        reference: "Например: *Eu brincava na rua todos os dias. Um dia, caí da bicicleta e quebrei o braço.*",
        points: ["imperfeito для привычки", "perfeito для разового события"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Когда я был ребёнком, я жил в деревне. Однажды мы переехали в город.»",
        reference: "*Quando eu era criança, morava no campo. Um dia, nos mudamos para a cidade.*",
        points: ["era, morava — imperfeito", "mudamos — perfeito"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и за 30 секунд расскажите о своём детстве, используя оба времени.",
        reference: "Например: *Quando eu era criança, morava com meus pais. Um dia, nos mudamos para outra cidade e tudo mudou.*",
        points: ["imperfeito для фона", "perfeito для ключевого события"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-01-perfeito-vs-imperfeito",
        cardType: "grammar",
        prompt: "Когда использовать pretérito perfeito, а когда imperfeito?",
        shortAnswer: "perfeito — законченное разовое событие. imperfeito — фон, привычка, описание.",
        answer: "Та же логика, что в испанском pretérito/imperfecto: imperfeito задаёт сцену, perfeito называет событие на ней.",
        say: "Morava no Rio. Um dia, mudei para São Paulo.",
        tags: ["past-tenses"],
      },
      {
        slug: "pt-a2-01-ser-imperfeito",
        cardType: "grammar",
        prompt: "Почему для описания в прошлом («она была застенчивой») используется era, а не foi?",
        shortAnswer: "Описание состояния/характеристики — это фон, функция imperfeito, а не разовое событие.",
        answer: "*Foi tímida* звучало бы странно — застенчивость не была разовым фактом, это длящееся свойство.",
        say: "Ela era muito tímida.",
        tags: ["past-tenses"],
      },
      {
        slug: "pt-a2-01-story-structure",
        cardType: "grammar",
        prompt: "Как имперфект и perfeito сочетаются в типичном рассказе?",
        shortAnswer: "Imperfeito задаёт фон («когда я был ребёнком, жил там»), perfeito называет ключевое событие на этом фоне («однажды мы переехали»).",
        answer: "Эта структура работает почти одинаково в испанском и португальском.",
        say: "Quando eu era criança, morava no Rio. Um dia, mudamos.",
        tags: ["past-tenses"],
      },
      {
        slug: "pt-a2-01-tive-tinha",
        cardType: "grammar",
        prompt: "В чём разница между tive и tinha?",
        shortAnswer: "*tive* — разовое получение/обладание в конкретный момент. *tinha* — длительное состояние обладания в прошлом.",
        answer: "*Tive um problema ontem* (случился разовый случай) против *Tinha um carro antigo* (у меня был, длительно).",
        say: "Tive um problema ontem. Tinha um carro antigo.",
        tags: ["past-tenses"],
      },
      {
        slug: "pt-a2-01-imperfeito-origin",
        cardType: "etymology",
        prompt: "Почему имперфект (falava, comia) звучит так похоже в испанском и португальском?",
        shortAnswer: "Это одна из самых консервативных форм романских языков — окончание -ava/-ia почти без изменений продолжает латинский имперфект -ābam/-ēbam.",
        answer: `Латинский имперфект (*amābam* «я любил», *audiēbam* «я слышал») дошёл до иберо-романских языков практически неизменным: ES *amaba*, PT *amava*; ES *tenía*, PT *tinha* (с чуть более сильным стяжением).

Это резко контрастирует с perfeito/pretérito, формы которого (ES *tuve*, PT *tive*; оба < лат. *tenuī*) куда сильнее стянулись и во многом неправильные — имперфект же остался на удивление регулярным почти во всех романских языках, включая французский (*-ais*) и итальянский (*-avo*).`,
        etymologyBridge: { root: "лат. -ābam, -ēbam (имперфект)", es_pt: "ES amaba/tenía ↔ PT amava/tinha" },
        say: "falava, comia, tinha.",
        tags: ["past-tenses", "etymology"],
      },
      {
        slug: "pt-a2-01-storytelling-dialogue",
        cardType: "dialogue",
        prompt: "Как попросить друга рассказать, что случилось, и начать рассказ самому?",
        shortAnswer: "*Conta pra mim o que aconteceu! / Então, eu estava em casa quando...*",
        answer: `- *Conta pra mim o que aconteceu!* — Расскажи мне, что случилось!
- *Então, eu estava em casa quando o telefone tocou.* — Ну, я был дома, когда зазвонил телефон.
- *Nossa, e aí?* — Ничего себе, и что дальше?
- *Foi assim que tudo começou.* — Вот так всё и началось.`,
        say: "Conta pra mim o que aconteceu! Eu estava em casa quando...",
        tags: ["survival", "storytelling"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A2-02
  {
    moduleId: "PT-A2-02",
    goal: "Правильно спрягать и использовать самые частые неправильные претериты.",
    body: `## Неправильные претериты (pretérito perfeito)

| | ter | poder | dizer | fazer | trazer | querer |
|---|---|---|---|---|---|---|
| eu | **tive** | **pude** | **disse** | **fiz** | **trouxe** | **quis** |
| ele/ela | teve | pôde | disse | fez | trouxe | quis |
| nós | tivemos | pudemos | dissemos | fizemos | trouxemos | quisemos |

Эти формы не выводятся по правилу — они запоминаются целиком, как неправильные глаголы в любом языке.

## Отрицательный опыт с poder и querer

*Não pude ir* — «я не смог пойти» (была помеха). *Não quis ir* — «я не захотел пойти» (было решение). Разница важна: первое — невозможность, второе — отказ.

## Слова урока

| Слово | Значение |
|---|---|
| tive, teve | у меня было/случилось, у него было |
| pude, não pude | я смог, я не смог |
| disse | он/она сказал(а) |
| fiz, fez | я сделал, он/она сделал(а) |
| trouxe | я/он/она принёс(ла) |
| quis, não quis | я захотел, я не захотел |`,
    traps: `- **disse, не dizeu**: dizer — один из самых неправильных глаголов, форма disse не связана с инфинитивом визуально.
- **não pude vs. não quis**: не смог (помеха) ≠ не захотел (решение) — выбор меняет смысл всей фразы.
- **trouxe, не trazeu**: от trazer, тоже целиком неправильная форма.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите глагол в инфинитиве: *tive, disse, fiz, trouxe, quis, pude*.",
        reference: "*tive* — ter, *disse* — dizer, *fiz* — fazer, *trouxe* — trazer, *quis* — querer, *pude* — poder.",
        points: ["правильное соответствие форм инфинитивам"],
      },
      {
        kind: "transform",
        prompt: "Поставьте в pretérito perfeito: *Eu ___ (dizer) a verdade. Ela ___ (fazer) o trabalho. Nós ___ (trazer) o presente.*",
        reference: "*Eu disse a verdade. Ela fez o trabalho. Nós trouxemos o presente.*",
        points: ["disse", "fez", "trouxemos"],
      },
      {
        kind: "produce",
        prompt: "Объясните разницу между *não pude ir* и *não quis ir* в двух примерах.",
        reference: "*Não pude ir à festa porque trabalhei até tarde* (помеха). *Não quis ir à festa porque estava cansado* (решение).",
        points: ["não pude — помеха", "não quis — решение/отказ"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я не смог прийти вчера. Он сказал правду. Мы принесли подарок.»",
        reference: "*Não pude vir ontem. Ele disse a verdade. Trouxemos um presente.*",
        points: ["não pude vir", "disse a verdade", "trouxemos"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите о случае, когда вы не смогли что-то сделать (não pude) и о случае, когда не захотели (não quis).",
        reference: "Например: *Ontem não pude sair porque choveu muito. Na semana passada, não quis ir à festa porque estava cansado.*",
        points: ["não pude для помехи", "não quis для отказа"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-02-disse",
        cardType: "grammar",
        prompt: "Как сказать «он сказал» по-португальски?",
        shortAnswer: "*Ele disse* — неправильная форма от dizer, не связанная визуально с инфинитивом.",
        answer: "Как и многие базовые неправильные глаголы, dizer нужно просто выучить целиком в претерите.",
        say: "Ele disse a verdade.",
        tags: ["irregular-preterites"],
      },
      {
        slug: "pt-a2-02-nao-pude-vs-nao-quis",
        cardType: "grammar",
        prompt: "В чём разница между «não pude» и «não quis»?",
        shortAnswer: "*não pude* — не смог (была помеха). *não quis* — не захотел (было решение/отказ).",
        answer: "Выбор одного вместо другого меняет, звучит ли фраза как извинение за обстоятельства или как сознательный отказ.",
        say: "Não pude ir. Não quis ir.",
        tags: ["irregular-preterites"],
      },
      {
        slug: "pt-a2-02-fiz",
        cardType: "grammar",
        prompt: "Как сказать «я сделал» по-португальски?",
        shortAnswer: "*Fiz* — неправильная форма от fazer в первом лице претерита.",
        answer: "Третье лицо — *fez* (он/она сделал), тоже неправильная форма.",
        say: "Fiz o trabalho ontem.",
        tags: ["irregular-preterites"],
      },
      {
        slug: "pt-a2-02-trouxe",
        cardType: "grammar",
        prompt: "Как сказать «я принёс» по-португальски?",
        shortAnswer: "*Trouxe* — от trazer, целиком неправильная форма претерита.",
        answer: "Множественное число: *trouxemos* (мы принесли) — основа trouxe- сохраняется во всех лицах.",
        say: "Trouxe um presente para você.",
        tags: ["irregular-preterites"],
      },
      {
        slug: "pt-a2-02-fiz-disse-origin",
        cardType: "etymology",
        prompt: "Почему fiz и disse выглядят совсем не как fazer и dizer?",
        shortAnswer: "Это не искажение — это прямые потомки латинских перфектных форм *fēcī* (fazer) и *dīxī* (dizer), которые сами по себе были неправильными уже в классической латыни.",
        answer: `Латынь сама имела отдельную, часто неправильную основу перфекта для многих глаголов: *facere* (делать) → перфект *fēcī*; *dicere* (говорить) → перфект *dīxī*; *trahere* (тащить, откуда и trazer) → перфект *trāxī*.

Эта неправильность унаследована напрямую, без изменений по аналогии: PT *fiz* < *fēcī*, *disse* < *dīxī*, *trouxe* < *trāxī*. Испанский прошёл похожий, но не идентичный путь: *hice, dije, traje* — та же латинская основа, разное дальнейшее звуковое развитие.`,
        etymologyBridge: { root: "лат. fēcī, dīxī, trāxī (перфект)", es_pt: "ES hice/dije/traje ↔ PT fiz/disse/trouxe (общий латинский источник)" },
        say: "fiz, disse, trouxe.",
        tags: ["irregular-preterites", "etymology"],
      },
      {
        slug: "pt-a2-02-apology-dialogue",
        cardType: "dialogue",
        prompt: "Как извиниться за то, что не смог сделать что-то вчера, не звуча заученно?",
        shortAnswer: "*Desculpa, não deu tempo ontem — acabei não conseguindo terminar.*",
        answer: `- *Desculpa, não deu tempo ontem.* — Извини, вчера не хватило времени (естественнее, чем прямое «não pude»).
- *Acabei não conseguindo terminar.* — В итоге не получилось закончить.
- *Vou resolver isso ainda hoje, prometo.* — Решу это сегодня же, обещаю.
- *Fica tranquilo, eu dou um jeito.* — Не переживай, я что-нибудь придумаю.`,
        say: "Desculpa, não deu tempo ontem. Vou resolver isso ainda hoje.",
        tags: ["survival", "naturalness"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A2-03
  {
    moduleId: "PT-A2-03",
    goal: "Правильно разместить прямые и косвенные местоимения-дополнения, учитывая отличие от испанского.",
    body: `## Местоимения-дополнения

| | прямое (кого/что) | косвенное (кому) |
|---|---|---|
| eu | me | me |
| você/ele/ela | o/a (формально), te (разговорно) | lhe, (разговорно: para você) |
| nós | nos | nos |
| vocês/eles | os/as | lhes |

В разговорном бразильском португальском **разговорная норма** сильно отличается от формальной: часто используют **te** и просто ставят местоимение перед глаголом, а не после, как предписывает формальная грамматика.

## Расположение (клитика): главное отличие от испанского

В испанском местоимение почти всегда стоит перед глаголом (*lo veo*). В португальском — особенно бразильском разговорном — местоимение чаще стоит **перед** глаголом (*Eu te vejo*), но формальная/письменная норма в утверждении иногда требует постановки **после** глагола с дефисом (*Vejo-o*), что для говорящего на испанском непривычно и сегодня редко встречается в разговорной речи.

**В разговорном бразильском португальском проще всего: ставьте местоимение перед глаголом.** *Eu te amo. Ela me ajudou. Vou te ligar.*

## Слова урока

| Слово | Значение |
|---|---|
| me, te | меня/мне, тебя/тебе (разговорно) |
| o, a | его, её (формально, прямое) |
| lhe | ему/ей (формально, косвенное) |
| ajudar, ligar | помогать, звонить |`,
    traps: `- **в разговорном бразильском te заменяет и прямое, и косвенное** — формальное различие o/a vs. lhe в быту почти не используется.
- **местоимение перед глаголом — не ошибка**, в отличие от строгой испанской нормы это и есть норма в бразильской разговорной речи.
- **lhe — редкость в устной речи**, чаще скажут *para você* или просто перестроят фразу.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите функцию местоимения: *Eu te vejo. Ela me ajudou. Vou te ligar.*",
        reference: "*te* — прямое дополнение (вижу тебя). *me* — косвенное (помогла мне). *te* — косвенное (позвоню тебе).",
        points: ["распознавание прямого и косвенного дополнения через te/me"],
      },
      {
        kind: "transform",
        prompt: "Перестройте формальную фразу *Vejo-o todos os dias* в разговорную бразильскую норму.",
        reference: "*Eu te vejo todos os dias* (если «você» — друг) или *Eu o vejo todos os dias* (разговорно с формальным о).",
        points: ["местоимение перед глаголом в разговорной норме"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы с te: одну с прямым дополнением, одну с косвенным, одну в будущем времени.",
        reference: "Например: *Eu te vejo. Ela te ajuda. Vou te ligar mais tarde.*",
        points: ["разные функции te в разных фразах"],
      },
      {
        kind: "translate",
        prompt: "Переведите разговорным бразильским: «Я тебя вижу. Она мне помогла. Я тебе позвоню.»",
        reference: "*Eu te vejo. Ela me ajudou. Vou te ligar.*",
        points: ["te vejo", "me ajudou", "vou te ligar"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите: *Eu te vejo, você me ajuda, e eu vou te ligar depois.*",
        reference: "*Eu te vejo, você me ajuda, e eu vou te ligar depois.*",
        points: ["местоимения перед глаголом, естественный разговорный ритм"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-03-clitic-position",
        cardType: "grammar",
        prompt: "Где в разговорном бразильском португальском обычно стоит местоимение-дополнение?",
        shortAnswer: "Перед глаголом: *Eu te vejo*, а не после с дефисом, как требует формальная норма.",
        answer: "Это главное практическое отличие от строгого испанского правила — в Бразилии постановка перед глаголом считается нормой, не ошибкой.",
        say: "Eu te vejo. Ela me ajudou.",
        tags: ["pronouns"],
      },
      {
        slug: "pt-a2-03-te-universal",
        cardType: "grammar",
        prompt: "Почему te используют и как прямое, и как косвенное дополнение в разговорной речи?",
        shortAnswer: "В быту формальное различие o/a (прямое) vs. lhe (косвенное) почти исчезло, te покрывает оба случая.",
        answer: "Это упрощение типично для разговорного бразильского регистра, который курс и учит как основной.",
        say: "Eu te vejo. Vou te ligar.",
        tags: ["pronouns"],
      },
      {
        slug: "pt-a2-03-lhe-rare",
        cardType: "grammar",
        prompt: "Часто ли используется lhe в разговорной бразильской речи?",
        shortAnswer: "Редко — чаще говорят *para você* или перестраивают фразу, а не используют формальное lhe.",
        answer: "lhe встречается больше в письменной и формальной речи, не в повседневном бразильском разговоре.",
        say: "Vou dar um presente para você. (вместо: Vou lhe dar um presente.)",
        tags: ["pronouns"],
      },
      {
        slug: "pt-a2-03-vs-spanish",
        cardType: "false-friend",
        prompt: "Чем расположение местоимения в португальском отличается от испанского на практике?",
        shortAnswer: "Практически совпадает в разговорной речи — местоимение перед глаголом, как и в испанском lo veo.",
        answer: "Главное отличие — формальная письменная норма с постановкой после глагола (Vejo-o), которой у испанского нет в такой форме.",
        say: "Eu te vejo. (ES: Yo te veo.)",
        tags: ["pronouns", "false-friend"],
      },
      {
        slug: "pt-a2-03-lhe-ille",
        cardType: "etymology",
        prompt: "Откуда взялось lhe, и почему артикли o/a связаны с местоимениями-дополнениями o/a?",
        shortAnswer: "Оба происходят от латинского указательного *ille, illa, illud* «тот»: *lhe* < дательный *illi*, артикли *o/a* < винительный *illum/illam*.",
        answer: `Это один из самых элегантных примеров того, как грамматическая система латыни распалась на части и разошлась по разным ролям в романских языках: классическое указательное местоимение *ille/illa/illud* «тот, та, то» дало **и** определённый артикль (o, a — через стяжение *illum → lu → o*), **и** местоимения-дополнения третьего лица (o, a — прямое; lhe — косвенное, от дательного *illi*).

Французский прошёл тот же путь (*le, la, lui* — тоже от *ille*); испанский почти так же (*lo, la, le*). Поэтому артикль и местоимение третьего лица в этих языках исторически одно и то же слово в разных падежах.`,
        etymologyBridge: { root: "лат. ille, illa, illud «тот»", es_pt: "ES el/la/le ↔ PT o/a/lhe (общий источник)" },
        say: "o livro, a mesa, lhe dei um presente.",
        tags: ["pronouns", "etymology"],
      },
      {
        slug: "pt-a2-03-favor-dialogue",
        cardType: "dialogue",
        prompt: "Как естественно попросить друга об услуге, не звуча слишком формально?",
        shortAnswer: "*Ei, posso te pedir um favor? Será que dá pra me ajudar com uma coisa?*",
        answer: `- *Ei, posso te pedir um favor?* — Слушай, можно тебя попросить об услуге?
- *Será que dá pra me ajudar com uma coisa?* — Не мог бы ты мне кое в чём помочь? (мягче, чем прямое «você pode»)
- *Não precisa ser agora, quando der.* — Не обязательно сейчас, когда будет время.
- *Valeu, te devo essa!* — Спасибо, я твой должник!`,
        say: "Será que dá pra me ajudar com uma coisa? Valeu, te devo essa!",
        tags: ["survival", "naturalness"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A2-04
  {
    moduleId: "PT-A2-04",
    goal: "Использовать частые возвратные и местоименные глаголы с правильными предлогами.",
    body: `## Возвратные глаголы

Как и в испанском, некоторые глаголы требуют возвратного местоимения: *levantar-se* («встать»), *sentar-se* («сесть»), *vestir-se* («одеться»).

*Eu me levanto às 7h.* — «Я встаю в 7.» *Ela se veste rápido.* — «Она быстро одевается.»

## Местоименные глаголы с предлогом

Некоторые глаголы — не просто возвратные, а требуют конкретный предлог, который часто отличается от испанского или русского:

| Глагол | Предлог | Пример |
|---|---|---|
| **lembrar-se de** | de | *Lembro-me do seu nome. / Me lembro do seu nome.* |
| **esquecer-se de** | de | *Esqueci-me da reunião.* |
| **queixar-se de** | de | *Ela se queixa do trabalho.* |
| **orgulhar-se de** | de | *Me orgulho do meu filho.* |
| **preocupar-se com** | com | *Não se preocupe com isso.* |

## Слова урока

| Слово | Значение |
|---|---|
| levantar-se, sentar-se | вставать, садиться |
| lembrar-se de, esquecer-se de | помнить о, забывать о |
| queixar-se de | жаловаться на |
| preocupar-se com | беспокоиться о/из-за |`,
    traps: `- **lembrar-se de, не lembrar de себя без se** в формальной норме, хотя в разговорной речи *lembrar de* (без se) тоже очень частотно и допустимо.
- **queixar-se de, не queixar-se com** — предлог de, не с «с» по аналогии с русским «жаловаться на».
- **preocupar-se com, не preocupar-se de** — предлог меняется по сравнению с lembrar/esquecer.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите глагол и предлог: *Me lembro do seu nome. Ela se queixa do trabalho. Não se preocupe com isso.*",
        reference: "lembrar-se de, queixar-se de, preocupar-se com.",
        points: ["правильное соответствие глагола и предлога"],
      },
      {
        kind: "transform",
        prompt: "Вставьте правильный предлог: *Ele se orgulha ___ filho. Ela se preocupa ___ a prova. Esqueci ___ a reunião.*",
        reference: "*Ele se orgulha do filho. Ela se preocupa com a prova. Esqueci da reunião.*",
        points: ["orgulhar-se de", "preocupar-se com", "esquecer(-se) de"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы о себе, используя lembrar-se de, preocupar-se com и queixar-se de.",
        reference: "Например: *Me lembro da minha infância. Me preocupo com o futuro. Não me queixo do trabalho.*",
        points: ["правильные предлоги в контексте"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я встаю в 7. Я не помню её имени. Она жалуется на работу.»",
        reference: "*Eu me levanto às 7h. Não me lembro do nome dela. Ela se queixa do trabalho.*",
        points: ["me levanto", "não me lembro de", "se queixa de"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите о своём распорядке утра, используя levantar-se и sentar-se.",
        reference: "Например: *Eu me levanto às 7h, me visto rápido e me sento para tomar café.*",
        points: ["правильные возвратные формы глаголов"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-04-lembrar-se-de",
        cardType: "grammar",
        prompt: "Какой предлог требует lembrar-se?",
        shortAnswer: "*de*: *Lembro-me do seu nome. / Me lembro do seu nome.*",
        answer: "В разговорной речи se часто ставится перед глаголом (me lembro), а не после с дефисом.",
        say: "Me lembro do seu nome.",
        tags: ["reflexive-verbs"],
      },
      {
        slug: "pt-a2-04-queixar-se-de",
        cardType: "grammar",
        prompt: "Какой предлог требует queixar-se, и как это отличается от русского «жаловаться на»?",
        shortAnswer: "*de*, а не «на» по образцу русского: *Ela se queixa do trabalho.*",
        answer: "Это типичный пример, где предлог нельзя переводить с русского буквально.",
        say: "Ela se queixa do trabalho.",
        tags: ["reflexive-verbs"],
      },
      {
        slug: "pt-a2-04-preocupar-se-com",
        cardType: "grammar",
        prompt: "Какой предлог требует preocupar-se?",
        shortAnswer: "*com*, в отличие от большинства других возвратных глаголов в этом списке, которые требуют de.",
        answer: "Это исключение из общего паттерна de, которое стоит запомнить отдельно.",
        say: "Não se preocupe com isso.",
        tags: ["reflexive-verbs"],
      },
      {
        slug: "pt-a2-04-levantar-se",
        cardType: "grammar",
        prompt: "Как сказать «я встаю в 7» по-португальски?",
        shortAnswer: "*Eu me levanto às 7h* — возвратный глагол levantar-se с местоимением перед глаголом.",
        answer: "Разговорная норма ставит me перед глаголом, а не после с дефисом (levanto-me).",
        say: "Eu me levanto às 7h.",
        tags: ["reflexive-verbs"],
      },
      {
        slug: "pt-a2-04-se-origin",
        cardType: "etymology",
        prompt: "Какое родство у частицы se с русским «себя»?",
        shortAnswer: "Оба восходят к одному индоевропейскому корню *swe- «свой, себя»: лат. *sē* и праслав. *sebe* — не заимствование, а общее наследие.",
        answer: `Возвратное местоимение латыни *sē* (винительный) и русское «себя/себе» — не случайное созвучие, а родственные слова, унаследованные независимо от общего индоевропейского предка *swe-* (отсюда же, через другие пути, английское *self* и немецкое *sich*).

Романские языки превратили *sē* в приклеивающуюся частицу: PT *levantar-se*, ES *levantarse*, FR *se lever* — во всех трёх она стоит при глаголе так же, как в русском «-ся» в «подниматься».`,
        etymologyBridge: { root: "и.-е. *swe- → лат. sē", ru: "себя, себе (тот же и.-е. корень)", es_pt: "ES -se ↔ PT -se (идентично)" },
        say: "levantar-se, lembrar-se, queixar-se.",
        tags: ["reflexive-verbs", "etymology"],
      },
      {
        slug: "pt-a2-04-morning-dialogue",
        cardType: "dialogue",
        prompt: "Как естественно описать своё обычное утро другу, без звучания как учебник?",
        shortAnswer: "*Eu acordo cedo, mas confesso que demoro pra sair da cama.*",
        answer: `- *Eu acordo cedo, mas confesso que demoro pra sair da cama.* — Просыпаюсь рано, но признаюсь, долго вылезаю из постели.
- *Tomo um café correndo e já saio pra trabalhar.* — Пью кофе на бегу и сразу иду на работу.
- *No fim de semana é outra história — levanto de boa, sem pressa.* — В выходные совсем другая история — встаю спокойно, без спешки.`,
        say: "Acordo cedo, mas demoro pra sair da cama. No fim de semana levanto de boa.",
        tags: ["naturalness", "routine"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A2-05
  {
    moduleId: "PT-A2-05",
    goal: "Правильно использовать gostar de и похожие глаголы, помня, что подлежащее — не «тот, кто чувствует».",
    body: `## Gostar de: структура «я нравлюсь» задом наперёд от русского

По-русски «мне нравится книга» — субъект грамматически «книга». В португальском тоже субъект не «я», но структура другая: **eu gosto de** + существительное, где eu — грамматический субъект глагола gostar, а de — обязательный предлог перед объектом:

*Eu gosto de café.* — «Мне нравится кофе» (буквально «я люблю кофе/нравлюсь от кофе»).
*Ela gosta de viajar.* — «Ей нравится путешествовать.»

Это проще, чем английская конструкция «I like coffee» лишь по виду — на самом деле грамматический субъект здесь тот, кто чувствует (как и в английском), но предлог de обязателен перед объектом, которого нет в английском.

## Похожие глаголы с той же логикой «субъект = тот, кто чувствует»

| Глагол | Пример |
|---|---|
| **gostar de** | *Gosto de música.* |
| **precisar de** | *Preciso de ajuda.* |
| **depender de** | *Isso depende de você.* |
| **lembrar de** (разговорно, без se) | *Lembro de você.* |

## Слова урока

| Слово | Значение |
|---|---|
| gostar de | нравиться/любить |
| precisar de | нуждаться в |
| depender de | зависеть от |
| viajar | путешествовать |`,
    traps: `- **gostar требует de перед объектом всегда**: *Gosto de café*, не *Gosto café*.
- **gostar de + инфинитив**: *Gosto de ler* («мне нравится читать»), de остаётся перед инфинитивом.
- **precisar de тоже требует de перед существительным**, но перед инфинитивом de часто опускается: *Preciso ir* или *Preciso de ir* — оба встречаются, первый чаще в разговорной речи.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, какой предлог нужен: *Gosto ___ café. Preciso ___ ajuda. Depende ___ você.*",
        reference: "*Gosto de café. Preciso de ajuda. Depende de você.*",
        points: ["de во всех трёх случаях перед существительным"],
      },
      {
        kind: "transform",
        prompt: "Исправьте: *Gosto café. Eu preciso ajuda urgente.*",
        reference: "*Gosto de café. Eu preciso de ajuda urgente.*",
        points: ["добавление обязательного de"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы о своих предпочтениях с gostar de, precisar de и depender de.",
        reference: "Например: *Gosto de música brasileira. Preciso de mais tempo. Isso depende do clima.*",
        points: ["правильный предлог de в каждой фразе"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Мне нравится путешествовать. Мне нужна помощь. Это зависит от тебя.»",
        reference: "*Gosto de viajar. Preciso de ajuda. Isso depende de você.*",
        points: ["gosto de viajar", "preciso de ajuda", "depende de você"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите, что вам нравится, используя gostar de три раза с разными объектами.",
        reference: "Например: *Gosto de café, gosto de música e gosto de viajar.*",
        points: ["de перед каждым объектом"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-05-gostar-de",
        cardType: "grammar",
        prompt: "Почему нельзя сказать «Gosto café» без de?",
        shortAnswer: "gostar требует предлог de перед объектом всегда: *Gosto de café.*",
        answer: "Этот предлог обязателен и не зависит от того, существительное это или инфинитив.",
        say: "Gosto de café. Gosto de ler.",
        tags: ["gostar-de"],
      },
      {
        slug: "pt-a2-05-precisar-de",
        cardType: "grammar",
        prompt: "Какой предлог требует precisar перед существительным?",
        shortAnswer: "*de*: *Preciso de ajuda.* Перед инфинитивом de часто опускается: *Preciso ir.*",
        answer: "Это отличие — перед существительным de обязательно, перед инфинитивом необязательно — стоит запомнить отдельно.",
        say: "Preciso de ajuda. Preciso ir agora.",
        tags: ["gostar-de"],
      },
      {
        slug: "pt-a2-05-depender-de",
        cardType: "grammar",
        prompt: "Как сказать «это зависит от тебя» по-португальски?",
        shortAnswer: "*Isso depende de você* — depender тоже требует предлог de.",
        answer: "Тот же паттерн, что gostar de и precisar de — группа глаголов, требующих de перед объектом.",
        say: "Isso depende de você.",
        tags: ["gostar-de"],
      },
      {
        slug: "pt-a2-05-subject-logic",
        cardType: "grammar",
        prompt: "Кто грамматический субъект в «Eu gosto de café»?",
        shortAnswer: "«Eu» — тот, кто чувствует, как и в русском «я» или английском «I» — в отличие от буквальной русской фразы «мне нравится», где субъект — «кофе».",
        answer: "Разница с русским не в том, кто субъект, а в обязательном предлоге de перед объектом.",
        say: "Eu gosto de café.",
        tags: ["gostar-de"],
      },
      {
        slug: "pt-a2-05-gostar-gustare",
        cardType: "etymology",
        prompt: "Что общего у gostar с английским disgust и французским goûter?",
        shortAnswer: "Все от лат. *gustāre* «пробовать на вкус» — значение сместилось от «пробовать» к «нравиться», через идею «распробовать и оценить».",
        answer: `Лат. *gustāre* «пробовать на вкус» (отсюда и *gustus* «вкус», EN *gust, gusto*) дало ES/PT *gustar/gostar* в значении «нравиться» — переход понятен: сначала «пробую», потом «нахожу вкус приятным», и наконец просто «нравится».

FR *goûter* сохранил более буквальное значение «пробовать, перекусывать», не развив «нравиться» так далеко, как в иберийских языках. EN *disgust* — то же самое gustāre с отрицательной приставкой *dis-*, то есть буквально «противоположность приятного вкуса».`,
        etymologyBridge: { root: "лат. gustāre «пробовать на вкус»", en: "gust, gusto, disgust", es_pt: "ES gustar ↔ PT gostar (идентичная конструкция)" },
        say: "gostar, gosto, degustar.",
        tags: ["gostar-de", "etymology"],
      },
      {
        slug: "pt-a2-05-tastes-dialogue",
        cardType: "dialogue",
        prompt: "Как обсудить музыкальные вкусы с кем-то, не ограничиваясь «я люблю/не люблю»?",
        shortAnswer: "*Curto bastante MPB, mas não curto muito funk — não é bem a minha praia.*",
        answer: `- *Curto bastante MPB* — Мне очень нравится бразильская популярная музыка (*curtir* — разговорный аналог gostar, более живой).
- *Não é bem a minha praia.* — Это не совсем моё (буквально «не мой пляж» — частое разговорное выражение).
- *Sou mais de rock, pra ser sincero.* — Я больше по рок-музыке, если честно.
- *Depende do clima/humor.* — Зависит от настроения.`,
        say: "Curto bastante MPB, mas rock não é bem a minha praia.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A2-06
  {
    moduleId: "PT-A2-06",
    goal: "Строить сравнения и превосходную степень.",
    body: `## Сравнение: больше/меньше/так же

| Тип | Конструкция | Пример |
|---|---|---|
| больше | **mais... (do) que** | *Ela é mais alta (do) que eu.* |
| меньше | **menos... (do) que** | *Isso é menos caro (do) que aquilo.* |
| так же | **tão... quanto** | *Ele é tão inteligente quanto ela.* |
| столько же (сущ.) | **tanto/a... quanto** | *Tenho tanto trabalho quanto você.* |

**do** в *mais... do que* необязателен в разговорной речи — чаще говорят просто *mais... que*.

## Превосходная степень

*o/a mais + прилагательное*: *Ela é a mais inteligente da turma.* («она самая умная в классе»)
*o/a menos + прилагательное*: *o menos caro* («самый дешёвый»)

## Неправильные формы сравнения

| Прилагательное | Сравнительная |
|---|---|
| bom | **melhor** (не *mais bom*) |
| mau/ruim | **pior** (не *mais mau*) |
| grande | **maior** (не *mais grande*, хотя *mais grande* иногда звучит в разговорной речи неформально) |
| pequeno | **menor** |

## Слова урока

| Слово | Значение |
|---|---|
| mais, menos | больше, меньше |
| tão... quanto | так же... как |
| melhor, pior | лучше, хуже |
| maior, menor | больше (размер), меньше (размер) |`,
    traps: `- **melhor/pior — не mais bom/mais mau**: неправильные формы, как «better/worse» в английском.
- **do в do que — необязателен**, можно смело опускать в разговорной речи.
- **maior/menor для размера, а не mais grande/mais pequeno** в стандартной норме — хотя *mais grande* проникло в разговорную речь, стандарт предпочитает maior.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите тип сравнения: *Ela é mais alta que eu. Ele é tão inteligente quanto ela. Isto é melhor que aquilo.*",
        reference: "1) превосходство (mais... que). 2) равенство (tão... quanto). 3) неправильная форма (melhor).",
        points: ["распознавание трёх типов сравнения"],
      },
      {
        kind: "transform",
        prompt: "Исправьте: *Este livro é mais bom que aquele. Este é mais grande.*",
        reference: "*Este livro é melhor que aquele. Este é maior.*",
        points: ["melhor вместо mais bom", "maior вместо mais grande"],
      },
      {
        kind: "produce",
        prompt: "Сравните два города, которые вы знаете, используя mais... que, tão... quanto и превосходную степень.",
        reference: "Например: *São Paulo é maior que o Rio. O Rio é tão bonito quanto São Paulo. São Paulo é a cidade mais populosa do Brasil.*",
        points: ["правильные конструкции сравнения и превосходной степени"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Она умнее меня. Это лучше, чем то. Он самый высокий в классе.»",
        reference: "*Ela é mais inteligente (do) que eu. Isto é melhor que aquilo. Ele é o mais alto da turma.*",
        points: ["mais... que", "melhor", "o mais alto da"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и сравните себя с кем-то, используя melhor/pior и maior/menor.",
        reference: "Например: *Ele é melhor em matemática do que eu, mas eu sou mais rápido.*",
        points: ["правильные неправильные формы сравнения"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-06-melhor-pior",
        cardType: "grammar",
        prompt: "Как сказать «лучше» и «хуже» по-португальски, не используя mais bom/mais mau?",
        shortAnswer: "*melhor* (лучше) и *pior* (хуже) — неправильные формы сравнения.",
        answer: "Как и в русском «лучше»/«хуже» не образуются от «хороший»/«плохой» регулярно, в португальском тоже нужны отдельные слова.",
        say: "Isto é melhor que aquilo.",
        tags: ["comparatives"],
      },
      {
        slug: "pt-a2-06-maior-menor",
        cardType: "grammar",
        prompt: "Как сказать «больше» и «меньше» про размер, не используя mais grande/mais pequeno?",
        shortAnswer: "*maior* (больше) и *menor* (меньше) — стандартные неправильные формы для размера.",
        answer: "В разговорной речи иногда слышно mais grande, но стандартная норма предпочитает maior.",
        say: "São Paulo é maior que o Rio.",
        tags: ["comparatives"],
      },
      {
        slug: "pt-a2-06-tao-quanto",
        cardType: "grammar",
        prompt: "Как сказать «такой же умный, как она» по-португальски?",
        shortAnswer: "*Tão inteligente quanto ela* — конструкция равенства tão... quanto.",
        answer: "Для существительных вместо tão используется tanto/tanta: *Tenho tanto trabalho quanto você.*",
        say: "Ele é tão inteligente quanto ela.",
        tags: ["comparatives"],
      },
      {
        slug: "pt-a2-06-do-optional",
        cardType: "grammar",
        prompt: "Обязательно ли do в конструкции mais... do que?",
        shortAnswer: "Нет, do необязателен: *mais alto que eu* звучит так же естественно, как *mais alto do que eu*.",
        answer: "В разговорной речи do часто опускается без потери смысла.",
        say: "Ela é mais alta que eu.",
        tags: ["comparatives"],
      },
      {
        slug: "pt-a2-06-suppletive-origin",
        cardType: "etymology",
        prompt: "Почему у bom/mau нет регулярной сравнительной степени, как у других прилагательных?",
        shortAnswer: "Потому что уже в латыни bonus/malus были «супплетивными» — их сравнительная степень (melior, peior) образовывалась от другого корня, а не добавлением суффикса.",
        answer: `Это называется супплетивизм: когда формы одного слова на самом деле происходят от разных корней (как русское «хороший — лучше», а не «хорошее»). Латынь уже имела это нерегулярное чередование: *bonus → melior → optimus*; *malus → peior → pessimus* — и романские языки просто унаследовали неправильность вместе со словом.

Интересно, что английские *major* и *minor* — это те же самые латинские сравнительные формы (*maior, minor*), но заимствованные напрямую как отдельные слова, а не унаследованные как часть парадигмы сравнения.`,
        etymologyBridge: { root: "лат. melior (← bonus), peior (← malus), maior, minor", en: "major, minor (прямые заимствования тех же латинских форм)", es_pt: "ES mejor/peor/mayor/menor ↔ PT melhor/pior/maior/menor" },
        say: "melhor, pior, maior, menor.",
        tags: ["comparatives", "etymology"],
      },
      {
        slug: "pt-a2-06-choosing-dialogue",
        cardType: "dialogue",
        prompt: "Как естественно сравнить два варианта квартиры, выбирая между ними с другом?",
        shortAnswer: "*Essa aqui é bem melhor localizada, mas a outra sai bem mais em conta.*",
        answer: `- *Essa aqui é bem melhor localizada.* — Эта гораздо лучше расположена.
- *A outra sai bem mais em conta.* — Та выходит значительно дешевле (разговорное «sair em conta» = обходиться дёшево).
- *No fim das contas, acho que vale mais a pena essa.* — В итоге, думаю, эта того стоит больше.
- *É osso decidir, viu?* — Трудно решить, знаешь ли (разговорное «é osso» = сложно).`,
        say: "A outra sai bem mais em conta, mas é osso decidir.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A2-07
  {
    moduleId: "PT-A2-07",
    goal: "Выбрать между ir + инфинитив и futuro simples, и использовать будущее для выражения предположения.",
    body: `## Два будущих

**ir + инфинитив** — разговорное будущее, ближайшие планы: *Vou viajar no mês que vem.* («Я поеду путешествовать в следующем месяце» — почти всегда предпочтение в живой речи).

**futuro simples** (-ei, -á, -emos, -ão) — более формальное/письменное будущее, или предположение: *Falarei com ele.* / *Isso será difícil.*

| | falar | comer | partir |
|---|---|---|---|
| eu | falar**ei** | comer**ei** | partir**ei** |
| ele/ela | falar**á** | comer**á** | partir**á** |
| nós | falar**emos** | comer**emos** | partir**emos** |
| eles | falar**ão** | comer**ão** | partir**ão** |

## Будущее вероятности

Futuro simples часто используется не для будущего времени, а для **предположения о настоящем**: *Ele estará em casa agora* («он, наверное, сейчас дома» — не прямое будущее, а оценка вероятности).

## Слова урока

| Слово | Значение |
|---|---|
| vou + infinitivo | я собираюсь... |
| no mês/ano que vem | в следующем месяце/году |
| talvez, provavelmente | возможно, вероятно |
| será que... | интересно, не ... ли |`,
    traps: `- **в живой речи «vou + инфинитив» почти всегда предпочтительнее futuro simples** для реальных планов — futuro simples звучит более формально/письменно.
- **futuro simples для предположения о настоящем — не ошибка**: *Será que ele está em casa?* («интересно, дома ли он?») — это не про будущее.
- **окончание -ão у третьего лица мн.ч., не -ao**: *falarão*, с носовым -ão.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите функцию futuro simples: 1) *Falarei com ele amanhã.* 2) *Ele estará em casa agora, acho.*",
        reference: "1) реальное будущее действие. 2) предположение о настоящем, не прямое будущее.",
        points: ["futuro simples для будущего и для предположения"],
      },
      {
        kind: "transform",
        prompt: "Перефразируйте разговорным будущим (ir + инфинитив): *Falarei com ele. Viajaremos para o Brasil.*",
        reference: "*Vou falar com ele. Vamos viajar para o Brasil.*",
        points: ["ir + инфинитив вместо futuro simples в разговорной речи"],
      },
      {
        kind: "produce",
        prompt: "Напишите три планы на следующий месяц, используя ir + инфинитив.",
        reference: "Например: *Vou viajar para o Nordeste. Vou visitar minha família. Vou começar um novo projeto.*",
        points: ["правильная структура ir + инфинитив"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я поеду в Бразилию в следующем году. Интересно, он уже дома?»",
        reference: "*Vou viajar para o Brasil no ano que vem. Será que ele já está em casa?*",
        points: ["vou viajar", "será que (предположение)"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и расскажите о планах на будущий месяц, используя vou + инфинитив три раза.",
        reference: "Например: *No mês que vem, vou viajar, vou visitar meus pais e vou começar um curso novo.*",
        points: ["правильная структура ir + инфинитив три раза"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-07-ir-infinitivo",
        cardType: "grammar",
        prompt: "Какое будущее время предпочитают в разговорной бразильской речи?",
        shortAnswer: "ir + инфинитив: *Vou viajar no mês que vem* — чаще, чем futuro simples.",
        answer: "Futuro simples звучит более формально или письменно — похоже на разницу между «буду делать» и разговорным «сделаю/собираюсь».",
        say: "Vou viajar no mês que vem.",
        tags: ["future"],
      },
      {
        slug: "pt-a2-07-future-probability",
        cardType: "grammar",
        prompt: "Что означает «Será que ele está em casa?»?",
        shortAnswer: "«Интересно, он дома?» — предположение о настоящем, не вопрос о будущем.",
        answer: "Это частое использование futuro simples не для времени, а для оценки вероятности/сомнения.",
        say: "Será que ele está em casa?",
        tags: ["future"],
      },
      {
        slug: "pt-a2-07-ao-ending",
        cardType: "pronunciation",
        prompt: "Как произносится окончание -ão в falarão?",
        shortAnswer: "Носовой трифтонг, как в других словах на -ão (não, pão) — не «ao» по слогам.",
        answer: "Третье лицо множественного числа futuro simples всегда заканчивается на этот носовой звук.",
        say: "Eles falarão. Eles partirão.",
        tags: ["future", "sounds"],
      },
      {
        slug: "pt-a2-07-vou-plans",
        cardType: "grammar",
        prompt: "Как сказать «я собираюсь путешествовать в следующем месяце»?",
        shortAnswer: "*Vou viajar no mês que vem* — ir в настоящем + инфинитив.",
        answer: "Это самая естественная и частая конструкция для планов в разговорном бразильском португальском.",
        say: "Vou viajar no mês que vem.",
        tags: ["future"],
      },
      {
        slug: "pt-a2-07-future-haver",
        cardType: "etymology",
        prompt: "Откуда взялось окончание -ei/-á/-emos/-ão у futuro simples?",
        shortAnswer: "Это стянувшийся глагол haver (иметь): *falar + hei → falarei* — романское будущее родилось из «инфинитив + вспомогательный глагол 'иметь'», а не из латинского будущего времени.",
        answer: `Классическая латынь имела отдельное будущее время (*amābō* «я буду любить»), но народная латынь его потеряла и заменила новой конструкцией: инфинитив + настоящее время *habēre* «иметь»: *amare habeo* «имею любить» → постепенно стянулось в единое слово.

Это объясняет странную на первый взгляд форму: *falar + ei* (от *hei*, старой формы *hei* «имею»), *falar + á* (от *há*), *falar + emos* (от *havemos*). Тот же механизм дал ES *hablaré*, FR *parlerai* — во всех трёх языках будущее время буквально значит «имею говорить».`,
        etymologyBridge: { root: "инфинитив + лат. habeō «имею» (стянувшееся)", es_pt: "ES hablaré ↔ PT falarei (идентичный механизм)" },
        say: "falarei, falará, falaremos, falarão.",
        tags: ["future", "etymology"],
      },
      {
        slug: "pt-a2-07-plans-dialogue",
        cardType: "dialogue",
        prompt: "Как естественно обсудить планы на отпуск, избегая слишком книжного «vou viajar»?",
        shortAnswer: "*Tô de olho numas passagens pra Nordeste — se der certo, viajo mês que vem.*",
        answer: `- *Tô de olho numas passagens pra Nordeste.* — Я присматриваюсь к билетам на северо-восток (разговорное *tô* вместо *estou*, *tá de olho* = «присматриваться»).
- *Se der certo, viajo mês que vem.* — Если получится, поеду в следующем месяце.
- *Ainda tá tudo em aberto.* — Пока всё открыто/не решено.
- *Vamos ver no que vai dar.* — Посмотрим, что из этого выйдет.`,
        say: "Tô de olho numas passagens. Vamos ver no que vai dar.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A2-08
  {
    moduleId: "PT-A2-08",
    goal: "Использовать повелительное наклонение (você/tu) с местоимениями в правильном месте.",
    body: `## Повелительное наклонение для você

Для você повелительное наклонение совпадает с формой **presente do subjuntivo** (не с обычным настоящим индикативом): *fale* (говори!), *coma* (ешь!), *abra* (открой!) — не *fala, come, abre*.

| | falar | comer | abrir |
|---|---|---|---|
| você (утв.) | **fale** | **coma** | **abra** |
| você (отриц.) | **não fale** | **não coma** | **não abra** |
| vocês (утв.) | **falem** | **comam** | **abram** |

## С местоимением

В утвердительном повелительном местоимение ставится **после** глагола с дефисом: *Fale-me a verdade.* («Скажи мне правду»). В отрицательном — **перед**: *Não me fale assim.* («Не говори мне так»).

В разговорной речи часто проще перестроить фразу или использовать me перед глаголом даже в утвердительной форме: *Me fale a verdade* — распространено и воспринимается нормально в быту.

## Слова урока

| Слово | Значение |
|---|---|
| fale, coma, abra | говори, ешь, открой |
| não fale, não coma | не говори, не ешь |
| fale-me, me fale | скажи мне |`,
    traps: `- **повелительное для você = форма subjuntivo, не обычное настоящее**: *fale*, не *fala*.
- **местоимение после глагола с дефисом в утверждении, перед — в отрицании**: *Fale-me* vs. *Não me fale*.
- **в разговорной речи «me fale» (местоимение перед глаголом даже в утверждении) очень частотно** и не звучит как ошибка.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, утвердительная или отрицательная форма: *Fale a verdade! Não coma isso! Abram a porta!*",
        reference: "1) утвердительная (fale). 2) отрицательная (não coma). 3) утвердительная, мн.ч. (abram).",
        points: ["распознавание утвердительной и отрицательной формы"],
      },
      {
        kind: "transform",
        prompt: "Исправьте разговорные формы на повелительное наклонение: *Fala a verdade! Come a comida!*",
        reference: "*Fale a verdade! Coma a comida!*",
        points: ["fale, coma — формы subjuntivo, не обычного настоящего"],
      },
      {
        kind: "produce",
        prompt: "Напишите три команды коллеге (você): одну утвердительную с местоимением, одну отрицательную.",
        reference: "Например: *Me ligue mais tarde. Não se preocupe com isso. Fale comigo depois.*",
        points: ["правильные формы и расположение местоимения"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Скажи мне правду! Не говори так! Откройте дверь (мн.ч.).»",
        reference: "*Fale-me a verdade! / Me fale a verdade! Não fale assim! Abram a porta!*",
        points: ["fale-me/me fale", "não fale", "abram"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и дайте три команды, используя fale, não fale и coma.",
        reference: "Например: *Fale a verdade comigo. Não fale tão rápido. Coma mais devagar.*",
        points: ["правильные формы повелительного наклонения для você"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-08-imperative-voce",
        cardType: "grammar",
        prompt: "Почему повелительное наклонение для você — fale, а не fala?",
        shortAnswer: "Повелительное для você совпадает с формой presente do subjuntivo, не с обычным настоящим индикативом.",
        answer: "Это систематическое правило для всех глаголов: você fala (утверждение), но Fale! (приказ).",
        say: "Fale a verdade!",
        tags: ["imperative"],
      },
      {
        slug: "pt-a2-08-pronoun-position",
        cardType: "grammar",
        prompt: "Где ставится местоимение в утвердительном и отрицательном повелительном наклонении?",
        shortAnswer: "В утверждении — после глагола с дефисом (*Fale-me*), в отрицании — перед (*Não me fale*).",
        answer: "В разговорной речи me часто ставят перед глаголом даже в утверждении (*Me fale*), и это звучит нормально.",
        say: "Fale-me a verdade. Não me fale assim.",
        tags: ["imperative"],
      },
      {
        slug: "pt-a2-08-negative-imperative",
        cardType: "grammar",
        prompt: "Как сказать «не говори так»?",
        shortAnswer: "*Não fale assim* — não + форма повелительного (subjuntivo) для você.",
        answer: "Отрицательное повелительное наклонение всегда использует ту же форму subjuntivo, что утвердительное.",
        say: "Não fale assim.",
        tags: ["imperative"],
      },
      {
        slug: "pt-a2-08-voces-plural",
        cardType: "grammar",
        prompt: "Как сказать «откройте дверь» нескольким людям?",
        shortAnswer: "*Abram a porta!* — множественное число повелительного наклонения для vocês.",
        answer: "Окончание -am/-em для мн.ч. совпадает с третьим лицом мн.ч. subjuntivo.",
        say: "Abram a porta, por favor.",
        tags: ["imperative"],
      },
      {
        slug: "pt-a2-08-falar-fabulari",
        cardType: "etymology",
        prompt: "Откуда взялось falar, если классическая латынь говорила loqui или dicere?",
        shortAnswer: "*falar* < нар.-лат. *fabulārī* «рассказывать, болтать» (от *fabula* «рассказ, басня») — вытеснило классическое *loquī*, которое вообще не оставило потомков в иберо-романских языках.",
        answer: `В классической латыни «говорить» — *loquī*, но в разговорной латыни победило куда более образное *fabulārī*, буквально «рассказывать басни/истории», от *fabula* (EN *fable*, *fabulous*). Испанский сделал тот же выбор: *hablar* < *fabulāre*.

*loquī* не исчезло бесследно — оно оставило след в учёных словах вроде *elocuência* (красноречие), *interlocutor*, но как основной бытовой глагол «говорить» проиграло более живому и образному *fabulārī*.`,
        etymologyBridge: { root: "лат. fabulārī «рассказывать» (← fabula)", en: "fable, fabulous", es_pt: "ES hablar ↔ PT falar (общий источник)" },
        say: "falar, fala, fábula.",
        tags: ["imperative", "etymology"],
      },
      {
        slug: "pt-a2-08-directions-dialogue",
        cardType: "dialogue",
        prompt: "Как вежливо, но не книжно, дать инструкцию коллеге?",
        shortAnswer: "*Dá uma olhada nisso aí e me fala o que achou, pode ser?*",
        answer: `- *Dá uma olhada nisso aí* — Глянь на это (мягкая форма команды через *dar uma olhada*, не прямой императив).
- *E me fala o que achou, pode ser?* — И скажи мне, что думаешь, хорошо?
- *Fica à vontade pra mudar o que quiser.* — Не стесняйся менять, что захочешь.
- *Qualquer coisa, me chama.* — Если что, позови меня.`,
        say: "Dá uma olhada nisso aí e me fala o que achou.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A2-09
  {
    moduleId: "PT-A2-09",
    goal: "Правильно использовать притяжательные и указательные местоимения, включая три степени удалённости.",
    body: `## Притяжательные местоимения

| | мужской | женский |
|---|---|---|
| мой | meu | minha |
| твой/ваш (você) | seu | sua |
| его/её | seu/dele, sua/dela | — |
| наш | nosso | nossa |

**seu/sua** неоднозначно: может означать «твой», «ваш» или «его/её». Чтобы уточнить, часто добавляют **dele/dela**: *o carro dele* («его машина», явно не «твоя»).

## Указательные местоимения: три степени удалённости

| | рядом с говорящим | рядом со слушающим | далеко от обоих |
|---|---|---|---|
| | **este/esta** | **esse/essa** | **aquele/aquela** |
| пример | *este livro (aqui)* | *esse livro (aí, perto de você)* | *aquele livro (lá, longe)* |

В разговорной бразильской речи различие **este/esse** часто стирается — многие говорят esse для всего, что не «там далеко».

## Слова урока

| Слово | Значение |
|---|---|
| meu/minha, seu/sua | мой, твой/ваш/его/её |
| dele, dela | его, её (для уточнения) |
| este/esse/aquele | этот (рядом/у вас/там) |`,
    traps: `- **seu/sua неоднозначно** — используйте dele/dela, когда важно уточнить «его/её», а не «твой».
- **este/esse различие часто стирается в разговорной речи**, но на письме и в формальной речи разница сохраняется.
- **mãe, não meu mãe**: притяжательное согласуется по роду с существительным, а не с полом владельца: *minha mãe* (моя мама), не *meu mãe*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, к кому относится seu/sua в контексте: *Это seu carro? (к собеседнику) João trouxe seu carro. (его собственная машина или чья-то?)*",
        reference: "1) очевидно «твой», обращение. 2) неоднозначно — лучше *o carro dele* для ясности.",
        points: ["распознавание неоднозначности seu/sua без контекста"],
      },
      {
        kind: "transform",
        prompt: "Уточните, используя dele/dela: *João trouxe o carro seu. Maria pegou a bolsa sua* (имея в виду их собственные вещи).",
        reference: "*João trouxe o carro dele. Maria pegou a bolsa dela.*",
        points: ["dele/dela для устранения неоднозначности"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы с este, esse и aquele, описывая предметы на разном расстоянии.",
        reference: "Например: *Este livro aqui é meu. Esse livro aí é seu. Aquele livro lá é dela.*",
        points: ["правильная степень удалённости для каждого местоимения"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Это моя мама. Это его машина (уточнить, не твоя). Этот стол здесь, тот там.»",
        reference: "*Esta é minha mãe. Este carro é dele. Esta mesa aqui, aquela lá.*",
        points: ["minha mãe", "dele для уточнения", "este/aquele по расстоянию"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и опишите три предмета в комнате, используя este, esse и aquele.",
        reference: "Например: *Este livro aqui é meu, essa cadeira aí é sua, e aquele quadro lá é antigo.*",
        points: ["правильное использование трёх степеней удалённости"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-09-seu-ambiguity",
        cardType: "grammar",
        prompt: "Почему «seu carro» может быть неоднозначным?",
        shortAnswer: "seu/sua может означать «твой», «ваш» или «его/её» — без контекста неясно, чей.",
        answer: "Для уточнения добавляют dele/dela: *o carro dele* явно «его машина».",
        say: "O carro dele, não o seu carro.",
        tags: ["possessives"],
      },
      {
        slug: "pt-a2-09-minha-mae",
        cardType: "grammar",
        prompt: "Почему «моя мама» — minha mãe, а не meu mãe?",
        shortAnswer: "Притяжательное согласуется по роду с существительным (mãe — женский род), а не с полом владельца.",
        answer: "Это работает так же для всех родов: *meu pai* (мой папа), *minha mãe* (моя мама) — род слова решает форму.",
        say: "Minha mãe mora no Rio.",
        tags: ["possessives"],
      },
      {
        slug: "pt-a2-09-three-distances",
        cardType: "grammar",
        prompt: "Какие три степени удалённости различают указательные местоимения?",
        shortAnswer: "este/esta (рядом с говорящим), esse/essa (рядом со слушающим), aquele/aquela (далеко от обоих).",
        answer: "В разговорной речи este/esse часто смешиваются, но формально разница в три степени сохраняется.",
        say: "Este livro aqui, esse livro aí, aquele livro lá.",
        tags: ["demonstratives"],
      },
      {
        slug: "pt-a2-09-este-esse-blur",
        cardType: "grammar",
        prompt: "Строго ли различаются este и esse в разговорной бразильской речи?",
        shortAnswer: "Нет, на практике многие носители используют esse для всего, что не «далеко там».",
        answer: "Формальная норма сохраняет три степени, но разговорная речь их часто упрощает до двух.",
        say: "Esse livro é seu?",
        tags: ["demonstratives"],
      },
      {
        slug: "pt-a2-09-three-demonstratives-origin",
        cardType: "etymology",
        prompt: "Почему у португальского три указательных местоимения, а у испанского по сути тоже три, но распределены иначе?",
        shortAnswer: "Оба продолжают тройную систему классической латыни (*hic/iste/ille* «этот/тот у тебя/тот вдали»), но через разные промежуточные формы: PT *este/esse/aquele* vs. ES *este/ese/aquel*.",
        answer: `Латынь различала три степени удалённости указательных местоимений: *hic* (у говорящего), *iste* (у слушающего, часто с пренебрежительным оттенком в судебной речи — «этот, о котором ты знаешь»), *ille* (вдали от обоих). Почти все западно-романские языки сохранили именно эту трёхстепенную систему, в отличие от французского, который со временем упростил её до двух степеней (*ce...-ci / ce...-là*).

PT *esse* и ES *ese* оба происходят от *iste*, PT *aquele* и ES *aquel* — от сращения *eccu(m) + ille* «вот тот» (усилительная частица *eccu* + ille), что и объясняет лишний слог по сравнению с простым *ille*.`,
        etymologyBridge: { root: "лат. hic/iste/ille; aquele ← eccu(m)+ille", es_pt: "ES este/ese/aquel ↔ PT este/esse/aquele (общая трёхстепенная система)" },
        say: "este, esse, aquele.",
        tags: ["demonstratives", "etymology"],
      },
      {
        slug: "pt-a2-09-showing-around-dialogue",
        cardType: "dialogue",
        prompt: "Как показать другу вещи в комнате естественно, без перегрузки грамматикой?",
        shortAnswer: "*Óia, esse quadro aqui eu ganhei de presente, e aquele lá no canto é bem antigo.*",
        answer: `- *Óia, esse quadro aqui eu ganhei de presente.* — Смотри, эту картину мне подарили (*óia* — очень разговорное «олйа», от *olha*).
- *Aquele lá no canto é bem antigo.* — Та, в углу, довольно старая.
- *Essa mesa aqui foi do meu avô.* — Этот стол был у моего дедушки.
- *Deixa eu te mostrar uma coisa.* — Дай покажу тебе кое-что.`,
        say: "Esse quadro aqui eu ganhei de presente. Deixa eu te mostrar uma coisa.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A2-10
  {
    moduleId: "PT-A2-10",
    goal: "Выбрать por или para в самых частых и ясных случаях.",
    body: `## Por: причина, обмен, движение через

- **причина/мотивация**: *Fiz isso por amor.* («Я сделал это из любви»)
- **обмен/цена**: *Comprei por 50 reais.* («Купил за 50 реалов»)
- **движение через/по**: *Passei pela praça.* («Прошёл через площадь»)
- **через (время)**: *Vou ficar por duas semanas.* («Останусь на две недели»)

## Para: цель, направление, получатель

- **цель/назначение**: *Isso é para você.* («Это для тебя»)
- **направление движения**: *Vou para o Rio.* («Еду в Рио»)
- **срок/дедлайн**: *Preciso disso para sexta.* («Нужно к пятнице»)
- **para + инфинитив = «чтобы»**: *Estudo para aprender.* («Учусь, чтобы научиться»)

## Частая путаница для говорящего по-испански

Испанский por/para распределяется похоже, но не идентично — особенно с движением: португальское *vou para o Rio* (с конкретным планом остаться/приехать) иногда звучит иначе, чем испанское *voy a Río*, где por/para несут другой оттенок направления vs. через.

## Слова урока

| Слово | Значение |
|---|---|
| por amor, por isso | из любви, из-за этого |
| para você, para sexta | для тебя, к пятнице |
| passar por | проходить через |
| vou para | еду в/направляюсь в |`,
    traps: `- **por = причина (откуда), para = цель (куда/для чего)** — самое простое практическое правило для большинства случаев.
- **por + время = длительность** (*por duas semanas*), не путайте с para + время = срок (*para sexta*, «к пятнице»).
- **para + инфинитив = «чтобы»**, не «для» в буквальном смысле: *Estudo para aprender* = «учусь, чтобы научиться».`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите por или para и почему: *Fiz isso por amor. Isso é para você. Vou ficar por duas semanas. Preciso disso para sexta.*",
        reference: "1) por — причина. 2) para — получатель. 3) por — длительность. 4) para — срок.",
        points: ["правильное определение функции в каждом случае"],
      },
      {
        kind: "transform",
        prompt: "Выберите por или para: *Comprei isso ___ 50 reais. Vou ___ o Rio amanhã. Estudo ___ passar na prova.*",
        reference: "*Comprei isso por 50 reais. Vou para o Rio amanhã. Estudo para passar na prova.*",
        points: ["por для цены", "para для направления", "para + инфинитив для цели"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы: одну с por (причина), одну с para (цель), одну с para + инфинитив.",
        reference: "Например: *Fiz isso por necessidade. Isso é para minha mãe. Trabalho para ganhar dinheiro.*",
        points: ["правильное использование por и para по функции"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я сделал это из любви. Это для тебя. Еду в Сан-Паулу завтра. Учусь, чтобы пройти экзамен.»",
        reference: "*Fiz isso por amor. Isso é para você. Vou para São Paulo amanhã. Estudo para passar na prova.*",
        points: ["por amor", "para você", "vou para", "para passar"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите три фразы, чётко выбирая por или para.",
        reference: "Например: *Fiz isso por você, para que fique feliz, e vou ficar aqui por mais uma semana.*",
        points: ["чёткое и правильное использование por/para"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-10-por-causa",
        cardType: "grammar",
        prompt: "Когда используется por — для причины или для цели?",
        shortAnswer: "Для причины/мотивации («откуда» действие): *Fiz isso por amor.*",
        answer: "Простое практическое правило: por смотрит в прошлое/причину, para — в будущее/цель.",
        say: "Fiz isso por amor.",
        tags: ["por-para"],
      },
      {
        slug: "pt-a2-10-para-objetivo",
        cardType: "grammar",
        prompt: "Что означает para + инфинитив?",
        shortAnswer: "«Чтобы»: *Estudo para aprender* = «учусь, чтобы научиться», а не буквально «для учиться».",
        answer: "Это очень частая конструкция для выражения цели действия.",
        say: "Estudo para aprender português.",
        tags: ["por-para"],
      },
      {
        slug: "pt-a2-10-por-duration",
        cardType: "grammar",
        prompt: "Как сказать «я останусь на две недели»?",
        shortAnswer: "*Vou ficar por duas semanas* — por для длительности времени.",
        answer: "Это отличается от para + время, которое указывает на срок/дедлайн, не на продолжительность.",
        say: "Vou ficar por duas semanas.",
        tags: ["por-para"],
      },
      {
        slug: "pt-a2-10-para-deadline",
        cardType: "grammar",
        prompt: "Как сказать «мне нужно это к пятнице»?",
        shortAnswer: "*Preciso disso para sexta* — para для срока/дедлайна.",
        answer: "Para здесь указывает на момент, к которому должно быть готово, а не на продолжительность.",
        say: "Preciso disso para sexta.",
        tags: ["por-para"],
      },
      {
        slug: "pt-a2-10-para-innovation",
        cardType: "etymology",
        prompt: "Почему во французском нет отдельного слова для «para», только pour?",
        shortAnswer: "Классическая латынь тоже не имела отдельного предлога «para» — это иберо-романская инновация из слияния *per + ad* «через, к», которой французский не сделал.",
        answer: `*por* продолжает лат. *prō* «ради, за» почти без изменений. Но *para* — не прямое латинское слово: это сращение *per* «через» + *ad* «к», возникшее в народной латыни на Пиренейском полуострове уже после распада империи.

Французский независимо развил только *pour* (тоже из *prō*, но слившись с *per* по пути) и так и не разделил его на два слова по функции. Это значит, что различие por/para, которое кажется таким базовым, на самом деле — специфически испано-португальское нововведение, а не общероманское наследие.`,
        etymologyBridge: { root: "лат. prō (→ por); per+ad (→ para, иберийское нововведение)", es_pt: "ES por/para ↔ PT por/para (общая инновация)" },
        say: "por amor, para você.",
        tags: ["por-para", "etymology"],
      },
      {
        slug: "pt-a2-10-gift-dialogue",
        cardType: "dialogue",
        prompt: "Как объяснить назначение подарка естественно?",
        shortAnswer: "*Comprei isso pensando em você — é bem a sua cara.*",
        answer: `- *Comprei isso pensando em você.* — Купил это, думая о тебе.
- *É bem a sua cara.* — Это прямо твоё (буквально «твоё лицо» — частая идиома о вкусе/стиле).
- *Espero que goste!* — Надеюсь, понравится!
- *Foi só um mimo, nada demais.* — Это просто приятная мелочь, ничего особенного.`,
        say: "Comprei isso pensando em você. É bem a sua cara.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A2-11
  {
    moduleId: "PT-A2-11",
    goal: "Использовать estar + gerúndio для действия в процессе прямо сейчас.",
    body: `## Estar + gerúndio: что происходит сейчас

Бразильский португальский широко использует **estar + герундий** (-ando/-endo/-indo) для действия в процессе — в отличие от европейского португальского, которое чаще предпочитает *estar a + infinitivo*.

| Инфинитив | Герундий |
|---|---|
| falar | fal**ando** |
| comer | com**endo** |
| partir | part**indo** |

*Estou falando com ele agora.* («Я сейчас с ним разговариваю.») — стандартная бразильская конструкция.
*Estou a falar com ele.* — европейский вариант, звучит непривычно в Бразилии, но это не ошибка, а диалектное отличие.

## Отличие от простого настоящего

Простое настоящее (*falo*) может означать привычку или настоящее в широком смысле; герундий конкретно указывает на процесс, происходящий именно сейчас: *Eu trabalho numa empresa* (привычка/факт) vs. *Estou trabalhando agora* (происходит прямо сейчас).

## Слова урока

| Слово | Значение |
|---|---|
| estou falando, fazendo | я (сейчас) говорю, делаю |
| agora, neste momento | сейчас, в этот момент |
| estar a + infinitivo | европейский вариант (к сравнению) |`,
    traps: `- **estar + герундий — бразильская норма**, не estar a + infinitivo (европейская).
- **герундий ≠ привычка**: *Estou trabalhando* (сейчас) отличается по смыслу от *Trabalho* (вообще, как факт/привычка).
- **окончания -ando/-endo/-indo зависят от группы глагола (-ar/-er/-ir)**, не взаимозаменяемы.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, означает ли глагол привычку или процесс сейчас: *Trabalho numa empresa. Estou trabalhando agora. Como arroz todos os dias.*",
        reference: "1) привычка/факт. 2) процесс сейчас. 3) привычка.",
        points: ["различие между простым настоящим и герундием по функции"],
      },
      {
        kind: "transform",
        prompt: "Поставьте в герундий: *Eu ___ (falar) com ela agora. Ele ___ (comer) neste momento. Nós ___ (partir) para o aeroporto.*",
        reference: "*Eu estou falando com ela agora. Ele está comendo neste momento. Nós estamos partindo para o aeroporto.*",
        points: ["falando", "comendo", "partindo — правильные окончания по группе глагола"],
      },
      {
        kind: "produce",
        prompt: "Напишите три фразы о том, что вы делаете прямо сейчас, используя estar + герундий.",
        reference: "Например: *Estou escrevendo um texto. Estou aprendendo português. Estou pensando em viajar.*",
        points: ["правильная конструкция estar + герундий"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я сейчас с ней разговариваю. Он ест прямо сейчас. Мы сейчас едем в аэропорт.»",
        reference: "*Estou falando com ela agora. Ele está comendo agora. Estamos indo para o aeroporto.*",
        points: ["estou falando", "está comendo", "estamos indo"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и опишите, что вы делаете прямо сейчас, используя герундий два раза.",
        reference: "Например: *Estou estudando português agora e estou pensando no que vou fazer depois.*",
        points: ["правильная форма герундия"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-11-estar-gerundio",
        cardType: "grammar",
        prompt: "Как бразильский португальский выражает действие прямо сейчас?",
        shortAnswer: "estar + герундий: *Estou falando com ele agora.*",
        answer: "Европейский португальский предпочитает estar a + infinitivo — это диалектное различие, не ошибка.",
        say: "Estou falando com ele agora.",
        tags: ["gerund"],
      },
      {
        slug: "pt-a2-11-gerund-endings",
        cardType: "grammar",
        prompt: "Какие окончания герундия для -ar, -er, -ir глаголов?",
        shortAnswer: "-ar → -ando (falando), -er → -endo (comendo), -ir → -indo (partindo).",
        answer: "Окончание всегда зависит от группы глагола по инфинитиву, не взаимозаменяемо.",
        say: "Falando, comendo, partindo.",
        tags: ["gerund"],
      },
      {
        slug: "pt-a2-11-gerund-vs-present",
        cardType: "grammar",
        prompt: "В чём разница между Trabalho и Estou trabalhando?",
        shortAnswer: "*Trabalho* — факт/привычка в целом. *Estou trabalhando* — происходит именно сейчас.",
        answer: "Простое настоящее в португальском шире по смыслу, чем русское настоящее — герундий сужает его до «прямо сейчас».",
        say: "Trabalho numa empresa. Estou trabalhando agora.",
        tags: ["gerund"],
      },
      {
        slug: "pt-a2-11-european-variant",
        cardType: "false-friend",
        prompt: "Как выражает действие прямо сейчас европейский португальский?",
        shortAnswer: "*estar a + infinitivo*: *Estou a falar com ele* — вместо герундия, принятого в Бразилии.",
        answer: "Если вы услышите эту конструкцию, это не ошибка — это региональная норма Португалии, а не Бразилии.",
        say: "Estou a falar com ele. (PT europeu)",
        tags: ["gerund", "false-friend"],
      },
      {
        slug: "pt-a2-11-gerundio-agenda",
        cardType: "etymology",
        prompt: "Что общего у «falando» с английским словом agenda?",
        shortAnswer: "Оба продолжают латинскую систему причастия/герундия на -ndo/-ndum: *agenda* буквально «вещи, которые нужно сделать» (ср.-р. мн.ч. герундива от *agere* «делать»).",
        answer: `Португальский герундий (*falando, comendo*) продолжает латинский аблатив герундия (*-andō, -endō*) — форму отглагольного существительного, обозначавшую «посредством делания».

*Agenda* — не романское слово в обычном смысле, а прямое заимствование из латинского герундива (родственная форма) *agenda* «[то, что] должно быть сделано», от *agere* «действовать, делать» — того же семейства форм, что и сам герундий. Любопытно, что слово, которым мы называем «план дел», этимологически и есть грамматическая форма «дела, подлежащие деланию».`,
        etymologyBridge: { root: "лат. -andō/-endō (герундий), agenda (герундив от agere)", en: "agenda (прямое заимствование)", es_pt: "ES -ando/-iendo ↔ PT -ando/-endo/-indo" },
        say: "falando, fazendo, agenda.",
        tags: ["gerund", "etymology"],
      },
      {
        slug: "pt-a2-11-call-dialogue",
        cardType: "dialogue",
        prompt: "Как сказать по телефону, что ты сейчас занят(а), не звуча слишком формально?",
        shortAnswer: "*Oi, tô numa reunião agora — posso te ligar daqui a pouco?*",
        answer: `- *Oi, tô numa reunião agora.* — Привет, я сейчас на встрече.
- *Posso te ligar daqui a pouco?* — Можно я перезвоню тебе чуть позже?
- *Tô resolvendo uma coisa aqui, só um minuto.* — Я тут кое-что решаю, минутку.
- *Me chama depois, tá?* — Напиши мне потом, ладно?`,
        say: "Tô numa reunião agora. Posso te ligar daqui a pouco?",
        tags: ["naturalness", "phone"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A2-12
  {
    moduleId: "PT-A2-12",
    goal: "Использовать futuro do pretérito (условное) для вежливых просьб и советов.",
    body: `## Futuro do pretérito (condicional)

| | falar | comer | partir |
|---|---|---|---|
| eu | falar**ia** | comer**ia** | partir**ia** |
| ele/ela | falar**ia** | comer**ia** | partir**ia** |
| nós | falar**íamos** | comer**íamos** | partir**íamos** |

Образуется от того же корня, что futuro simples (инфинитив), но с окончаниями имперфекта.

## Основные функции

- **вежливая просьба**: *Você poderia me ajudar?* («Вы могли бы мне помочь?» — мягче, чем *Pode me ajudar?*)
- **совет**: *Eu falaria com ele sobre isso.* («Я бы поговорил с ним об этом.»)
- **гипотетическое в условном предложении**: *Se eu tivesse tempo, eu viajaria.* («Если бы у меня было время, я бы поехал.»)

Название «futuro do pretérito» («будущее от прошедшего») отражает его происхождение: это условное, которое говорит о будущем относительно какой-то прошедшей или гипотетической точки отсчёта.

## Слова урока

| Слово | Значение |
|---|---|
| poderia, falaria | мог бы, сказал бы |
| gostaria de | хотел бы |
| se eu tivesse | если бы у меня было |`,
    traps: `- **poderia — мягче и вежливее, чем pode**: используйте poderia для просьб к незнакомым людям или в формальной обстановке.
- **gostaria de, не quero, для вежливого «хотел бы»**: *Gostaria de um café* звучит вежливее, чем *Quero um café*.
- **окончания -ia/-íamos, а не -erei/-eremos (это futuro simples)** — легко спутать два похожих времени.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите функцию: *Você poderia me ajudar? Eu falaria com ele. Gostaria de um café.*",
        reference: "1) вежливая просьба. 2) совет/гипотеза. 3) вежливое желание.",
        points: ["распознавание трёх функций condicional"],
      },
      {
        kind: "transform",
        prompt: "Сделайте вежливее: *Pode me ajudar? Quero um café. Você faz isso para mim?*",
        reference: "*Poderia me ajudar? Gostaria de um café. Você faria isso para mim?*",
        points: ["poderia, gostaria, faria — более вежливые формы"],
      },
      {
        kind: "produce",
        prompt: "Напишите три вежливые просьбы, используя poderia, gostaria de и другую форму condicional.",
        reference: "Например: *Poderia me explicar isso? Gostaria de saber mais. Você teria um minuto?*",
        points: ["правильные формы condicional для вежливости"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Вы могли бы мне помочь? Я хотел бы кофе. Я бы поговорил с ним об этом.»",
        reference: "*Você poderia me ajudar? Eu gostaria de um café. Eu falaria com ele sobre isso.*",
        points: ["poderia", "gostaria de", "falaria"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите две вежливые просьбы с poderia и gostaria.",
        reference: "Например: *Poderia me dar um minuto? Gostaria de fazer uma pergunta.*",
        points: ["правильное произношение и форма condicional"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-12-poderia",
        cardType: "grammar",
        prompt: "Чем «Você poderia me ajudar?» вежливее, чем «Pode me ajudar?»?",
        shortAnswer: "Condicional (poderia) смягчает просьбу, делая её менее прямой, чем настоящее время (pode).",
        answer: "Это работает похоже на русское «не могли бы вы...» по сравнению с прямым «можете...».",
        say: "Você poderia me ajudar?",
        tags: ["conditional"],
      },
      {
        slug: "pt-a2-12-gostaria-de",
        cardType: "grammar",
        prompt: "Как вежливо сказать «я хотел бы кофе»?",
        shortAnswer: "*Gostaria de um café* — condicional от gostar, вежливее прямого *Quero um café*.",
        answer: "Gostaria de — одна из самых частых вежливых формул в португальском, как и в испанском me gustaría.",
        say: "Gostaria de um café, por favor.",
        tags: ["conditional"],
      },
      {
        slug: "pt-a2-12-endings",
        cardType: "grammar",
        prompt: "Какие окончания у futuro do pretérito?",
        shortAnswer: "-ia, -ia, -íamos, -iam — добавляются к инфинитиву (falar + ia = falaria).",
        answer: "Не путайте с futuro simples (falarei, falará) — похожие формы, разные окончания и функции.",
        say: "Eu falaria, nós falaríamos.",
        tags: ["conditional"],
      },
      {
        slug: "pt-a2-12-name-origin",
        cardType: "grammar",
        prompt: "Почему это время называется «futuro do pretérito»?",
        shortAnswer: "«Будущее от прошедшего» — оно выражает будущее действие относительно точки отсчёта в прошлом или гипотезе.",
        answer: "Название отражает логику: условное — это как будущее, но увиденное из прошлого или из гипотетической ситуации.",
        say: "Eu disse que falaria com ele. (будущее относительно прошлого disse)",
        tags: ["conditional"],
      },
      {
        slug: "pt-a2-12-conditional-haver-imperfeito",
        cardType: "etymology",
        prompt: "Почему у condicional (falaria) и futuro (falarei) одна и та же логика образования?",
        shortAnswer: "Это зеркальные формы: futuro = инфинитив + настоящее время haver (*hei*); condicional = инфинитив + имперфект haver (*havia* → *-ia*).",
        answer: `Если futuro simples родился как «инфинитив + *hei/há/havemos*» (настоящее время *haver*), то condicional — тот же механизм, но с имперфектом того же вспомогательного глагола: *falar + havia → falaria*, буквально «имел говорить» = «говорил бы».

Эта параллель — не совпадение, а систематический романский процесс: оба времени грамматикализовались одновременно из одной и той же конструкции «инфинитив + формы haver», только с разным временем вспомогательного глагола. Французский проделал абсолютно то же самое: *parlerais* (от *parler + avais*).`,
        etymologyBridge: { root: "инфинитив + лат. habēbam «имел» (имперфект, стянувшееся)", es_pt: "ES hablaría ↔ PT falaria (идентичный механизм)" },
        say: "falaria, comeria, partiria.",
        tags: ["conditional", "etymology"],
      },
      {
        slug: "pt-a2-12-restaurant-dialogue",
        cardType: "dialogue",
        prompt: "Как вежливо, но непринуждённо попросить что-то в ресторане?",
        shortAnswer: "*Será que dava pra trazer mais um pouco de pão?*",
        answer: `- *Será que dava pra trazer mais um pouco de pão?* — Не могли бы вы принести ещё немного хлеба? (разговорное *dava pra* вместо *poderia*)
- *Eu adoraria experimentar o prato do dia.* — Я бы с удовольствием попробовал(а) блюдо дня.
- *Vocês teriam alguma opção sem glúten?* — У вас есть варианты без глютена?
- *Fica pra próxima, então!* — Тогда в следующий раз!`,
        say: "Será que dava pra trazer mais pão? Eu adoraria experimentar o prato do dia.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A2-13
  {
    moduleId: "PT-A2-13",
    goal: "Связывать простые идеи правильными союзами и указывать место предлогами.",
    body: `## Основные союзы

| Союз | Значение | Пример |
|---|---|---|
| **mas** | но | *Quero ir, mas estou cansado.* |
| **embora** (+ subjuntivo) | хотя | *Embora esteja cansado, vou trabalhar.* |
| **porque** | потому что | *Não vim porque estava doente.* |
| **como** (в начале фразы) | так как | *Como estava doente, não vim.* |
| **e, ou** | и, или | *Pão e leite. Chá ou café.* |

**embora** требует subjuntivo после себя — единственный из этого списка; остальные идут с обычным индикативом.

## Предлоги места

| Предлог | Значение | Пример |
|---|---|---|
| **em** | в, на | *Estou em casa.* |
| **em cima de** | на (сверху) | *O livro está em cima da mesa.* |
| **debaixo de** | под | *O gato está debaixo da cama.* |
| **ao lado de** | рядом с | *A loja fica ao lado do banco.* |
| **entre** | между | *Está entre a porta e a janela.* |

## Слова урока

| Слово | Значение |
|---|---|
| mas, embora, porque | но, хотя, потому что |
| em cima de, debaixo de | на (сверху), под |
| ao lado de, entre | рядом с, между |`,
    traps: `- **embora + subjuntivo, остальные союзы + индикатив**: *Embora esteja cansado* (subjuntivo), но *Porque estava cansado* (индикатив, imperfeito).
- **como в начале фразы = «так как», не «как»**: *Como estava doente, não vim* — не вопрос «как», а причина.
- **em cima de и debaixo de требуют de перед существительным**, не просто em cima/debaixo само по себе.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите значение союза: *Quero ir, mas estou cansado. Embora esteja cansado, vou trabalhar. Como estava doente, não vim.*",
        reference: "1) *mas* — но (противопоставление). 2) *embora* — хотя (+ subjuntivo). 3) *como* — так как (причина).",
        points: ["правильное значение каждого союза"],
      },
      {
        kind: "transform",
        prompt: "Соедините два предложения союзом embora: *Estou cansado. Vou trabalhar.*",
        reference: "*Embora esteja cansado, vou trabalhar.*",
        points: ["embora + subjuntivo (esteja, не estou)"],
      },
      {
        kind: "produce",
        prompt: "Опишите расположение трёх предметов в комнате, используя em cima de, debaixo de и ao lado de.",
        reference: "Например: *O livro está em cima da mesa. O gato está debaixo da cadeira. A porta fica ao lado da janela.*",
        points: ["правильные предлоги места с de"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Хочу пойти, но устал. Хотя я устал, я иду работать. Книга на столе, кот под кроватью.»",
        reference: "*Quero ir, mas estou cansado. Embora esteja cansado, vou trabalhar. O livro está em cima da mesa, o gato está debaixo da cama.*",
        points: ["mas", "embora + subjuntivo", "em cima de/debaixo de"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и опишите комнату, используя хотя бы два предлога места и один союз.",
        reference: "Например: *A mesa fica ao lado da janela, e embora esteja desorganizada, eu gosto do meu quarto.*",
        points: ["правильные предлоги и союзы в естественной речи"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-13-embora-subjuntivo",
        cardType: "grammar",
        prompt: "Почему после embora нужен subjuntivo?",
        shortAnswer: "embora — единственный частый союз из этого списка, систематически требующий subjuntivo: *Embora esteja cansado.*",
        answer: "Это надо запомнить как исключение — остальные союзы причины/противопоставления идут с обычным индикативом.",
        say: "Embora esteja cansado, vou trabalhar.",
        tags: ["connectors"],
      },
      {
        slug: "pt-a2-13-como-causal",
        cardType: "false-friend",
        prompt: "Что значит como в начале фразы — «как» или «так как»?",
        shortAnswer: "«Так как» (причина): *Como estava doente, não vim* — не вопрос о способе.",
        answer: "Это легко спутать с основным значением como («как») — в начале фразы перед запятой это почти всегда причина.",
        say: "Como estava doente, não vim trabalhar.",
        tags: ["connectors", "false-friend"],
      },
      {
        slug: "pt-a2-13-em-cima-de",
        cardType: "grammar",
        prompt: "Как сказать «книга на столе» (сверху)?",
        shortAnswer: "*O livro está em cima da mesa* — em cima de требует de перед существительным.",
        answer: "Этот предлог места сложный (составной) и требует de так же, как debaixo de и ao lado de.",
        say: "O livro está em cima da mesa.",
        tags: ["connectors"],
      },
      {
        slug: "pt-a2-13-entre",
        cardType: "grammar",
        prompt: "Как сказать «между дверью и окном»?",
        shortAnswer: "*Entre a porta e a janela* — entre не требует de, в отличие от em cima de/debaixo de.",
        answer: "entre — один из немногих предлогов места в этом наборе, который используется напрямую, без de.",
        say: "A mesa está entre a porta e a janela.",
        tags: ["connectors"],
      },
      {
        slug: "pt-a2-13-embora-em-boa-hora",
        cardType: "etymology",
        prompt: "Как из пожелания «в добрый час» получился союз «хотя»?",
        shortAnswer: "*embora* буквально значит *em + boa + hora* «в добрый час» — застывшее пожелание удачи превратилось в уступительный союз через смысл «ну и ладно, пусть будет, но...».",
        answer: `*embora* — сращение трёх слов: *em* «в» + *bora* (от *boa* «хорошая», с выпадением -a-) + *hora* «час». Изначально это было самостоятельное восклицание, означавшее примерно «в добрый час!», как напутствие или смирение с ситуацией.

Путь к современному значению «хотя» шёл через нечто вроде «ну, в добрый час (пусть так), но...» — то есть уступка через формальное согласие. Это объясняет, почему embora — единственный союз в этом уроке, который «застыл» как цельное слово из целой фразы, а не продолжает одно латинское слово напрямую.`,
        etymologyBridge: { root: "em + bora (← boa) + hora — застывшее пожелание", es_pt: "нет прямого аналога (ES aunque — другого происхождения)" },
        say: "embora, em boa hora.",
        tags: ["connectors", "etymology"],
      },
      {
        slug: "pt-a2-13-weather-dialogue",
        cardType: "dialogue",
        prompt: "Как объяснить, что остаёшься дома из-за погоды, не звуча слишком формально?",
        shortAnswer: "*Tá caindo um temporal lá fora, acho melhor ficar em casa mesmo.*",
        answer: `- *Tá caindo um temporal lá fora.* — На улице льёт как из ведра (разговорное *temporal* = сильная гроза/ливень).
- *Acho melhor ficar em casa mesmo.* — Думаю, лучше вообще остаться дома.
- *Embora eu tivesse planos, vou cancelar.* — Хотя у меня были планы, отменю их.
- *Fica pra outro dia.* — Отложим на другой день.`,
        say: "Tá caindo um temporal lá fora. Acho melhor ficar em casa.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A2-14
  {
    moduleId: "PT-A2-14",
    goal: "Распознать и избежать частых ложных друзей между испанским/английским и португальским.",
    body: `## Ложные друзья испанский ↔ португальский

| Португальское слово | Значит | Ложный друг (ES) | На самом деле значит |
|---|---|---|---|
| **embaraçada** | смущённая | *embarazada* (беременная) | смущение, не беременность |
| **esquisito** | странный | *exquisito* (изысканный) | странный/чудной, не изысканный |
| **apelido** | прозвище | *apellido* (фамилия) | прозвище, не фамилия |
| **aula** | урок, занятие | *aula* (аудитория) | занятие/урок, не помещение |
| **cedo** | рано | *cedo* звучит похоже на «сейчас же», но | значит «рано» |
| **ninho** | гнездо | *niño* (ребёнок) | гнездо, не ребёнок |

## Заимствования из английского в технический и повседневный язык

Многие технические и повседневные слова заимствованы из английского с лёгкой адаптацией: *deletar* (удалить), *printar* (распечатать), *escanear* (сканировать), *startar* (запустить) — разговорные, но широко используемые в быту и в IT.

## Слова урока

| Слово | Значение |
|---|---|
| embaraçada, esquisito | смущённая, странный |
| apelido, aula | прозвище, занятие |
| ninho | гнездо |
| deletar, printar | удалить, распечатать (разговорно) |`,
    traps: `- **embaraçada ≠ embarazada**: «смущённая», не «беременная» — одна из самых известных ловушек для говорящего на испанском.
- **apelido ≠ apellido**: «прозвище», не «фамилия» — фамилия по-португальски *sobrenome*.
- **aula ≠ aula (помещение)**: по-португальски это «занятие/урок», а не аудиторию (та — *sala de aula*).
- **esquisito ≠ exquisito**: «странный», а не «изысканный» — противоположный по оттенку смысл.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите верное значение: *embaraçada, apelido, aula, esquisito*.",
        reference: "*embaraçada* — смущённая; *apelido* — прозвище; *aula* — занятие/урок; *esquisito* — странный.",
        points: ["правильные значения, не испанские ложные друзья"],
      },
      {
        kind: "transform",
        prompt: "Исправьте ошибки испаноговорящего: *Ela está embaraçada (беременна?). Qual é seu apelido? (фамилия?)*",
        reference: "*embaraçada* здесь значит «смущена», не «беременна» (беременная = *grávida*). *apelido* — это прозвище, фамилия = *sobrenome*.",
        points: ["embaraçada = смущённая, не беременная", "apelido = прозвище, не фамилия"],
      },
      {
        kind: "produce",
        prompt: "Напишите три предложения, используя embaraçada, esquisito и apelido правильно.",
        reference: "Например: *Fiquei embaraçada com a pergunta. Esse filme é meio esquisito. Meu apelido na escola era Formiga.*",
        points: ["правильное использование трёх ложных друзей"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Она смущена. Этот фильм странный. Какое у тебя прозвище?»",
        reference: "*Ela está embaraçada. Esse filme é esquisito. Qual é o seu apelido?*",
        points: ["embaraçada", "esquisito", "apelido"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите три фразы с embaraçada, esquisito и apelido.",
        reference: "Например: *Fiquei embaraçada, achei esquisito, e meu apelido é diferente.*",
        points: ["правильное произношение и значение каждого слова"],
      },
    ],
    cards: [
      {
        slug: "pt-a2-14-embaracada",
        cardType: "false-friend",
        prompt: "Что значит embaraçada, и почему это ловушка для говорящего на испанском?",
        shortAnswer: "«Смущённая» — похоже на испанское embarazada («беременная»), но значит совсем другое.",
        answer: "Одна из самых известных ложных параллелей между испанским и португальским, легко вызывающая неловкость.",
        say: "Fiquei embaraçada com a pergunta.",
        tags: ["false-friends"],
      },
      {
        slug: "pt-a2-14-apelido",
        cardType: "false-friend",
        prompt: "Что значит apelido, и чем это отличается от испанского apellido?",
        shortAnswer: "«Прозвище», а не «фамилия» — фамилия по-португальски sobrenome.",
        answer: "Похожее написание, но разное значение — классический ложный друг.",
        say: "Qual é o seu apelido? Meu sobrenome é Silva.",
        tags: ["false-friends"],
      },
      {
        slug: "pt-a2-14-aula",
        cardType: "false-friend",
        prompt: "Что значит aula по-португальски?",
        shortAnswer: "«Занятие/урок», не помещение — для помещения говорят sala de aula.",
        answer: "В испанском aula — само помещение; в португальском это сам процесс обучения.",
        say: "Tenho aula de português hoje.",
        tags: ["false-friends"],
      },
      {
        slug: "pt-a2-14-esquisito",
        cardType: "false-friend",
        prompt: "Что значит esquisito, и чем это отличается от испанского exquisito?",
        shortAnswer: "«Странный/чудной», противоположно испанскому exquisito («изысканный, превосходный»).",
        answer: "Это особенно обманчивая пара, так как оттенок смысла почти противоположный.",
        say: "Esse filme é meio esquisito.",
        tags: ["false-friends"],
      },
      {
        slug: "pt-a2-14-exquisitus-drift",
        cardType: "etymology",
        prompt: "Почему esquisito и exquisito значат почти противоположное, если это одно и то же слово?",
        shortAnswer: "Оба от лат. *exquīsītus* «тщательно отобранный, изысканный» (← *exquaerere* «выискивать») — испанский сохранил положительный смысл, португальский сдвинул его к «необычный, странный».",
        answer: `Это не два разных слова, а одно и то же латинское причастие *exquīsītus* (от *ex-* «из» + *quaerere* «искать», тот же корень, что в EN *query, quest, require*), означавшее «тщательно выисканный, отборный».

ES сохранил исходный положительный оттенок: *exquisito* = «изысканный, превосходный». PT пошёл другим путём: «слишком тщательно отобранный, необычный» со временем приобрело оттенок «странный, нетипичный» — классический пример семантического дрейфа, когда одно слово расходится по смыслу в близкородственных языках. Именно такой дрейф, а не случайное совпадение звучания, стоит почти за каждым false friend в этом уроке.`,
        etymologyBridge: { root: "лат. exquīsītus (← ex- + quaerere «искать»)", en: "query, quest, require, exquisite (сохранило латинский смысл)", es_pt: "ES exquisito «изысканный» ↔ PT esquisito «странный» (семантический дрейф)" },
        say: "esquisito, exquisito.",
        tags: ["false-friends", "etymology"],
      },
      {
        slug: "pt-a2-14-misunderstanding-dialogue",
        cardType: "dialogue",
        prompt: "Как переспросить, если собеседник использовал слово, которое звучит как испанское, но значит другое?",
        shortAnswer: "*Peraí, você disse 'embaraçada' — não é isso que eu tava pensando, né? Explica melhor.*",
        answer: `- *Peraí, não entendi direito.* — Погоди, не совсем понял(а).
- *Isso significa o que, exatamente?* — Это значит именно что?
- *Ah, é diferente do espanhol então!* — А, значит, отличается от испанского!
- *Valeu por explicar, achei que fosse outra coisa.* — Спасибо, что объяснил(а), я думал(а), это другое.`,
        say: "Peraí, isso significa o que, exatamente? Achei que fosse outra coisa.",
        tags: ["naturalness", "survival"],
      },
    ],
  },
];
