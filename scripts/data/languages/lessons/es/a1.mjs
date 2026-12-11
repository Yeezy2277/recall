// ES A1 lessons (quick review), in syllabus order. Format and rules: CLAUDE.md,
// "Writing a lesson". Explanations in Russian through B1, examples in Spanish.
// This track assumes the learner already speaks conversational A2-B1 Spanish;
// A1 is a fast formal pass, not a from-zero start, so pacing is brisker than FR/DE A1.

export const a1 = [
  // ------------------------------------------------------------------ ES-A1-01
  {
    moduleId: "ES-A1-01",
    goal: "Прочитать слово вслух и понять, куда падает ударение.",
    body: `## Ударение: самое предсказуемое правило испанского

В испанском ударение почти всегда можно вычислить по написанию — в отличие от французского или английского, где это приходится запоминать для каждого слова.

**Правило по умолчанию (без знака ударения):**
- Слово кончается на гласную, **n** или **s** → ударение на **предпоследнем** слоге (**llana/grave**): *ca-SA*, *ha-BLAN*, *li-BROS*.
- Слово кончается на любую другую согласную → ударение на **последнем** слоге (**aguda**): *ha-BLAR*, *ciu-DAD*, *re-LOJ*.

Если слово не подчиняется этому правилу, над гласной ставится **tilde** (´) — и тогда она прямо показывает, где ударение: *ca-FÉ*, *fá-cil*, *rá-pi-do*. Слова с ударением на третьем слоге от конца (**esdrújula**) *всегда* пишутся с tilde: *MÚ-si-ca*, *TE-lé-fo-no*.

## Seseo и yeísmo: латиноамериканская норма

В большинстве Латинской Америки (и на Канарах, и в южной Испании) **c** (перед e/i) и **z** звучат как русское «с» — это называется **seseo**: *cielo* [sielo], *zapato* [sapato]. В центральной и северной Испании их произносят как английское th в *think* — это так называемое **distinción**. Этот курс использует латиноамериканскую норму (seseo) как основную.

**Yeísmo** — **ll** и **y** звучат одинаково, примерно как русское «й» перед гласной (в некоторых странах ближе к «ж»): *llamar* [йамар], *yo* [йо]. В Аргентине и Уругвае это может звучать ближе к русскому «ш»/«ж» — это услышите позже как диалектную особенность, не как основную норму.

## Звуки, которых нет в русском (или звучат иначе)

- **ñ** = мягкое «нь»: *año* [аньо] (год), не «ано». Буква произошла от сокращения двойного *nn* в средневековой орфографии — тильда — это бывшая маленькая «n» над строкой.
- **rr** и **r** в начале слова — раскатистый, вибрирующий звук: *perro* (собака) ≠ *pero* (но) — единственная разница между словами — долгота вибрации r.
- **j** и **g** (перед e/i) — похоже на русское «х», но глубже, из горла: *jugar* [хугар], *gente* [хенте].
- **v** и **b** звучат почти одинаково, ближе к русскому «б»: *vino* и *bino* звучали бы одинаково.

## Слова урока

| Слово | Произношение | Значение |
|---|---|---|
| hola | [ола] | привет |
| gracias | [грасиас] | спасибо |
| sí / no | [си] / [но] | да / нет |
| año | [аньо] | год |
| perro / pero | [перро] / [перо] | собака / но |
| café | [кафэ́] | кофе |
| rápido | [ра́пидо] | быстрый |
| jugar | [хугар] | играть |
| gente | [хе́нте] | люди |`,
    traps: `- **r vs. rr**: *pero* (но) и *perro* (собака) — это совершенно разные слова, различающиеся только длиной вибрации r. Не экономьте на раскате rr.
- **Слова без tilde читаются по правилу, а не как в русском**: *hablan* (они говорят) — ударение на предпоследнем слоге автоматически, tilde не нужен.
- **ñ ≠ n**: *año* (год) и *ano* (анус) — разные слова; не путайте с обычной n.
- **distinción vs. seseo**: если услышите z/c как «th», это пиренейская норма — не ошибка собеседника, а другой диалект; этот курс учит seseo.
- **v читается как b**: не произносите v губно-зубным способом, как в английском или русском.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, на какой слог падает ударение, и почему: *hablan, ciudad, café, música, rápido*.",
        reference: "*HA-blan* (кончается на n → предпоследний слог, без tilde); *ciu-DAD* (кончается на d → последний слог, без tilde); *ca-FÉ* (tilde показывает ударение); *MÚ-si-ca* (esdrújula, третий слог от конца, tilde обязателен); *RÁ-pi-do* (esdrújula, tilde обязателен).",
        points: ["слово на n/s/гласную без tilde — ударение на предпоследнем слоге", "слово на другую согласную без tilde — ударение на последнем", "tilde прямо показывает ударение, когда правило не действует"],
      },
      {
        kind: "transform",
        prompt: "Произнесите правильно пары, где единственное различие — долгота r: *pero/perro, para/parra, caro/carro*. Опишите словами разницу.",
        reference: "*pero* [одиночное r] / *perro* [раскатистое rr]; *para* / *parra*; *caro* / *carro* — во всех парах разница только в долготе и вибрации r.",
        points: ["одиночное r — слабый, недолгий звук", "rr — долгая вибрация"],
      },
      {
        kind: "produce",
        prompt: "Разделите слова на группы по правилу ударения (llana без tilde / aguda без tilde / требует tilde): *reloj, hablar, libros, fácil, casa, ciudad*.",
        reference: "Llana без tilde (гласная/n/s, предпоследний слог): *libros, casa*. Aguda без tilde (другая согласная, последний слог): *reloj, hablar, ciudad*. Требует tilde: *fácil* (кончается на l, но ударение на предпоследнем — нарушает правило для aguda).",
        points: ["libros, casa — llana без tilde", "reloj, hablar, ciudad — aguda без tilde", "fácil — нарушает правило, нужен tilde"],
      },
      {
        kind: "translate",
        prompt: "Переведите на испанский (слова урока): «привет, спасибо, да, кофе, быстрый, люди».",
        reference: "*hola, gracias, sí, café, rápido, gente.*",
        points: ["hola", "gracias", "sí", "café", "rápido", "gente"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и прочитайте вслух, следя за rr и ñ: *El perro de mi año favorito juega rápido con la gente.*",
        reference: "*El perro de mi año favorito juega rápido con la gente.* [эль пэрро дэ ми аньо фаворито хуэга ра́пидо кон ла хенте]",
        points: ["раскатистое rr в perro", "мягкое ñ в año", "глубокое j/g в juega и gente"],
      },
    ],
    cards: [
      {
        slug: "es-a1-01-stress-rule",
        cardType: "pronunciation",
        prompt: "Как определить ударение в испанском слове без tilde?",
        shortAnswer: "Кончается на гласную/n/s → ударение на предпоследнем слоге. Кончается на другую согласную → на последнем.",
        answer: "Это самое предсказуемое правило во всех романских языках курса: *hablan* [HA-blan], *ciudad* [ciu-DAD]. Если слово нарушает это правило, над гласной ставится tilde, который и показывает истинное ударение.",
        say: "hablan, ciudad, café, música.",
        tags: ["sounds"],
      },
      {
        slug: "es-a1-01-rr-vs-r",
        cardType: "pronunciation",
        prompt: "Чем отличаются «pero» и «perro»?",
        shortAnswer: "*pero* — одиночное, слабое r. *perro* — долгое, раскатистое rr. Это две разные фонемы, не вариант произношения.",
        answer: "Разница в долготе вибрации кончика языка меняет значение слова целиком: «но» против «собака». Экономия на rr — одна из самых заметных ошибок русскоязычного произношения.",
        phoneticsHint: "Кончик языка у альвеол, несколько быстрых касаний подряд для rr.",
        say: "pero, perro. para, parra.",
        tags: ["sounds"],
      },
      {
        slug: "es-a1-01-seseo",
        cardType: "pronunciation",
        prompt: "Что такое seseo, и почему этот курс учит именно его?",
        shortAnswer: "Произношение c (перед e/i) и z как русское «с» — норма почти всей Латинской Америки, в отличие от пиренейского «th».",
        answer: "В центральной Испании *cielo* и *zapato* произносят с межзубным «th»-звуком (distinción); в Латинской Америке и на Канарах — как «с» (seseo). Курс ориентирован на нейтральный латиноамериканский вариант, поэтому использует seseo.",
        say: "cielo, zapato, cinco.",
        tags: ["sounds", "dialects"],
      },
      {
        slug: "es-a1-01-enye",
        cardType: "pronunciation",
        prompt: "Чем «año» отличается от «ano»?",
        shortAnswer: "**ñ** — мягкое «нь» (год); **n** — обычная твёрдая «н» (анус). Это разные буквы, не орфографический вариант.",
        answer: "Тильда над ñ — это исторически уменьшенная вторая n, слившаяся со старым написанием *nn*. Путаница ñ/n — частая и заметная ошибка.",
        say: "año, señor, mañana.",
        tags: ["sounds"],
      },
      {
        slug: "es-a1-01-j-g",
        cardType: "pronunciation",
        prompt: "Как звучат «j» и «g» (перед e/i) в испанском?",
        shortAnswer: "Глубокий горловой звук, похожий на русское «х», но дальше в горле — не как английское j.",
        answer: "*jugar* [хугар], *gente* [хенте] — этот звук один из самых узнаваемых в испанском и не имеет прямого аналога в английском или французском, которые учащийся может знать лучше.",
        say: "jugar, gente, jamón.",
        tags: ["sounds"],
      },
    ],
  },
  // ------------------------------------------------------------------ ES-A1-02
  {
    moduleId: "ES-A1-02",
    goal: "Правильно выбрать ser или estar в базовых фразах.",
    body: `## Два «быть», которых нет в русском

Русский обходится без глагола «быть» в настоящем времени («я инженер», «он дома»). Испанский обязательно выбирает между двумя глаголами, и выбор несёт смысл — это не стилистический вариант, а разные категории.

**ser** — постоянные, определяющие характеристики: кто ты есть, что это такое.
**estar** — временное состояние, место, результат изменения: как ты сейчас, где находишься.

| | ser | estar |
|---|---|---|
| yo | **soy** | **estoy** |
| tú | **eres** | **estás** |
| él, ella, usted | **es** | **está** |
| nosotros | **somos** | **estamos** |
| vosotros | **sois** | **estáis** |
| ellos, ellas, ustedes | **son** | **están** |

**ser** используется для: профессии (*Soy ingeniero*), национальности (*Soy ruso*), характера (*Es inteligente*), происхождения/материала (*Es de España*, *Es de madera*), времени (*Son las tres*).

**estar** используется для: местоположения (*Estoy en casa*), временного состояния (*Estoy cansado* — я устал *сейчас*), результата (*La puerta está abierta*), прогрессивного времени (*Estoy trabajando*).

## Прилагательные, которые меняют смысл

Несколько прилагательных означают разное в зависимости от глагола — это лучший способ почувствовать разницу:

| Прилагательное | con ser | con estar |
|---|---|---|
| listo/a | умный | готовый |
| aburrido/a | скучный (по природе) | испытывающий скуку сейчас |
| malo/a | плохой (по характеру) | больной (временно) |

*Es listo* — он умный (постоянное качество). *Está listo* — он готов (прямо сейчас).
*La película es aburrida* — фильм скучный (сам по себе). *Estoy aburrido* — мне скучно (сейчас).

## Слова урока

| Слово | Значение |
|---|---|
| soy, eres, es | я (есть), ты (есть), он/она (есть) — ser |
| estoy, estás, está | я (нахожусь/являюсь), ты, он/она — estar |
| cansado/a | усталый |
| listo/a | умный / готовый (смотря по глаголу) |
| de España, de México | из Испании, из Мексики |
| en casa | дома |`,
    traps: `- **estar вместо ser для профессии**: *Soy ingeniero*, а не *Estoy ingeniero* — профессия это ser.
- **ser вместо estar для местоположения**: *Estoy en casa*, а не *Soy en casa*.
- **listo меняет смысл**: *es listo* (умный) ≠ *está listo* (готов) — следите за глаголом, не только за прилагательным.
- **Время всегда с ser**: *Son las tres*, а не *Están las tres*.
- **Временное самочувствие — всегда estar**: *Estoy cansado*, а не *Soy cansado*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, почему выбран ser или estar: 1) *Soy de Rusia.* 2) *Estoy en la oficina.* 3) *Es inteligente.* 4) *Está cansada.*",
        reference: "1) ser — происхождение, постоянно. 2) estar — местоположение. 3) ser — характер, постоянное качество. 4) estar — временное состояние сейчас.",
        points: ["ser для происхождения и характера", "estar для места и временного состояния"],
      },
      {
        kind: "transform",
        prompt: "Исправьте ошибки: 1) *Estoy ingeniero.* 2) *Soy en casa.* 3) *Soy cansado.* 4) *Están las tres.*",
        reference: "1) *Soy ingeniero.* 2) *Estoy en casa.* 3) *Estoy cansado.* 4) *Son las tres.*",
        points: ["профессия — ser", "местоположение — estar", "временное самочувствие — estar", "время — ser"],
      },
      {
        kind: "produce",
        prompt: "Напишите четыре предложения о себе: профессия (ser), местоположение сейчас (estar), черта характера (ser), временное состояние (estar).",
        reference: "Например: *Soy desarrollador. Estoy en la oficina. Soy puntual. Estoy un poco cansado hoy.*",
        points: ["ser для профессии и характера", "estar для места и временного состояния"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я инженер. Я дома. Он умный. Она готова. Сейчас три часа.»",
        reference: "*Soy ingeniero. Estoy en casa. Es inteligente. Está lista. Son las tres.*",
        points: ["soy ingeniero", "estoy en casa", "es inteligente", "está lista", "son las tres"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и за 20–30 секунд расскажите о себе четырьмя фразами: кто вы (ser), где вы сейчас (estar), какой у вас характер (ser), как вы себя чувствуете сейчас (estar).",
        reference: "Например: *Soy ingeniero. Estoy en casa ahora. Soy bastante curioso. Estoy un poco cansado.*",
        points: ["правильный выбор ser/estar в каждой фразе"],
      },
    ],
    cards: [
      {
        slug: "es-a1-02-ser-estar-basic",
        cardType: "grammar",
        prompt: "Когда используется ser, а когда estar?",
        shortAnswer: "ser — постоянные характеристики (кто/что это); estar — временное состояние, место, результат.",
        answer: "В русском нет аналога этому разделению, поскольку настоящее время глагола «быть» вообще не произносится. В испанском выбор между ser/estar обязателен и несёт смысл сам по себе.",
        say: "Soy ingeniero. Estoy en casa.",
        tags: ["ser-estar"],
      },
      {
        slug: "es-a1-02-listo",
        cardType: "false-friend",
        prompt: "Почему «es listo» и «está listo» означают разное?",
        shortAnswer: "*es listo* — умный (черта характера). *está listo* — готов (временное состояние прямо сейчас).",
        answer: "Несколько прилагательных (listo, aburrido, malo) полностью меняют значение в зависимости от глагола — лучший способ почувствовать разницу ser/estar не через правило, а через конкретные примеры.",
        say: "Es muy listo. ¿Estás listo para salir?",
        tags: ["ser-estar", "false-friend"],
      },
      {
        slug: "es-a1-02-profession-no-article",
        cardType: "grammar",
        prompt: "Нужен ли артикль перед профессией после ser?",
        shortAnswer: "Нет: *Soy ingeniero*, а не *Soy un ingeniero* (артикль появляется только с дополнительным описанием: *Soy un ingeniero bueno*).",
        answer: "Это похоже на французское *Je suis ingénieur* — без артикля, в отличие от английского *I am an engineer*.",
        say: "Soy ingeniero. Soy profesor.",
        tags: ["ser-estar"],
      },
      {
        slug: "es-a1-02-time-ser",
        cardType: "grammar",
        prompt: "Какой глагол используется для времени: «Son las tres»?",
        shortAnswer: "Всегда ser, независимо от количества часов: *Es la una* (час), *Son las tres* (три часа).",
        answer: "Единственное число (la una) с ser *es*, множественное — с *son* — это одно из немногих правил, где число меняет форму ser внутри одной и той же конструкции времени.",
        say: "Son las tres de la tarde.",
        tags: ["ser-estar"],
      },
      {
        slug: "es-a1-02-conjugation",
        cardType: "grammar",
        prompt: "Проспрягайте «ser» и «estar» в настоящем времени.",
        shortAnswer: "ser: soy, eres, es, somos, sois, son. estar: estoy, estás, está, estamos, estáis, están.",
        answer: "Оба глагола сильно неправильные — их нужно просто запомнить целиком, без логики из правильных глаголов на -ar.",
        say: "Soy, eres, es, somos, sois, son. Estoy, estás, está, estamos, estáis, están.",
        tags: ["ser-estar"],
      },
    ],
  },
  // ------------------------------------------------------------------ ES-A1-03
  {
    moduleId: "ES-A1-03",
    goal: "Использовать правильный артикль и множественное число с частыми существительными, включая исключения.",
    body: `## Род: не всегда предсказуем

Каждое испанское существительное — мужского или женского рода. Общее правило: слова на **-o** обычно мужские, на **-a** — женские. Но есть заметные исключения, которые нужно просто запомнить:

| Слово | Род | Почему заметно |
|---|---|---|
| **el problema** | мужской | кончается на -a, но мужской — греческое происхождение (-ma) |
| **el día** | мужской | кончается на -a, но мужской |
| **la mano** | женский | кончается на -o, но женский |
| **la foto, la moto** | женский | сокращения от *fotografía, motocicleta* — род исходного слова |

## Артикли

| | мужской | женский |
|---|---|---|
| определённый | **el** | **la** |
| неопределённый | **un** | **una** |
| определ. мн.ч. | **los** | **las** |
| неопредел. мн.ч. | **unos** | **unas** |

## Множественное число

- Слово на гласную → добавляем **-s**: *casa → casas*, *libro → libros*.
- Слово на согласную → добавляем **-es**: *ciudad → ciudades*, *reloj → relojes*.
- Слово на **-z** → z меняется на **c** перед **-es**: *lápiz → lápices*, *luz → luces*.
- Слово на безударную **-s** во множественном не меняется: *el lunes → los lunes* (понедельник/понедельники).

## Слова урока

| Слово | Род | Значение |
|---|---|---|
| el problema | м. | проблема |
| el día | м. | день |
| la mano | ж. | рука (кисть) |
| la foto | ж. | фото |
| la ciudad | ж. | город |
| el lápiz, los lápices | м. | карандаш, карандаши |
| la luz, las luces | ж. | свет, огни |`,
    traps: `- **el problema — не женский**: несмотря на -a, это мужской род: *el problema*, *un problema grande*.
- **la mano — не мужской**: несмотря на -o, это женский род: *la mano*, *una mano*.
- **lápiz → lápices, не lápizes**: перед -es z меняется на c.
- **el lunes → los lunes**: слова на безударную -s не меняют форму во множественном, меняется только артикль.
- **Род нужно запоминать с артиклем**, а не выводить из окончания каждый раз — окончание лишь подсказка, не правило без исключений.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите род: *el problema, la mano, la ciudad, el día, la foto, el libro*.",
        reference: "Мужской: *el problema, el día, el libro*. Женский: *la mano, la ciudad, la foto*.",
        points: ["problema и día — мужской, несмотря на -a", "mano и foto — женский, несмотря на -o"],
      },
      {
        kind: "transform",
        prompt: "Поставьте во множественное число: *el lápiz, la ciudad, el problema, el lunes, la luz*.",
        reference: "*los lápices, las ciudades, los problemas, los lunes (без изменения), las luces*.",
        points: ["lápiz → lápices (z→c)", "lunes не меняется", "luz → luces"],
      },
      {
        kind: "produce",
        prompt: "Напишите четыре словосочетания «неопределённый артикль + существительное» на слова этого урока: problema, mano, ciudad, día.",
        reference: "*un problema, una mano, una ciudad, un día.*",
        points: ["un problema, un día — мужской", "una mano, una ciudad — женский"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «большая проблема, моя рука, этот город, хороший день, новая фотография».",
        reference: "*un problema grande, mi mano, esta ciudad, un buen día, una foto nueva.*",
        points: ["problema grande — мужское согласование", "mi mano, esta ciudad — женское согласование"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и прочитайте: *Tengo un problema: mi mano está cansada después de un día largo en la ciudad.*",
        reference: "*Tengo un problema: mi mano está cansada después de un día largo en la ciudad.*",
        points: ["правильные артикли при произнесении problema, mano, día, ciudad"],
      },
    ],
    cards: [
      {
        slug: "es-a1-03-problema",
        cardType: "grammar",
        prompt: "Почему «el problema» — мужского рода, хотя кончается на -a?",
        shortAnswer: "Слова греческого происхождения на -ma (problema, tema, sistema, programa) мужского рода в испанском, несмотря на окончание -a.",
        answer: "Это целая группа заимствований из греческого через латынь, сохранившая исходный средний/мужской род вместо того, чтобы подчиниться испанскому правилу «-a = женский».",
        say: "el problema, el tema, el sistema, el programa.",
        tags: ["gender"],
      },
      {
        slug: "es-a1-03-mano",
        cardType: "grammar",
        prompt: "Почему «la mano» — женского рода, хотя кончается на -o?",
        shortAnswer: "*mano* — исключение, сохранившее женский род от латинского *manus* (женский род в латыни), несмотря на окончание -o.",
        answer: "Похожие исключения: *la foto* и *la moto* — сокращения от *fotografía* и *motocicleta*, сохраняющие род полного слова, а не своего нового окончания.",
        say: "la mano, la foto, la moto.",
        tags: ["gender"],
      },
      {
        slug: "es-a1-03-lapiz-plural",
        cardType: "grammar",
        prompt: "Как образуется множественное число слова «lápiz»?",
        shortAnswer: "*lápices* — z меняется на c перед -es.",
        answer: "Это орфографическое правило испанского: z перед e/i традиционно меняется на c (связано с seseo/distinción в произношении z).",
        say: "el lápiz, los lápices.",
        tags: ["plural"],
      },
      {
        slug: "es-a1-03-lunes",
        cardType: "grammar",
        prompt: "Как звучит множественное число слова «el lunes» (понедельник)?",
        shortAnswer: "*los lunes* — слово не меняется, меняется только артикль, потому что оно уже кончается на безударную -s.",
        answer: "Это касается всех дней недели кроме субботы и воскресенья (*sábado, domingo*), которые меняются обычным способом (+s).",
        say: "el lunes, los lunes.",
        tags: ["plural"],
      },
    ],
  },
  // ------------------------------------------------------------------ ES-A1-04
  {
    moduleId: "ES-A1-04",
    goal: "Спрягать самые частые глаголы в настоящем времени без колебаний.",
    body: `## Три группы правильных глаголов

Испанские глаголы делятся на три спряжения по окончанию инфинитива: **-ar**, **-er**, **-ir**. Окончания настоящего времени предсказуемы в пределах группы.

| | hablar (-ar) | comer (-er) | vivir (-ir) |
|---|---|---|---|
| yo | habl**o** | com**o** | viv**o** |
| tú | habl**as** | com**es** | viv**es** |
| él/ella | habl**a** | com**e** | viv**e** |
| nosotros | habl**amos** | com**emos** | viv**imos** |
| vosotros | habl**áis** | com**éis** | viv**ís** |
| ellos | habl**an** | com**en** | viv**en** |

## Самые частые неправильные глаголы

Эти пять глаголов неправильные в первом лице (и часто в других формах) и встречаются постоянно — их нужно просто выучить наизусть:

| | ser | estar | tener | ir | hacer |
|---|---|---|---|---|---|
| yo | soy | estoy | **tengo** | **voy** | **hago** |
| tú | eres | estás | tienes | vas | haces |
| él/ella | es | está | tiene | va | hace |
| nosotros | somos | estamos | tenemos | vamos | hacemos |

*tener* — «иметь» (похоже на английское to have по смыслу, но по форме ближе к латинскому *tenere*, «держать»): *Tengo treinta años* — «мне тридцать лет», буквально «я имею тридцать лет» (как во французском).

*ir* — «идти/ехать»: *Voy a la oficina.* В сочетании *ir a + инфинитив* означает будущее: *Voy a trabajar* — «я собираюсь работать» (изучим подробнее в A2).

*hacer* — «делать»: *Hago ejercicio* — «я занимаюсь спортом» (буквально «делаю упражнение»).

## Слова урока

| Слово | Значение |
|---|---|
| hablar, hablo | говорить, я говорю |
| comer, como | есть (кушать), я ем |
| vivir, vivo | жить, я живу |
| tener, tengo | иметь, у меня есть |
| ir, voy | идти/ехать, я иду |
| hacer, hago | делать, я делаю |
| trabajar | работать |`,
    traps: `- **yo tengo, а не yo teno или yo tiengo**: tener неправильный именно в первом лице — *tengo*, а не ожидаемая по шаблону форма.
- **voy, а не yo vo**: ir — одно из самых неправильных глаголов, форму нужно просто запомнить.
- **окончания -ar/-er/-ir не путать между группами**: *vivo* (vivir), а не *vivio* или *vive* для первого лица.
- **hacer в первом лице — hago, а не haco**: ещё одна форма, которую нужно запомнить отдельно.
- **tener + возраст**, не ser: *Tengo treinta años*, а не *Soy treinta años*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите спряжение (-ar/-er/-ir) и переведите: *trabajar, comer, vivir, hablar*.",
        reference: "*trabajar* (-ar, работать), *comer* (-er, есть), *vivir* (-ir, жить), *hablar* (-ar, говорить).",
        points: ["trabajar, hablar — первое спряжение", "comer — второе", "vivir — третье"],
      },
      {
        kind: "transform",
        prompt: "Исправьте: 1) *Yo teno treinta años.* 2) *Yo vo a la oficina.* 3) *Yo haco ejercicio.*",
        reference: "1) *Yo tengo treinta años.* 2) *Yo voy a la oficina.* 3) *Yo hago ejercicio.*",
        points: ["tengo", "voy", "hago"],
      },
      {
        kind: "produce",
        prompt: "Заполните пропуски: *Yo ___ (vivir) en Madrid. Yo ___ (tener) dos hermanos. Yo ___ (trabajar) todos los días.*",
        reference: "*Yo vivo en Madrid. Yo tengo dos hermanos. Yo trabajo todos los días.*",
        points: ["vivo", "tengo", "trabajo"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я живу в Мадриде. У меня есть собака. Я иду на работу. Я говорю по-испански.»",
        reference: "*Vivo en Madrid. Tengo un perro. Voy al trabajo. Hablo español.*",
        points: ["vivo", "tengo un perro", "voy al trabajo", "hablo español"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и за 20 секунд расскажите о себе, используя vivir, tener, trabajar и hablar.",
        reference: "Например: *Vivo en Moscú. Tengo treinta y dos años. Trabajo como desarrollador. Hablo ruso e inglés.*",
        points: ["правильные формы первого лица всех четырёх глаголов"],
      },
    ],
    cards: [
      {
        slug: "es-a1-04-ar-er-ir",
        cardType: "grammar",
        prompt: "Какие три группы правильных глаголов есть в испанском?",
        shortAnswer: "-ar (hablar), -er (comer), -ir (vivir) — каждая со своим набором окончаний в настоящем времени.",
        answer: "Окончания первого лица совпадают (-o) во всех трёх группах, но различаются во втором и третьем лице: -as/-es/-es, -a/-e/-e.",
        say: "hablo, como, vivo.",
        tags: ["verbs"],
      },
      {
        slug: "es-a1-04-tener",
        cardType: "grammar",
        prompt: "Почему «tengo» выглядит так непохоже на инфинитив «tener»?",
        shortAnswer: "tener неправильный глагол — первое лицо tengo нужно запомнить отдельно, оно не следует шаблону обычных -er глаголов.",
        answer: "Это один из пяти глаголов (ser, estar, tener, ir, hacer), которые встречаются постоянно и неправильны именно там, где учащийся первым делом попробует их использовать — в первом лице.",
        say: "Tengo treinta años. Tengo un problema.",
        tags: ["verbs"],
      },
      {
        slug: "es-a1-04-tener-edad",
        cardType: "false-friend",
        prompt: "Как сказать «мне тридцать лет» по-испански?",
        shortAnswer: "*Tengo treinta años* — буквально «я имею тридцать лет», через tener, а не ser.",
        answer: "Это полная противоположность русской конструкции («мне тридцать») и английской (*I am thirty*) — испанский (как и французский) выражает возраст через «иметь», а не «быть».",
        say: "Tengo treinta años.",
        tags: ["verbs", "false-friend"],
      },
      {
        slug: "es-a1-04-ir",
        cardType: "grammar",
        prompt: "Проспрягайте «ir» в настоящем времени.",
        shortAnswer: "voy, vas, va, vamos, vais, van.",
        answer: "Один из самых неправильных глаголов испанского — форма voy не выводится ни из какого правила, её нужно просто запомнить целиком.",
        say: "Voy a la oficina. Vamos a casa.",
        tags: ["verbs"],
      },
    ],
  },
  // ------------------------------------------------------------------ ES-A1-05
  {
    moduleId: "ES-A1-05",
    goal: "Распознавать voseo и vosotros, даже если вы сами используете tú/ustedes.",
    body: `## Почему этот курс выбирает tú/ustedes

В испаноязычном мире для обращения на «ты» и «вы» есть несколько систем, и ни одна не является единственно правильной — это зависит от страны:

| Местоимение | Где используется | Форма глагола |
|---|---|---|
| **tú** | большинство Латинской Америки, разговорная Испания | *tú hablas* |
| **vos** | Аргентина, Уругвай, части Центральной Америки | *vos hablás* |
| **usted** | вежливое «вы» (ед.ч.) везде | *usted habla* |
| **vosotros** | только Испания, «вы» (мн.ч., неформально) | *vosotros habláis* |
| **ustedes** | «вы» (мн.ч.) везде в Латинской Америке, и формально в Испании | *ustedes hablan* |

Этот курс учит **tú** (неформальное «ты», самое распространённое в Латинской Америке) и **ustedes** (множественное «вы» без формы vosotros, которую в Латинской Америке почти не используют). Это не «правильный» вариант — просто самый нейтральный и широко понятный.

## Voseo: не ошибка, а другая система

Если вы услышите *vos tenés* вместо *tú tienes*, или *vos hablás* вместо *tú hablas* — это не ошибка собеседника, это **voseo**, стандартная форма в Аргентине, Уругвае и некоторых других странах. Глагол в voseo обычно спрягается немного иначе, чем в форме tú (часто проще): *vos hablás, vos comés, vos vivís* — ударение переходит на последний слог.

## Vosotros: только для Испании

Если вы читаете испанский текст из Испании, вы встретите *vosotros/vosotras* — «вы» (мн.ч., неформальное) со своим набором окончаний (*habláis, coméis, vivís*, *sois*, *estáis*). В Латинской Америке вместо этого всегда используется *ustedes*, независимо от формальности.

## Слова урока

| Слово | Значение |
|---|---|
| tú | ты |
| usted | Вы (вежливое, ед.ч.) |
| ustedes | вы (мн.ч., везде в Латинской Америке) |
| vos | ты (Аргентина, Уругвай и др.) |
| vosotros/vosotras | вы (мн.ч., неформально, только Испания) |`,
    traps: `- **vos не ошибка**: если видите *vos tenés*, это региональная норма (Аргентина, Уругвай), не ошибка грамматики.
- **vosotros только для Испании**: если вы говорите с латиноамериканцем, используйте *ustedes* для множественного «вы» в любой ситуации.
- **usted не означает незнакомца навсегда**: это вопрос вежливости/контекста, а не фиксированного статуса — в некоторых странах usted используется даже в семье.
- **Форма глагола для usted — как для él/ella**, не для tú: *usted habla*, а не *usted hablas*.
- **Не пытайтесь выучить voseo активно на этом этапе** — достаточно его узнавать; курс строится вокруг tú/ustedes.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите, какая форма использована и где она типична: 1) *Vos tenés razón.* 2) *Vosotros habláis muy bien.* 3) *¿Ustedes tienen tiempo?*",
        reference: "1) voseo (vos + форма на -ás) — Аргентина/Уругвай. 2) vosotros — только Испания. 3) ustedes — стандартно в Латинской Америке.",
        points: ["vos tenés — аргентинская/уругвайская норма", "vosotros — испанская форма", "ustedes — латиноамериканская норма"],
      },
      {
        kind: "transform",
        prompt: "Переведите эти фразы из voseo/vosotros в форму tú/ustedes, которую учит курс: 1) *Vos hablás español.* 2) *Vosotros tenéis razón.*",
        reference: "1) *Tú hablas español.* 2) *Ustedes tienen razón.*",
        points: ["vos hablás → tú hablas", "vosotros tenéis → ustedes tienen"],
      },
      {
        kind: "produce",
        prompt: "Напишите, как бы вы обратились к: другу (неформально), начальнику (формально), группе коллег в Мексике.",
        reference: "Другу: *tú*. Начальнику: *usted*. Группе коллег в Мексике: *ustedes*.",
        points: ["tú для друга", "usted для формального обращения", "ustedes для группы в Латинской Америке"],
      },
      {
        kind: "translate",
        prompt: "Переведите на нейтральный латиноамериканский испанский (tú/ustedes): «Ты говоришь по-испански. У вас (мн.ч.) есть время?»",
        reference: "*Tú hablas español. ¿Ustedes tienen tiempo?*",
        points: ["tú hablas", "ustedes tienen"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и произнесите: *Tú tienes razón, y ustedes también tienen razón.*",
        reference: "*Tú tienes razón, y ustedes también tienen razón.*",
        points: ["правильное произношение tú и ustedes"],
      },
    ],
    cards: [
      {
        slug: "es-a1-05-tu-vos",
        cardType: "grammar",
        prompt: "Что такое voseo, и это ошибка?",
        shortAnswer: "Нет, это не ошибка — *vos* вместо *tú* — стандартная форма в Аргентине, Уругвае и некоторых других странах, со своим спряжением.",
        answer: "*vos hablás* (не *tú hablas*) — voseo часто проще в спряжении, чем форма tú, с ударением на последнем слоге.",
        say: "Vos tenés razón. Vos hablás muy bien.",
        tags: ["dialects"],
      },
      {
        slug: "es-a1-05-vosotros",
        cardType: "grammar",
        prompt: "Где используется «vosotros», и что используют вместо него в Латинской Америке?",
        shortAnswer: "*vosotros/vosotras* — только в Испании; в Латинской Америке всегда *ustedes*, независимо от формальности.",
        answer: "Это один из самых заметных грамматических различий между пиренейским и латиноамериканским испанским — свой набор окончаний (habláis, coméis) не используется ни в одной латиноамериканской стране.",
        say: "Vosotros habláis muy bien. (España) / Ustedes hablan muy bien. (América Latina)",
        tags: ["dialects"],
      },
      {
        slug: "es-a1-05-usted-form",
        cardType: "grammar",
        prompt: "Какую форму глагола использует «usted»?",
        shortAnswer: "Такую же, как él/ella (третье лицо): *usted habla*, не *usted hablas*.",
        answer: "Исторически *usted* происходит от *vuestra merced* («ваша милость») — грамматически третье лицо, хотя по смыслу обращение «вы».",
        say: "Usted habla muy bien español.",
        tags: ["dialects"],
      },
      {
        slug: "es-a1-05-neutral-choice",
        cardType: "grammar",
        prompt: "Почему этот курс использует tú/ustedes, а не какую-то другую комбинацию?",
        shortAnswer: "Это самая нейтральная и широко понятная комбинация в Латинской Америке — не «правильная», а практичная для общего использования.",
        answer: "Выбор конкретной формы обращения в испанском — это диалектный вопрос, а не вопрос правильности; главное — распознавать все варианты, даже используя один из них как основной.",
        say: "Tú y ustedes son las formas que usamos en este curso.",
        tags: ["dialects"],
      },
    ],
  },
  // ------------------------------------------------------------------ ES-A1-06
  {
    moduleId: "ES-A1-06",
    goal: "Задавать и отвечать на базовые вопросы и правильно использовать отрицание.",
    body: `## Вопросительные слова

В отличие от английского, испанский не требует вспомогательного глагола (do/does) для вопроса — порядок слов часто просто меняется, или вопрос показывается только интонацией и знаками **¿ ?**.

| Слово | Значение | Пример |
|---|---|---|
| **qué** | что | *¿Qué haces?* |
| **cómo** | как | *¿Cómo estás?* |
| **dónde** | где | *¿Dónde vives?* |
| **cuándo** | когда | *¿Cuándo trabajas?* |
| **por qué** | почему | *¿Por qué no vienes?* |
| **quién** | кто | *¿Quién eres?* |
| **cuánto/a** | сколько | *¿Cuánto cuesta?* |

Все вопросительные слова пишутся с ударением (tilde), даже если по общему правилу ударение было бы предсказуемо без него — это специальная орфографическая маркировка вопроса/восклицания.

## Вопрос без вопросительного слова

Для вопроса типа «да/нет» достаточно знаков **¿ ?** и интонации — порядок слов может остаться тем же, что в утверждении: *¿Tú hablas español?* = *Tú hablas español* (утверждение) + вопросительная интонация. Часто порядок меняется для естественности: *¿Hablas tú español?*

## Отрицание

Отрицание строится просто: **no** перед глаголом. *No hablo francés.* — «Я не говорю по-французски.»

Для «никогда», «никто», «ничего» испанский допускает **двойное отрицание**, в отличие от русского, где это тоже естественно, но непохоже на английское правило «одно отрицание»:
*No tengo nada.* — «У меня ничего нет» (буквально «не имею ничего»).
*No viene nadie.* — «Никто не приходит.»
*Nunca hablo de esto.* / *No hablo nunca de esto.* — оба варианта верны.

## Слова урока

| Слово | Значение |
|---|---|
| qué, cómo, dónde, cuándo | что, как, где, когда |
| por qué, quién, cuánto | почему, кто, сколько |
| no | не |
| nada, nadie, nunca | ничего, никто, никогда |`,
    traps: `- **Вопросительные слова всегда с tilde**: *qué, cómo, dónde* — даже когда без вопроса то же слово пишется без tilde (*que* как союз «что/чтобы»).
- **Испанский не нуждается в «do/does»**: не переводите английскую структуру буквально — просто переставьте порядок или добавьте ¿ ?.
- **Двойное отрицание — нормально, не ошибка**: *No tengo nada* — это стандартная, не «неправильная» конструкция, в отличие от школьного правила английского.
- **por qué (вопрос) vs. porque (ответ)**: *¿Por qué?* (почему?, раздельно, с tilde) — *Porque...* (потому что, слитно, без tilde) — разные слова, их легко спутать на письме.
- **¿ в начале вопроса — не опционален**: испанский использует открывающий и закрывающий вопросительный знак, в отличие от большинства языков.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Определите вопросительное слово и его значение: *¿Dónde vives? ¿Cuándo trabajas? ¿Por qué no vienes? ¿Cuánto cuesta?*",
        reference: "*dónde* — где; *cuándo* — когда; *por qué* — почему; *cuánto* — сколько.",
        points: ["dónde = где", "cuándo = когда", "por qué = почему", "cuánto = сколько"],
      },
      {
        kind: "transform",
        prompt: "Исправьте: 1) *¿Que haces?* (без tilde) 2) *¿Por que no vienes?* (слитно/раздельно смешаны неправильно) 3) *No tengo nothing.*",
        reference: "1) *¿Qué haces?* (с tilde) 2) *¿Por qué no vienes?* (раздельно, с tilde) 3) *No tengo nada.*",
        points: ["qué с tilde в вопросе", "por qué раздельно и с tilde", "nada, не английское заимствование"],
      },
      {
        kind: "produce",
        prompt: "Составьте четыре вопроса о коллеге, используя qué, dónde, cuándo и por qué.",
        reference: "Например: *¿Qué haces en tu trabajo? ¿Dónde vives? ¿Cuándo empiezas a trabajar? ¿Por qué trabajas en esta empresa?*",
        points: ["правильные вопросительные слова с tilde", "логичные, естественные вопросы"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Что ты делаешь? Где ты живёшь? У меня ничего нет. Я никогда не говорю об этом.»",
        reference: "*¿Qué haces? ¿Dónde vives? No tengo nada. Nunca hablo de esto. (или: No hablo nunca de esto.)*",
        points: ["qué haces", "dónde vives", "no tengo nada", "nunca hablo / no hablo nunca"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и задайте вслух три вопроса о собеседнике: с qué, dónde и cuándo.",
        reference: "Например: *¿Qué haces los fines de semana? ¿Dónde trabajas? ¿Cuándo empiezas tus vacaciones?*",
        points: ["правильная интонация вопроса", "вопросительные слова произнесены верно"],
      },
    ],
    cards: [
      {
        slug: "es-a1-06-question-words-tilde",
        cardType: "grammar",
        prompt: "Почему вопросительные слова пишутся с tilde?",
        shortAnswer: "Tilde отличает вопросительное/восклицательное слово (qué, cómo, dónde) от такого же слова в другой функции (que, como, donde).",
        answer: "*qué* (что?) против *que* (что/чтобы, союз) — одна и та же последовательность звуков, но разная функция и написание.",
        say: "¿Qué haces? ¿Cómo estás? ¿Dónde vives?",
        tags: ["questions"],
      },
      {
        slug: "es-a1-06-no-auxiliary",
        cardType: "grammar",
        prompt: "Нужен ли в испанском вспомогательный глагол вроде английского «do» для вопроса?",
        shortAnswer: "Нет — вопрос делается через ¿ ? и интонацию, порядок слов может остаться тем же, что в утверждении.",
        answer: "*¿Tú hablas español?* работает без всякой перестройки структуры, в отличие от английского *Do you speak Spanish?*",
        say: "¿Tú hablas español? ¿Hablas español?",
        tags: ["questions"],
      },
      {
        slug: "es-a1-06-double-negative",
        cardType: "grammar",
        prompt: "Является ли «No tengo nada» грамматической ошибкой (двойное отрицание)?",
        shortAnswer: "Нет — двойное отрицание в испанском стандартно и обязательно, в отличие от английского правила «одно отрицание на предложение».",
        answer: "*No tengo nada* буквально «не имею ничего» — обе отрицательные частицы нужны вместе, это норма, не избыточность.",
        say: "No tengo nada. No viene nadie.",
        tags: ["negation"],
      },
      {
        slug: "es-a1-06-porque-por-que",
        cardType: "false-friend",
        prompt: "Чем отличаются «¿por qué?» и «porque»?",
        shortAnswer: "*¿por qué?* — вопрос «почему?» (раздельно, с tilde). *porque* — ответ «потому что» (слитно, без tilde).",
        answer: "Это частая орфографическая путаница даже у носителей — важно запомнить обе формы отдельно, поскольку они звучат почти одинаково, но пишутся по-разному и выполняют разные функции.",
        say: "¿Por qué no vienes? Porque estoy ocupado.",
        tags: ["questions", "false-friend"],
      },
    ],
  },
];
