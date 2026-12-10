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
    videos: [
      { id: "81_IUit_LLA", title: "Master the 4 French Nasal Vowels: AN IN ON (UN) | Complete Pronunciation Guide 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "xsfdNAPfwoU", title: "🇫🇷 voyelles nasales, liaisons et syllabes complexes", channel: "French School TV" },
      { id: "fhP860SDsgE", title: "Learn French Nasal Vowels The Easy Way | French Pronunciation Basics", channel: "Learn French with Lexie" },
    ],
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
    videos: [
      { id: "6Nf1t1U9EYo", title: "12 French Cognates - Words we use in English and French", channel: "Learn Canadian French with Nat" },
      { id: "CzpvKy6Ub7s", title: "🚀 French Cognates & Faux Amis: Boost Your Vocabulary Fast! 🇫🇷", channel: "Monsieur Martin - French Teacher" },
    ],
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
    videos: [
      { id: "sZ2txUAIv8Q", title: "FRENCH NUMBERS 1-100 - Count in French! | French lesson for beginners", channel: "French avec Ingrid" },
      { id: "PNjhgOgAwCE", title: "Master French Numbers 1-100 in Just 10 Minutes | Beginner French Lesson #frenchgem #learnfrench", channel: "French Gem" },
      { id: "gZN_7KIisTo", title: "Master French Numbers 1-100 Fast (5-Minute Practice)", channel: "Learn French with Lexie" },
    ],
    goal: "Понимать на слух и в тексте число, цену, дату, день недели и время: в объявлении, расписании, табличке с часами работы.",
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

## Дни недели — латинские боги и планеты

| День | Откуда | ES |
|---|---|---|
| lundi | *Lūnae diēs* — день Луны | lunes |
| mardi | *Mārtis diēs* — Марса | martes |
| mercredi | *Mercuriī diēs* — Меркурия | miércoles |
| jeudi | *Iovis diēs* — Юпитера | jueves |
| vendredi | *Veneris diēs* — Венеры | viernes |
| samedi | из *sambati diēs*, от греч. *sabbaton* «суббота» | sábado |
| dimanche | *diēs dominicus* — день Господень | domingo |

Дни и месяцы пишутся **со строчной буквы**. Без артикля — ближайший: *lundi* «в (этот) понедельник»; с *le* — каждый: *le lundi* «по понедельникам».

**du … au …** — «с … по …»: *du lundi au vendredi*, *du 1er septembre au 30 juin*. Так пишут часы работы: *Horaires : du lundi au vendredi, 8 h – 12 h.* В табличках время пишут через **h**: *8 h 30* = 8:30, и счёт идёт до 24: *19 h* = 7 вечера.

На табличках: *ouvert* — открыто, *fermé* — закрыто.

## Части дня и еда

| Слово | Значение |
|---|---|
| le matin | утро; утром |
| le midi | полдень, обеденное время |
| l'après-midi | после полудня, днём |
| le soir | вечер; вечером |
| la nuit | ночь |
| le petit-déjeuner | завтрак |
| le déjeuner | обед |
| le dîner | ужин |

*déjeuner* — из народной латыни *\\*disieiūnāre* «прервать пост» (как EN *breakfast*, «break fast»). Сначала это был утренний приём пищи; в Бельгии и Швейцарии *déjeuner* до сих пор завтрак, а *dîner* — обед.

## По порядку: premier, deuxième

Порядковые числительные — число + **-ième**: *deuxième, troisième, quatrième* (без немой e), *cinquième* (с u). Первый — *premier, première*. *au premier étage* — на втором этаже по-русски: французы считают этажи над первым, *le rez-de-chaussée*.

Времена года: *le printemps* (весна), *l'été* (лето), *l'automne* (осень), *l'hiver* (зима); «летом» — *en été*, но *au printemps*.

## Слова урока

| Слово | Значение |
|---|---|
| un euro, deux euros | евро |
| combien ? | сколько? |
| ça fait… | с вас…, это составляет… |
| il est … heures | сейчас … часов |
| à … heures | в … часов |
| et demie | с половиной |
| le premier | первое (число) |
| lundi … dimanche | дни недели |
| du … au … | с … по … |
| ouvert, fermé | открыто, закрыто |
| le matin, l'après-midi, le soir | утром, днём, вечером |
| le petit-déjeuner, le déjeuner, le dîner | завтрак, обед, ужин |
| deuxième, troisième | второй, третий |
| l'étage | этаж |`,
    traps: `- **70, 80, 90** не переводятся напрямую: 75 — *soixante-quinze* (60 + 15), 92 — *quatre-vingt-douze*. Слушайте до конца.
- *quatre-vingts* пишется с **s**, но *quatre-vingt-un* — без (s только в круглом числе).
- *cent* [sɑ̃] легко спутать с *cinq* [sɛ̃k] и *sans* «без». В цене *cinq* перед согласной часто звучит [sɛ̃]: *cinq pains*.
- *huit* без liaison перед ним: *les huit* [leɥit]. *h* в *heures* немая, поэтому *deux heures* [døzœʁ].
- Даты: «первое мая» — *le premier mai*, а «второе» — уже *le deux mai*, не *deuxième*.
- **au premier étage** — это русский «второй этаж»: первый французский — *le rez-de-chaussée*.
- *lundi* — «в понедельник» (этот), *le lundi* — «по понедельникам».
- Дни и месяцы **со строчной**: *lundi*, *mai*.`,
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
        prompt: "Напишите по-французски: цену 6,50 €; «в понедельник в 10:30»; дату 1 мая; табличку «Открыто с понедельника по пятницу, с 8 до 12».",
        reference: "*six euros cinquante* ; *lundi à dix heures et demie* ; *le premier mai* ; *Ouvert du lundi au vendredi, de 8 h à 12 h.*",
        points: ["six euros cinquante", "lundi à dix heures et demie", "le premier mai", "du lundi au vendredi", "ouvert"],
      },
      {
        kind: "translate",
        prompt: "DELF A1, Compréhension des écrits в миниатюре: прочитайте табличку библиотеки и ответьте по-русски — когда она открывается утром и в какой день открыта после обеда? *Horaires d'ouverture : du lundi au vendredi : 8 h – 12 h ; le samedi : 8 h – 19 h. Fermé le dimanche.*",
        reference: "Утром открывается в 8 часов; после обеда открыта только в субботу (до 19 часов). В воскресенье закрыта.",
        points: ["в 8 часов", "суббота", "воскресенье закрыто"],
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
        slug: "fr-a1-03-days",
        cardType: "etymology",
        prompt: "Откуда названия «lundi», «mardi», «mercredi»?",
        shortAnswer: "От латинских богов-планет: *Lūnae diēs* (Луна), *Mārtis* (Марс), *Mercuriī* (Меркурий). ES *lunes, martes, miércoles*.",
        answer: `| | Откуда |
|---|---|
| lundi | Луна |
| mardi | Марс |
| mercredi | Меркурий |
| jeudi | Юпитер (*Iovis*) |
| vendredi | Венера |
| samedi | греч. *sabbaton* |
| dimanche | *diēs dominicus* «день Господень» |

Пишутся со строчной. *le lundi* — по понедельникам.`,
        etymologyBridge: { root: "лат. Lūnae / Mārtis / Mercuriī diēs", es_pt: "lunes, martes, miércoles (PT считает: segunda-feira…)", en: "Monday — тоже Луна (Moon), но германское" },
        say: "lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche",
        tags: ["dates"],
      },
      {
        slug: "fr-a1-03-du-au",
        cardType: "grammar",
        prompt: "Как прочитать табличку «Ouvert du lundi au vendredi, 8 h – 12 h»?",
        shortAnswer: "«Открыто с понедельника по пятницу, с 8 до 12». *du … au …* = с … по …; *h* = часы, счёт до 24.",
        answer: `*du* = de + le, *au* = à + le. С датами: *du 1er juin au 30 septembre*.

*19 h* — семь вечера; *8 h 30* — половина девятого. *fermé* — закрыто.`,
        say: "Ouvert du lundi au vendredi, de huit heures à midi.",
        tags: ["dates", "time"],
      },
      {
        slug: "fr-a1-03-meals",
        cardType: "etymology",
        prompt: "«petit-déjeuner», «déjeuner», «dîner» — что когда и откуда «déjeuner»?",
        shortAnswer: "Завтрак, обед, ужин. *déjeuner* — из *\\*disieiūnāre* «прервать пост», как EN *breakfast*.",
        answer: `Во Франции: *le petit-déjeuner* утром, *le déjeuner* в полдень, *le dîner* вечером. В Бельгии и Швейцарии сохранился старый порядок: *déjeuner* — завтрак, *dîner* — обед, *souper* — ужин.`,
        etymologyBridge: { root: "нар.-лат. *disieiūnāre", en: "breakfast (break + fast) — та же идея", es_pt: "desayunar (тот же корень)" },
        say: "le petit-déjeuner, le déjeuner, le dîner",
        tags: ["time"],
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
    videos: [
      { id: "H6JeFsRUbnU", title: "Leçon n°1 de français pour débutant : se présenter – communication 1", channel: "Flemotion : apprendre le français" },
      { id: "lq2VoLlt19o", title: "DELF A1 : Production orale - Entretien dirigé", channel: "Français Facile - Easy French" },
      { id: "-jeO3JCr9x4", title: "How to Introduce Yourself in French | Se Présenter en Français | DELF A1, A2 Production Orale |", channel: "Learn French" },
    ],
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
    videos: [
      { id: "FvgEU4_Y_hU", title: "French -ER Verbs in the Present Tense | 6-Minute Lesson", channel: "Learn French with Paul" },
      { id: "njpq5Dooz3E", title: "Parler de la famille en français. Niveau A1 de FLE - Delf A1. English subtitles available !😉", channel: "La prof Elisabeth" },
      { id: "Iyiy7nKnQ4Y", title: "The complete guide of French negation - Part 1 - How to use Ne pas", channel: "The perfect French with Dylane" },
    ],
    goal: "Рассказать о семье, о том, где вы живёте, и о том, что любите делать: глаголы на -er, ne … pas, предлоги со странами, aimer + инфинитив.",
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

## Что вы любите

На устном экзамене DELF A1 в первой части (*entretien dirigé*) спрашивают о вас, семье, **вкусах и занятиях**: *Qu'est-ce que vous aimez ?* — «Что вы любите?»

- **aimer / adorer / détester + существительное с артиклем le, la, les**: *J'aime le sport. J'adore la musique. Je déteste la télévision.* Вкусы — о вещи вообще, поэтому определённый артикль, а не *du*.
- **+ инфинитив**: *J'aime voyager. J'adore danser. Je n'aime pas cuisiner.*
- *aimer bien* — «нравится» (мягче, чем *aimer*): *J'aime bien le cinéma.*

| Слово | Значение |
|---|---|
| le sport, la musique, la télévision | спорт, музыка, телевизор |
| voyager, danser, nager, cuisiner | путешествовать, танцевать, плавать, готовить |
| regarder des films | смотреть фильмы |
| écouter de la musique | слушать музыку |
| jouer au football, au tennis | играть в футбол, в теннис |
| adorer, détester | обожать, ненавидеть |
| mais | но |
| aussi | тоже |

*jouer au football* — *à + le* = *au* (как *au Portugal*). Все глаголы здесь на -er, спрягаются как *parler*.

*sœur* сохранило латинский именительный падеж (*soror*), а не винительный, как большинство слов: поэтому оно не похоже на ES *hermana* (та — от другого слова, *germāna*).`,
    traps: `- **-e, -es, -ent молчат**: *ils parlent* — [ilpaʁl], не «парлент».
- **ne перед гласной → n'**: *Je n'aime pas*, а не *Je ne aime pas*.
- **en France, но au Portugal**: предлог выбирается по роду страны. *Le Mexique* — *au Mexique* (мужской, хотя на -e).
- **femme** [fam] — читается «фам», не «фем». И это и «жена», и «женщина».
- **mon/ma по роду предмета**: «мой брат» и «моя сестра» скажет одинаково и мужчина, и женщина: *mon frère*, *ma sœur*.
- **sœur** [sœʁ]: œ — как [ø] из FR-A1-01, но открытее; не «сёр».
- **J'aime le café**, а не *du café*: о вкусах говорят с *le / la / les*. *du* — «сколько-то» (FR-A1-06).
- *J'aime voyager* — инфинитив сразу, без предлога (не «aimer à», не «aimer de»).`,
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
        prompt: "Переведите: «У меня есть брат и сестра. Мой брат живёт в Испании. Я живу в Лионе с женой. Я люблю путешествовать, но не люблю телевизор».",
        reference: "*J'ai un frère et une sœur. Mon frère habite en Espagne. J'habite à Lyon avec ma femme. J'aime voyager, mais je n'aime pas la télévision.*",
        points: ["j'ai un frère et une sœur", "mon frère habite en Espagne", "à Lyon avec ma femme", "j'aime voyager — без предлога", "je n'aime pas la télévision — с артиклем la"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 1 (около минуты): экзаменатор спрашивает *Parlez de votre famille. Qu'est-ce que vous aimez ?* Нажмите «Диктовать» и за 30–40 секунд скажите 5–6 фраз: кто есть в семье, где они живут, что вы любите и чего не любите.",
        reference: "*J'ai une sœur et un frère. Ma sœur habite en Espagne. Mon frère travaille à Moscou. J'aime le sport et j'adore voyager. Je n'aime pas la télévision.*",
        points: ["mon/ma/mes верно по роду", "глаголы на -er в правильной форме", "предлог со страной или городом", "aimer + le/la или инфинитив", "ne … pas"],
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
        slug: "fr-a1-05-aimer",
        cardType: "grammar",
        prompt: "«Я люблю кофе», «Я люблю путешествовать» — как по-французски?",
        shortAnswer: "*J'aime le café. J'aime voyager.* Вкусы — с *le / la / les*; действие — инфинитив без предлога.",
        answer: `О вкусах говорят о вещи вообще: *J'aime **le** sport, j'adore **la** musique, je déteste **les** films*. Не *du*: это «сколько-то» (*Je voudrais du café*).

С глаголом: *J'aime voyager, je n'aime pas cuisiner.* *aimer bien* — «нравится».`,
        say: "J'aime le café. J'aime voyager. Je n'aime pas la télévision.",
        tags: ["likes"],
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
    videos: [
      { id: "aFpY1SzikNM", title: "French Basics: How to Use 'Du,' 'De La,' & 'Des' for ‘Some’ in Everyday Phrases - A1", channel: "lingoni FRENCH" },
      { id: "6W5orqDqz18", title: "Du, de la, de l', des. Learn French Partitive Articles + De for Quantity + the Negative", channel: "A Green Mouse" },
      { id: "v5vUrZULxdU", title: "Everyday French - du, de la, des - when to use the partitive de", channel: "Little Language School Saint-Junien" },
    ],
    goal: "Заказать в кафе, купить нужное количество, взять билет и расспросить человека о нём самом: du / de la, je voudrais, est-ce que, вопросительные слова.",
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

## Вопросительные слова

| Слово | Значение | Пример |
|---|---|---|
| comment ? | как? | *Comment vous vous appelez ?* (готовая фраза) |
| où ? | где? куда? | *Vous habitez où ?* / *Où habitez-vous ?* |
| quand ? | когда? | *Vous travaillez quand ?* |
| à quelle heure ? | во сколько? | *Le train est à quelle heure ?* |
| combien ? | сколько? | *Vous avez combien d'enfants ?* |
| qu'est-ce que ? | что? | *Qu'est-ce que vous aimez ?* |
| pourquoi ? — parce que | почему? — потому что | *Pourquoi vous habitez à Lyon ? — Parce que je travaille à Lyon.* |
| qui ? | кто? | *Qui est-ce ?* |

**quel, quelle, quels, quelles** — «какой», согласуется с существительным: *Quel âge avez-vous ?* / *Vous avez quel âge ?*, *Quelle est votre nationalité ?*, *Quel sport vous aimez ?* Все четыре формы звучат одинаково [kɛl]. *quel* — из лат. *quālis* «какой» (ES *cuál*).

В разговоре вопросительное слово часто ставят в конец: *Vous habitez où ?* — так проще, и порядок слов не меняется.

## Как это спрашивают на экзамене

Устная часть DELF A1 идёт 5–7 минут, перед ней 10 минут подготовки, три части подряд:

1. *Entretien dirigé* (около минуты, без подготовки): экзаменатор спрашивает о вас — FR-A1-04, FR-A1-05.
2. *Échange d'informations* (около 2 минут): вы тянете **шесть карточек со словами** (*Âge*, *Nationalité*, *Sport*, *Famille*…) и по каждой задаёте экзаменатору вопрос, чтобы узнать его. Слово можно не повторять, главное — тема: карточка *Date de naissance* → *Vous avez quel âge ?*
3. *Dialogue simulé* (около 2 минут): покупка или заказ — цены, количества, оплата, вежливые формулы (этот урок и FR-A1-08).

На ответ экзаменатора реагируйте: *Ah oui ? D'accord ! Moi aussi.* («Правда? Понятно! Я тоже.»)

## Сколько именно: количества

После слова количества — просто **de**, без артикля: *un kilo **de** pommes*, *une bouteille **d'**eau*, *un paquet **de** café*, *deux cents grammes **de** fromage*, *beaucoup **de** pain*. Ср. *du pain* (сколько-то) — *un kilo de pain* (точно).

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
| un kilo de, une bouteille de, un paquet de | килограмм, бутылка, пачка (чего-то) |
| des pommes, du fromage | яблоки, сыр |
| une baguette | багет |
| beaucoup de | много |
| Qu'est-ce que vous voulez ? | Что вы хотите? (вопрос продавца) |

*l'eau* — из лат. *aqua*: за тысячу лет звуки стёрлись почти до одного [o]. Испанский сохранил больше: *agua*.`,
    traps: `- **du pain, а не «de le pain»**: de + le всегда сливается в *du*.
- **После отрицания — de**: *Je n'ai pas de pain*, не *pas du pain*.
- **est-ce que** читается [ɛskə] одним словом, без «эст».
- **l'addition** в кафе — это счёт, а не «сложение» (хотя и это тоже).
- **un billet** — билет и банкнота. *un ticket* — тоже билет (в метро).
- Не говорите **je veux** официанту: это звучит как требование. Только *je voudrais*.
- **un kilo de pommes**, не *un kilo des pommes*: после количества артикль пропадает.
- **Quel âge avez-vous ?** — возраст и здесь через *avoir*. «Сколько вам лет» по-русски — не *combien*.
- **quel / quelle** по роду: *quel sport*, *quelle nationalité*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Что заказал человек? *Je voudrais un café, de l'eau et deux croissants, s'il vous plaît.*",
        reference: "Кофе (одну чашку), воду и два круассана.",
        points: ["кофе", "вода", "два круассана"],
      },
      {
        kind: "transform",
        prompt: "DELF A1, Production orale, часть 2: вам выпали шесть карточек. По каждой задайте экзаменатору один вопрос на «вы»: *Âge — Nationalité — Ville — Profession — Enfants — Sport*.",
        reference: "*Vous avez quel âge ? Quelle est votre nationalité ? Vous habitez où ? Quelle est votre profession ? / Vous êtes professeur ? Vous avez des enfants ? / Vous avez combien d'enfants ? Quel sport vous aimez ? / Vous aimez le sport ?* Принимается любой правильный вопрос по теме карточки, в том числе с est-ce que.",
        points: ["вопрос по каждой из шести карточек", "quel / quelle по роду", "возраст через avoir", "порядок слов правильный (est-ce que, интонация или инверсия)"],
      },
      {
        kind: "produce",
        prompt: "Вставьте du, de la, de l' или de: *Je voudrais ___ pain et ___ eau. Elle voudrait ___ bière. Je ne voudrais pas ___ vin. Je voudrais un kilo ___ pommes et une bouteille ___ eau.*",
        reference: "*du pain, de l'eau, de la bière, pas de vin, un kilo de pommes, une bouteille d'eau.*",
        points: ["du pain", "de l'eau", "de la bière", "pas de vin", "un kilo de / une bouteille d' — без артикля"],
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
        slug: "fr-a1-06-question-words",
        cardType: "grammar",
        prompt: "Как спросить «Где вы живёте?», «Сколько вам лет?», «Что вы любите?»",
        shortAnswer: "*Vous habitez où ? Vous avez quel âge ? Qu'est-ce que vous aimez ?*",
        answer: `*comment* — как, *où* — где, *quand* — когда, *combien* — сколько, *qu'est-ce que* — что, *pourquoi* — почему (*parce que* — потому что), *qui* — кто.

В разговоре вопросительное слово ставят в конец: *Vous habitez où ?* Возраст — через *avoir*: *Vous avez quel âge ?*`,
        say: "Vous habitez où ? Vous avez quel âge ? Qu'est-ce que vous aimez ?",
        tags: ["questions", "delf"],
      },
      {
        slug: "fr-a1-06-quel",
        cardType: "grammar",
        prompt: "«quel» или «quelle»: «Какая у вас национальность?», «Какой спорт вы любите?»",
        shortAnswer: "*Quelle est votre nationalité ? Quel sport vous aimez ?* — по роду существительного; звучат одинаково [kɛl].",
        answer: `*quel* (м. р.), *quelle* (ж. р.), *quels*, *quelles* — из лат. *quālis* (ES *cuál*).

*Quel âge avez-vous ? Quelle heure est-il ? Quels sports vous aimez ?*`,
        say: "Quelle est votre nationalité ? Quel sport vous aimez ?",
        tags: ["questions"],
      },
      {
        slug: "fr-a1-06-quantities",
        cardType: "grammar",
        prompt: "«килограмм яблок», «бутылка воды» — с артиклем или без?",
        shortAnswer: "Без: *un kilo de pommes*, *une bouteille d'eau*. После количества — просто *de*.",
        answer: `*du pain* — сколько-то хлеба; *un kilo de pain* — точное количество, артикль пропадает. Так же *beaucoup de*, *un paquet de*, *deux cents grammes de*.

Ошибка: *un kilo des pommes*.`,
        say: "un kilo de pommes, une bouteille d'eau, beaucoup de pain",
        tags: ["shopping", "articles"],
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
    videos: [
      { id: "4s60l2_eQXw", title: "Indiquer le chemin en français. Niveau A1 de FLE - 😉 English subtitles available!", channel: "La prof Elisabeth" },
      { id: "aya2J5Lb2QI", title: "DEMANDER SON CHEMIN en français - A1+ - Comp. orale", channel: "French with Clémence" },
      { id: "g1lC5xTOfMU", title: "Apprendre le français : Demander son chemin - Vocabulaire et dialogue", channel: "Francisation - FLE" },
    ],
    goal: "Заполнить анкету, понять сообщение о встрече или программе дня, понять, как пройти; aller / faire / venir, ближайшее будущее, повелительное наклонение.",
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

В части Production écrite A1 первое задание — заполнить формуляр (например, в гостинице), 10 полей по баллу. Поля:

| Поле | Значение | Пример |
|---|---|---|
| Nom | фамилия | Petrov |
| Prénom | имя | Ivan |
| Date de naissance | дата рождения | le 12 mars 1993 |
| Nationalité | гражданство | russe |
| Adresse | адрес | 15, rue de la Paix, Lyon |
| Profession | профессия | développeur |
| Numéro de téléphone | телефон | 06 12 34 56 78 |
| Adresse e-mail / Courriel | эл. почта | ivan.petrov@mail.com |
| Code postal | индекс | 69001 |
| Pays | страна | Russie |
| Date | дата заполнения | le 10 décembre 2026 |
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
| visiter | посещать (место) |

## Программа дня

Сообщения на автоответчике и в DELF часто — чей-то день: *Lundi, à neuf heures, vous avez une réunion au bureau. À onze heures, vous avez rendez-vous chez le dentiste. Vous déjeunez avec Madame Seguin à midi.*

| Слово | Значение |
|---|---|
| une réunion | совещание |
| le bureau | офис; письменный стол |
| avoir rendez-vous | иметь встречу, быть записанным |
| chez le dentiste, chez moi | у зубного, у меня дома |
| déjeuner, dîner | обедать, ужинать (глаголы на -er) |
| rentrer | возвращаться домой |
| apporter | принести (с собой) |
| je me lève à… | я встаю в… (готовая фраза) |

*chez* — из латинского *casa* «хижина, дом» (ES, PT *casa*): *chez moi* — буквально «в доме меня».

## Делайте так: повелительное наклонение

Инструкции, таблички и объявления говорят повелительным наклонением. Берётся форма настоящего времени **без местоимения**:

| vous | tu | nous |
|---|---|---|
| Tournez ! | Tourne ! | Tournons ! |
| Allez ! | Va ! | Allons ! |
| Faites ! | Fais ! | Faisons ! |
| Venez ! | Viens ! | Venons ! |

У глаголов на -er и у *aller* в форме на «ты» отпадает **-s**: *tu tournes → Tourne !*, *tu vas → Va !*. С местоимением — через дефис: *Appelez-moi ! Excusez-moi !*

## Как пройти

| Фраза | Значение |
|---|---|
| Allez tout droit. | Идите прямо. |
| Tournez à gauche / à droite. | Поверните налево / направо. |
| Prenez la première rue à droite. | Первая улица направо (*prenez* — готовая форма). |
| à côté de, en face de | рядом с, напротив |
| devant, derrière | перед, за |
| près de, loin de | близко от, далеко от |
| jusqu'à | до |
| l'accueil, les toilettes, l'escalier | стойка регистрации, туалет, лестница |
| la rue, la place, le musée, le parc | улица, площадь, музей, парк |

*à côté de + le* → *à côté du musée*; *en face de la gare*.`,
    traps: `- **Nom ≠ имя**: *nom* — фамилия, *prénom* — имя.
- **aller à + le → au**: *je vais au cinéma*, *au restaurant*; но *à la gare*, *à Paris* (FR-A1-05).
- **Ближайшее будущее без «à»**: *je vais travailler*, не «je vais à travailler» (испанская привычка *voy a*).
- **vous faites, а не «vous faisez»**: *faire* неправильный (как *vous êtes*, *vous dites*).
- **visiter** — только места. Навестить человека — *rendre visite à*.
- **faisons** читается [fəzɔ̃], не «фезон».
- **Tourne !** без -s у глаголов на -er (*tu tournes → Tourne !*), но *Viens !*, *Fais !* с -s.
- **à gauche / à droite** — налево / направо; *tout droit* — прямо (не «направо»!): *droit* — «прямой», от лат. *dīrēctum*.
- **chez** только с людьми: *chez le dentiste*, *chez Marie*; с местами — *à*: *au bureau*, *à la gare*.`,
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
        prompt: "DELF A1, Production écrite, задание 1: вы в гостинице во Франции. Заполните анкету по-французски — Prénom, Date de naissance, Nationalité, Courriel, Adresse, Code postal, Pays, Téléphone, Profession, Date. Можно вымышленные данные.",
        reference: "Например: *Prénom : Ivan. Date de naissance : le 12 mars 1993. Nationalité : russe. Courriel : ivan.petrov@mail.com. Adresse : 15, rue Lénine, Moscou. Code postal : 101000. Pays : Russie. Téléphone : +7 912 345 67 89. Profession : développeur. Date : le 10 décembre 2026.*",
        points: ["все 10 полей заполнены по смыслу", "Prénom — имя, не фамилия", "даты в формате le + число + месяц + год", "национальность со строчной, страна с заглавной", "профессия без артикля"],
      },
      {
        kind: "translate",
        prompt: "Переведите, как объяснить дорогу в библиотеке: «Идите прямо до стойки регистрации, потом поверните налево. Интернет-зал — рядом с туалетом, на втором этаже». (*la salle internet* — интернет-зал)",
        reference: "*Allez tout droit jusqu'à l'accueil, puis tournez à gauche. La salle internet est à côté des toilettes, au premier étage.*",
        points: ["allez tout droit jusqu'à l'accueil", "tournez à gauche", "à côté des toilettes (de + les)", "au premier étage = русский второй"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 1: экзаменатор спрашивает о вашем дне. Нажмите «Диктовать» и за 30–40 секунд скажите 4–5 фраз: откуда вы, во сколько встаёте, где работаете и обедаете, что будете делать вечером.",
        reference: "*Je viens de Russie. Je me lève à sept heures. Je travaille au bureau. Je déjeune à midi avec Anna. Ce soir, je vais dîner chez moi.*",
        points: ["je viens de + страна", "время через à … heures", "глаголы на -er в правильной форме", "aller + инфинитив", "au / chez верно"],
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
        slug: "fr-a1-07-imperative",
        cardType: "grammar",
        prompt: "Как сказать «Поверните налево!» на «вы» и на «ты»?",
        shortAnswer: "*Tournez à gauche !* / *Tourne à gauche !* — форма настоящего времени без местоимения; у -er на «ты» без -s.",
        answer: `*vous tournez → Tournez !*, *tu tournes → Tourne !*, *tu vas → Va !*; *Viens !*, *Fais !* сохраняют -s.

С местоимением — через дефис: *Appelez-moi !*`,
        say: "Tournez à gauche ! Allez tout droit ! Appelez-moi !",
        tags: ["imperative", "directions"],
      },
      {
        slug: "fr-a1-07-directions",
        cardType: "dialogue",
        prompt: "«прямо», «налево», «направо», «рядом с», «напротив» — по-французски?",
        shortAnswer: "*tout droit*, *à gauche*, *à droite*, *à côté de*, *en face de*.",
        answer: `*Allez tout droit jusqu'à la place, puis tournez à droite. Le musée est en face de la gare, à côté du parc.*

Ловушка: *tout droit* — прямо, *à droite* — направо (*droit* «прямой», от лат. *dīrēctum*).`,
        say: "Allez tout droit, puis tournez à droite. Le musée est à côté du parc.",
        tags: ["directions"],
      },
      {
        slug: "fr-a1-07-chez",
        cardType: "etymology",
        prompt: "Откуда «chez» и когда его ставить?",
        shortAnswer: "Из лат. *casa* «дом» (ES *casa*): *chez le dentiste*, *chez moi* — у кого-то, у человека.",
        answer: `*chez* + человек или профессия: *chez Marie*, *chez le médecin*, *chez moi*. С местом — *à*: *au bureau*, *à la gare*.

Из *casa* через старофранцузское *chiés*: *ca-* → *cha-/che-*, тот же сдвиг, что в *cantāre* → *chanter*.`,
        etymologyBridge: { root: "лат. casa «хижина, дом»", es_pt: "casa / en casa de", phoneticRule: "ca- → ch-: casa → chez, cantāre → chanter" },
        say: "J'ai rendez-vous chez le dentiste. Je dîne chez moi.",
        tags: ["places"],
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
    videos: [
      { id: "okH_2NU8Qb4", title: "Ecrire une carte postale- DELF A1", channel: "HoLa French : Français pour tous" },
      { id: "QiPspAW_k0Y", title: "How to write a postcard in French: DELF A1, with Jenny at your fingertips", channel: "French Action" },
      { id: "iUFE_05QA4w", title: "DELF A1 *** PRODUCTION ÉCRITE--- un FORMULAIRE à remplir et une CARTE POSTALE à écrire", channel: "La France TCF-DELF-DALF" },
    ],
    goal: "Написать открытку или письмо-приглашение (от 40 слов) и провести диалог в магазине: цена, цвет, размер, оплата — как на DELF A1.",
    body: `## Что проверяет DELF A1 в этих заданиях

- **Production écrite, задание 2** (15 баллов из 25): текст **не меньше 40 слов** — открытка, сообщение, письмо другу. В официальном демо-варианте — письмо французскому другу с приглашением приехать в вашу страну на каникулы и рассказом, чем вы можете заняться вместе. Оценивают: выполнено ли задание (все пункты), связность, слова, грамматика. Пишите 50–60 слов: запас на случай ошибки.
- **Production orale, часть 3** (около 2 минут): диалог-симуляция — вы покупаете или заказываете, спрашиваете цену, количество, цвет, размер и платите. Для оплаты дают фотографии монет и купюр. Экзаменатор играет продавца; не забудьте поздороваться и вежливые формулы.

Этот модуль — сборка всего, что было в A1: числа и цены (03), представление (04), семья и место (05), заказ и вопросы (06), будущее и сообщения (07). Новых слов немного.

## Открытка: схема

1. Обращение: *Cher Paul,* / *Chère Anna,* (*cher* — дорогой; у женщины *chère*) или *Salut Anna !*
2. Где вы: *Je suis à Nice avec ma famille.*
3. Что там: *Il fait beau.* (хорошая погода; *il fait* — безличное, из *faire*), *La ville est belle.*
4. Что делаете / будете делать: *Nous visitons la ville. Demain, nous allons à la plage.*
5. Прощание: *À bientôt !* (до скорого) / *Bisous,* (целую — другу) / *Amitiés,* (с дружеским приветом) + имя.

Считайте слова: 40 слов — это 5–7 коротких фраз.

## Письмо-приглашение: могу и хочу

Два глагола для приглашения, оба неправильные:

| | pouvoir — мочь | vouloir — хотеть |
|---|---|---|
| je | peux | veux |
| tu | peux | veux |
| il, elle, on | peut | veut |
| nous | pouvons | voulons |
| vous | pouvez | voulez |
| ils, elles | peuvent | veulent |

После них — инфинитив: *Tu veux venir en Russie ? Nous pouvons visiter Moscou.* *pouvoir* — из народной латыни *\\*potēre* (классическое *posse*; ES *poder*). *je voudrais* из FR-A1-06 — вежливая форма того же *vouloir*.

**on** в разговоре значит «мы»: *On peut aller à la plage* = *Nous pouvons aller à la plage*. Глагол — как у *il*. Слово из лат. *homo* «человек»: «человек может…».

Схема письма: *Cher Paul, tu veux venir en Russie en juillet ? Il fait chaud et on peut visiter Moscou. Nous pouvons aller au musée, nager et faire du sport. Le soir, on peut dîner au restaurant. Viens ! Appelle-moi ! Bisous, Ivan*

## Погода

*Il fait beau / chaud / froid.* — хорошо / жарко / холодно. *Il pleut* — идёт дождь; *il neige* — идёт снег; *il y a du soleil* — солнечно. С «если»: *S'il fait beau, on va au parc. S'il pleut, on va au musée.* (*si + il* → *s'il*)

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
| il pleut, il fait froid | идёт дождь, холодно |
| on peut… | можно, мы можем… |
| ensemble | вместе |
| les vacances | каникулы, отпуск |
| la couleur, la taille | цвет, размер |
| un pull, une robe, un sac | свитер, платье, сумка |
| noir, blanc, rouge, bleu, vert | чёрный, белый, красный, синий, зелёный |
| grand, petit | большой, маленький |
| un billet de 20 euros, une pièce de 2 euros | купюра в 20 евро, монета в 2 евро |
| la monnaie | сдача; мелочь |

*cher* — из лат. *cārum* «дорогой» (ES *caro*): то же слово значит и «дорогой по цене» — *C'est cher !* «Это дорого!»

## Диалог в магазине: схема

- **Вы**: *Bonjour madame / monsieur !*
- **Вы**: *Je cherche un sac / Je voudrais…*
- **Продавец**: *Voilà.*
- **Вы**: *C'est combien ?*
- **Продавец**: *Vingt-cinq euros.*
- **Вы**: *C'est cher ! Vous avez un petit sac ?* / *D'accord, je prends.*
- **Вы**: *Merci, au revoir !*

*D'accord* — «хорошо, согласен».

## Цвет, размер, оплата

- Цвет — **после** существительного и согласуется: *un sac noir*, *une robe noire*, *des sacs noirs*. А *petit, grand, beau, bon* — перед: *un petit sac noir*.
- *Vous avez ce sac en bleu ?* — «У вас есть эта сумка в синем?»
- Размер: *Quelle taille ? — Je fais du 40.* (одежда), *Je fais du 42* (обувь — тоже *faire du*).
- Оплата: *Voilà vingt euros.* — *Voilà votre monnaie.* («Вот ваша сдача.») *Je paie par carte* — картой; *en espèces* — наличными.`,
    traps: `- **Cher / Chère** по роду адресата: *Cher Paul*, *Chère Anna*. Читаются одинаково [ʃɛʁ].
- **Il fait beau** — не «он делает красиво»: погода всегда через безличное *il fait*.
- **beau / belle**: *un beau sac*, *une belle ville*.
- **Bisous** — только близким. Официально — *Cordialement*.
- **Ответ по заданию**: если в задании три пункта (где вы, что делаете, когда вернётесь), каждый должен быть в тексте — иначе теряете баллы.
- **C'est cher** — «дорого», а не «дорогой» в смысле «милый».
- **Цвет после существительного**: *un sac noir*, не *un noir sac*.
- **pouvoir / vouloir + инфинитив** без предлога: *Tu veux venir ?*, *On peut nager.*
- **on + форма il**: *on peut*, *on va* — не *on pouvons*.
- **Меньше 40 слов** — штраф: считайте слова, задание это требует.`,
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
        prompt: "DELF A1, Production écrite, задание 2 (как в официальном демо-варианте): напишите письмо французскому другу или подруге — пригласите приехать в вашу страну на каникулы и расскажите, чем вы можете заняться вместе. Не меньше 40 слов, обращение и прощание обязательны.",
        reference: "Например: *Chère Julie, tu veux venir en Russie pendant les vacances, en juillet ? Il fait chaud et la ville est belle. Nous pouvons visiter Moscou ensemble, aller au musée et nager. Le soir, on peut dîner au restaurant avec ma famille. S'il pleut, on va au cinéma. Appelle-moi ! Bisous, Ivan* (≈55 слов; *pendant* — во время)",
        points: ["обращение и прощание", "приглашение: tu veux venir … ?", "2–3 занятия вместе: nous pouvons / on peut + инфинитив", "когда (месяц или каникулы)", "не меньше 40 слов"],
      },
      {
        kind: "translate",
        prompt: "Переведите диалог: «Здравствуйте! Я ищу сумку. — Вот. — Сколько стоит? — Тридцать евро. — Это дорого! У вас есть маленькая сумка? — Да, пятнадцать евро. — Хорошо, беру. Спасибо, до свидания!»",
        reference: "*Bonjour ! Je cherche un sac. — Voilà. — C'est combien ? — Trente euros. — C'est cher ! Vous avez un petit sac ? — Oui, quinze euros. — D'accord, je prends. Merci, au revoir !*",
        points: ["je cherche un sac", "c'est combien", "c'est cher", "vous avez un petit sac", "d'accord, je prends"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 3: вы в магазине одежды и хотите купить свитер (*un pull*). Нажмите «Диктовать» и сыграйте свою роль за 40–60 секунд: поздоровайтесь, скажите, что ищете, назовите цвет и размер, спросите цену, отреагируйте, заплатите купюрой, попрощайтесь.",
        reference: "*Bonjour madame ! Je cherche un pull. Vous avez ce pull en bleu ? Je fais du 40. C'est combien ? Quarante euros ? C'est cher ! … D'accord, je prends. Voilà cinquante euros. Merci, au revoir !*",
        points: ["приветствие, вежливость, прощание", "цвет после существительного", "размер: je fais du …", "вопрос о цене и реакция", "оплата: voilà … euros"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-08-postcard",
        cardType: "dialogue",
        prompt: "Схема открытки или письма для DELF A1 (не меньше 40 слов)?",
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
        slug: "fr-a1-08-pouvoir-vouloir",
        cardType: "grammar",
        prompt: "Проспрягайте «pouvoir» и «vouloir» и пригласите друга: «Хочешь приехать? Мы можем посетить Париж».",
        shortAnswer: "je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent; je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent. *Tu veux venir ? Nous pouvons visiter Paris.*",
        answer: `После обоих — инфинитив без предлога. *pouvoir* — из нар.-лат. *\\*potēre* (ES *poder*); *vouloir* — из *\\*volēre* (*je voudrais* — его вежливая форма).

Разговорно: *On peut visiter Paris* — «мы можем».`,
        etymologyBridge: { root: "нар.-лат. *potēre, *volēre (класс. posse, velle)", es_pt: "poder / querer (другой корень)" },
        say: "Tu veux venir ? Nous pouvons visiter Paris. On peut nager.",
        tags: ["verbs", "writing"],
      },
      {
        slug: "fr-a1-08-on",
        cardType: "grammar",
        prompt: "Что значит «on» в «On peut aller à la plage»?",
        shortAnswer: "«Мы» (разговорно) или «люди вообще». Глагол — как у *il*: *on peut*, *on va*.",
        answer: `*on* — из лат. *homo* «человек». *On peut aller à la plage* = *Nous pouvons aller à la plage*. В объявлениях — «вообще»: *Ici, on parle anglais* — «Здесь говорят по-английски».`,
        etymologyBridge: { root: "лат. homo «человек»", en: "ср. one в one can…" },
        say: "On peut aller à la plage. Ici, on parle anglais.",
        tags: ["pronouns"],
      },
      {
        slug: "fr-a1-08-colours",
        cardType: "grammar",
        prompt: "«чёрная сумка», «маленькая синяя сумка» — порядок слов?",
        shortAnswer: "*un sac noir*, *un petit sac bleu*: цвет после существительного, *petit / grand / beau / bon* — перед.",
        answer: `Цвет согласуется: *un sac noir*, *une robe noire*, *des sacs noirs*. *Vous avez ce sac en bleu ?* — «есть ли в синем?»

Размер: *Je fais du 40.*`,
        say: "un sac noir, un petit sac bleu. Je fais du quarante.",
        tags: ["shopping", "adjectives"],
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
