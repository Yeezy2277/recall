// Pre-written lessons for the FR track, one per module, reviewed in a PR like
// any card. Format and rules: CLAUDE.md, "Writing a lesson". Each lesson's
// cards join the dataset (validate → seed → Review) with the module's metadata.
//
// A1 starts from zero: every French word a task needs is taught in that lesson
// or an earlier one. Explanations in Russian through B1, examples in French.

export const frLessons = [
  // ------------------------------------------------------------------ FR-A1-01
  {
    moduleId: "FR-A1-01",
    goal: "Читать французское слово по написанию: где буквы молчат, где гласный уходит в нос, где слова сцепляются.",
    body: `## Почему пишут одно, а говорят другое

Французская орфография во многом застыла в Средние века, а произношение продолжало меняться. Конечные согласные в старофранцузском ещё звучали, к XVI–XVII веку большинство из них замолчало, а буквы остались. Поэтому правило номер один:

**Конечная согласная обычно не читается.** *petit* [pəti], *grand* [gʁɑ̃], *Paris* [paʁi], *vous* [vu].

Частые исключения — **c, r, f, l** (запомните английское слово *careful*): *sac* [sak], *bonjour* [bɔ̃ʒuʁ], *neuf* [nœf], *sel* [sɛl]. Окончание **-er** у глаголов при этом читается [e]: *parler* [paʁle].

Немая и конечная **e** тоже не звучит: *une* [yn], *petite* [pətit]. Зато она «включает» согласную перед собой: *petit* [pəti] — *petite* [pətit].

## Носовые гласные

Когда после гласной в том же слоге стоит **n** или **m**, согласный исчезает, а гласный произносится в нос. Так шло развитие и в португальском (*bom*, *pão*): тот же механизм, но независимо.

| Пишется | Звук | Пример |
|---|---|---|
| an, am, en, em | [ɑ̃] | *enfant* [ɑ̃fɑ̃], *grand* |
| on, om | [ɔ̃] | *bon* [bɔ̃], *nom* [nɔ̃] |
| in, im, ain, ein | [ɛ̃] | *vin* [vɛ̃], *pain* [pɛ̃] |
| un | [œ̃] (в Париже часто [ɛ̃]) | *un* |

Если за **n** идёт гласная или вторая **n**, носового нет: *bonne* [bɔn], *une* [yn], *ami* [ami].

## Звуки, которых нет в русском

- **u** = [y]: губы трубочкой, как для «у», а язык как для «и». *tu* [ty], *une* [yn]. Латинское долгое ū во французском стало [y] (*mūrus* → *mur*); почему так вышло — спорный вопрос.
- **ou** = [u], как русское «у»: *vous* [vu], *bonjour*.
- **r** = [ʁ]: не язык, а задняя часть нёба, почти как мягкое «г» в «ага». Это произношение распространилось из Парижа в XVII–XVIII веках.
- **eu** = [ø], губы как для «о», язык как для «е»: *deux* [dø].

## Liaison — сцепление

Перед словом на гласную немая конечная согласная оживает и переходит в следующее слово: *les amis* [lezami], *vous êtes* [vuzɛt], *un ami* [œ̃nami]. Это след старого произношения, когда эти согласные звучали всегда. **s** и **x** в сцеплении звучат как [z].

## Слова урока

| Слово | Звук | Значение |
|---|---|---|
| bonjour | [bɔ̃ʒuʁ] | здравствуйте |
| merci | [mɛʁsi] | спасибо |
| oui / non | [wi] / [nɔ̃] | да / нет |
| un ami, les amis | [œ̃nami], [lezami] | друг, друзья |
| le pain | [pɛ̃] | хлеб |
| le vin | [vɛ̃] | вино |
| bon, bonne | [bɔ̃], [bɔn] | хороший, хорошая |
| petit, petite | [pəti], [pətit] | маленький, маленькая |
| tu, vous | [ty], [vu] | ты, вы |
| deux | [dø] | два |`,
    traps: `- **u** — не русское «у». *tu* [ty], *vous* [vu] — разные слова. Русскому уху хочется сказать «ту» для обоих.
- **r** не раскатывать. Раскатистое русское «р» сразу выдаёт акцент.
- В носовых гласных **не произносить н**: *bon* — [bɔ̃], а не «бон».
- *bonne*, *une*, *ami*: здесь **n** настоящая, носового нет.
- Не читать конечные буквы «как пишется»: *Paris* — [paʁi], не «парис».`,
    tasks: [
      {
        kind: "recognize",
        prompt: "В каких словах конечная согласная читается? *sac, petit, bonjour, vous, sel, grand*",
        reference: "Читается в *sac* [sak], *bonjour* [bɔ̃ʒuʁ], *sel* [sɛl] (c, r, l). Молчит в *petit* [pəti], *vous* [vu], *grand* [gʁɑ̃].",
        points: ["sac, bonjour, sel — читается", "petit, vous, grand — не читается"],
      },
      {
        kind: "transform",
        prompt: "Отметьте, где будет liaison, и запишите, как это звучит: *les amis*, *vous êtes*, *un pain*, *deux amis*.",
        reference: "*les amis* [lezami], *vous êtes* [vuzɛt], *deux amis* [døzami] — сцепление с [z]. *un pain* [œ̃pɛ̃] — нет: *pain* начинается с согласной.",
        points: ["les amis, vous êtes, deux amis — liaison [z]", "un pain — без liaison"],
      },
      {
        kind: "produce",
        prompt: "Разделите на две группы: носовой гласный есть или нет. *bon, bonne, vin, une, pain, ami*",
        reference: "Носовой: *bon* [bɔ̃], *vin* [vɛ̃], *pain* [pɛ̃]. Без носового: *bonne* [bɔn], *une* [yn], *ami* [ami] — после n идёт гласная.",
        points: ["bon, vin, pain — носовые", "bonne, une, ami — без носового, n перед гласной"],
      },
      {
        kind: "translate",
        prompt: "Переведите на французский (слова из таблицы урока): «хлеб», «вино», «спасибо», «два друга», «маленький хлеб».",
        reference: "*le pain*, *le vin*, *merci*, *deux amis*, *un petit pain*.",
        points: ["pain", "vin", "merci", "deux amis", "petit pain"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и прочитайте вслух: *Bonjour ! Merci. Les amis, un bon vin, deux petits pains.* Следите за [ʁ] в *bonjour* и *merci*, за сцеплением в *les amis* и за тем, чтобы в *bon* и *vin* не звучало «н».",
        reference: "*Bonjour ! Merci. Les amis, un bon vin, deux petits pains.* [bɔ̃ʒuʁ mɛʁsi lezami œ̃bɔ̃vɛ̃ døpətipɛ̃]",
        points: ["все слова распознаны верно", "liaison в les amis"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-01-silent-finals",
        cardType: "pronunciation",
        prompt: "Какие конечные согласные во французском обычно читаются?",
        shortAnswer: "**c, r, f, l** (как в *careful*): *sac*, *bonjour*, *neuf*, *sel*. Остальные обычно молчат: *petit*, *vous*.",
        answer: `Конечные согласные перестали звучать к XVI–XVII веку, а буквы остались. Чаще всего звучат **c, r, f, l**: *sac* [sak], *bonjour* [bɔ̃ʒuʁ], *neuf* [nœf], *sel* [sɛl].

Исключение внутри исключения: глагольное **-er** читается [e]: *parler* [paʁle].`,
        say: "sac, bonjour, neuf, sel. petit, vous.",
        tags: ["sounds"],
      },
      {
        slug: "fr-a1-01-u-vs-ou",
        cardType: "pronunciation",
        prompt: "Чем различаются «tu» и «vous» по звуку гласного?",
        shortAnswer: "*tu* [ty]: губы трубочкой, язык как для «и». *vous* [vu]: обычное русское «у».",
        answer: `Буква **u** = [y], сочетание **ou** = [u].

| Слово | Звук |
|---|---|
| tu | [ty] |
| vous | [vu] |
| une | [yn] |
| bonjour | [bɔ̃ʒuʁ] |`,
        phoneticsHint: "Скажите «и», не двигая языком округлите губы — получится [y].",
        say: "tu, vous. une, bonjour.",
        tags: ["sounds"],
      },
      {
        slug: "fr-a1-01-liaison",
        cardType: "pronunciation",
        prompt: "Как звучит «les amis» и почему?",
        shortAnswer: "[lezami]: немая **s** перед гласной оживает как [z] и переходит в следующее слово (liaison).",
        answer: `Liaison — след старого произношения, когда конечные согласные звучали всегда. Перед гласной они возвращаются: *les amis* [lezami], *vous êtes* [vuzɛt], *deux amis* [døzami]. **s** и **x** звучат как [z].

Перед согласной сцепления нет: *un pain* [œ̃pɛ̃].`,
        say: "les amis, vous êtes, deux amis",
        tags: ["sounds"],
      },
      {
        slug: "fr-a1-01-bon-bonne",
        cardType: "pronunciation",
        prompt: "Почему «bon» звучит с носовым гласным, а «bonne» нет?",
        shortAnswer: "В *bon* n закрывает слог → гласный носовой [bɔ̃]. В *bonne* после n идёт гласная → n настоящая [bɔn].",
        answer: `Носовой гласный появляется, когда **n/m** стоит в конце слога. Если за ней гласная (или вторая n), согласный звучит, носового нет.

*bon* [bɔ̃] — *bonne* [bɔn], *un* [œ̃] — *une* [yn].`,
        say: "bon, bonne. un, une.",
        tags: ["sounds"],
      },
      {
        slug: "fr-a1-01-r",
        cardType: "pronunciation",
        prompt: "Как произносится французское «r» в «merci»?",
        shortAnswer: "[ʁ]: задней частью языка у мягкого нёба, без вибрации кончика языка — почти как «г» в «ага».",
        answer: `Французское r — увулярное [ʁ]. Кончик языка лежит за нижними зубами, звук идёт из глубины. Распространилось из Парижа в XVII–XVIII веках.

*merci* [mɛʁsi], *bonjour* [bɔ̃ʒuʁ], *Paris* [paʁi].`,
        phoneticsHint: "Прижмите кончик языка к нижним зубам и скажите «гха» мягко, без хрипа.",
        say: "merci, bonjour, Paris",
        tags: ["sounds"],
      },
    ],
  },

  // ------------------------------------------------------------------ FR-A1-02
  {
    moduleId: "FR-A1-02",
    goal: "Узнавать сотни французских слов по их латинскому семейству: -ción/-ção → -tion, -dad/-dade → -té, -mente → -ment.",
    body: `## Почему это работает

Испанский, португальский и французский — потомки латыни, а английский взял тысячи слов из французского после 1066 года. Поэтому одно латинское слово часто живёт во всех четырёх языках, а окончания меняются по правилам.

## Три окончания

| Латынь | Испанский | Португальский | Французский | Английский |
|---|---|---|---|---|
| -tiōnem | -ción | -ção | **-tion** [sjɔ̃] | -tion |
| -tātem | -dad | -dade | **-té** [te] | -ty |
| mente (наречия) | -mente | -mente | **-ment** [mɑ̃] | -ly |

**-tion** читается [sjɔ̃]: *nation* [nasjɔ̃], *information* [ɛ̃fɔʁmasjɔ̃]. Это носовой [ɔ̃] из прошлого урока.

**-té**: латинское *-tātem* в старофранцузском сократилось до *-té*. *université* (ES *universidad*), *réalité* (*realidad*), *société* (*sociedad*).

**-ment**: латинское *mente* — «умом, образом»: *clārā mente* — «ясным умом». Из этого выросли наречия: ES *rápidamente*, FR *rapidement* [ʁapidmɑ̃].

## Род

Слова на **-tion** и **-té** во французском женского рода: *la nation*, *la liberté*. Артикли *le* (м. р.) и *la* (ж. р.) пока просто узнавайте; подробно — в модуле FR-A1-04.

## Бонус: крышечка над гласной

Значок ^ часто стоит там, где раньше была буква **s**: *forêt* — EN *forest*, *hôpital* — ES *hospital*, *fête* — ES *fiesta*. Видите ê, ô, â — попробуйте вставить s.

## Слова урока

| Французский | Испанский / португальский | Значение |
|---|---|---|
| la nation | nación / nação | нация |
| l'information | información / informação | информация |
| la question | cuestión / questão | вопрос |
| la liberté | libertad / liberdade | свобода |
| l'université | universidad / universidade | университет |
| la réalité | realidad / realidade | реальность |
| rapidement | rápidamente | быстро |
| normalement | normalmente | обычно |
| l'hôpital | hospital | больница |
| la forêt | floresta (PT), EN forest | лес |`,
    traps: `- **«actuellement» ≠ «actually»**: это «сейчас, в настоящее время». «На самом деле» — *en fait*.
- **«la librairie» ≠ библиотека**: это книжный магазин. Библиотека — *la bibliothèque*.
- **-tion** читается [sjɔ̃], а не «-шн» как в английском и не «-цион».
- Не всякое испанское *-dad* даёт французское *-té*: *ciudad* — *la ville*, *verdad* — *la vérité*. Правило помогает узнавать, но новое слово сверяйте.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Что значат эти слова? *la nation, la liberté, rapidement, l'université, la question*",
        reference: "нация, свобода, быстро, университет, вопрос.",
        points: ["nation — нация", "liberté — свобода", "rapidement — быстро", "université — университет", "question — вопрос"],
      },
      {
        kind: "transform",
        prompt: "Сделайте французские слова из испанских по правилу урока: *información, realidad, normalmente, sociedad*.",
        reference: "*l'information*, *la réalité*, *normalement*, *la société*.",
        points: ["information", "réalité", "normalement", "société"],
      },
      {
        kind: "produce",
        prompt: "Восстановите французское слово по английскому и испанскому: EN *university* / ES *universidad*; EN *nation* / ES *nación*; EN *forest* (подсказка: крышечка вместо s).",
        reference: "*l'université*, *la nation*, *la forêt*.",
        points: ["université", "nation", "forêt с ê"],
      },
      {
        kind: "translate",
        prompt: "Переведите на французский (только слова урока): «свобода», «информация», «обычно», «больница», «вопрос».",
        reference: "*la liberté*, *l'information*, *normalement*, *l'hôpital*, *la question*.",
        points: ["liberté", "information", "normalement", "hôpital", "question"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и прочитайте вслух: *la nation, l'information, la liberté, l'université, rapidement, normalement.* Следите, чтобы -tion звучало [sjɔ̃], а в -ment не было «т».",
        reference: "[la nasjɔ̃, lɛ̃fɔʁmasjɔ̃, la libɛʁte, lynivɛʁsite, ʁapidmɑ̃, nɔʁmalmɑ̃]",
        points: ["все шесть слов распознаны", "-tion как [sjɔ̃]"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-02-tion",
        cardType: "etymology",
        prompt: "Как испанское «-ción» и португальское «-ção» выглядят во французском и как читаются?",
        shortAnswer: "**-tion**, читается [sjɔ̃]: *nación* → *la nation* [nasjɔ̃]. Женский род.",
        answer: `Латинское *-tiōnem* дало ES *-ción*, PT *-ção*, FR *-tion*; английский взял его из французского.

*información* → *l'information*, *cuestión* → *la question*.`,
        etymologyBridge: { root: "лат. -tiōnem", en: "-tion (из французского)", es_pt: "-ción / -ção", phoneticRule: "-tion = [sjɔ̃], носовой [ɔ̃]" },
        say: "la nation, l'information, la question",
        tags: ["cognates"],
      },
      {
        slug: "fr-a1-02-te",
        cardType: "etymology",
        prompt: "Как сделать французское слово из испанского на «-dad»?",
        shortAnswer: "**-dad → -té**: *universidad* → *l'université*, *realidad* → *la réalité*. Женский род.",
        answer: `Латинское *-tātem* сократилось в старофранцузском до *-té*. В английском то же окончание — *-ty*: *university*, *reality*.

Сверяйте: *ciudad* — это *la ville*, а не «cité» в обычном смысле.`,
        etymologyBridge: { root: "лат. -tātem", en: "-ty", es_pt: "-dad / -dade", phoneticRule: "конечное -té = [te]" },
        say: "l'université, la réalité, la liberté",
        tags: ["cognates"],
      },
      {
        slug: "fr-a1-02-ment",
        cardType: "etymology",
        prompt: "Откуда французское наречное окончание «-ment»?",
        shortAnswer: "От латинского *mente* «умом, образом»: ES *rápidamente* → FR *rapidement* [ʁapidmɑ̃].",
        answer: `*clārā mente* — «ясным умом»; слово *mente* превратилось в окончание наречий: ES/PT *-mente*, FR *-ment*. Английский аналог по функции — *-ly*.

*normalmente* → *normalement*.`,
        say: "rapidement, normalement",
        tags: ["cognates"],
      },
      {
        slug: "fr-a1-02-circumflex",
        cardType: "etymology",
        prompt: "Что часто прячется под крышечкой в «forêt», «hôpital», «fête»?",
        shortAnswer: "Исчезнувшая **s**: *forest*, *hospital*, *fiesta*.",
        answer: `Во французском s перед согласной перестала произноситься, и на письме её заменил циркумфлекс (^).

*forêt* — EN *forest*, *hôpital* — ES *hospital*, *fête* — ES *fiesta*, EN *feast*.`,
        say: "la forêt, l'hôpital, la fête",
        tags: ["cognates"],
      },
      {
        slug: "fr-a1-02-librairie",
        cardType: "false-friend",
        prompt: "«la librairie» — это библиотека?",
        shortAnswer: "Нет: **книжный магазин**. Библиотека — *la bibliothèque*.",
        answer: `*librairie* от *libraire* «книготорговец». Ловушка для всех: EN *library*, ES *librería* (тоже магазин!), RU «библиотека».

Библиотека — *la bibliothèque* (ES *biblioteca*).`,
        say: "la librairie, la bibliothèque",
        tags: ["false-friends"],
      },
    ],
  },

  // ------------------------------------------------------------------ FR-A1-03
  {
    moduleId: "FR-A1-03",
    goal: "Понимать на слух число, цену, дату и время в коротком объявлении.",
    body: `## Числа 0–20

| | | | |
|---|---|---|---|
| 0 zéro | 1 un, une | 2 deux [dø] | 3 trois [tʁwa] |
| 4 quatre [katʁ] | 5 cinq [sɛ̃k] | 6 six [sis] | 7 sept [sɛt] |
| 8 huit [ɥit] | 9 neuf [nœf] | 10 dix [dis] | 11 onze |
| 12 douze | 13 treize | 14 quatorze | 15 quinze |
| 16 seize | 17 dix-sept [disɛt] | 18 dix-huit [dizɥit] | 19 dix-neuf [diznœf] |
| 20 vingt [vɛ̃] | | | |

С 17 числа строятся сложением: 10 + 7.

## Десятки до 60 — латинские

20 *vingt* (лат. *vīgintī*), 30 *trente*, 40 *quarante*, 50 *cinquante*, 60 *soixante* [swasɑ̃t]. Как в испанском: *treinta, cuarenta, cincuenta, sesenta*. Единицы добавляются через дефис: 32 *trente-deux*, а «и один» — через *et*: 21 *vingt et un*, 31 *trente et un*.

## 70, 80, 90 — счёт двадцатками

| Число | Как сказано | Буквально |
|---|---|---|
| 70 | soixante-dix | 60 + 10 |
| 71 | soixante et onze | 60 + 11 |
| 80 | quatre-vingts | 4 × 20 |
| 81 | quatre-vingt-un | 4 × 20 + 1 |
| 90 | quatre-vingt-dix | 4 × 20 + 10 |
| 99 | quatre-vingt-dix-neuf | 4 × 20 + 19 |
| 100 | cent [sɑ̃] | |

Почему так — вопрос спорный: средневековый французский считал двадцатками и дальше (*six-vingts* = 120). Часто называют кельтское или норманнское влияние, но это не доказано. В Бельгии и Швейцарии говорят *septante* (70) и *nonante* (90), в части Швейцарии и *huitante* (80).

## Как числа звучат в речи

*six, dix* звучат по-разному: отдельно [sis], [dis]; перед согласной [si], [di]: *six pains* [sipɛ̃]; перед гласной [siz], [diz]: *six euros* [sizøʁo]. *deux euros* [døzøʁo], *trois euros* [tʁwazøʁo] — liaison.

## Цены, время, даты

- Цена: *trois euros cinquante* — 3,50 €. *Ça fait combien ?* — «Сколько с меня?»
- Время: *Il est huit heures* [ilɛɥitœʁ] — «Сейчас восемь часов». *à dix heures* — «в десять часов». *et demie* — «с половиной», *et quart* — «с четвертью».
- Дата: *le quinze mai*, *le premier juin* (1-е — *premier*, остальные — обычные числа). Месяцы: *janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre* — латинские, как в испанском.

## Слова урока

| Слово | Значение |
|---|---|
| un euro, deux euros | евро |
| combien ? | сколько? |
| ça fait… | с вас…, это составляет… |
| il est … heures | сейчас … часов |
| à … heures | в … часов |
| et demie | с половиной |
| le premier | первое (число) |`,
    traps: `- **70, 80, 90** не переводятся напрямую: 75 — *soixante-quinze* (60 + 15), 92 — *quatre-vingt-douze*. Слушайте до конца.
- *quatre-vingts* пишется с **s**, но *quatre-vingt-un* — без (s только в круглом числе).
- *cent* [sɑ̃] легко спутать с *cinq* [sɛ̃k] и *sans* «без». В цене *cinq* перед согласной часто звучит [sɛ̃]: *cinq pains*.
- *huit* без liaison перед ним: *les huit* [leɥit]. *h* в *heures* немая, поэтому *deux heures* [døzœʁ].
- Даты: «первое мая» — *le premier mai*, а «второе» — уже *le deux mai*, не *deuxième*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Какие это числа? *soixante-quinze, quatre-vingts, quatre-vingt-dix-sept, trente et un, seize*",
        reference: "75, 80, 97, 31, 16.",
        points: ["75", "80", "97", "31", "16"],
      },
      {
        kind: "transform",
        prompt: "Запишите словами: 71, 84, 90, 22, 18.",
        reference: "*soixante et onze, quatre-vingt-quatre, quatre-vingt-dix, vingt-deux, dix-huit.*",
        points: ["soixante et onze", "quatre-vingt-quatre", "quatre-vingt-dix", "vingt-deux", "dix-huit"],
      },
      {
        kind: "produce",
        prompt: "Напишите по-французски: цену 6,50 €; время 10:30; дату 1 мая. Используйте конструкции урока (*… euros …*, *il est … heures …*, *le … mai*).",
        reference: "*six euros cinquante* ; *il est dix heures et demie* ; *le premier mai*.",
        points: ["six euros cinquante", "dix heures et demie", "le premier mai"],
      },
      {
        kind: "translate",
        prompt: "DELF A1, Compréhension de l'oral в миниатюре: переведите объявление на французский, как его сказали бы на вокзале — «Сейчас восемь часов. Поезд в девять часов». Слово «поезд» — *le train*.",
        reference: "*Il est huit heures. Le train à neuf heures.* (полностью: *Le train part à neuf heures* — глагол *partir* будет позже)",
        points: ["il est huit heures", "à neuf heures", "le train"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и скажите вслух: *soixante-dix, quatre-vingts, quatre-vingt-dix-neuf. Ça fait trois euros cinquante. Il est huit heures et demie.*",
        reference: "[swasɑ̃tdis, katʁəvɛ̃, katʁəvɛ̃diznœf. sa fɛ tʁwazøʁo sɛ̃kɑ̃t. ilɛ ɥitœʁ e dəmi]",
        points: ["числа распознаны верно", "liaison в trois euros"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-03-vigesimal",
        cardType: "grammar",
        prompt: "Как по-французски 70, 80 и 90 и почему так?",
        shortAnswer: "*soixante-dix* (60+10), *quatre-vingts* (4×20), *quatre-vingt-dix* (4×20+10): остаток счёта двадцатками.",
        answer: `Средневековый французский считал двадцатками дальше (*six-vingts* = 120). Происхождение спорно: кельтское или норманнское влияние называют часто, но не доказали.

В Бельгии и Швейцарии — *septante*, *nonante*.`,
        say: "soixante-dix, quatre-vingts, quatre-vingt-dix",
        tags: ["numbers"],
      },
      {
        slug: "fr-a1-03-six-dix",
        cardType: "pronunciation",
        prompt: "Как звучит «six» в «six», «six pains» и «six euros»?",
        shortAnswer: "[sis] отдельно, [si] перед согласной, [siz] перед гласной. Так же *dix*.",
        answer: `Конечная x у *six* и *dix* ведёт себя по трём правилам:

- отдельно: [sis], [dis];
- перед согласной: *six pains* [sipɛ̃];
- перед гласной (liaison): *six euros* [sizøʁo].`,
        say: "six. six pains. six euros.",
        tags: ["numbers", "sounds"],
      },
      {
        slug: "fr-a1-03-heures",
        cardType: "grammar",
        prompt: "Как сказать «Сейчас половина девятого» по-французски?",
        shortAnswer: "*Il est huit heures et demie* — «сейчас восемь часов с половиной».",
        answer: `Время: *il est … heures*; «в … часов» — *à … heures*. *et demie* — половина, *et quart* — четверть.

*h* в *heures* немая, поэтому liaison: *deux heures* [døzœʁ], *trois heures* [tʁwazœʁ].`,
        say: "Il est huit heures et demie.",
        tags: ["time"],
      },
      {
        slug: "fr-a1-03-premier",
        cardType: "grammar",
        prompt: "Как сказать «первое мая» и «второе мая»?",
        shortAnswer: "*le premier mai*, но *le deux mai*: порядковое только для первого числа.",
        answer: `В датах французский использует обычные числа: *le deux mai*, *le quinze juin*. Исключение — первое число: *le premier*.

Месяцы латинские, как в испанском: *mai* — *mayo*, *juin* — *junio*.`,
        say: "le premier mai, le deux mai",
        tags: ["dates"],
      },
      {
        slug: "fr-a1-03-ca-fait",
        cardType: "dialogue",
        prompt: "Как спросить «Сколько с меня?» и понять ответ «3,50 €»?",
        shortAnswer: "*Ça fait combien ?* — *Ça fait trois euros cinquante.*",
        answer: `*combien* — «сколько»; *ça fait* — «это составляет».

В цене «евро» часто опускают после целой части: *trois cinquante*.`,
        say: "Ça fait combien ? Ça fait trois euros cinquante.",
        tags: ["numbers", "shopping"],
      },
    ],
  },

  // ------------------------------------------------------------------ FR-A1-04
  {
    moduleId: "FR-A1-04",
    goal: "Представиться: имя, возраст, национальность, профессия, где живёте.",
    body: `## Два главных глагола

**être** — «быть» (из народной латыни *\\*essere*, классическая *esse*). Испанское различие *ser / estar* во французском схлопнулось в одно *être*. При этом причастие *été* («был») происходит как раз от *stare* — от того же корня, что *estar*.

| | être | avoir |
|---|---|---|
| je / j' | **suis** | **ai** |
| tu | **es** | **as** |
| il, elle | **est** | **a** |
| nous | **sommes** | **avons** |
| vous | **êtes** | **avez** |
| ils, elles | **sont** | **ont** |

**avoir** — «иметь», от латинского *habēre* (ES *haber*, PT *haver*). Перед гласной *je* превращается в *j'*: *j'ai*.

*vous êtes*: крышечка над ê — та самая пропавшая s из модуля FR-A1-02 (лат. *estis*). *vous* — и вежливое «вы», и множественное.

## Возраст — через avoir

*J'ai trente ans* — буквально «я имею тридцать лет». Так же, как ES *tengo treinta años*, и не так, как EN *I am thirty* или русское «мне тридцать».

## Род и артикли

Каждое существительное — мужского или женского рода.

| | мужской | женский | множественное |
|---|---|---|---|
| определённый | **le** (l') | **la** (l') | **les** |
| неопределённый | **un** | **une** | **des** |

*le, la* — из латинского *ille, illa* «тот, та» (ES *el, la*); *un, une* — из *ūnus*.

## Национальность и профессия

Женская форма часто получает **-e**, и тогда немая согласная начинает звучать (правило из FR-A1-01): *français* [fʁɑ̃sɛ] — *française* [fʁɑ̃sɛz]. Слова на -e не меняются: *russe*, *belge*.

С профессией и национальностью после *être* **артикля нет**: *Je suis développeur. Je suis russe.* (как в испанском *soy desarrollador*, но не как EN *I am a developer*).

## Как представиться

- *Je m'appelle Anna.* — Меня зовут Анна (готовая фраза, буквально «я себя называю»).
- *J'ai trente ans.* — Мне тридцать лет.
- *Je suis russe.* — Я русский / русская.
- *Je suis ingénieur.* — Я инженер.
- *J'habite à Paris.* — Я живу в Париже (*habiter* — жить; *à* перед городом).
- *Je parle russe et anglais.* — Я говорю по-русски и по-английски.

## Слова урока

| Слово | Значение |
|---|---|
| je m'appelle… | меня зовут… |
| j'ai … ans | мне … лет |
| russe, français(e), espagnol(e), anglais(e) | русский, француз(-енка), испанец(-ка), англичанин(-ка) |
| développeur, ingénieur | разработчик, инженер |
| j'habite à… | я живу в (городе)… |
| je parle… | я говорю (на языке)… |
| et | и |
| Et vous ? | А вы? |`,
    traps: `- **Возраст через avoir**: *J'ai trente ans*, а не *Je suis trente*.
- **Без артикля** с профессией: *Je suis ingénieur*, а не *Je suis un ingénieur*.
- *je* → *j'* перед гласной: *j'ai*, *j'habite*. «Je ai» — ошибка.
- *il est* [ilɛ] и *il a* [ila] легко спутать на слух — «он есть» и «у него есть».
- Названия языков и национальностей пишутся **со строчной**: *russe*, *français*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Какой глагол в каждой фразе — être или avoir? *Je suis russe. J'ai trente ans. Vous êtes français ? Elle a vingt ans. Nous sommes ingénieurs.*",
        reference: "suis — être; ai — avoir; êtes — être; a — avoir; sommes — être.",
        points: ["suis, êtes, sommes — être", "ai, a — avoir"],
      },
      {
        kind: "transform",
        prompt: "Сделайте фразы женскими: *Il est français. Il est espagnol. Il est russe. Il est développeur.*",
        reference: "*Elle est française. Elle est espagnole. Elle est russe.* (russe не меняется) *Elle est développeuse.*",
        points: ["française", "espagnole", "russe без изменений", "développeuse"],
      },
      {
        kind: "produce",
        prompt: "Заполните пропуски нужной формой être или avoir: *Je ___ développeur. J'___ trente-deux ans. Vous ___ russe ? Ils ___ vingt ans.*",
        reference: "*Je suis développeur. J'ai trente-deux ans. Vous êtes russe ? Ils ont vingt ans.*",
        points: ["suis", "ai", "êtes", "ont"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Меня зовут Иван. Мне тридцать лет. Я русский. Я инженер. Я говорю по-русски и по-английски».",
        reference: "*Je m'appelle Ivan. J'ai trente ans. Je suis russe. Je suis ingénieur. Je parle russe et anglais.*",
        points: ["je m'appelle", "j'ai trente ans", "je suis russe", "je suis ingénieur без артикля", "je parle russe et anglais"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 1 (entretien dirigé), коротко: экзаменатор спрашивает *Présentez-vous.* Нажмите «Диктовать» и за 20–30 секунд скажите о себе 4–5 фраз урока: имя, возраст, национальность, профессия, город, языки.",
        reference: "*Bonjour ! Je m'appelle … . J'ai … ans. Je suis russe. Je suis développeur. J'habite à … . Je parle russe et anglais.*",
        points: ["je m'appelle", "возраст через avoir", "национальность и профессия без артикля", "j'habite à + город"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-04-etre",
        cardType: "grammar",
        prompt: "Проспрягайте «être» в настоящем времени.",
        shortAnswer: "je **suis**, tu **es**, il **est**, nous **sommes**, vous **êtes**, ils **sont**.",
        answer: `Из народной латыни *\\*essere* (классическая *esse*). Испанские *ser* и *estar* во французском слились в одно *être*, а причастие *été* пришло от *stare*.

ê в *êtes* — исчезнувшая s латинского *estis*.`,
        etymologyBridge: { root: "лат. *essere (esse) + stare в été", es_pt: "ser / estar", phoneticRule: "vous êtes [vuzɛt] — liaison" },
        say: "je suis, tu es, il est, nous sommes, vous êtes, ils sont",
        tags: ["verbs"],
      },
      {
        slug: "fr-a1-04-avoir",
        cardType: "grammar",
        prompt: "Проспрягайте «avoir» в настоящем времени.",
        shortAnswer: "j'**ai**, tu **as**, il **a**, nous **avons**, vous **avez**, ils **ont**.",
        answer: `От латинского *habēre* (ES *haber*, PT *haver*). h во французском давно немая.

Не путать на слух: *ils sont* [ilsɔ̃] «они есть» и *ils ont* [ilzɔ̃] «у них есть» — разница только в [s] / [z].`,
        etymologyBridge: { root: "лат. habēre", es_pt: "haber / haver", phoneticRule: "ils ont [ilzɔ̃] vs ils sont [ilsɔ̃]" },
        say: "j'ai, tu as, il a, nous avons, vous avez, ils ont",
        tags: ["verbs"],
      },
      {
        slug: "fr-a1-04-age",
        cardType: "grammar",
        prompt: "Как сказать «Мне тридцать лет»?",
        shortAnswer: "*J'ai trente ans* — через **avoir**, как ES *tengo treinta años*.",
        answer: `Возраст «имеют»: *J'ai trente ans*, *Elle a vingt ans*.

Ошибка русскоговорящих и англоговорящих: *Je suis trente* — так не говорят.`,
        say: "J'ai trente ans.",
        tags: ["introductions"],
      },
      {
        slug: "fr-a1-04-no-article-job",
        cardType: "grammar",
        prompt: "«Я инженер» — «Je suis un ingénieur» или «Je suis ingénieur»?",
        shortAnswer: "*Je suis ingénieur*: после *être* с профессией и национальностью артикля нет.",
        answer: `Как в испанском (*soy ingeniero*), не как в английском (*I am an engineer*).

Артикль появляется, если есть прилагательное: *C'est un bon ingénieur*.`,
        say: "Je suis ingénieur. Je suis russe.",
        tags: ["introductions"],
      },
      {
        slug: "fr-a1-04-francaise",
        cardType: "pronunciation",
        prompt: "Как звучат «français» и «française»?",
        shortAnswer: "[fʁɑ̃sɛ] и [fʁɑ̃sɛz]: в женской форме -e «включает» немую s.",
        answer: `Правило из FR-A1-01: конечная согласная молчит, но перед немой -e звучит. *anglais* [ɑ̃glɛ] — *anglaise* [ɑ̃glɛz], *petit* — *petite*.

Слова на -e не меняются: *russe*, *belge*.`,
        say: "français, française. anglais, anglaise.",
        tags: ["introductions", "sounds"],
      },
      {
        slug: "fr-a1-04-presentez-vous",
        cardType: "dialogue",
        prompt: "Экзаменатор DELF A1 говорит «Présentez-vous». Что сказать в пяти фразах?",
        shortAnswer: "*Je m'appelle… J'ai … ans. Je suis russe. Je suis développeur. J'habite à…*",
        answer: `Шаблон для части 1 устного экзамена:

*Bonjour ! Je m'appelle … . J'ai … ans. Je suis russe. Je suis développeur. J'habite à … . Je parle russe et anglais.*`,
        say: "Bonjour ! Je m'appelle Ivan. J'ai trente ans. Je suis russe. Je suis développeur. J'habite à Paris.",
        tags: ["introductions", "delf"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A1-05
  {
    moduleId: "FR-A1-05",
    goal: "Рассказать о семье и о том, где вы живёте, простыми фразами: глаголы на -er, отрицание ne … pas, предлоги со странами и городами.",
    body: `## Глаголы на -er — самая большая группа

Почти все глаголы на **-er** спрягаются одинаково. Они идут от латинских глаголов на **-āre**, как испанские на **-ar**: *habitāre* → *habiter* (ES *habitar*), *amāre* → *aimer* (ES *amar*).

| | parler — говорить | habiter — жить |
|---|---|---|
| je / j' | parl**e** | habit**e** |
| tu | parl**es** | habit**es** |
| il, elle | parl**e** | habit**e** |
| nous | parl**ons** | habit**ons** |
| vous | parl**ez** | habit**ez** |
| ils, elles | parl**ent** | habit**ent** |

Главное для уха: **-e, -es, -ent звучат одинаково** — никак. *je parle*, *tu parles*, *ils parlent* — все [paʁl]. Слышны только *nous parlons* [paʁlɔ̃] и *vous parlez* [paʁle]. Конечные буквы — остатки латинских окончаний (*-o, -as, -at, -ant*), которые перестали произноситься (правило из FR-A1-01).

*parler* — из народной латыни *\\*parabolāre* «говорить притчами» (от *parabola*); испанское *hablar* — от другого слова, *fābulārī*.

Ещё глаголы на -er: *aimer* (любить), *travailler* (работать; происхождение спорно, часто выводят из *\\*tripaliāre*), *étudier* (учиться), *écouter* (слушать).

## Отрицание: ne … pas

Глагол берут в «рамку»: *Je **ne** parle **pas** français.* Перед гласной *ne* → *n'*: *Je **n'**habite **pas** à Paris.*

Почему два слова: латинское *non* ослабло до *ne*, и его стали подкреплять существительными: *ne … pas* — буквально «ни шагу» (лат. *passum* «шаг»). Потом *pas* стал обязательным. В разговорной речи *ne* часто выпадает: *Je parle pas*, но на экзамене пишите оба.

## Где: à, en, au, aux

| Перед чем | Предлог | Пример |
|---|---|---|
| город | **à** | à Paris, à Madrid |
| страна женского рода (обычно на -e) | **en** | en France, en Espagne, en Russie |
| страна мужского рода | **au** (= à + le) | au Portugal, au Canada |
| страна во множественном числе | **aux** (= à + les) | aux États-Unis |

*à + le* слилось в *au*, *à + les* — в *aux*: два коротких слова срослись в одно, как испанское *a + el* → *al*.

## Семья и дом

*mon, ma, mes* — «мой, моя, мои» (род по существительному, а не по владельцу): *mon frère*, *ma sœur*, *mes parents*.

| Слово | Значение | Откуда |
|---|---|---|
| la famille | семья | лат. *familia* |
| le père, la mère | отец, мать | лат. *patrem*, *mātrem* (ES *padre*, *madre*) |
| le frère, la sœur | брат, сестра | лат. *frātrem*, *soror* |
| le mari, la femme | муж, жена (*femme* — также «женщина») | лат. *marītum*, *fēmina* |
| un enfant, des enfants | ребёнок, дети | лат. *īnfantem* «не говорящий» |
| la maison | дом | лат. *mansiōnem* «место, где остаются» |
| l'appartement | квартира | итал. *appartamento* |
| avec | с | |
| j'aime… | я люблю… | |
| je travaille | я работаю | |

*sœur* сохранило латинский именительный падеж (*soror*), а не винительный, как большинство слов: поэтому оно не похоже на ES *hermana* (та — от другого слова, *germāna*).`,
    traps: `- **-e, -es, -ent молчат**: *ils parlent* — [ilpaʁl], не «парлент».
- **ne перед гласной → n'**: *Je n'aime pas*, а не *Je ne aime pas*.
- **en France, но au Portugal**: предлог выбирается по роду страны. *Le Mexique* — *au Mexique* (мужской, хотя на -e).
- **femme** [fam] — читается «фам», не «фем». И это и «жена», и «женщина».
- **mon/ma по роду предмета**: «мой брат» и «моя сестра» скажет одинаково и мужчина, и женщина: *mon frère*, *ma sœur*.
- **sœur** [sœʁ]: œ — как [ø] из FR-A1-01, но открытее; не «сёр».`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Какие формы звучат одинаково, а какие отличаются на слух? *je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent*",
        reference: "Одинаково [paʁl]: *je parle, tu parles, il parle, ils parlent*. Отличаются: *nous parlons* [paʁlɔ̃], *vous parlez* [paʁle].",
        points: ["parle/parles/parlent — одно звучание", "parlons и parlez отличаются"],
      },
      {
        kind: "transform",
        prompt: "Сделайте фразы отрицательными: *J'habite à Paris. Elle travaille. Nous aimons le vin. Ils parlent anglais.*",
        reference: "*Je n'habite pas à Paris. Elle ne travaille pas. Nous n'aimons pas le vin. Ils ne parlent pas anglais.*",
        points: ["n'habite pas", "ne travaille pas", "n'aimons pas", "ne parlent pas"],
      },
      {
        kind: "produce",
        prompt: "Вставьте à, en, au или aux: *J'habite ___ Madrid. Ma sœur habite ___ France. Mon frère travaille ___ Portugal. Mes parents habitent ___ États-Unis.*",
        reference: "*à Madrid, en France, au Portugal, aux États-Unis.*",
        points: ["à Madrid", "en France", "au Portugal", "aux États-Unis"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «У меня есть брат и сестра. Мой брат живёт в Испании. Я не живу в Париже. Я живу в Лионе с женой».",
        reference: "*J'ai un frère et une sœur. Mon frère habite en Espagne. Je n'habite pas à Paris. J'habite à Lyon avec ma femme.*",
        points: ["j'ai un frère et une sœur", "mon frère habite en Espagne", "je n'habite pas à Paris", "à Lyon avec ma femme"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 1: экзаменатор просит *Parlez de votre famille.* Нажмите «Диктовать» и за 20–30 секунд скажите 4–5 фраз: кто есть в семье, где они живут, кто где работает, одно «не».",
        reference: "*J'ai une sœur et un frère. Ma sœur habite en Espagne. Mon frère travaille à Moscou. Mes parents n'habitent pas en France. J'aime ma famille.*",
        points: ["mon/ma/mes верно по роду", "глаголы на -er в правильной форме", "предлог со страной или городом", "ne … pas"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-05-er-verbs",
        cardType: "grammar",
        prompt: "Проспрягайте «parler» и скажите, какие формы звучат одинаково.",
        shortAnswer: "je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. Звучат одинаково все, кроме *nous* и *vous*.",
        answer: `Глаголы на -er идут от латинских на **-āre** (ES **-ar**). Окончания *-e, -es, -ent* — остатки латинских, которые замолчали.

Слышны только *-ons* [ɔ̃] и *-ez* [e].`,
        say: "je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent",
        tags: ["verbs"],
      },
      {
        slug: "fr-a1-05-ne-pas",
        cardType: "grammar",
        prompt: "Откуда во французском отрицании «pas»?",
        shortAnswer: "От лат. *passum* «шаг»: *ne … pas* — «ни шагу». Сначала подкрепление, потом обязательная часть.",
        answer: `Латинское *non* ослабло до *ne*, и его стали усиливать: *ne … pas* «ни шагу», *ne … point* «ни точки». *pas* победил.

*Je ne parle pas français.* Перед гласной: *Je n'aime pas.* В разговоре *ne* выпадает: *J'aime pas*.`,
        say: "Je ne parle pas français. Je n'aime pas.",
        tags: ["negation"],
      },
      {
        slug: "fr-a1-05-countries",
        cardType: "grammar",
        prompt: "«в Париже», «во Франции», «в Португалии», «в США» — какие предлоги?",
        shortAnswer: "*à Paris*, *en France* (ж. р.), *au Portugal* (м. р., à + le), *aux États-Unis* (мн. ч., à + les).",
        answer: `Город — **à**; страна женского рода — **en**; мужского — **au**; множественного — **aux**.

*au* и *aux* — слияния, как испанское *a + el = al*.`,
        say: "à Paris, en France, au Portugal, aux États-Unis",
        tags: ["places"],
      },
      {
        slug: "fr-a1-05-soeur",
        cardType: "etymology",
        prompt: "Почему «sœur» не похоже на испанское «hermana», а «frère» похоже на «fraternal»?",
        shortAnswer: "*sœur* — из лат. *soror* (именительный падеж), *frère* — из *frātrem*. ES *hermana* — от другого слова, *germāna*.",
        answer: `Большинство французских существительных идут от латинского винительного падежа (*frātrem* → *frère*). *sœur* — редкий случай именительного: *soror* → *sœur*.

Испанский заменил оба слова на *hermano/hermana* (лат. *germānus* «единокровный»). Английский *fraternal*, *sorority* — книжные заимствования из латыни.`,
        etymologyBridge: { root: "лат. soror, frātrem", en: "sorority, fraternal (книжные)", es_pt: "hermana / irmã — от germāna" },
        say: "mon frère, ma sœur",
        tags: ["family"],
      },
      {
        slug: "fr-a1-05-mon-ma",
        cardType: "grammar",
        prompt: "Женщина говорит «мой брат» — «mon frère» или «ma frère»?",
        shortAnswer: "*mon frère*: mon/ma/mes согласуются с предметом, а не с тем, кто говорит.",
        answer: `*mon* — перед мужским родом, *ma* — перед женским, *mes* — перед множественным: *mon père*, *ma mère*, *mes parents*.

Перед женским словом на гласную — тоже *mon*: *mon amie* (чтобы не было стыка двух гласных).`,
        say: "mon frère, ma sœur, mes parents",
        tags: ["family"],
      },
      {
        slug: "fr-a1-05-femme",
        cardType: "pronunciation",
        prompt: "Как читается «femme» и что оно значит?",
        shortAnswer: "[fam] — «фам». «Женщина» и «жена».",
        answer: `Из лат. *fēmina*. В старофранцузском *e* перед носовым согласным стало [a]: поэтому [fam], а не «фем».

*ma femme* — моя жена; *une femme* — женщина.`,
        say: "une femme, ma femme",
        tags: ["family", "sounds"],
      },
    ],
  },

  // ------------------------------------------------------------------ FR-A1-06
  {
    moduleId: "FR-A1-06",
    goal: "Заказать в кафе, купить билет и задать простой вопрос: du / de la, je voudrais, est-ce que.",
    body: `## «Хочу» вежливо: je voudrais

*Je voudrais un café.* — «Я бы хотел(а) кофе». Это условное наклонение глагола *vouloir* «хотеть» (из народной латыни *\\*volēre*, классическая *velle*). Как испанское *quisiera*: прямое *je veux* звучит грубо.

Конец вежливой просьбы — *s'il vous plaît* «пожалуйста» (буквально «если вам угодно»).

## Сколько-то: du, de la, de l'

Когда речь о неисчисляемом (сколько-то хлеба, воды), французский ставит частичный артикль:

| | Пример |
|---|---|
| **du** (= de + le) — мужской | du pain, du vin |
| **de la** — женский | de la bière |
| **de l'** — перед гласной | de l'eau |
| **des** — множественное | des croissants |

*de* по-латыни «из, от»: *du pain* — буквально «из хлеба», часть от целого. Испанский обходится без артикля (*quiero pan*), а французский — нет.

После отрицания всё превращается в **de**: *Je ne voudrais pas de vin.*

Сравните: *un café* — одна чашка (считаем), *du café* — кофе вообще, сколько-то.

## Вопросы: три способа

1. Интонацией: *Vous avez du pain ?* — голос вверх в конце. Самый разговорный.
2. С **est-ce que** [ɛskə] в начале: *Est-ce que vous avez du pain ?* — буквально «есть ли это, что…». Нейтрально, удобно на экзамене.
3. Инверсией: *Avez-vous du pain ?* — глагол перед местоимением, через дефис. Вежливо, письменно.

Вопросительные слова: *combien ?* (сколько — из FR-A1-03), *où ?* (где), *quand ?* (когда), *à quelle heure ?* (во сколько).

## В кафе, в магазине, на вокзале

| Фраза | Значение |
|---|---|
| un café, un thé | кофе, чай |
| de l'eau [lo] | вода |
| de la bière | пиво |
| un croissant | круассан |
| l'addition | счёт (в кафе) |
| un billet pour Lyon | билет до Лиона |
| un aller simple / un aller-retour | билет в одну сторону / туда и обратно |
| le train, le métro | поезд, метро |
| Où est la gare ? | Где вокзал? |
| Voilà. | Вот, пожалуйста. |
| Au revoir ! | До свидания! |

*l'eau* — из лат. *aqua*: за тысячу лет звуки стёрлись почти до одного [o]. Испанский сохранил больше: *agua*.`,
    traps: `- **du pain, а не «de le pain»**: de + le всегда сливается в *du*.
- **После отрицания — de**: *Je n'ai pas de pain*, не *pas du pain*.
- **est-ce que** читается [ɛskə] одним словом, без «эст».
- **l'addition** в кафе — это счёт, а не «сложение» (хотя и это тоже).
- **un billet** — билет и банкнота. *un ticket* — тоже билет (в метро).
- Не говорите **je veux** официанту: это звучит как требование. Только *je voudrais*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Что заказал человек? *Je voudrais un café, de l'eau et deux croissants, s'il vous plaît.*",
        reference: "Кофе (одну чашку), воду и два круассана.",
        points: ["кофе", "вода", "два круассана"],
      },
      {
        kind: "transform",
        prompt: "Задайте каждый вопрос с est-ce que: *Vous avez du pain ? Le train est à dix heures ? Vous parlez anglais ?*",
        reference: "*Est-ce que vous avez du pain ? Est-ce que le train est à dix heures ? Est-ce que vous parlez anglais ?*",
        points: ["est-ce que в начале", "порядок слов не меняется"],
      },
      {
        kind: "produce",
        prompt: "Вставьте du, de la, de l' или de: *Je voudrais ___ pain et ___ eau. Elle voudrait ___ bière. Je ne voudrais pas ___ vin.*",
        reference: "*du pain, de l'eau, de la bière, pas de vin.*",
        points: ["du pain", "de l'eau", "de la bière", "pas de vin"],
      },
      {
        kind: "translate",
        prompt: "DELF A1, диалог на вокзале: переведите реплики. «Здравствуйте! Я бы хотел билет до Лиона, пожалуйста. Сколько с меня? — 45 евро. — Вот. Спасибо, до свидания!»",
        reference: "*Bonjour ! Je voudrais un billet pour Lyon, s'il vous plaît. Ça fait combien ? — Quarante-cinq euros. — Voilà. Merci, au revoir !*",
        points: ["je voudrais un billet pour Lyon", "s'il vous plaît", "ça fait combien", "quarante-cinq euros", "voilà, merci, au revoir"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 3 (диалог): вы в кафе. Нажмите «Диктовать» и за 20–30 секунд закажите напиток и что-то поесть, спросите цену и попрощайтесь.",
        reference: "*Bonjour ! Je voudrais un café et un croissant, s'il vous plaît. Ça fait combien ? Voilà. Merci, au revoir !*",
        points: ["je voudrais", "s'il vous plaît", "вопрос о цене", "приветствие и прощание"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-06-voudrais",
        cardType: "dialogue",
        prompt: "Как вежливо заказать кофе по-французски?",
        shortAnswer: "*Je voudrais un café, s'il vous plaît.*",
        answer: `*je voudrais* — условное наклонение *vouloir* «хотеть», как ES *quisiera*. *Je veux* звучит как требование.

*s'il vous plaît* — «если вам угодно».`,
        say: "Je voudrais un café, s'il vous plaît.",
        tags: ["cafe"],
      },
      {
        slug: "fr-a1-06-partitive",
        cardType: "grammar",
        prompt: "«хлеб», «вода», «пиво» в значении «сколько-то» — какой артикль?",
        shortAnswer: "*du pain*, *de l'eau*, *de la bière*. После отрицания — *de*: *pas de pain*.",
        answer: `Частичный артикль = *de* + определённый: *du* (de + le), *de la*, *de l'*, *des*. *de* по-латыни «из, от» — часть от целого.

Испанский здесь без артикля: *quiero pan* — *je voudrais du pain*.`,
        say: "du pain, de l'eau, de la bière. Je n'ai pas de pain.",
        tags: ["articles"],
      },
      {
        slug: "fr-a1-06-est-ce-que",
        cardType: "grammar",
        prompt: "Какие три способа задать вопрос «У вас есть хлеб?»",
        shortAnswer: "*Vous avez du pain ?* (интонация), *Est-ce que vous avez du pain ?*, *Avez-vous du pain ?* (инверсия).",
        answer: `- Интонация — разговорно.
- *est-ce que* [ɛskə] — нейтрально, порядок слов не меняется.
- Инверсия — вежливо и письменно; глагол и местоимение через дефис.`,
        say: "Est-ce que vous avez du pain ? Avez-vous du pain ?",
        tags: ["questions"],
      },
      {
        slug: "fr-a1-06-eau",
        cardType: "etymology",
        prompt: "Как латинское «aqua» превратилось во французское «eau»?",
        shortAnswer: "*aqua* → старофр. *ewe*, *eaue* → *eau* [o]: звуки стёрлись почти до одного гласного. ES *agua*.",
        answer: `Латинское *aqua* прошло долгий путь сокращений; написание *eau* сохраняет промежуточную стадию, а звучит слово как [o].

Родственники: ES *agua*, PT *água*, EN *aquarium* (книжное заимствование).`,
        etymologyBridge: { root: "лат. aqua", en: "aquarium, aquatic (книжные)", es_pt: "agua / água", phoneticRule: "eau = [o]" },
        say: "de l'eau",
        tags: ["cafe"],
      },
      {
        slug: "fr-a1-06-billet",
        cardType: "dialogue",
        prompt: "Как купить билет до Лиона в одну сторону?",
        shortAnswer: "*Je voudrais un aller simple pour Lyon, s'il vous plaît.*",
        answer: `*un aller simple* — в одну сторону, *un aller-retour* — туда и обратно, *un billet* — билет вообще.

Потом: *Ça fait combien ?* и *À quelle heure est le train ?*`,
        say: "Je voudrais un aller simple pour Lyon, s'il vous plaît.",
        tags: ["transport"],
      },
    ],
  },

  // ------------------------------------------------------------------ FR-A1-07
  {
    moduleId: "FR-A1-07",
    goal: "Заполнить анкету о себе и понять короткое практическое сообщение; aller / faire / venir и ближайшее будущее.",
    body: `## Три частых неправильных глагола

| | aller — идти, ехать | faire — делать | venir — приходить |
|---|---|---|---|
| je | vais | fais | viens |
| tu | vas | fais | viens |
| il, elle | va | fait | vient |
| nous | allons | faisons [fəzɔ̃] | venons |
| vous | allez | faites | venez |
| ils, elles | vont | font | viennent |

**aller** собран из разных корней: *vais, vas, va, vont* — от латинского *vādere* «идти» (ES *voy, vas, va*); *allons, allez, aller* — происхождение спорно (часто выводят из *ambulāre* «гулять»); будущее *j'irai* — от *īre*. Так бывает с самыми частыми глаголами: русское «идти — шёл» тоже из двух корней.

**faire** — из лат. *facere* (ES *hacer*). **venir** — из *venīre* (ES *venir*).

*Je viens de Russie.* — «Я из России» (буквально «прихожу из»).

## Ближайшее будущее: aller + инфинитив

*Je **vais** travailler.* — «Я буду работать / собираюсь работать». Ровно как ES *voy a trabajar* и EN *I'm going to work*, только без предлога.

*Nous allons visiter Paris. Elle va venir à huit heures.* Отрицание обнимает *aller*: *Je **ne** vais **pas** travailler.*

## Анкета DELF A1

В части Production écrite A1 первое задание — заполнить формуляр. Поля:

| Поле | Значение | Пример |
|---|---|---|
| Nom | фамилия | Petrov |
| Prénom | имя | Ivan |
| Date de naissance | дата рождения | le 12 mars 1993 |
| Nationalité | гражданство | russe |
| Adresse | адрес | 15, rue de la Paix, Lyon |
| Profession | профессия | développeur |
| Numéro de téléphone | телефон | 06 12 34 56 78 |
| Adresse e-mail | эл. почта | |
| Langues parlées | языки | russe, anglais |

*Nom* — именно фамилия, а не имя: это ловушка. Номера телефонов читают парами: *zéro six, douze, trente-quatre…*

## Короткое сообщение

*Salut Anna ! Ce soir, je vais au cinéma avec Paul. Tu viens ? Rendez-vous à huit heures devant le cinéma. Marc*

| Слово | Значение |
|---|---|
| salut | привет |
| ce soir | сегодня вечером |
| demain | завтра |
| le cinéma, le restaurant | кино, ресторан |
| Tu viens ? | Ты придёшь? |
| rendez-vous à… | встречаемся в… |
| devant | перед |
| visiter | посещать (место) |`,
    traps: `- **Nom ≠ имя**: *nom* — фамилия, *prénom* — имя.
- **aller à + le → au**: *je vais au cinéma*, *au restaurant*; но *à la gare*, *à Paris* (FR-A1-05).
- **Ближайшее будущее без «à»**: *je vais travailler*, не «je vais à travailler» (испанская привычка *voy a*).
- **vous faites, а не «vous faisez»**: *faire* неправильный (как *vous êtes*, *vous dites*).
- **visiter** — только места. Навестить человека — *rendre visite à*.
- **faisons** читается [fəzɔ̃], не «фезон».`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Прочитайте и ответьте по-русски: кто куда идёт, когда, где встреча? *Salut Anna ! Ce soir, je vais au cinéma avec Paul. Tu viens ? Rendez-vous à huit heures devant le cinéma. Marc*",
        reference: "Марк идёт сегодня вечером в кино с Полем и зовёт Анну; встреча в восемь часов перед кинотеатром.",
        points: ["кино", "сегодня вечером", "в 8 часов", "перед кинотеатром"],
      },
      {
        kind: "transform",
        prompt: "Переведите в ближайшее будущее (aller + инфинитив): *Je travaille. Nous visitons Lyon. Elle vient demain. Ils ne parlent pas.*",
        reference: "*Je vais travailler. Nous allons visiter Lyon. Elle va venir demain. Ils ne vont pas parler.*",
        points: ["je vais travailler", "nous allons visiter", "elle va venir", "ils ne vont pas parler"],
      },
      {
        kind: "produce",
        prompt: "DELF A1, Production écrite, задание 1: заполните анкету о себе по-французски — Nom, Prénom, Date de naissance, Nationalité, Profession, Langues parlées. Можно вымышленные данные.",
        reference: "Например: *Nom : Petrov. Prénom : Ivan. Date de naissance : le 12 mars 1993. Nationalité : russe. Profession : développeur. Langues parlées : russe, anglais.*",
        points: ["Nom — фамилия, Prénom — имя", "дата в формате le + число + месяц + год", "национальность со строчной", "профессия без артикля"],
      },
      {
        kind: "translate",
        prompt: "Переведите сообщение: «Привет, Поль! Завтра я иду в ресторан с Анной. Ты придёшь? Встречаемся в семь часов».",
        reference: "*Salut Paul ! Demain, je vais au restaurant avec Anna. Tu viens ? Rendez-vous à sept heures.*",
        points: ["salut", "demain je vais au restaurant", "avec Anna", "tu viens ?", "rendez-vous à sept heures"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и за 20–30 секунд скажите, откуда вы и что будете делать завтра и в выходные: *Je viens de…*, *Demain, je vais…*, *Ce soir, je vais…* — 3–4 фразы.",
        reference: "*Je viens de Russie. J'habite à Lyon. Demain, je vais travailler. Ce soir, je vais au cinéma avec ma sœur.*",
        points: ["je viens de + страна", "aller + инфинитив", "au / à la верно"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-07-aller",
        cardType: "grammar",
        prompt: "Проспрягайте «aller» и скажите, почему формы такие разные.",
        shortAnswer: "je vais, tu vas, il va, nous allons, vous allez, ils vont. Глагол собран из разных латинских корней.",
        answer: `*vais, vas, va, vont* — от лат. *vādere* (ES *voy, vas, va*); *allons, allez* — происхождение спорно; *j'irai* — от *īre*.

Самые частые глаголы часто так «склеены» (суплетивизм): RU «идти — шёл», EN *go — went*.`,
        etymologyBridge: { root: "лат. vādere + īre; основа all- — спорно", en: "go — went (тоже два корня)", es_pt: "voy, vas, va / vou, vais, vai" },
        say: "je vais, tu vas, il va, nous allons, vous allez, ils vont",
        tags: ["verbs"],
      },
      {
        slug: "fr-a1-07-futur-proche",
        cardType: "grammar",
        prompt: "Как сказать «Я собираюсь работать завтра»?",
        shortAnswer: "*Demain, je vais travailler* — aller + инфинитив, без предлога.",
        answer: `Ближайшее будущее = *aller* в настоящем + инфинитив. Как ES *voy a trabajar*, но **без «à»**.

Отрицание: *Je ne vais pas travailler.*`,
        say: "Demain, je vais travailler.",
        tags: ["verbs", "future"],
      },
      {
        slug: "fr-a1-07-nom-prenom",
        cardType: "false-friend",
        prompt: "В анкете поля «Nom» и «Prénom». Что куда писать?",
        shortAnswer: "**Nom** — фамилия, **Prénom** — имя.",
        answer: `*nom* (лат. *nōmen*) в анкетах — фамилия, а *prénom* — «то, что перед именем», то есть имя.

*Nom : Petrov. Prénom : Ivan.*`,
        say: "Nom : Petrov. Prénom : Ivan.",
        tags: ["forms", "delf"],
      },
      {
        slug: "fr-a1-07-venir-de",
        cardType: "grammar",
        prompt: "Как сказать «Я из России»?",
        shortAnswer: "*Je viens de Russie* — «прихожу из России».",
        answer: `*venir de* + страна или город: *Je viens de Moscou.* С мужскими странами — *du*: *Je viens du Portugal.*

*venir* — из лат. *venīre* (ES *venir*). Формы: je viens, tu viens, il vient, nous venons, vous venez, ils viennent.`,
        say: "Je viens de Russie. Je viens du Portugal.",
        tags: ["verbs", "introductions"],
      },
      {
        slug: "fr-a1-07-faire",
        cardType: "grammar",
        prompt: "«Что вы делаете?» — «Vous faisez» или «Vous faites»?",
        shortAnswer: "*Qu'est-ce que vous faites ?* — форма *faites*, глагол неправильный.",
        answer: `*faire* (лат. *facere*, ES *hacer*): je fais, tu fais, il fait, nous faisons [fəzɔ̃], vous **faites**, ils **font**.

Как *vous êtes*: несколько самых старых глаголов сохранили особую форму для *vous*.`,
        say: "Qu'est-ce que vous faites ? Nous faisons.",
        tags: ["verbs"],
      },
    ],
  },

  // ------------------------------------------------------------------ FR-A1-08
  {
    moduleId: "FR-A1-08",
    goal: "Написать короткую записку или открытку (40–50 слов) и провести простой диалог в магазине или у стойки — как на DELF A1.",
    body: `## Что проверяет DELF A1 в этих заданиях

- **Production écrite, задание 2**: короткий текст 40–50 слов — открытка, записка, сообщение другу. Оценивают: выполнено ли задание (все пункты), связность, слова, грамматика.
- **Production orale, часть 3**: диалог-симуляция 2 минуты — вы покупаете, заказываете, спрашиваете информацию. Экзаменатор играет продавца.

Этот модуль — сборка всего, что было в A1: числа и цены (03), представление (04), семья и место (05), заказ и вопросы (06), будущее и сообщения (07). Новых слов немного.

## Открытка: схема

1. Обращение: *Cher Paul,* / *Chère Anna,* (*cher* — дорогой; у женщины *chère*) или *Salut Anna !*
2. Где вы: *Je suis à Nice avec ma famille.*
3. Что там: *Il fait beau.* (хорошая погода; *il fait* — безличное, из *faire*), *La ville est belle.*
4. Что делаете / будете делать: *Nous visitons la ville. Demain, nous allons à la plage.*
5. Прощание: *À bientôt !* (до скорого) / *Bisous,* (целую — другу) / *Amitiés,* (с дружеским приветом) + имя.

Считайте слова: 40–50 — это 5–7 коротких фраз.

## Новые слова

| Слово | Значение |
|---|---|
| cher, chère | дорогой, дорогая |
| il fait beau / il fait chaud | хорошая погода / жарко |
| la ville, la plage, la mer | город, пляж, море |
| beau, belle | красивый, красивая |
| à bientôt | до скорого |
| bisous | целую (друзьям) |
| je cherche… | я ищу… |
| C'est combien ? | Сколько стоит? |
| Je prends… | Я возьму… |

*cher* — из лат. *cārum* «дорогой» (ES *caro*): то же слово значит и «дорогой по цене» — *C'est cher !* «Это дорого!»

## Диалог в магазине: схема

- **Вы**: *Bonjour madame / monsieur !*
- **Вы**: *Je cherche un sac / Je voudrais…*
- **Продавец**: *Voilà.*
- **Вы**: *C'est combien ?*
- **Продавец**: *Vingt-cinq euros.*
- **Вы**: *C'est cher ! Vous avez un petit sac ?* / *D'accord, je prends.*
- **Вы**: *Merci, au revoir !*

*D'accord* — «хорошо, согласен».`,
    traps: `- **Cher / Chère** по роду адресата: *Cher Paul*, *Chère Anna*. Читаются одинаково [ʃɛʁ].
- **Il fait beau** — не «он делает красиво»: погода всегда через безличное *il fait*.
- **beau / belle**: *un beau sac*, *une belle ville*.
- **Bisous** — только близким. Официально — *Cordialement*.
- **Ответ по заданию**: если в задании три пункта (где вы, что делаете, когда вернётесь), каждый должен быть в тексте — иначе теряете баллы.
- **C'est cher** — «дорого», а не «дорогой» в смысле «милый».`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Прочитайте открытку и ответьте по-русски: где Анна, с кем, какая погода, что они будут делать завтра? *Chère Marie, je suis à Nice avec mes parents. Il fait beau et la mer est belle. Aujourd'hui, nous visitons la ville. Demain, nous allons à la plage. À bientôt ! Bisous, Anna* (*aujourd'hui* — сегодня)",
        reference: "Анна в Ницце с родителями; хорошая погода, красивое море; сегодня осматривают город, завтра идут на пляж.",
        points: ["Ницца", "с родителями", "хорошая погода", "завтра — пляж"],
      },
      {
        kind: "transform",
        prompt: "Сделайте обращения и прилагательные правильными по роду: *Cher Anna. Un belle ville. Une beau plage. Chère Paul.*",
        reference: "*Chère Anna. Une belle ville. Une belle plage. Cher Paul.*",
        points: ["Chère Anna", "une belle ville", "une belle plage", "Cher Paul"],
      },
      {
        kind: "produce",
        prompt: "DELF A1, Production écrite, задание 2: вы в отпуске. Напишите открытку другу (40–50 слов): где вы и с кем, какая погода, что делаете сегодня, что будете делать завтра. Обращение и прощание обязательны.",
        reference: "Например: *Cher Paul, je suis à Lyon avec ma sœur. Il fait beau. Aujourd'hui, nous visitons la ville avec Anna, une amie. Demain, nous allons à la plage. La ville est belle et la mer est belle ! À bientôt ! Bisous, Ivan* (≈45 слов)",
        points: ["обращение и прощание", "где и с кем", "погода", "сегодня и завтра (aller + инфинитив)", "40–50 слов"],
      },
      {
        kind: "translate",
        prompt: "Переведите диалог: «Здравствуйте! Я ищу сумку. — Вот. — Сколько стоит? — Тридцать евро. — Это дорого! У вас есть маленькая сумка? — Да, пятнадцать евро. — Хорошо, беру. Спасибо, до свидания!»",
        reference: "*Bonjour ! Je cherche un sac. — Voilà. — C'est combien ? — Trente euros. — C'est cher ! Vous avez un petit sac ? — Oui, quinze euros. — D'accord, je prends. Merci, au revoir !*",
        points: ["je cherche un sac", "c'est combien", "c'est cher", "vous avez un petit sac", "d'accord, je prends"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 3: вы в магазине и хотите купить хлеб и воду. Нажмите «Диктовать» и сыграйте свою роль за 30–45 секунд: поздоровайтесь, попросите, спросите цену, отреагируйте, заплатите, попрощайтесь.",
        reference: "*Bonjour madame ! Je voudrais du pain et de l'eau, s'il vous plaît. C'est combien ? Trois euros ? D'accord. Voilà. Merci, au revoir !*",
        points: ["приветствие и прощание", "je voudrais + du / de l'", "вопрос о цене", "реакция (d'accord / c'est cher)"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-08-postcard",
        cardType: "dialogue",
        prompt: "Схема открытки для DELF A1 (40–50 слов)?",
        shortAnswer: "Обращение → где и с кем → погода → что делаете → что будете делать → прощание.",
        answer: `*Cher Paul, je suis à Nice avec ma famille. Il fait beau. Aujourd'hui, nous visitons la ville. Demain, nous allons à la plage. À bientôt ! Ivan*

Каждый пункт задания — отдельная фраза: так экзаменатор не пропустит ни одного.`,
        say: "Cher Paul, je suis à Nice avec ma famille. Il fait beau. À bientôt !",
        tags: ["writing", "delf"],
      },
      {
        slug: "fr-a1-08-il-fait-beau",
        cardType: "grammar",
        prompt: "Как сказать «хорошая погода» и «жарко»?",
        shortAnswer: "*Il fait beau. Il fait chaud.* — погода через безличное *il fait*.",
        answer: `*il* здесь никто, как EN *it* в *it's hot*. Глагол — *faire* (FR-A1-07).

*Il fait beau / chaud / froid* — хорошо / жарко / холодно.`,
        say: "Il fait beau. Il fait chaud.",
        tags: ["weather"],
      },
      {
        slug: "fr-a1-08-cher",
        cardType: "etymology",
        prompt: "Почему «cher» — и «дорогой (друг)», и «дорогой (по цене)»?",
        shortAnswer: "Из лат. *cārum* «ценный, милый» — оба значения были уже в латыни. ES *caro* — тоже «дорогой по цене».",
        answer: `*Cher Paul* — «дорогой Поль»; *C'est cher !* — «Это дорого!». Как и в русском «дорогой».

ES *caro* (по цене), *querido* (милый); EN *charity* — от того же корня через лат. *cāritās*.`,
        etymologyBridge: { root: "лат. cārum", en: "charity (через cāritās)", es_pt: "caro" },
        say: "Cher Paul. C'est cher !",
        tags: ["shopping"],
      },
      {
        slug: "fr-a1-08-shop-dialogue",
        cardType: "dialogue",
        prompt: "Пять реплик покупателя в магазине на DELF A1?",
        shortAnswer: "*Bonjour ! — Je cherche… / Je voudrais… — C'est combien ? — D'accord, je prends. — Merci, au revoir !*",
        answer: `Минимальный сценарий части 3 устного экзамена. Добавьте реакцию на цену (*C'est cher !*) и вопрос (*Vous avez un petit sac ?*) — это показывает, что вы ведёте диалог, а не только отвечаете.`,
        say: "Bonjour ! Je cherche un sac. C'est combien ? D'accord, je prends. Merci, au revoir !",
        tags: ["shopping", "delf"],
      },
      {
        slug: "fr-a1-08-beau-belle",
        cardType: "grammar",
        prompt: "«красивый город», «красивая сумка» — beau или belle?",
        shortAnswer: "*une belle ville* (ж. р.), *un beau sac* (м. р.). Стоит перед существительным.",
        answer: `*beau* (м. р.), *belle* (ж. р.) — из лат. *bellus* «милый». Как и *petit*, стоит **перед** существительным.

Не путать с *bon* «хороший»: *un bon vin* — хорошее вино.`,
        say: "une belle ville, un beau sac",
        tags: ["adjectives"],
      },
    ],
  },
];
