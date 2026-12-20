// PT A1 lessons (quick review), in syllabus order. Format and rules: CLAUDE.md,
// "Writing a lesson". Explanations in Russian through B1, examples in Brazilian
// Portuguese. This track assumes the learner already speaks conversational
// A2-B1 Portuguese; A1 is a fast formal pass, not a from-zero start.

export const a1 = [
  // ------------------------------------------------------------------ PT-A1-01
  {
    moduleId: "PT-A1-01",
    goal: "Прочитать слово вслух, правильно произнося носовые гласные и сильное/слабое r.",
    body: `## Носовые гласные: главная особенность португальского звучания

Там, где испанский и русский произносят гласную и n/m отдельно, бразильский португальский сливает их в один носовой звук — воздух частично уходит в нос. Это главное, что отличает звучание португальского от испанского на слух.

| Пишется | Звук | Пример |
|---|---|---|
| ã, â + m/n в конце слога | носовое [ã] | *mãe* (мать), *não* (нет) |
| -ão | носовое [ãw̃] | *não*, *pão* (хлеб), *são* |
| em, en (в конце слога) | носовое [ẹ̃] | *bem* (хорошо), *tempo* |
| im, in | носовое [ĩ] | *sim* (да), *fim* (конец) |
| om, on | носовое [õ] | *bom* (хороший), *com* (с) |
| um, un | носовое [ũ] | *um* (один), *nenhum* |

**til (~)** прямо показывает носовой звук: *mãe*, *irmã* (сестра), *não*.

## Два «r»: сильный и слабый

- **r в начале слова или rr** — сильный, похож на русское «х» или гортанное французское r (в Бразилии часто ближе к [h]): *rua* (улица) [хуа], *carro* (машина) [каху].
- **r между гласными (одно r)** — слабый, похож на лёгкое русское «р»: *para* (для), *caro* (дорогой).

Это похоже на испанское различие r/rr, но звучит иначе: бразильское сильное r часто произносится почти как [h] или гортанно, а не раскатисто, как в испанском.

## Звуки, которых нет в русском

- **lh** = мягкое «ль» (похоже на испанское ll, но мягче): *mulher* (женщина) [мульер].
- **nh** = мягкое «нь» (как испанское ñ): *amanhã* (завтра) [аманья́].
- **ão** на конце слова — трудный для русского уха трифтонг: *não, pão, mão* (рука) — носовой «а» плавно переходящий в «у/в».
- **ch** = «ш»: *chave* (ключ) [шавэ].

## Слова урока

| Слово | Произношение | Значение |
|---|---|---|
| sim / não | [син] / [нãу] | да / нет |
| obrigado/a | [обригáду/а] | спасибо |
| pão | [пãу] | хлеб |
| mãe, irmã | [мãе], [ирмã] | мать, сестра |
| rua | [хýа] | улица |
| carro | [кáху] | машина |
| mulher | [мульéр] | женщина |
| amanhã | [аманьã] | завтра |`,
    traps: `- **Носовые гласные — не просто гласная + н**: *não* нельзя произносить как «нан» — звук должен уходить в нос, без явного согласного «н» на конце.
- **r в начале слова ≠ r в середине**: *rua* звучит совсем не так, как *para* — это не один и тот же звук с разной интенсивностью, а фактически два разных звука.
- **lh и nh легко спутать**: *mulher* (lh, «ль») и *amanhã* (nh, «нь») — разные сочетания, разные звуки.
- **-ão на конце слова**: это не «ао» по слогам, а единый носовой трифтонг.
- **ch читается как «ш», не как «ч»**: *chave* [шавэ], а не [чавэ] — отличие от испанского, где ch = «ч».`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Найдите носовые гласные в словах: *não, mãe, bem, sim, bom, casa, rua*.",
        reference: "Носовые: *não, mãe, bem, sim, bom*. Без носового: *casa, rua* (у этих слов обычные гласные).",
        points: ["não, mãe, bem, sim, bom — носовые", "casa, rua — без носового"],
      },
      {
        kind: "transform",
        prompt: "Произнесите пары слов, где r звучит по-разному: *rua/caro, rico/para, carro/para*. Опишите разницу.",
        reference: "*rua, rico, carro* — сильное r (похоже на «х» или гортанное). *caro, para* — слабое r (лёгкое «р»).",
        points: ["r в начале слова или rr — сильный звук", "r между гласными — слабый звук"],
      },
      {
        kind: "produce",
        prompt: "Разделите слова на группы по типу носового звука: *não, bem, sim, bom, um, mãe*.",
        reference: "-ão: *não*. em: *bem*. im: *sim*. om: *bom*. um: *um*. ã: *mãe*.",
        points: ["правильная классификация по типу носового звука"],
      },
      {
        kind: "translate",
        prompt: "Переведите на португальский: «да, нет, спасибо, хлеб, улица, завтра».",
        reference: "*sim, não, obrigado/obrigada, pão, rua, amanhã.*",
        points: ["sim", "não", "obrigado/a", "pão", "rua", "amanhã"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и прочитайте: *A mulher não tem pão, mas tem um carro na rua.*",
        reference: "*A mulher não tem pão, mas tem um carro na rua.* [а мульéр нãу тэн пãу маз тэн ун кáху на хýа]",
        points: ["носовое não произнесено верно", "сильное r в carro и rua", "мягкое lh в mulher"],
      },
    ],
    cards: [
      {
        slug: "pt-a1-01-nasal-vowels",
        cardType: "pronunciation",
        prompt: "Как произносится «não», и почему это не просто «нан»?",
        shortAnswer: "Воздух частично уходит в нос на протяжении всей гласной — это единый носовой звук, не гласная плюс отдельный согласный «н».",
        answer: "Носовые гласные — главное, что отличает звучание португальского от испанского: там, где испанский произносит *no* [но] чётко, португальский *não* [нãу] звучит через нос целиком.",
        phoneticsHint: "Попробуйте сказать «а», одновременно пропуская часть воздуха через нос, как при насморке.",
        say: "não, mãe, pão, irmã.",
        tags: ["sounds"],
      },
      {
        slug: "pt-a1-01-two-r",
        cardType: "pronunciation",
        prompt: "Чем отличается r в «rua» от r в «caro»?",
        shortAnswer: "*rua* — сильное r (в начале слова), похоже на «х» или гортанный звук. *caro* — слабое r (между гласными), легкое «р».",
        answer: "Это похоже на испанское различие r/rr по смыслу, но звучит иначе: бразильское сильное r обычно не раскатистое, а скорее гортанное, близкое к [h].",
        say: "rua, rico, carro. caro, para.",
        tags: ["sounds"],
      },
      {
        slug: "pt-a1-01-lh-nh",
        cardType: "pronunciation",
        prompt: "Чем «lh» отличается от «nh»?",
        shortAnswer: "*lh* — мягкое «ль» (*mulher*). *nh* — мягкое «нь» (*amanhã*), как испанское ñ.",
        answer: "Оба сочетания обозначают мягкие (палатализованные) согласные, которых нет в русском как отдельных букв, и легко спутать на слух и на письме.",
        say: "mulher, filho. amanhã, banho.",
        tags: ["sounds"],
      },
      {
        slug: "pt-a1-01-ch",
        cardType: "false-friend",
        prompt: "Как читается «ch» в португальском, и чем это отличается от испанского?",
        shortAnswer: "«ш», как в *chave* [шавэ] — в отличие от испанского ch, которое читается как «ч».",
        answer: "Это одна из самых заметных ложных параллелей между испанским и португальским для того, кто уже знает испанский: одинаковое написание, разный звук.",
        say: "chave, chegar, chá.",
        tags: ["sounds", "false-friend"],
      },
      {
        slug: "pt-a1-01-ao-nasal-origin",
        cardType: "etymology",
        prompt: "Почему испанское «pan» и «mano» не носовые, а их португальские аналоги — да?",
        shortAnswer: "Лат. *panem*, *manum* теряли интервокальное -n- в галисийско-португальском, и гласная перед ним стала носовой: *pão*, *mão*. Испанский просто сохранил -n-.",
        answer: `Это системный звуковой закон, а не случайность: там, где классическая латынь ставила -n- между гласными (*pānem* «хлеб» вин. п., *mānum* «рука» вин. п.), западно-иберийский романский (предок португальского) со временем это -n- утратил, но «оставил след» — назализовал предыдущую гласную. Испанский и большинство других романских языков -n- сохранили: *pan, mano*.

Поэтому пары вроде ES *pan* / PT *pão*, ES *mano* / PT *mão*, ES *lana* / PT *lã* (шерсть) — это не разные слова, а одно и то же латинское слово, прошедшее разными путями.`,
        etymologyBridge: { root: "лат. pānem, mānum (вин. п.)", ru: "нет прямого родства", en: "—", es_pt: "ES pan/mano (сохранили -n-) vs. PT pão/mão (назализация)", phoneticRule: "интервокальное -n- выпало, назализовав предыдущую гласную" },
        say: "pão, mão, lã.",
        tags: ["sounds", "etymology"],
      },
      {
        slug: "pt-a1-01-greeting-dialogue",
        cardType: "dialogue",
        prompt: "Как поздороваться и представиться новому знакомому в Бразилии?",
        shortAnswer: "*Oi! Tudo bem? Meu nome é... / Como você se chama?*",
        answer: `*Oi!* — неформальное «привет» (более частое в быту, чем *Olá*). *Tudo bem?* — «как дела?», буквально «всё хорошо?», обычный способ начать разговор.

- *Oi, tudo bem?* — Привет, как дела?
- *Tudo bem, e você?* — Хорошо, а у тебя?
- *Meu nome é Ana. Como você se chama?* — Меня зовут Анна. Как тебя зовут?
- *Prazer!* — Приятно познакомиться!`,
        say: "Oi, tudo bem? Meu nome é Ana. Como você se chama? Prazer!",
        tags: ["greetings", "survival"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A1-02
  {
    moduleId: "PT-A1-02",
    goal: "Правильно выбрать ser, estar или ficar в базовых фразах.",
    body: `## Три «быть», которых нет в русском

Португальский, как и испанский, обязательно выбирает глагол «быть», но добавляет третий вариант — **ficar**, которого в испанском как самостоятельной альтернативы нет.

**ser** — постоянные характеристики: кто ты, что это такое.
**estar** — временное состояние, место сейчас.
**ficar** — становление/результат перемены, а также «находиться» (о неподвижных объектах) и «остаться».

| | ser | estar | ficar |
|---|---|---|---|
| eu | **sou** | **estou** | **fico** |
| tu/você | **é** (você) | **está** | **fica** |
| ele/ela | **é** | **está** | **fica** |
| nós | **somos** | **estamos** | **ficamos** |
| eles/elas | **são** | **estão** | **ficam** |

**ser**: *Sou engenheiro. Sou brasileiro.* (профессия, национальность — постоянное)
**estar**: *Estou cansado. Estou em casa.* (временное состояние, место сейчас)
**ficar**: *A loja fica na esquina.* (где находится здание/место — не человек); *Fiquei surpreso.* («я стал удивлённым», реакция/перемена); *Vou ficar em casa hoje.* («я останусь дома»)

## Когда estar, а когда ficar для места

Для людей и подвижных объектов — **estar**: *Estou no escritório* (я нахожусь в офисе прямо сейчас). Для фиксированных мест (здания, города) часто естественнее **ficar**: *O escritório fica no centro* (офис находится в центре — постоянное место).

## Слова урока

| Слово | Значение |
|---|---|
| sou, é, estou, está | я (есть), он/она (есть), я (нахожусь), он/она (находится) |
| fico, fica | я становлюсь/остаюсь/нахожусь, он/она |
| cansado/a | усталый |
| surpreso/a | удивлённый |
| a esquina | угол (улицы) |`,
    traps: `- **ficar для состояния-результата, не estar**: *Fiquei surpreso* («я стал удивлён») — не *Estive surpreso*, которое звучит статичнее.
- **estar для людей, ficar для зданий/мест**: *Estou no escritório* (я сейчас там), но *O escritório fica no centro* (здание расположено там).
- **ser для профессии, не estar**: *Sou engenheiro*, а не *Estou engenheiro*.
- **не путайте ficar «остаться» с estar «находиться»**: *Vou ficar em casa* («я останусь дома») — это про решение, не просто текущее местоположение.
- **você спрягается как третье лицо**: *você é*, *você está*, *você fica* — так же, как ele/ela, хотя означает «ты/вы» в разговорной речи.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, почему выбран ser, estar или ficar: 1) *Sou brasileiro.* 2) *Estou em casa.* 3) *O banco fica na esquina.* 4) *Fiquei feliz com a notícia.*",
        reference: "1) ser — национальность, постоянное. 2) estar — место, сейчас. 3) ficar — расположение здания. 4) ficar — реакция/перемена состояния.",
        points: ["ser для постоянных характеристик", "estar для временного места", "ficar для расположения зданий и перемены состояния"],
      },
      {
        kind: "transform",
        prompt: "Исправьте: 1) *Estou engenheiro.* 2) *O escritório está no centro* (имея в виду постоянное расположение). 3) *Estive surpreso* (имея в виду реакцию на новость).",
        reference: "1) *Sou engenheiro.* 2) *O escritório fica no centro.* 3) *Fiquei surpreso.*",
        points: ["профессия — ser", "расположение здания — ficar", "реакция/перемена — ficar"],
      },
      {
        kind: "produce",
        prompt: "Напишите три предложения: профессия (ser), текущее местоположение (estar), и реакция на что-то (ficar).",
        reference: "Например: *Sou desenvolvedor. Estou no escritório agora. Fiquei muito feliz com o resultado.*",
        points: ["ser для профессии", "estar для текущего места", "ficar для реакции"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я инженер. Я дома. Магазин находится на углу. Я обрадовался новости.»",
        reference: "*Sou engenheiro. Estou em casa. A loja fica na esquina. Fiquei feliz com a notícia.*",
        points: ["sou engenheiro", "estou em casa", "a loja fica na esquina", "fiquei feliz"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и за 20 секунд расскажите о себе, используя sou, estou и fico/fiquei.",
        reference: "Например: *Sou engenheiro. Estou em casa agora. Fico feliz quando termino um projeto difícil.*",
        points: ["правильный выбор ser/estar/ficar в каждой фразе"],
      },
    ],
    cards: [
      {
        slug: "pt-a1-02-ser-estar-ficar",
        cardType: "grammar",
        prompt: "В чём разница между ser, estar и ficar?",
        shortAnswer: "ser — постоянные характеристики; estar — временное состояние/место сейчас; ficar — становление, расположение зданий, или «остаться».",
        answer: "Испанский обходится двумя глаголами (ser/estar); португальский добавляет третий, ficar, который покрывает значения, для которых в испанском нет отдельного слова — это одно из первых заметных отличий от испанского для того, кто его уже знает.",
        say: "Sou engenheiro. Estou em casa. Fico feliz.",
        tags: ["ser-estar-ficar"],
      },
      {
        slug: "pt-a1-02-ficar-result",
        cardType: "grammar",
        prompt: "Почему «Fiquei surpreso» естественнее, чем «Estive surpreso»?",
        shortAnswer: "ficar подчёркивает переход в новое состояние («я стал удивлён»), тогда как estar в прошедшем звучит более статично.",
        answer: "Этот оттенок становления — одна из главных функций ficar, которую проще почувствовать через примеры, чем через правило.",
        say: "Fiquei surpreso com a notícia.",
        tags: ["ser-estar-ficar"],
      },
      {
        slug: "pt-a1-02-ficar-location",
        cardType: "grammar",
        prompt: "Когда для расположения используют ficar, а когда estar?",
        shortAnswer: "Для людей/подвижных объектов — estar (*Estou no escritório*). Для зданий и фиксированных мест — обычно ficar (*O escritório fica no centro*).",
        answer: "Это разграничение не абсолютное правило, но очень частый узус: estar подчёркивает «я сейчас там», ficar — «это там расположено постоянно».",
        say: "O escritório fica no centro. Estou no escritório agora.",
        tags: ["ser-estar-ficar"],
      },
      {
        slug: "pt-a1-02-voce-conjugation",
        cardType: "grammar",
        prompt: "Какую форму глагола использует «você»?",
        shortAnswer: "Такую же, как ele/ela (третье лицо): *você é, você está, você fica*.",
        answer: "В Бразилии você — основная форма неформального «ты/вы» в речи, но грамматически спрягается как третье лицо, в отличие от исторического tu.",
        say: "Você é brasileiro? Você está bem?",
        tags: ["ser-estar-ficar"],
      },
      {
        slug: "pt-a1-02-ficar-fixar",
        cardType: "etymology",
        prompt: "Откуда взялся глагол «ficar», которого нет в испанском как отдельного слова?",
        shortAnswer: "Из народнолатинского *figicāre*, производного от лат. *fīgere* «вбивать, закреплять» — того же корня, что EN *fix*, FR *ficher*, ES *fijar*.",
        answer: `*fīgere* «вонзать, закреплять» дало целую семью слов во многих языках: EN *fix, affix, fixed*; FR *ficher, fiche*; ES *fijar, fijo* «закреплённый, постоянный».

В португальском народнолатинское расширение *figicāre* стянулось в *ficar* и расширило значение от «быть закреплённым» до «оставаться, становиться, находиться» — трёх смыслов, которые в испанском распределены между *quedarse*, *hacerse/ponerse* и *estar*. Это и объясняет, почему у ficar нет одного прямого испанского аналога.`,
        etymologyBridge: { root: "лат. fīgere «закреплять» → нар.-лат. *figicāre", en: "fix, affix, fixed", es_pt: "ES fijar/fijo ↔ PT ficar (разошлись по значению)" },
        say: "ficar, fixo, fixar.",
        tags: ["ser-estar-ficar", "etymology"],
      },
      {
        slug: "pt-a1-02-asking-about-dialogue",
        cardType: "dialogue",
        prompt: "Как спросить нового коллегу, откуда он и чем занимается?",
        shortAnswer: "*De onde você é? O que você faz?*",
        answer: `- *De onde você é?* — Откуда ты?
- *Sou de São Paulo. E você?* — Я из Сан-Паулу. А ты?
- *O que você faz?* — Чем ты занимаешься?
- *Sou engenheiro. Trabalho numa empresa de tecnologia.* — Я инженер. Работаю в технологической компании.`,
        say: "De onde você é? O que você faz? Sou engenheiro.",
        tags: ["survival", "introductions"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A1-03
  {
    moduleId: "PT-A1-03",
    goal: "Использовать правильный артикль и множественное число, включая три типа множественного на -ão.",
    body: `## Род: похоже на испанский, но не всегда совпадает

Как и в испанском, род существительного нужно запоминать с артиклем. Общее правило: **-o** → мужской, **-a** → женский, но есть исключения, и некоторые слова отличаются родом от своего испанского аналога.

| Слово | Род | Примечание |
|---|---|---|
| **o problema** | мужской | как в испанском, греческое -ma |
| **a mão** | женский | как испанское la mano, хотя кончается на -ão |
| **a viagem** | женский | путешествие — женский, в отличие от некоторых других -gem слов |
| **o dia** | мужской | день, как в испанском |

## Артикли

| | мужской | женский |
|---|---|---|
| определённый | **o** | **a** |
| неопределённый | **um** | **uma** |
| определ. мн.ч. | **os** | **as** |
| неопредел. мн.ч. | **uns** | **umas** |

## Множественное число: три типа слов на -ão

Это одна из самых заметных особенностей португальского, которой нет в испанском — слова на **-ão** образуют множественное число по трём разным, непредсказуемым моделям:

| Тип | Пример | Множественное |
|---|---|---|
| **-ão → -ões** (самый частый) | *estação* (станция) | *estações* |
| **-ão → -ãos** | *mão* (рука), *irmão* (брат) | *mãos*, *irmãos* |
| **-ão → -ães** | *pão* (хлеб), *cão* (собака) | *pães*, *cães* |

Нет надёжного правила, какой тип у конкретного слова — это нужно запоминать по мере встречи с каждым словом (как и неправильные глаголы).

## Обычное множественное число

- Гласная → **-s**: *casa → casas*.
- Согласная (кроме -ão, -m, -l, -r, -z) → **-es** или **-s** в зависимости от буквы: *cidade → cidades*, *mulher → mulheres*.
- **-m** → **-ns**: *homem → homens*.
- **-l** → часто **-is**: *fácil → fáceis*.

## Слова урока

| Слово | Множественное | Значение |
|---|---|---|
| a estação, as estações | | станция |
| o pão, os pães | | хлеб |
| o irmão, os irmãos | | брат |
| o homem, os homens | | мужчина |
| fácil, fáceis | | лёгкий |`,
    traps: `- **Три типа -ão нельзя вывести по правилу**: *pães* (хлеб), но *mãos* (руки), но *estações* (станции) — запоминайте каждое слово отдельно.
- **a mão — женский род**, несмотря на -ão: как и в испанском la mano.
- **homem → homens**, не *homes*: -m переходит в -ns во множественном.
- **fácil → fáceis**, не *fácils*: -l переходит в -is.
- **o problema — мужской, несмотря на -a**: то же исключение, что и в испанском.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите тип множественного числа на -ão для: *pão, mão, estação, irmão, cão*.",
        reference: "*pão → pães* (-ães), *mão → mãos* (-ãos), *estação → estações* (-ões), *irmão → irmãos* (-ãos), *cão → cães* (-ães).",
        points: ["pão, cão — тип -ães", "mão, irmão — тип -ãos", "estação — тип -ões, самый частый"],
      },
      {
        kind: "transform",
        prompt: "Поставьте во множественное: *o homem, fácil, a estação, o pão*.",
        reference: "*os homens, fáceis, as estações, os pães.*",
        points: ["homem → homens", "fácil → fáceis", "estação → estações", "pão → pães"],
      },
      {
        kind: "produce",
        prompt: "Напишите словосочетания с неопределённым артиклем: *problema, mão, viagem, dia*.",
        reference: "*um problema, uma mão, uma viagem, um dia.*",
        points: ["um problema, um dia — мужской", "uma mão, uma viagem — женский"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «большая проблема, моя рука, два брата, лёгкий хлеб».",
        reference: "*um problema grande, minha mão, dois irmãos, um pão fácil (de fazer).*",
        points: ["problema grande — мужское согласование", "minha mão — женское согласование", "dois irmãos — множественное -ãos"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и прочитайте: *Tenho dois irmãos e uma mão machucada depois de comprar pães na estação.*",
        reference: "*Tenho dois irmãos e uma mão machucada depois de comprar pães na estação.*",
        points: ["правильное произношение irmãos, mão, pães, estação"],
      },
    ],
    cards: [
      {
        slug: "pt-a1-03-ao-plural-oes",
        cardType: "grammar",
        prompt: "Как образуется множественное число у большинства слов на -ão (например, estação)?",
        shortAnswer: "-ão → -ões: *estação → estações*. Это самый частый из трёх типов.",
        answer: "Другие примеры: *ação → ações*, *informação → informações* — слова, образованные от глаголов на -ar почти всегда идут по этому типу.",
        say: "a estação, as estações. a informação, as informações.",
        tags: ["plural"],
      },
      {
        slug: "pt-a1-03-ao-plural-aos",
        cardType: "grammar",
        prompt: "Как образуется множественное число у «mão» и «irmão»?",
        shortAnswer: "-ão → -ãos: *mão → mãos, irmão → irmãos*. Менее частый тип, его нужно запомнить отдельно.",
        answer: "В эту группу входит не так много слов, но среди них очень частые: mão, irmão, órgão.",
        say: "a mão, as mãos. o irmão, os irmãos.",
        tags: ["plural"],
      },
      {
        slug: "pt-a1-03-ao-plural-aes",
        cardType: "grammar",
        prompt: "Как образуется множественное число у «pão» и «cão»?",
        shortAnswer: "-ão → -ães: *pão → pães, cão → cães*. Третий, самый редкий тип.",
        answer: "Поскольку нет надёжного правила, выбирающего тип для конкретного слова, эти формы просто запоминаются по мере встречи с каждым словом.",
        say: "o pão, os pães. o cão, os cães.",
        tags: ["plural"],
      },
      {
        slug: "pt-a1-03-homem-plural",
        cardType: "grammar",
        prompt: "Как образуется множественное число слова «homem»?",
        shortAnswer: "*homens* — конечное -m переходит в -ns во множественном числе.",
        answer: "Это регулярное правило для всех слов на -m: *jovem → jovens* (молодой человек/люди).",
        say: "o homem, os homens.",
        tags: ["plural"],
      },
      {
        slug: "pt-a1-03-three-plurals-origin",
        cardType: "etymology",
        prompt: "Почему у слов на -ão три разных множественных числа — это случайность?",
        shortAnswer: "Нет: каждый тип восходит к своему латинскому окончанию, которое латынь различала, а народная латынь слила все три в одно -ão.",
        answer: `Три латинских окончания дали в португальском одно и то же -ão, но «разошлись» обратно во множественном числе:

- **-ānus/-ānum** (ед.ч. uже с -ão) → **-ãos**: *mão* < лат. *manum* «рука» (вин.п.), *irmão* < *germanum* «родственник».
- **-iōnem** → **-ões**: *estação* < лат. *statiōnem* «стояние, остановка» (тот же корень, что EN *station*, ES *estación*).
- **-āne/-ōne(m)** → **-ães**: *pão* < *pānem* «хлеб» (вин.п.), *cão* < *canem* «собака» (вин.п., EN *canine*, ES *can*).

Падение интервокального -n- в каждом случае назализовало гласную по-разному, в зависимости от того, какая гласная стояла перед -n- — отсюда и разные формы множественного числа у, казалось бы, одинаково выглядящих слов на -ão.`,
        etymologyBridge: { root: "лат. -ānum / -iōnem / -ānem, -ōnem", en: "station (← statiōnem), canine (← canem)", es_pt: "ES estación/can/mano ↔ PT estação/cão/mão" },
        say: "mão, irmão. estação. pão, cão.",
        tags: ["plural", "etymology"],
      },
      {
        slug: "pt-a1-03-bakery-dialogue",
        cardType: "dialogue",
        prompt: "Как попросить хлеб и спросить цену в булочной?",
        shortAnswer: "*Quero dois pães, por favor. Quanto custa?*",
        answer: `- *Quero dois pães, por favor.* — Хочу два хлеба, пожалуйста.
- *Mais alguma coisa?* — Что-то ещё?
- *Só isso, obrigado/a.* — Только это, спасибо.
- *Quanto custa? / Quanto é?* — Сколько стоит?`,
        say: "Quero dois pães, por favor. Quanto custa?",
        tags: ["survival", "shopping"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A1-04
  {
    moduleId: "PT-A1-04",
    goal: "Спрягать самые частые глаголы в настоящем времени без колебаний.",
    body: `## Три группы правильных глаголов

Как и в испанском, португальские глаголы делятся по окончанию инфинитива: **-ar**, **-er**, **-ir**.

| | falar (-ar) | comer (-er) | partir (-ir) |
|---|---|---|---|
| eu | fal**o** | com**o** | part**o** |
| tu | fal**as** | com**es** | part**es** |
| ele/ela/você | fal**a** | com**e** | part**e** |
| nós | fal**amos** | com**emos** | part**imos** |
| eles/elas/vocês | fal**am** | com**em** | part**em** |

Обратите внимание: третье лицо множественного числа -ar глаголов — **-am** (falam), а не -an, как в испанском (hablan). Это одно из систематических отличий между двумя языками.

## Самые частые неправильные глаголы

| | ser | estar | ter | ir | fazer |
|---|---|---|---|---|---|
| eu | sou | estou | **tenho** | **vou** | **faço** |
| tu/você | é | está | tem | vai | faz |
| ele/ela | é | está | tem | vai | faz |
| nós | somos | estamos | temos | vamos | fazemos |

**ter** — «иметь»: *Tenho trinta anos* — «мне тридцать лет», буквально «имею тридцать лет», как в испанском *tengo*.

**ir** — «идти/ехать»: *Vou ao escritório.* В сочетании *ir + инфинитив* — будущее действие: *Vou trabalhar* («я собираюсь работать»).

**fazer** — «делать»: *Faço exercício* — «я занимаюсь спортом».

## Слова урока

| Слово | Значение |
|---|---|
| falar, falo | говорить, я говорю |
| comer, como | есть, я ем |
| partir, parto | уезжать/отправляться, я уезжаю |
| ter, tenho | иметь, у меня есть |
| ir, vou | идти/ехать, я иду |
| fazer, faço | делать, я делаю |
| trabalhar | работать |`,
    traps: `- **eu tenho, не teno или tenjo**: ter неправильный именно в первом лице.
- **eu vou, не vo**: ir — одно из самых неправильных глаголов, эта форма просто запоминается.
- **eu faço, не faco**: обратите внимание на цедилью (ç) — она меняет звук c перед a/o/u на «с».
- **-am, не -an для eles/elas falam**: систематическая разница с испанским -an, легко перепутать по аналогии.
- **ter + возраст, не ser**: *Tenho trinta anos*, а не *Sou trinta anos*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите спряжение (-ar/-er/-ir) и переведите: *trabalhar, comer, partir, falar*.",
        reference: "*trabalhar* (-ar, работать), *comer* (-er, есть), *partir* (-ir, уезжать), *falar* (-ar, говорить).",
        points: ["trabalhar, falar — первое спряжение", "comer — второе", "partir — третье"],
      },
      {
        kind: "transform",
        prompt: "Исправьте: 1) *Eu teno trinta anos.* 2) *Eu vo ao escritório.* 3) *Eu faco exercício.*",
        reference: "1) *Eu tenho trinta anos.* 2) *Eu vou ao escritório.* 3) *Eu faço exercício.*",
        points: ["tenho", "vou", "faço (с цедильей)"],
      },
      {
        kind: "produce",
        prompt: "Заполните пропуски: *Eu ___ (falar) português. Eu ___ (ter) dois irmãos. Eles ___ (falar) muito rápido.*",
        reference: "*Eu falo português. Eu tenho dois irmãos. Eles falam muito rápido.*",
        points: ["falo", "tenho", "falam (с -am, не -an)"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я говорю по-португальски. У меня есть собака. Я иду на работу. Они говорят очень быстро.»",
        reference: "*Falo português. Tenho um cachorro. Vou ao trabalho. Eles falam muito rápido.*",
        points: ["falo português", "tenho um cachorro", "vou ao trabalho", "eles falam"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и за 20 секунд расскажите о себе, используя falar, ter, trabalhar и fazer.",
        reference: "Например: *Falo português e inglês. Tenho trinta e dois anos. Trabalho como desenvolvedor. Faço exercício todos os dias.*",
        points: ["правильные формы первого лица всех четырёх глаголов"],
      },
    ],
    cards: [
      {
        slug: "pt-a1-04-ar-er-ir",
        cardType: "grammar",
        prompt: "Какие три группы правильных глаголов есть в португальском?",
        shortAnswer: "-ar (falar), -er (comer), -ir (partir) — свой набор окончаний для каждой группы.",
        answer: "Третье лицо множественного числа у -ar глаголов — **-am** (falam), в отличие от испанского -an (hablan) — систематическое отличие, о котором легко забыть по привычке.",
        say: "falo, como, parto. eles falam.",
        tags: ["verbs"],
      },
      {
        slug: "pt-a1-04-ter",
        cardType: "grammar",
        prompt: "Как сказать «мне тридцать лет» по-португальски?",
        shortAnswer: "*Tenho trinta anos* — буквально «имею тридцать лет», через ter, как и в испанском через tener.",
        answer: "Это полная противоположность русской конструкции («мне тридцать») — португальский, как испанский и французский, выражает возраст через «иметь».",
        say: "Tenho trinta anos.",
        tags: ["verbs"],
      },
      {
        slug: "pt-a1-04-fazer-cedilla",
        cardType: "grammar",
        prompt: "Почему в «faço» пишется ç?",
        shortAnswer: "Цедилья (ç) сохраняет звук «с» перед a/o/u, где обычная c звучала бы как «к».",
        answer: "Без цедильи *faco* читалось бы с [k], а не с [s] — это чисто орфографический приём, не меняющий произношение, которое учащийся уже знает из устной речи.",
        say: "Faço exercício todos os dias.",
        tags: ["verbs", "sounds"],
      },
      {
        slug: "pt-a1-04-ir",
        cardType: "grammar",
        prompt: "Проспрягайте «ir» в настоящем времени.",
        shortAnswer: "vou, vais/vai, vamos, vão.",
        answer: "Один из самых неправильных глаголов — форма *vou* не выводится ни из какого правила, её нужно просто запомнить целиком, как испанское voy.",
        say: "Vou ao escritório. Vamos trabalhar.",
        tags: ["verbs"],
      },
      {
        slug: "pt-a1-04-ter-vs-haver",
        cardType: "etymology",
        prompt: "Почему «иметь» по-португальски — ter, а не что-то похожее на английское have?",
        shortAnswer: "*ter* < лат. *tenēre* «держать» (EN *tenant, contain*); исторический глагол «иметь», *haver* < лат. *habēre* (EN *have*), в быту почти вытеснен и остался только во вспомогательных конструкциях.",
        answer: `И в испанском, и в португальском на бытовом уровне победил не прямой потомок *habēre* (ES/PT *haber/haver*, родственный EN *have*, FR *avoir*), а глагол «держать» — *tenēre*, который постепенно взял на себя значение «иметь»: ES *tener*, PT *ter*.

*haver/haber* не исчез: в португальском он остался во вспомогательных формах (*há* «есть, имеется») и в сложных временах старого стиля, а в испанском — как основной вспомогательный глагол (*he hablado*). Это редкий случай, когда два очень близких языка разошлись в том, какое латинское слово выбрать на главную роль.`,
        etymologyBridge: { root: "лат. tenēre «держать» ↔ habēre «иметь»", en: "tenant, contain (← tenēre); have (← habēre)", es_pt: "ES tener / PT ter (оба от tenēre, вытеснили haber/haver)" },
        say: "Tenho um carro. Há um problema.",
        tags: ["verbs", "etymology"],
      },
      {
        slug: "pt-a1-04-smalltalk-dialogue",
        cardType: "dialogue",
        prompt: "Как спросить коллегу о планах на выходные и ответить о своих?",
        shortAnswer: "*O que você vai fazer no fim de semana? Vou trabalhar em casa.*",
        answer: `- *O que você vai fazer no fim de semana?* — Что ты будешь делать на выходных?
- *Vou fazer compras e depois vou descansar.* — Пойду за покупками, а потом отдохну.
- *Tenho que trabalhar um pouco no sábado.* — Мне нужно немного поработать в субботу.
- *E você, tem planos?* — А у тебя есть планы?`,
        say: "O que você vai fazer no fim de semana? Tenho que trabalhar um pouco.",
        tags: ["survival", "smalltalk"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A1-05
  {
    moduleId: "PT-A1-05",
    goal: "Правильно использовать você для неформального обращения и распознавать tu и опущенное подлежащее.",
    body: `## Почему курс выбирает você

Бразильский португальский в быту почти всегда использует **você** для неформального «ты» — в отличие от европейского португальского, где обычная форма — **tu**. Это один из самых заметных отличий между бразильским и европейским вариантами языка.

| Местоимение | Где используется | Форма глагола |
|---|---|---|
| **você** | по всей Бразилии, неформально и полуформально | как ele/ela (третье лицо): *você fala* |
| **tu** | южная Бразилия (разговорно), повсеместно в Португалии | своё спряжение: *tu falas* (Бразилия, где используется) или *tu falas* (Португалия, с иным произношением) |
| **o senhor / a senhora** | формальное обращение | как ele/ela: *o senhor fala* |
| **vocês** | «вы» (мн.ч.), везде в Бразилии | как eles/elas: *vocês falam* |

Этот курс учит **você** (и **vocês** для множественного числа) как основную, самую распространённую в Бразилии форму. Если вы услышите *tu falas*, это нормально для юга Бразилии или для португальца — не ошибка, а региональный вариант.

## Опущенное подлежащее

В разговорном бразильском португальском подлежащее-местоимение часто опускается, если понятно из контекста или из формы глагола — похоже на испанский, но ещё более свободно, поскольку você грамматически не выделяется формой глагола (совпадает с ele/ela):

*Você fala português?* = *Fala português?* (в быстрой, разговорной речи, когда ясно, что обращаются к собеседнику)

## Слова урока

| Слово | Значение |
|---|---|
| você | ты (неформально, Бразилия) |
| vocês | вы (мн.ч., Бразилия) |
| tu | ты (юг Бразилии, Португалия) |
| o senhor, a senhora | Вы (формально, к мужчине/женщине) |`,
    traps: `- **você спрягается как третье лицо, не как «ты» в испанском**: *você fala*, а не *você falas* — это не tú из испанского, хотя переводится так же.
- **tu — не ошибка**: если слышите *tu falas* на юге Бразилии или в Португалии, это региональная норма, не ошибка грамматики.
- **o senhor/a senhora тоже третье лицо**: *o senhor fala*, как você.
- **В Португалии você звучит более формально/отстранённо**, чем в Бразилии, где это обычное нейтральное «ты» — не переносите бразильский регистр на разговор с португальцем напрямую.
- **Опущенное подлежащее — нормально в разговорной речи**, но в письменной/формальной речи лучше его оставлять.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, какая форма использована и типична для какого региона: 1) *Você fala português?* 2) *Tu falas português?* (юг Бразилии) 3) *O senhor fala português?*",
        reference: "1) você — стандартно по всей Бразилии. 2) tu — южная Бразилия/Португалия. 3) o senhor — формальное обращение.",
        points: ["você — основная бразильская норма", "tu — региональный/португальский вариант", "o senhor — формальное обращение, третье лицо"],
      },
      {
        kind: "transform",
        prompt: "Переведите эти фразы в форму você, которую учит курс: 1) *Tu falas muito bem.* (южнобразильский/португальский вариант)",
        reference: "1) *Você fala muito bem.*",
        points: ["tu falas → você fala (форма третьего лица)"],
      },
      {
        kind: "produce",
        prompt: "Напишите, как бы вы спросили коллегу (неформально, você) и начальника (формально, o senhor/a senhora), откуда они.",
        reference: "Коллеге: *Você é de onde?* Начальнику: *O senhor é de onde? / A senhora é de onde?*",
        points: ["você é de onde — неформально", "o senhor/a senhora é de onde — формально"],
      },
      {
        kind: "translate",
        prompt: "Переведите на нейтральный бразильский португальский (você/vocês): «Ты говоришь по-португальски? У вас (мн.ч.) есть время?»",
        reference: "*Você fala português? Vocês têm tempo?*",
        points: ["você fala", "vocês têm"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите: *Você fala português muito bem, e vocês também falam muito bem.*",
        reference: "*Você fala português muito bem, e vocês também falam muito bem.*",
        points: ["правильное произношение você и vocês"],
      },
    ],
    cards: [
      {
        slug: "pt-a1-05-voce-vs-tu",
        cardType: "grammar",
        prompt: "В чём разница между você и tu по использованию?",
        shortAnswer: "você — основная неформальная форма по всей Бразилии. tu — южнобразильский и португальский вариант, со своим спряжением.",
        answer: "Это один из самых заметных диалектных различий внутри португальского языка — выбор между ними зависит от региона, а не от уровня формальности как такового.",
        say: "Você fala português? Tu falas português?",
        tags: ["dialects"],
      },
      {
        slug: "pt-a1-05-voce-conjugation",
        cardType: "grammar",
        prompt: "Какую форму глагола использует você?",
        shortAnswer: "Такую же, как ele/ela (третье лицо): *você fala, você tem, você vai*.",
        answer: "Исторически você происходит от *vossa mercê» («ваша милость»), как испанское usted — грамматически третье лицо, хотя по смыслу «ты/вы».",
        say: "Você fala, você tem, você vai.",
        tags: ["dialects"],
      },
      {
        slug: "pt-a1-05-senhor",
        cardType: "grammar",
        prompt: "Как сказать «Вы» формально к мужчине и к женщине?",
        shortAnswer: "*o senhor* (к мужчине), *a senhora* (к женщине) — оба спрягаются как третье лицо.",
        answer: "Это самый формальный уровень обращения, используемый в основном со старшими или в очень официальных ситуациях.",
        say: "O senhor fala português? A senhora fala português?",
        tags: ["dialects"],
      },
      {
        slug: "pt-a1-05-dropped-subject",
        cardType: "grammar",
        prompt: "Можно ли опустить «você» в разговорной речи?",
        shortAnswer: "Да: *Fala português?* вместо *Você fala português?* — обычно в быстрой, неформальной речи, когда ясно из контекста.",
        answer: "Поскольку você грамматически не отличается от ele/ela по форме глагола, опущенное подлежащее здесь особенно легко — контекст обычно сразу подсказывает, что обращаются к собеседнику.",
        say: "Fala português? Mora aqui?",
        tags: ["dialects"],
      },
      {
        slug: "pt-a1-05-voce-vossa-merce",
        cardType: "etymology",
        prompt: "Почему «tu» спрягается по-своему, а «você» — как ele/ela?",
        shortAnswer: "*tu* — прямой потомок лат. *tū* (то же индоевропейское местоимение, что русское «ты»); *você* выросло из обращения *vossa mercê* «ваша милость» и грамматически осталось формой третьего лица.",
        answer: `*tu* унаследовано напрямую от латинского *tū* без изменения роли — это одно из древнейших слов языка, восходящее к общему индоевропейскому *tū/*tu (отсюда и русское «ты», и EN архаичное *thou*).

*você* — куда более поздняя история: средневековая формула вежливости *vossa mercê* «ваша милость» (как испанское *vuestra merced* → *usted*) со временем стянулась в *vosmecê*, затем в *você*, но сохранила исходную грамматическую структуру — обращение к «милости» третьего лица, а не ко «ты» напрямую. Поэтому *você fala*, а не *você falas*: грамматика помнит, что когда-то это была не «ты», а «она» (milость).`,
        etymologyBridge: { root: "лат. tū; ср.-век. vossa mercê «ваша милость»", ru: "ты (от того же и.-е. *tu)", es_pt: "ES usted ← vuestra merced (та же модель, что você)" },
        say: "tu falas. você fala.",
        tags: ["dialects", "etymology"],
      },
      {
        slug: "pt-a1-05-formal-dialogue",
        cardType: "dialogue",
        prompt: "Как вежливо обратиться к незнакомому пожилому человеку на улице?",
        shortAnswer: "*Com licença, o senhor sabe onde fica a estação?*",
        answer: `- *Com licença...* — Простите... (чтобы привлечь внимание)
- *O senhor sabe onde fica a estação?* — Вы не подскажете, где находится станция? (к мужчине)
- *A senhora poderia me ajudar?* — Не могли бы вы мне помочь? (к женщине)
- *Muito obrigado/a!* — Большое спасибо!`,
        say: "Com licença, o senhor sabe onde fica a estação?",
        tags: ["survival", "politeness"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-A1-06
  {
    moduleId: "PT-A1-06",
    goal: "Задавать и отвечать на базовые вопросы и правильно использовать отрицание.",
    body: `## Вопросительные слова

Как и в испанском, португальский не требует вспомогательного глагола вроде английского «do» для вопроса — порядок слов часто не меняется, вопрос показывается интонацией (письменно — вопросительным знаком, но только в конце, в отличие от испанского ¿ ?).

| Слово | Значение | Пример |
|---|---|---|
| **o quê / quê** | что | *O que você faz?* |
| **como** | как | *Como você está?* |
| **onde** | где | *Onde você mora?* |
| **quando** | когда | *Quando você trabalha?* |
| **por quê / por que** | почему | *Por que você não vem?* |
| **quem** | кто | *Quem é você?* |
| **quanto/a** | сколько | *Quanto custa?* |

В отличие от испанского, португальский использует только закрывающий знак вопроса (**?**), без открывающего (¿).

## Четыре формы «почему»: частая путаница даже у носителей

- **por que** (вопрос, раздельно): *Por que você não vem?* — «почему ты не идёшь?»
- **porque** (ответ, слитно): *Porque estou ocupado.* — «потому что я занят.»
- **por quê** (в конце предложения или самостоятельно, с ударением): *Você não vem. Por quê?*
- **porquê** (существительное «причина», слитно, с ударением): *Não entendo o porquê disso.*

## Отрицание

Отрицание строится просто: **não** перед глаголом. *Não falo francês.* — «Я не говорю по-французски.»

Как и в испанском, допускается **двойное отрицание** для «никогда», «никто», «ничего»:
*Não tenho nada.* — «У меня ничего нет.»
*Não vem ninguém.* — «Никто не приходит.»
*Nunca falo sobre isso.* / *Não falo nunca sobre isso.* — оба варианта верны.

## Слова урока

| Слово | Значение |
|---|---|
| o que, como, onde, quando | что, как, где, когда |
| por que, quem, quanto | почему, кто, сколько |
| não | не |
| nada, ninguém, nunca | ничего, никто, никогда |`,
    traps: `- **Только закрывающий вопросительный знак**: *Você fala português?* — без ¿ в начале, в отличие от испанского.
- **Четыре формы «почему» легко спутать**: *por que* (вопрос) ≠ *porque* (ответ) ≠ *por quê* (в конце фразы) ≠ *porquê* (существительное).
- **Двойное отрицание — нормально, не ошибка**: *Não tenho nada* — стандартная конструкция.
- **o que vs. que**: в прямом вопросе чаще используется *o que* (*O que você faz?*), хотя краткое *que* тоже встречается.
- **Португальский не нуждается в do/does**: порядок слов часто не меняется для вопроса, только интонация/знак.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите вопросительное слово и его значение: *Onde você mora? Quando você trabalha? Por que você não vem? Quanto custa?*",
        reference: "*onde* — где; *quando* — когда; *por que* — почему; *quanto* — сколько.",
        points: ["onde = где", "quando = когда", "por que = почему", "quanto = сколько"],
      },
      {
        kind: "transform",
        prompt: "Выберите правильную форму «почему»: 1) ___ você não vem? (вопрос) 2) ___ estou ocupado. (ответ) 3) Você não vem. ___? (в конце фразы)",
        reference: "1) *Por que você não vem?* 2) *Porque estou ocupado.* 3) *Por quê?*",
        points: ["por que — вопрос, раздельно", "porque — ответ, слитно", "por quê — в конце фразы, с ударением"],
      },
      {
        kind: "produce",
        prompt: "Составьте четыре вопроса о коллеге, используя o que, onde, quando и por que.",
        reference: "Например: *O que você faz no trabalho? Onde você mora? Quando você começa a trabalhar? Por que você trabalha nessa empresa?*",
        points: ["правильные вопросительные слова", "только закрывающий знак вопроса"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Что ты делаешь? Где ты живёшь? У меня ничего нет. Я никогда не говорю об этом.»",
        reference: "*O que você faz? Onde você mora? Não tenho nada. Nunca falo sobre isso. (или: Não falo nunca sobre isso.)*",
        points: ["o que você faz", "onde você mora", "não tenho nada", "nunca falo / não falo nunca"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и задайте вслух три вопроса о собеседнике: с o que, onde и quando.",
        reference: "Например: *O que você faz nos fins de semana? Onde você trabalha? Quando começam suas férias?*",
        points: ["правильная интонация вопроса", "вопросительные слова произнесены верно"],
      },
    ],
    cards: [
      {
        slug: "pt-a1-06-question-mark",
        cardType: "grammar",
        prompt: "Нужен ли открывающий вопросительный знак в португальском, как в испанском ¿?",
        shortAnswer: "Нет — португальский использует только закрывающий знак: *Você fala português?*",
        answer: "Это отличает португальскую орфографию от испанской, хотя оба языка близки грамматически — вопрос отмечается только в конце, интонация должна быть слышна сама.",
        say: "Onde você mora? Como você está?",
        tags: ["questions"],
      },
      {
        slug: "pt-a1-06-four-porques",
        cardType: "false-friend",
        prompt: "Чем различаются por que, porque, por quê и porquê?",
        shortAnswer: "*por que* — вопрос. *porque* — ответ («потому что»). *por quê* — в конце фразы. *porquê* — существительное «причина».",
        answer: "Эту путаницу допускают даже носители языка — все четыре формы звучат похоже, но пишутся и используются по-разному.",
        say: "Por que você não vem? Porque estou ocupado. Por quê? Não entendo o porquê disso.",
        tags: ["questions", "false-friend"],
      },
      {
        slug: "pt-a1-06-double-negative",
        cardType: "grammar",
        prompt: "Является ли «Não tenho nada» двойным отрицанием, и это ошибка?",
        shortAnswer: "Это двойное отрицание, но не ошибка — в португальском, как в испанском, это стандартная обязательная конструкция.",
        answer: "*Não tenho nada* буквально «не имею ничего» — обе отрицательные частицы нужны вместе для правильного предложения.",
        say: "Não tenho nada. Não vem ninguém.",
        tags: ["negation"],
      },
      {
        slug: "pt-a1-06-no-auxiliary",
        cardType: "grammar",
        prompt: "Нужен ли в португальском вспомогательный глагол вроде английского «do» для вопроса?",
        shortAnswer: "Нет — вопрос показывается интонацией и знаком вопроса в конце, порядок слов часто не меняется.",
        answer: "*Você fala português?* работает без перестройки структуры, в отличие от английского *Do you speak Portuguese?*",
        say: "Você fala português? Fala português?",
        tags: ["questions"],
      },
      {
        slug: "pt-a1-06-porque-origin",
        cardType: "etymology",
        prompt: "Откуда взялись четыре формы «почему/потому что» — por que, porque, por quê, porquê?",
        shortAnswer: "Все четыре — из лат. *pro quid* «для чего», сросшегося по-разному: предлог *por* (< *pro*) + вопросительное *que/quê* (< *quid*), которое в одном случае осталось отдельным словом, в другом — стало существительным.",
        answer: `Латинское *quid* «что» (вопросительное местоимение) и предлог *pro* «для, ради» (→ *por*) объединились в романских языках для образования «почему»: ES *por qué* / *porque*, FR *pourquoi* (*pour* + *quoi*), EN структурно похоже «wherefore» (*where* + *for*).

В португальском написание разошлось на четыре формы по синтаксической роли — раздельно в вопросе (*por que*), слитно в ответе (*porque*), с ударением в конце фразы (*por quê*) и как существительное «причина» (*porquê*, с артиклем: *o porquê*) — но корень везде один и тот же.`,
        etymologyBridge: { root: "лат. pro quid «для чего»", en: "wherefore (структурная параллель: where+for)", es_pt: "ES por qué/porque ↔ PT por que/porque (то же слияние)" },
        say: "por que, porque, por quê, o porquê.",
        tags: ["questions", "etymology"],
      },
      {
        slug: "pt-a1-06-clarify-dialogue",
        cardType: "dialogue",
        prompt: "Как попросить собеседника повторить или говорить медленнее?",
        shortAnswer: "*Desculpa, não entendi. Você pode repetir, por favor? Mais devagar, por favor.*",
        answer: `- *Desculpa, não entendi.* — Извините, я не понял(а).
- *Você pode repetir, por favor?* — Можете повторить, пожалуйста?
- *Mais devagar, por favor.* — Помедленнее, пожалуйста.
- *Como se diz isso em português?* — Как это сказать по-португальски?`,
        say: "Desculpa, não entendi. Você pode repetir, por favor? Mais devagar.",
        tags: ["survival", "exam"],
      },
    ],
  },
];
