// FR A1 lessons (DELF A1), in syllabus order. Format and rules: CLAUDE.md,
// "Writing a lesson". A1 starts from zero: every French word a task needs is
// taught in that lesson or an earlier one. Explanations in Russian through B1,
// examples in French.

export const a1 = [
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

  // ------------------------------------------------------------------ FR-A1-41
  {
    moduleId: "FR-A1-41",
    videos: [
      { id: "TblszzYQF2o", title: "Common French Greetings: Bonjour, Au revoir, Salut", channel: "Comme une Française" },
      { id: "PaOVHdpRAK8", title: "The French Alphabet (French Essentials Lesson 3)", channel: "Learn French With Alexa" },
      { id: "MM47nY7Ym1Q", title: "Bonjour en Français et d'autres Façons de Saluer en Français 🤚 (salut, hello...)", channel: "Français avec Pierre" },
    ],
    goal: "Поздороваться и попрощаться в нужном регистре (*tu* или *vous*), продиктовать по буквам имя и email и попросить повторить, если не поняли.",
    body: `## Ты или вы: как в русском

Во французском, как и в русском, есть два «ты»: **tu** — для друзей, семьи, детей и коллег, которые сами предложили; **vous** — для незнакомых, старших, на работе, в магазине и на экзамене. *vous* — это ещё и множественное «вы», как в русском.

Различие пришло из латыни поздней Империи, где к императору обращались во множественном числе (*vōs*). Русское «вы» устроено так же, только появилось позже. Английский, наоборот, потерял своё *thou* и оставил одно *you*.

**На экзамене DELF и с незнакомыми — всегда vous**, пока вам не предложат *On se tutoie ?* («Перейдём на ты?»).

## Здравствуйте и до свидания

| С vous (нейтрально, вежливо) | С tu (по-дружески) | Значение |
|---|---|---|
| Bonjour, madame. Bonjour, monsieur. | Salut ! | Здравствуйте / привет |
| Bonsoir. | Salut ! | Добрый вечер (после ~18 часов) |
| Comment allez-vous ? | Ça va ? | Как дела? |
| Je vais bien, merci. Et vous ? | Ça va bien. Et toi ? | Хорошо, спасибо. А вы / а ты? |
| Au revoir, madame. | Salut ! Ciao ! | До свидания / пока |
| Bonne journée ! Bonne soirée ! | | Хорошего дня / вечера! |
| À bientôt ! | À bientôt ! | До скорого! |

- **salut** — от латинского *salūtem* «здоровье», как ES *salud* и русское «здравствуй» (желаем здоровья). Им здороваются и прощаются, но только на «ты».
- **bonjour** — *bon* + *jour* «день» (лат. *diurnum*), как ES *buenos días*. С *bonjour* начинается любой разговор во Франции: в магазине, в автобусе, у врача. Без него вас сочтут грубым.
- **au revoir** — буквально «до нового свидания» (*revoir* — «увидеть снова»), калька с русским «до свидания» почти полная.
- К незнакомым добавляют **madame / monsieur** без фамилии: *Bonjour, madame.* Это нормальная вежливость, а не официоз.
- *Comment allez-vous ?* — «как вы поживаете», буквально «как вы идёте». Ответ: *Je vais bien* «я иду хорошо». *Ça va ?* — «оно идёт?», ответ *Ça va* или *Ça va bien*.

## Вежливые слова

| Слово | Значение | Откуда |
|---|---|---|
| s'il vous plaît / s'il te plaît | пожалуйста (букв. «если вам / тебе угодно») | лат. *placēre* «нравиться», ES *por favor* — другое слово |
| merci | спасибо | лат. *mercēdem* «плата, награда», ES *merced* «милость» |
| pardon | простите (чтобы пройти, переспросить) | от *per-dōnāre* «отдать полностью» |
| excusez-moi / excuse-moi | извините / извини (чтобы обратиться) | лат. *excūsāre* |
| de rien | не за что | букв. «ни за что» |

## Если не поняли

Это главные фразы экзамена: экзаменатор DELF их ждёт и не снижает за них балл.

- *Pardon ?* — Простите? (переспросить)
- *Je ne comprends pas.* — Я не понимаю. (*comprendre* — лат. *comprehendere*, EN *comprehend*)
- *Vous pouvez répéter, s'il vous plaît ?* — Можете повторить, пожалуйста?
- *Plus lentement, s'il vous plaît.* — Помедленнее, пожалуйста.
- *Comment ça s'écrit ?* — Как это пишется?

## Алфавит: где ошибаются русские

Большинство букв звучат предсказуемо: B [be], D [de], F [ɛf], L [ɛl], M [ɛm], N [ɛn], O [o], P [pe], S [ɛs], T [te], V [ve], Z [zɛd]. Ловушки:

| Буква | Звук | Ловушка |
|---|---|---|
| A | [a] | |
| E | [ə] | не «е», а короткий нейтральный звук |
| I | [i] | путают с E |
| G | [ʒe] | не «гэ» |
| J | [ʒi] | G и J — пара наоборот по сравнению с английским |
| H | [aʃ] | «аш» |
| Q | [ky] | |
| R | [ɛʁ] | французское r |
| U | [y] | губы трубочкой, как в *tu* |
| W | [dublə ve] | «двойное v» |
| X | [iks] | |
| Y | [igʁɛk] | «греческое i» |
| C | [se] | |
| K | [ka] | |

Значки тоже диктуют:

- **é** — *e accent aigu*, **è** — *e accent grave*, **ê** — *e accent circonflexe*, **ç** — *c cédille*.
- Две одинаковые буквы: *deux L*, *deux N* (*Anne* — A, deux N, E).
- Заглавная: *majuscule*, строчная: *minuscule*.

## Email по буквам

| Символ | Как сказать |
|---|---|
| @ | arobase |
| . | point |
| - | tiret |
| _ | tiret bas |

*ivan.petrov@mail.ru* — «I, V, A, N, point, P, E, T, R, O, V, arobase, mail, point, R, U».

## Как назвать имя

*Je m'appelle Ivan.* — Меня зовут Иван (готовая фраза; подробно разберём её в модуле «Представиться»). Вопрос: *Comment vous appelez-vous ?* или *Comment tu t'appelles ?*

## Слова урока

| Слово | Значение |
|---|---|
| salut | привет / пока (на «ты») |
| bonsoir | добрый вечер |
| au revoir | до свидания |
| à bientôt | до скорого |
| bonne journée, bonne soirée | хорошего дня, вечера |
| madame, monsieur | госпожа, господин (обращение) |
| Ça va ? Ça va bien. | Как дела? Хорошо. |
| Comment allez-vous ? Je vais bien. | Как вы поживаете? Хорошо. |
| et toi ? et vous ? | а ты? а вы? |
| s'il vous plaît, s'il te plaît | пожалуйста |
| pardon, excusez-moi | простите, извините |
| de rien | не за что |
| je ne comprends pas | я не понимаю |
| Vous pouvez répéter ? | Можете повторить? |
| Comment ça s'écrit ? | Как это пишется? |
| je m'appelle… | меня зовут… |
| arobase, point, tiret | @, точка, дефис |`,
    traps: `- **Не смешивать регистры**: *Salut, madame !* звучит странно. *Salut* — только на «ты», с *madame / monsieur* — *Bonjour*.
- **Bonjour вечером** после 18–19 часов меняют на *Bonsoir*. *Bonne nuit* — только «спокойной ночи» перед сном, это не приветствие.
- **G и J**: французское G [ʒe], J [ʒi]; по английской привычке их путают местами.
- **E и I**: E [ə], I [i]. Русскому уху хочется сказать «е» вместо E.
- **U [y]** при диктовке — не «у»: «у» — это OU.
- **excusez-moi** и **pardon**: *excusez-moi* — чтобы обратиться («извините, …»), *pardon* — чтобы пройти или переспросить.
- **H не звучит** в словах (*hôpital* [ɔpital]), но буква называется [aʃ].`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Кому вы говорите «tu», а кому «vous»? 1) другу; 2) продавщице в булочной; 3) экзаменатору DELF; 4) ребёнку; 5) двум друзьям сразу.",
        reference: "1) *tu*; 2) *vous*; 3) *vous*; 4) *tu*; 5) *vous* — множественное «вы» для двух и больше, даже если каждому вы говорите *tu*.",
        points: ["другу и ребёнку — tu", "продавщице и экзаменатору — vous", "двум друзьям — vous (множественное)"],
      },
      {
        kind: "transform",
        prompt: "Переведите разговор с «ты» на «вы» (вы говорите с незнакомой женщиной): *Salut ! Ça va ? — Ça va bien, merci. Et toi ? — Salut, à bientôt !*",
        reference: "*Bonjour, madame. Comment allez-vous ? — Je vais bien, merci. Et vous ? — Au revoir, madame. Bonne journée !* (или *À bientôt*).",
        points: ["Salut → Bonjour, madame", "Ça va ? → Comment allez-vous ?", "Et toi ? → Et vous ?", "прощание через Au revoir"],
      },
      {
        kind: "produce",
        prompt: "Запишите, как вы продиктуете по-французски по буквам: имя *Julie*, фамилию *Hugo* и email *anna_g@mail.fr*.",
        reference: "*Julie*: J [ʒi], U [y], L [ɛl], I [i], E [ə]. *Hugo*: H [aʃ], U [y], G [ʒe], O [o]. *anna_g@mail.fr*: A, deux N, A, tiret bas, G [ʒe], arobase, M, A, I, L, point, F, R.",
        points: ["J — [ʒi], G — [ʒe]", "U — [y], E — [ə], I — [i]", "H — [aʃ]", "deux N", "tiret bas, arobase, point"],
      },
      {
        kind: "translate",
        prompt: "Переведите на французский (вы говорите с экзаменатором): «Простите? Я не понимаю. Можете повторить, пожалуйста? Как это пишется?»",
        reference: "*Pardon ? Je ne comprends pas. Vous pouvez répéter, s'il vous plaît ? Comment ça s'écrit ?*",
        points: ["Pardon ?", "Je ne comprends pas", "Vous pouvez répéter, s'il vous plaît ?", "Comment ça s'écrit ?"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и скажите вслух, как на экзамене: *Bonjour, madame. Je m'appelle …* (ваше имя), а затем продиктуйте имя по буквам. Закончите: *Merci. Au revoir, madame. Bonne journée !*",
        reference: "*Bonjour, madame. Je m'appelle Ivan : I, V, A, N. Merci. Au revoir, madame. Bonne journée !* — следите за [ʁ] в *bonjour*, *merci*, *au revoir* и за тем, чтобы I звучала [i], а не «ай».",
        points: ["приветствие с madame", "je m'appelle + имя", "имя по буквам с французскими названиями букв", "прощание"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-41-tu-vous",
        cardType: "grammar",
        prompt: "Когда говорить «tu», а когда «vous»?",
        shortAnswer: "*tu* — друзьям, семье, детям; *vous* — незнакомым, старшим, на работе, на экзамене и любой группе людей. Как русское «ты / вы».",
        answer: `Различие ты / вы во французском устроено как в русском: *vous* — и вежливое, и множественное.

Пока собеседник не предложил *On se tutoie ?*, говорите *vous*. На DELF — всегда *vous*.

*Salut* и *Ça va ?* — только на «ты»; на «вы» — *Bonjour* и *Comment allez-vous ?*`,
        say: "Salut, ça va ? Bonjour, madame, comment allez-vous ?",
        tags: ["greetings", "register"],
      },
      {
        slug: "fr-a1-41-salut",
        cardType: "etymology",
        prompt: "Откуда «salut» и почему им здороваются?",
        shortAnswer: "Лат. *salūtem* «здоровье» (ES *salud*). Как русское «здравствуй»: при встрече желают здоровья.",
        answer: `*salut* < лат. *salūs, salūtem* «здоровье, благополучие». Отсюда же ES *salud*, EN *salute*, *salutation*.

Русское «здравствуй» — та же идея: пожелание здоровья. Во французском *salut* — неформальное «привет» и «пока», только на «ты».`,
        etymologyBridge: { root: "лат. salūs, salūtem «здоровье»", ru: "здравствуй (та же идея, другой корень)", en: "salute, salutation", es_pt: "ES salud, PT saúde" },
        say: "Salut !",
        tags: ["greetings"],
      },
      {
        slug: "fr-a1-41-bonjour-bonsoir",
        cardType: "dialogue",
        prompt: "Как поздороваться с продавцом в 10 утра и в 8 вечера?",
        shortAnswer: "Утром и днём — *Bonjour, monsieur / madame*; вечером — *Bonsoir, monsieur / madame*.",
        answer: `*Bonjour* (*bon* + *jour* «день») — до вечера; *Bonsoir* — примерно после 18–19 часов. К незнакомым добавляют *madame* или *monsieur* без фамилии.

*Bonne nuit* — только «спокойной ночи», не приветствие.`,
        say: "Bonjour, monsieur. Bonsoir, madame.",
        tags: ["greetings"],
      },
      {
        slug: "fr-a1-41-ne-comprends-pas",
        cardType: "dialogue",
        prompt: "Как попросить экзаменатора повторить, если вы не поняли?",
        shortAnswer: "*Pardon ? Je ne comprends pas. Vous pouvez répéter, s'il vous plaît ?*",
        answer: `Эти фразы на DELF не снижают балл, а показывают, что вы умеете управлять разговором.

- *Pardon ?* — Простите?
- *Je ne comprends pas.* — Я не понимаю.
- *Vous pouvez répéter, s'il vous plaît ?* — Можете повторить?
- *Plus lentement, s'il vous plaît.* — Помедленнее.`,
        say: "Pardon ? Je ne comprends pas. Vous pouvez répéter, s'il vous plaît ?",
        tags: ["exam", "survival"],
      },
      {
        slug: "fr-a1-41-g-j",
        cardType: "pronunciation",
        prompt: "Как называются по-французски буквы G и J?",
        shortAnswer: "G — [ʒe] («жэ»), J — [ʒi] («жи»). Наоборот по сравнению с английским.",
        answer: `При диктовке имени это главная ловушка:

| Буква | FR | EN |
|---|---|---|
| G | [ʒe] | [dʒiː] |
| J | [ʒi] | [dʒeɪ] |

Ещё: E [ə], I [i], U [y], H [aʃ], W [dublə ve], Y [igʁɛk].`,
        say: "G, J. E, I, U. H, W, Y.",
        tags: ["alphabet"],
      },
      {
        slug: "fr-a1-41-email",
        cardType: "dialogue",
        prompt: "Как продиктовать по-французски символы @, точку и подчёркивание в email?",
        shortAnswer: "@ — *arobase*, точка — *point*, _ — *tiret bas*, дефис — *tiret*.",
        answer: `*anna_g@mail.fr*: A, deux N, A, tiret bas, G, arobase, M, A, I, L, point, F, R.

Две одинаковые буквы подряд — *deux N*, *deux L*.`,
        say: "anna, tiret bas, g, arobase, mail, point, f, r",
        tags: ["alphabet", "email"],
      },
      {
        slug: "fr-a1-41-svp",
        cardType: "etymology",
        prompt: "Что буквально значит «s'il vous plaît»?",
        shortAnswer: "«Если вам угодно»: *plaire* «нравиться» < лат. *placēre* (EN *please*, *pleasure*).",
        answer: `*s'il vous plaît* = *si* «если» + *il* «это» + *vous plaît* «вам нравится». На «ты» — *s'il te plaît*.

Английское *please* — сокращённое *if you please*, заимствованное из французского. Корень тот же: лат. *placēre*.`,
        etymologyBridge: { root: "лат. placēre «нравиться»", en: "please, pleasure", es_pt: "ES placer «удовольствие»" },
        say: "s'il vous plaît, s'il te plaît",
        tags: ["politeness"],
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
  // ------------------------------------------------------------------ FR-A1-42
  {
    moduleId: "FR-A1-42",
    videos: [
      { id: "mikQZVl13VY", title: "The French Possessive Adjectives - Mon Ma Mes // French Grammar Course // Lesson 10 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "oNfTB-_xWbY", title: "CE CET CETTE CES: Adjectifs Démonstratifs en Français 🎓", channel: "Français avec Pierre" },
      { id: "yquUi1iTwWw", title: "C'EST ou IL EST en français 🤔 Ne faites plus la faute ! 👊", channel: "Français avec Pierre" },
    ],
    goal: "Указать на вещь или человека и сказать, чьё это: *mon, ma, mes*, *ce, cette, ces*, и выбрать между *c'est* и *il est*.",
    body: `## Мой, моя, мои: род вещи, а не хозяина

Притяжательное слово во французском согласуется с **предметом**, как в русском «мой стол / моя книга»:

| | муж. ед. | жен. ед. | мн. |
|---|---|---|---|
| мой | **mon** | **ma** | **mes** |
| твой | **ton** | **ta** | **tes** |
| его / её | **son** | **sa** | **ses** |
| наш | **notre** | **notre** | **nos** |
| ваш | **votre** | **votre** | **vos** |
| их | **leur** | **leur** | **leurs** |

*mon, ma* — из латинских *meum, meam* (ES *mi*, PT *meu, minha*); *ton, ta* — из *tuum, tuam*; *son, sa* — из *suum, suam*.

**Главная ловушка для русских**: *son* и *sa* значат и «его», и «её». Выбор зависит от рода **вещи**, а не от того, кто владелец:

- *son livre* — его книга **или** её книга (*le livre* — мужской род).
- *sa clé* — его ключ **или** её ключ (*la clé* — женский род).

Русское «свой» отдельного слова во французском не имеет: *Il parle avec son ami* — «он говорит со своим другом».

**Перед гласной** женский род берёт мужскую форму, чтобы не было зияния: *mon amie* (не ~~ma amie~~), *ton université*, *son adresse*. Так же, как *l'* вместо *la* перед гласной (модуль «Представиться»).

## Этот, эта, эти

| | муж. | муж. перед гласной | жен. | мн. |
|---|---|---|---|---|
| этот / эта / эти | **ce** | **cet** | **cette** | **ces** |

*ce livre*, *cet ami* [sɛtami], *cette clé*, *ces livres*. *cet* и *cette* звучат одинаково — [sɛt].

Происхождение: народная латынь *\*ecce istum* «вот этот» (*ecce* — «вот»). Отсюда же старофранцузское *cest*; немая s пропала, остался *cet*.

Если нужно противопоставить «этот / тот», добавляют *-ci* и *-là*: *ce livre-ci* «вот эта книга», *ce livre-là* «та книга».

## C'est или il est?

Обе фразы переводятся «это / он есть», но работают по-разному.

| | c'est | il / elle est |
|---|---|---|
| после | артикль, притяжательное, имя | прилагательное, профессия, национальность **без артикля** |
| пример | *C'est mon ami. C'est un ingénieur. C'est Anna.* | *Il est ingénieur. Elle est russe. Il est petit.* |

- *C'est* указывает и называет: «это — …». Во множественном: *Ce sont mes amis.*
- *Il est / elle est* описывает: «он — какой, кто по профессии».
- *Qu'est-ce que c'est ?* — «Что это?»; *Qui est-ce ?* — «Кто это?»

Так что: *C'est un ingénieur* и *Il est ingénieur* — обе фразы верны, но после *c'est* нужен артикль, а после *il est* его нет (это правило из модуля «Представиться»).

## Предметы урока

| Слово | Значение | Заметка |
|---|---|---|
| le livre | книга | лат. *liber* «книга», EN *library* (не «либрари» = «книжный»!) |
| le stylo | ручка | |
| la clé | ключ | лат. *clāvem*, ES *llave* |
| le sac | сумка | |
| le téléphone | телефон | |
| l'ordinateur (м.) | компьютер | |
| la voiture | машина | |
| l'adresse (ж.) | адрес | |
| le prénom, le nom | имя, фамилия | |
| un ami, une amie | друг, подруга | *amie* звучит так же, как *ami* |
| Qu'est-ce que c'est ? | Что это? | |
| Qui est-ce ? | Кто это? | |
| c'est, ce sont | это | |`,
    traps: `- **son / sa — не «его / её»**: род берётся у вещи. *Anna et son livre* — «Анна и её книга» (*livre* мужского рода → *son*).
- **ma + гласная → mon**: *mon amie, mon adresse*. Это не ошибка, а правило.
- **cet и cette звучат одинаково** [sɛt]; различаются только на письме.
- **C'est + прилагательное о человеке** — ошибка: не ~~C'est petit~~ о человеке, а *Il est petit*. *C'est* + прилагательное говорит о ситуации: *C'est bon !* «Это вкусно / хорошо!»
- **le livre ≠ la librairie / library**: *la librairie* — книжный магазин, *la bibliothèque* — библиотека (ложный друг с EN *library*).
- **nos, vos, mes, tes, ses** перед гласной дают liaison [z]: *mes amis* [mezami], *vos adresses*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Чья это вещь? Переведите на русский двумя способами, где возможно: *son livre*, *sa voiture*, *leurs clés*, *mon amie*.",
        reference: "*son livre* — его книга / её книга; *sa voiture* — его машина / её машина; *leurs clés* — их ключи; *mon amie* — моя подруга (*mon* перед гласной, хотя *amie* женского рода).",
        points: ["son / sa — его или её, по контексту", "leurs — их, мн. число вещей", "mon amie — mon перед гласной"],
      },
      {
        kind: "transform",
        prompt: "Поставьте указательное слово (ce, cet, cette, ces): ___ livre, ___ ordinateur, ___ clé, ___ amis, ___ voiture, ___ adresse.",
        reference: "*ce livre, cet ordinateur, cette clé, ces amis, cette voiture, cette adresse* (*adresse* — женский род, поэтому *cette*, а не *cet*).",
        points: ["ce livre", "cet ordinateur — гласная", "cette clé, cette voiture, cette adresse", "ces amis"],
      },
      {
        kind: "produce",
        prompt: "Вставьте c'est, ce sont, il est или elle est: 1) ___ mon ami Paul. 2) ___ ingénieur. 3) ___ mes clés. 4) Anna ? ___ russe. 5) ___ une voiture française.",
        reference: "1) *C'est* mon ami Paul. 2) *Il est* ingénieur. 3) *Ce sont* mes clés. 4) *Elle est* russe. 5) *C'est* une voiture française.",
        points: ["c'est + притяжательное / артикль", "il est + профессия без артикля", "ce sont во множественном", "elle est + национальность"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Что это? — Это мой телефон. Кто это? — Это моя подруга Анна. Она француженка. Её адрес? Это её машина.»",
        reference: "*Qu'est-ce que c'est ? — C'est mon téléphone. Qui est-ce ? — C'est mon amie Anna. Elle est française. Son adresse ? C'est sa voiture.*",
        points: ["Qu'est-ce que c'est ? / Qui est-ce ?", "mon téléphone, mon amie", "elle est française", "son adresse, sa voiture — по роду вещи"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 2 в миниатюре: возьмите три предмета со стола и нажмите «Диктовать». Про каждый скажите, что это и чьё: *C'est mon téléphone. Ce sont mes clés. C'est le livre de mon ami.*",
        reference: "Например: *C'est mon téléphone. Ce sont mes clés. C'est mon stylo. Cette voiture ? C'est la voiture de mon amie.* (*de* — «чей»: *la voiture de mon amie* — «машина моей подруги»).",
        points: ["c'est / ce sont по числу", "притяжательное по роду вещи", "хотя бы одно указательное ce / cette"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-42-son-sa",
        cardType: "grammar",
        prompt: "Как сказать «её книга» и «его машина»? Почему «son» может значить «её»?",
        shortAnswer: "*son livre* (её книга), *sa voiture* (его машина): притяжательное согласуется с родом **вещи**, а не владельца.",
        answer: `| | вещь муж. | вещь жен. | мн. |
|---|---|---|---|
| его / её | son | sa | ses |

*le livre* — мужской род → *son livre* и для «его», и для «её». *la voiture* — женский → *sa voiture*.

Русское «свой» передаётся тем же *son / sa*: *Il parle avec son ami*.`,
        say: "son livre, sa voiture, ses clés",
        tags: ["possessives"],
      },
      {
        slug: "fr-a1-42-mon-amie",
        cardType: "grammar",
        prompt: "Почему «mon amie», а не «ma amie»?",
        shortAnswer: "Перед гласной *ma, ta, sa* заменяются на *mon, ton, son*, чтобы две гласные не столкнулись: *mon amie, ton adresse*.",
        answer: `Французский избегает зияния (две гласные подряд на стыке слов). Поэтому *la* → *l'* (*l'amie*), а *ma* → *mon* (*mon amie*).

Род слова не меняется: *mon amie* — всё равно подруга. На слух *mon ami* и *mon amie* одинаковы: [mɔ̃nami].`,
        say: "mon amie, ton adresse, son université",
        tags: ["possessives"],
      },
      {
        slug: "fr-a1-42-ce-cet-cette",
        cardType: "grammar",
        prompt: "Какое указательное слово перед «ordinateur», «clé», «livre», «amis»?",
        shortAnswer: "*cet ordinateur* (муж., гласная), *cette clé*, *ce livre*, *ces amis*.",
        answer: `| муж. | муж. перед гласной | жен. | мн. |
|---|---|---|---|
| ce | cet | cette | ces |

*cet* и *cette* звучат одинаково [sɛt]. Происхождение: народная латынь *\\*ecce istum* «вот этот».`,
        say: "ce livre, cet ordinateur, cette clé, ces amis",
        tags: ["demonstratives"],
      },
      {
        slug: "fr-a1-42-cest-ilest",
        cardType: "grammar",
        prompt: "«C'est ingénieur» или «Il est ingénieur»?",
        shortAnswer: "*Il est ingénieur* (без артикля) или *C'est un ingénieur* (с артиклем). После *c'est* — артикль или притяжательное, после *il est* — профессия или прилагательное без артикля.",
        answer: `| c'est | il / elle est |
|---|---|
| *C'est un ingénieur.* | *Il est ingénieur.* |
| *C'est mon ami.* | *Il est russe.* |
| *C'est Anna.* | *Elle est petite.* |

Во множественном: *Ce sont mes amis* / *Ils sont ingénieurs*.`,
        say: "C'est un ingénieur. Il est ingénieur.",
        tags: ["c'est"],
      },
      {
        slug: "fr-a1-42-quest-ce",
        cardType: "dialogue",
        prompt: "Как спросить «Что это?» и «Кто это?»",
        shortAnswer: "*Qu'est-ce que c'est ?* — Что это? *Qui est-ce ?* — Кто это?",
        answer: `- *Qu'est-ce que c'est ? — C'est mon téléphone.*
- *Qui est-ce ? — C'est mon amie Anna.*

*Qu'est-ce que* — «что это такое, что», готовый вопросительный блок; разберём его в модуле про вопросы.`,
        say: "Qu'est-ce que c'est ? Qui est-ce ?",
        tags: ["questions"],
      },
      {
        slug: "fr-a1-42-livre-librairie",
        cardType: "false-friend",
        prompt: "Что значат «le livre», «la librairie» и «la bibliothèque»?",
        shortAnswer: "*le livre* — книга, *la librairie* — книжный магазин, *la bibliothèque* — библиотека. EN *library* = *bibliothèque*, не *librairie*.",
        answer: `Все от лат. *liber* «книга» (и «лыко», на котором писали). Но значения разошлись:

| FR | значение | EN-ловушка |
|---|---|---|
| la librairie | книжный магазин | library = библиотека |
| la bibliothèque | библиотека | |

*bibliothèque* — из греческого *biblio-* «книга» + *thēkē* «хранилище».`,
        etymologyBridge: { root: "лат. liber «книга»", en: "library (≠ librairie)", es_pt: "ES librería — тоже книжный магазин" },
        say: "le livre, la librairie, la bibliothèque",
        tags: ["false-friends"],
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

  // ------------------------------------------------------------------ FR-A1-43
  {
    moduleId: "FR-A1-43",
    videos: [
      { id: "Ad5T8krCUNU", title: "Crazy in French? 50 French Adjectives to Describe People", channel: "Learn French With Alexa" },
      { id: "Mb2ubEqvGCw", title: "Where to place the adjectives in French - BEFORE or AFTER the noun ? | French for beginners", channel: "The perfect French with Dylane" },
      { id: "CIO1F1PNgpU", title: "Comment décrire le physique d'une personne en français-Niveau A1 de FLE-😍English subtitles available", channel: "La prof Elisabeth" },
    ],
    goal: "Описать человека: внешность, одежду и характер, с прилагательными в нужном роде, числе и на нужном месте.",
    body: `## Прилагательное согласуется, как в русском

Прилагательное принимает род и число существительного: *un ami grand*, *une amie grande*, *des amis grands*, *des amies grandes*. Это наследие латыни (*bonus, bona*), то же в испанском (*alto, alta*) и в русском («высокий, высокая»). Английский окончания потерял.

| | муж. | жен. | муж. мн. | жен. мн. |
|---|---|---|---|---|
| обычно | grand | grand**e** | grand**s** | grand**es** |
| на -e | jeune | jeune | jeune**s** | jeune**s** |
| -eux → -euse | sérieux | sérieu**se** | sérieux | sérieu**ses** |
| -if → -ive | sportif | sporti**ve** | sportif**s** | sporti**ves** |
| -on, -en → двойная n | bon, italien | bo**nne**, italie**nne** | bons | bo**nnes** |

**На слух** женская -e «включает» немую согласную (правило из модуля про звуки): *grand* [gʁɑ̃] — *grande* [gʁɑ̃d], *petit* [pəti] — *petite* [pətit]. Множественное -s обычно не слышно: *grand* и *grands* звучат одинаково.

## Где стоит прилагательное

**Обычно после существительного**, в отличие от русского и английского: *un homme sympathique*, *une voiture rouge*, *un ami français*. Цвет, национальность, форма — всегда после.

**Короткие частые прилагательные — перед**: их запоминают по слову **BAGS** (Beauty, Age, Goodness, Size):

| | перед существительным |
|---|---|
| Beauty | beau, joli |
| Age | jeune, vieux, nouveau |
| Goodness | bon, mauvais |
| Size | grand, petit, gros |

*un petit garçon*, *une jolie robe*, *un bon ami*, *une grande maison*. Это остаток старой латинской свободы порядка слов: самые частые оценки закрепились впереди.

**beau, nouveau, vieux** перед гласной меняют форму в мужском роде: *un bel homme*, *un nouvel ami*, *un vieil ami* (как *cet ami*: та же логика без зияния).

| муж. | муж. перед гласной | жен. |
|---|---|---|
| beau | bel | belle |
| nouveau | nouvel | nouvelle |
| vieux | vieil | vieille |

## Внешность

- *Il est grand / petit / mince* — высокий / маленький / худой.
- *Elle a les cheveux longs / courts / bruns / blonds.* — У неё длинные / короткие / тёмные / светлые волосы.
- *Il a les yeux bleus / verts / marron.* — У него голубые / зелёные / карие глаза.

Волосы и глаза — через **avoir + les**: «она имеет волосы длинные», как ES *tiene el pelo largo*. **marron** («каштановый», цвет глаз) не меняется: *les yeux marron*.

## Цвета

| муж. | жен. | значение |
|---|---|---|
| noir | noire | чёрный |
| blanc | blan**che** | белый |
| rouge | rouge | красный |
| bleu | bleue | синий |
| vert | verte | зелёный |
| jaune | jaune | жёлтый |
| gris | grise | серый |
| marron | marron | коричневый (не меняется) |

*blanc* — из германского *\*blank* «блестящий» (франки принесли во французский; ES *blanco* — оттуда же). *rouge* — из лат. *rubeum* (EN *ruby*).

## Одежда

| Слово | Значение |
|---|---|
| le pantalon | брюки (ед. число!) |
| la chemise | рубашка |
| le pull | свитер |
| la robe | платье |
| la jupe | юбка |
| la veste | пиджак, куртка |
| les chaussures | обувь |
| porter | носить (глагол на -er) |

*Elle porte une robe rouge et des chaussures noires.*

## Характер

| Слово | Значение |
|---|---|
| sympathique (sympa) | приятный, милый |
| gentil, gentille | добрый (не «джентльмен»!) |
| sérieux, sérieuse | серьёзный |
| drôle | смешной |
| timide | застенчивый |
| sportif, sportive | спортивный |
| intelligent(e) | умный |

## Слова урока

| Слово | Значение |
|---|---|
| grand(e), petit(e), mince | высокий, маленький, худой |
| jeune, vieux / vieille | молодой, старый |
| beau / belle, joli(e) | красивый |
| les cheveux, les yeux | волосы, глаза |
| long(ue), court(e) | длинный, короткий |
| brun(e), blond(e) | темноволосый, светловолосый |
| цвета и одежда | из таблиц выше |
| porter | носить |
| un homme, une femme, un garçon, une fille | мужчина, женщина, мальчик, девочка |`,
    traps: `- **Прилагательное после**: не ~~une rouge voiture~~, а *une voiture rouge*. Перед — только BAGS.
- **gentil ≠ gentleman / «гентильный»**: *gentil* — «добрый, милый». *gentille* читается [ʒɑ̃tij].
- **marron** не согласуется: *des yeux marron*, не ~~marrons~~.
- **le pantalon** — единственное число, в отличие от русского «брюки» и EN *trousers*.
- **les cheveux** — множественное (каждый волос), как EN не скажет *hairs*; русское «волосы» совпадает.
- **vieil, bel, nouvel** звучат как женская форма: *un vieil ami* [vjɛj], *un bel homme* [bɛl].
- **-s множественного не слышно**: число узнают по артиклю (*le / les*, *un / des*).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "О ком речь, о мужчине или о женщине? Определите по прилагательному: 1) *Je suis sportive.* 2) *Tu es sérieux.* 3) *Elle est jeune.* 4) *Je suis grande et blonde.* 5) *Tu es gentil.*",
        reference: "1) женщина (*sportive*); 2) мужчина (*sérieux*); 3) по *elle* — женщина, но *jeune* не меняется; 4) женщина (*grande*, *blonde*); 5) мужчина (*gentil*).",
        points: ["sportive, grande, blonde — женский род", "sérieux, gentil — мужской", "jeune одинаково в обоих родах"],
      },
      {
        kind: "transform",
        prompt: "Сделайте женский род: *un petit garçon sérieux* → *une petite fille …*; *un homme beau et sportif* → *une femme …*; *un vieux pull blanc* → *une … chemise …*",
        reference: "*une petite fille sérieuse*; *une femme belle et sportive*; *une vieille chemise blanche*.",
        points: ["sérieuse", "belle, sportive", "vieille, blanche"],
      },
      {
        kind: "produce",
        prompt: "Поставьте прилагательное на место и согласуйте: 1) une maison (grand) 2) une voiture (rouge) 3) un ami (nouveau) 4) des chaussures (noir) 5) une fille (joli, blond).",
        reference: "1) *une grande maison*; 2) *une voiture rouge*; 3) *un nouvel ami*; 4) *des chaussures noires*; 5) *une jolie fille blonde*.",
        points: ["grand и joli — перед (BAGS)", "rouge, noir, blond — после", "nouvel перед гласной", "согласование в роде и числе"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Мой брат высокий и худой. У него короткие тёмные волосы и голубые глаза. Он носит синие брюки и белую рубашку. Он добрый и смешной.»",
        reference: "*Mon frère est grand et mince. Il a les cheveux courts et bruns et les yeux bleus. Il porte un pantalon bleu et une chemise blanche. Il est gentil et drôle.*",
        points: ["il a les cheveux / les yeux", "un pantalon — ед. число", "une chemise blanche — blanche после и в жен. роде", "gentil, drôle"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale: опишите вслух человека с фотографии или себя (5–6 фраз): рост, волосы, глаза, одежда, характер. Нажмите «Диктовать».",
        reference: "Например: *C'est mon amie Anna. Elle est petite et mince. Elle a les cheveux longs et blonds et les yeux verts. Aujourd'hui, elle porte une robe bleue et une veste noire. Elle est sympa et un peu timide.*",
        points: ["рост и фигура через être", "волосы и глаза через avoir les", "одежда через porter, цвет после", "согласование по роду"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-43-bags",
        cardType: "grammar",
        prompt: "Какие прилагательные во французском стоят перед существительным?",
        shortAnswer: "Короткие частые: BAGS — Beauty (beau, joli), Age (jeune, vieux, nouveau), Goodness (bon, mauvais), Size (grand, petit, gros). Остальные, включая цвета и национальности, после.",
        answer: `*une grande maison, un bon ami, une jolie robe* — но *une voiture rouge, un ami français, un homme sympathique*.

beau / nouveau / vieux перед гласной в мужском роде: *bel, nouvel, vieil* (*un bel homme, un vieil ami*).`,
        say: "une grande maison, une voiture rouge, un bel homme",
        tags: ["adjectives"],
      },
      {
        slug: "fr-a1-43-feminine",
        cardType: "grammar",
        prompt: "Женский род от «sérieux», «sportif», «bon», «blanc»?",
        shortAnswer: "*sérieuse, sportive, bonne, blanche*.",
        answer: `| муж. | жен. |
|---|---|
| -eux | -euse (*sérieuse*) |
| -if | -ive (*sportive*) |
| -on, -en | -onne, -enne (*bonne, italienne*) |
| blanc | blanche |

На слух женская -e включает немую согласную: *petit* [pəti] — *petite* [pətit].`,
        say: "sérieux, sérieuse. sportif, sportive. bon, bonne. blanc, blanche.",
        tags: ["adjectives"],
      },
      {
        slug: "fr-a1-43-cheveux-yeux",
        cardType: "grammar",
        prompt: "Как сказать «у неё длинные светлые волосы и зелёные глаза»?",
        shortAnswer: "*Elle a les cheveux longs et blonds et les yeux verts.* — через avoir + les, прилагательные после.",
        answer: `Внешние черты — через **avoir les**: «она имеет волосы длинные», как ES *tiene el pelo largo*.

Карие глаза — *les yeux marron*: *marron* не меняется.`,
        say: "Elle a les cheveux longs et blonds et les yeux verts.",
        tags: ["description"],
      },
      {
        slug: "fr-a1-43-gentil",
        cardType: "false-friend",
        prompt: "Что значит «Il est gentil»?",
        shortAnswer: "«Он добрый, милый». Не «благородный» и не EN *gentle* («мягкий») в точности.",
        answer: `*gentil* < лат. *gentīlis* «из хорошего рода». Во французском значение сместилось к «добрый, любезный»: *C'est gentil !* — «Очень мило с вашей стороны!»

EN *gentle* — «мягкий, нежный», *gentleman* — «благородный человек»: тот же корень, другие значения.`,
        etymologyBridge: { root: "лат. gentīlis «из хорошего рода»", en: "gentle, gentleman (другое значение)", es_pt: "ES gentil «любезный, изящный»" },
        say: "Il est gentil. Elle est gentille. C'est gentil !",
        tags: ["false-friends"],
      },
      {
        slug: "fr-a1-43-pantalon",
        cardType: "grammar",
        prompt: "«Он носит чёрные брюки» — как по-французски и почему ед. число?",
        shortAnswer: "*Il porte un pantalon noir.* — *le pantalon* единственного числа, в отличие от «брюки» и *trousers*.",
        answer: `*le pantalon* — от имени персонажа итальянской комедии Панталоне, который носил длинные штаны. Одна вещь — одно слово.

Ещё одежда: *la chemise* (рубашка), *le pull* (свитер), *la robe* (платье), *la jupe* (юбка), *la veste* (пиджак), *les chaussures* (обувь).`,
        say: "Il porte un pantalon noir et une chemise blanche.",
        tags: ["clothes"],
      },
      {
        slug: "fr-a1-43-colours",
        cardType: "etymology",
        prompt: "Откуда «blanc» и «rouge»?",
        shortAnswer: "*blanc* — германское *\\*blank* «блестящий» (от франков; ES *blanco*). *rouge* — лат. *rubeum* «красный» (EN *ruby*).",
        answer: `Латинское *albus* «белый» во французском не выжило как цвет (осталось в *album*, *aube* «рассвет»). Его вытеснило франкское *\\*blank*, которое попало и в испанский, и в итальянский (*bianco*).

*rouge* < *rubeum*; от того же корня EN *ruby*, *rubric*, русское «руда» (в значении «кровь», родство через ПИЕ *\\*h₁rewdʰ-*).`,
        etymologyBridge: { root: "франк. *blank; лат. rubeum", ru: "руда (*h₁rewdʰ- «красный»)", en: "blank, ruby", es_pt: "ES blanco, PT branco" },
        say: "blanc, blanche, rouge",
        tags: ["colours"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A1-44
  {
    moduleId: "FR-A1-44",
    videos: [
      { id: "UUGCTBa6esA", title: "Les habitudes quotidiennes avec les verbes pronominaux en français FLE. Niveau A1. English subtitles", channel: "La prof Elisabeth" },
      { id: "ffZtGGQJIyA", title: "20 French Verbs To Talk About Your Daily Routine | French lesson", channel: "The perfect French with Dylane" },
      { id: "NogmD6aj-58", title: "50 most common French reflexive verbs - Les verbes pronominaux | French grammar", channel: "The perfect French with Dylane" },
    ],
    goal: "Рассказать о своём обычном дне по часам: возвратные глаголы (*se lever*), глаголы на -ir и -re (*finir, partir, attendre*).",
    body: `## Возвратные глаголы: «-ся» стоит впереди

В русском «-ся» приклеивается в конец: «одеваюсь». Во французском возвратное местоимение стоит **перед** глаголом и меняется по лицам. Испанский устроен так же: *me levanto, te levantas*.

| | se lever (вставать) | ES levantarse |
|---|---|---|
| je | **me** lève | me levanto |
| tu | **te** lèves | te levantas |
| il, elle | **se** lève | se levanta |
| nous | **nous** levons | nos levantamos |
| vous | **vous** levez | os levantáis |
| ils, elles | **se** lèvent | se levantan |

Перед гласной *me, te, se* → *m', t', s'*: *je m'appelle*, *il s'habille*. Так фраза *je m'appelle* из первых уроков оказывается обычным возвратным глаголом: «я себя называю».

*lever* < лат. *levāre* «поднимать» (EN *lever*, *elevator*, ES *levantar*). Обратите внимание: *je lève* с è. Когда окончание немое, e перед одной согласной открывается [ɛ] и получает знак: *je lève* [lɛv], но *nous levons* [ləvɔ̃].

**Отрицание обнимает местоимение вместе с глаголом**: *Je **ne** me lève **pas** tôt.*

Глаголы дня:

| Глагол | Значение |
|---|---|
| se réveiller | просыпаться |
| se lever | вставать |
| se laver | умываться |
| se doucher | принимать душ |
| s'habiller | одеваться |
| se reposer | отдыхать |
| se coucher | ложиться спать |

Все они на -er и спрягаются как *parler*, только с местоимением.

## Глаголы на -ir: finir

Вторая группа: около 300 глаголов с **-iss-** во множественном.

| finir (заканчивать) | |
|---|---|
| je finis | nous fin**iss**ons |
| tu finis | vous fin**iss**ez |
| il finit | ils fin**iss**ent |

*-iss-* — след латинского суффикса *-ēsc-/-īsc-* «начинать делать» (*flōrēscere* «расцветать»). В испанском он остался в *florecer*, *conocer*. Так же: *choisir* (выбирать), *réussir* (преуспевать).

## Неправильные на -ir: partir, sortir, dormir

Эта группа теряет последнюю согласную корня в единственном числе:

| partir (уезжать, уходить) | dormir (спать) |
|---|---|
| je pars | je dors |
| tu pars | tu dors |
| il part | il dort |
| nous partons | nous dormons |
| vous partez | vous dormez |
| ils partent | ils dorment |

*sortir* (выходить) — как *partir*: *je sors*. *partir* < лат. *partīrī* «делить» (уходя, «отделяешься»; EN *part*, *depart*).

## Глаголы на -re: attendre

| attendre (ждать) | |
|---|---|
| j'attends | nous attendons |
| tu attends | vous attendez |
| il attend | ils attendent |

В единственном числе **d не звучит**: *il attend* [atɑ̃]. В *ils attendent* [atɑ̃d] звучит. Так же: *répondre* (отвечать), *entendre* (слышать), *descendre* (спускаться).

**Ловушка значения**: *attendre* = «ждать», а не «посещать» (EN *attend*). Посещать занятия — *aller en cours*, разберём позже.

## Время дня

Из модуля про числа вы знаете *à sept heures*, *et demie*. Добавим:

- *à sept heures et quart* — в 7:15; *à huit heures moins le quart* — в 7:45 (букв. «восемь минус четверть»).
- *à midi* — в полдень, *à minuit* — в полночь.
- *tôt / tard* — рано / поздно.
- *d'abord, ensuite, puis, après, enfin* — сначала, затем, потом, после, наконец.
- *le matin, le soir* без предлога = «по утрам, по вечерам»: *Le matin, je me lève à sept heures.*
- *du lundi au vendredi* — с понедельника по пятницу; *le week-end* — по выходным.

## Слова урока

| Слово | Значение |
|---|---|
| se réveiller, se lever | просыпаться, вставать |
| se doucher, s'habiller | принимать душ, одеваться |
| se reposer, se coucher | отдыхать, ложиться спать |
| finir, choisir | заканчивать, выбирать |
| partir, sortir, dormir | уходить, выходить, спать |
| attendre, répondre | ждать, отвечать |
| le travail, le bureau | работа, офис |
| le bus, le métro | автобус, метро |
| tôt, tard | рано, поздно |
| d'abord, ensuite, puis, enfin | сначала, затем, потом, наконец |
| et quart, moins le quart | с четвертью, без четверти |
| midi, minuit | полдень, полночь |`,
    traps: `- **attendre ≠ attend**: *J'attends le bus* — «я жду автобус», не «посещаю».
- **Возвратное местоимение — перед глаголом**, и меняется: *je me, tu te, nous nous*. Не ~~je se lève~~.
- **Отрицание**: *Je ne me lève pas*, а не ~~je me ne lève pas~~.
- **je lève — с è**, *nous levons* — без знака: звук меняется вместе с ударением.
- **Немые окончания**: *je pars, tu pars, il part* звучат одинаково [paʁ]; *il attend* — без [d].
- **se laver ≠ «лавировать»**; *laver* — «мыть» (EN *lavatory*, ES *lavar*).
- **dormir** — не «дремать»: просто «спать»; *s'endormir* — «засыпать».`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Какой глагол возвратный и почему? 1) *Je me lève à sept heures.* 2) *Je lève la main.* 3) *Il s'habille.* 4) *Il habille son fils.*",
        reference: "1) и 3) возвратные: действие на себя («встаю», «одевается»). 2) *lever* — «поднимаю руку»; 4) *habiller* — «одевает сына»: действие на другого, местоимения нет.",
        points: ["me lève, s'habille — на себя", "lève la main, habille son fils — на другого"],
      },
      {
        kind: "transform",
        prompt: "Проспрягайте в нужном лице: 1) nous (se lever) 2) tu (finir) 3) ils (partir) 4) je (attendre) 5) vous (se coucher) 6) elle (dormir).",
        reference: "1) *nous nous levons*; 2) *tu finis*; 3) *ils partent*; 4) *j'attends*; 5) *vous vous couchez*; 6) *elle dort*.",
        points: ["nous nous, vous vous — местоимение повторяется", "finis — 2-я группа", "partent, dort — неправильные -ir", "j'attends"],
      },
      {
        kind: "produce",
        prompt: "Запишите время словами с *à*: 6:30, 7:15, 8:45, 12:00, 23:00.",
        reference: "*à six heures et demie*, *à sept heures et quart*, *à neuf heures moins le quart*, *à midi*, *à vingt-trois heures* (или *à onze heures du soir*).",
        points: ["et demie", "et quart", "moins le quart — от следующего часа", "midi"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «По утрам я просыпаюсь в семь. Сначала принимаю душ, потом одеваюсь. Я жду автобус в восемь. Я заканчиваю работу в шесть. Я не ложусь спать поздно.»",
        reference: "*Le matin, je me réveille à sept heures. D'abord, je me douche, puis je m'habille. J'attends le bus à huit heures. Je finis le travail à six heures. Je ne me couche pas tard.*",
        points: ["le matin без предлога", "je me réveille, je me douche, je m'habille", "j'attends le bus", "je finis", "je ne me couche pas"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 1: экзаменатор спрашивает *Parlez de votre journée.* Расскажите о своём обычном дне от подъёма до сна (6–8 фраз, со временем и словами d'abord, ensuite, enfin). Нажмите «Диктовать».",
        reference: "Например: *Du lundi au vendredi, je me lève à sept heures. D'abord, je me douche et je m'habille. Ensuite, je pars au bureau à huit heures et quart. Je travaille de neuf heures à six heures. Le soir, je me repose. Enfin, je me couche à onze heures.*",
        points: ["возвратные глаголы с правильным местоимением", "время с à", "связки d'abord / ensuite / enfin", "хотя бы один глагол -ir или -re"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-44-se-lever",
        cardType: "grammar",
        prompt: "Проспрягайте «se lever» в настоящем времени.",
        shortAnswer: "*je me lève, tu te lèves, il se lève, nous nous levons, vous vous levez, ils se lèvent*.",
        answer: `Местоимение — перед глаголом и меняется по лицам, как ES *me levanto, te levantas*.

Отрицание: *Je ne me lève pas.* Перед гласной: *je m'habille*, *il s'appelle*.

*lève* с è там, где окончание немое: e перед одной согласной открывается.`,
        etymologyBridge: { root: "лат. levāre «поднимать»", en: "lever, elevator", es_pt: "ES levantarse, levantar" },
        say: "je me lève, tu te lèves, nous nous levons",
        tags: ["pronominal"],
      },
      {
        slug: "fr-a1-44-finir",
        cardType: "grammar",
        prompt: "Как спрягается «finir» и откуда -iss-?",
        shortAnswer: "*je finis, tu finis, il finit, nous finissons, vous finissez, ils finissent*. -iss- — след латинского суффикса -ēsc- (ES *florecer*).",
        answer: `Вторая группа (~300 глаголов): *choisir, réussir* — так же.

Латинский суффикс *-ēsc-/-īsc-* значил «начинать делать» (*flōrēscere* «расцветать»). Во французском он стал просто частью спряжения, в испанском — в *-ecer* (*florecer, conocer*).`,
        say: "je finis, nous finissons, ils finissent",
        tags: ["verbs"],
      },
      {
        slug: "fr-a1-44-partir",
        cardType: "grammar",
        prompt: "«je pars», «il part», «nous partons»: почему в ед. числе нет t?",
        shortAnswer: "У *partir, sortir, dormir* в ед. числе выпадает последняя согласная корня: *je pars, je sors, je dors*; во мн. она возвращается: *partons, sortons, dormons*.",
        answer: `| partir | dormir |
|---|---|
| je pars | je dors |
| il part | il dort |
| nous partons | nous dormons |
| ils partent | ils dorment |

*je pars, tu pars, il part* звучат одинаково [paʁ].`,
        say: "je pars, il part, nous partons. je dors, nous dormons.",
        tags: ["verbs"],
      },
      {
        slug: "fr-a1-44-attendre",
        cardType: "false-friend",
        prompt: "Что значит «J'attends le bus»?",
        shortAnswer: "«Я жду автобус». *attendre* = ждать, не EN *attend* «посещать».",
        answer: `*attendre* < лат. *attendere* «направлять внимание». Французский сузил значение до «ждать», английский — до «посещать, присутствовать».

Спряжение: *j'attends, il attend* [atɑ̃] (d не звучит), *nous attendons, ils attendent*. Так же *répondre, entendre*.`,
        etymologyBridge: { root: "лат. attendere «направлять внимание»", en: "attend (≠ ждать), attention", es_pt: "ES atender «обслуживать, уделять внимание»" },
        say: "J'attends le bus. Il attend. Ils attendent.",
        tags: ["false-friends", "verbs"],
      },
      {
        slug: "fr-a1-44-quart",
        cardType: "grammar",
        prompt: "Как сказать «в 7:15» и «в 8:45»?",
        shortAnswer: "*à sept heures et quart*, *à neuf heures moins le quart* (8:45 = «девять минус четверть»).",
        answer: `- :15 — *et quart*
- :30 — *et demie*
- :45 — *moins le quart* от следующего часа

В официальном времени (вокзал, расписание) говорят прямо: *huit heures quarante-cinq*.`,
        say: "à sept heures et quart, à neuf heures moins le quart",
        tags: ["time"],
      },
      {
        slug: "fr-a1-44-routine",
        cardType: "dialogue",
        prompt: "Расскажите об утре в трёх фразах со связками «сначала, затем, наконец».",
        shortAnswer: "*D'abord, je me lève à sept heures. Ensuite, je me douche et je m'habille. Enfin, je pars au bureau.*",
        answer: `Связки делают рассказ на DELF связным: *d'abord* (сначала), *ensuite / puis* (затем, потом), *après* (после), *enfin* (наконец).

*Le matin* без предлога — «по утрам».`,
        say: "D'abord, je me lève à sept heures. Ensuite, je me douche et je m'habille. Enfin, je pars au bureau.",
        tags: ["routine"],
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

  // ------------------------------------------------------------------ FR-A1-45
  {
    moduleId: "FR-A1-45",
    videos: [
      { id: "AKjhxR8Phkc", title: "Les repas de la journée en français - Niveau A1 de FLE. 😍English subtitles available!", channel: "La prof Elisabeth" },
      { id: "Mb_T3Ewz1Ng", title: "Acheter des fruits et des légumes au marché-Dialogue simulé-Delf A1 - 📢English subtitles available!", channel: "La prof Elisabeth" },
      { id: "HthNRc0qmrk", title: "22 phrases to use in a FRENCH RESTAURANT", channel: "Learn French With Alexa" },
    ],
    goal: "Прочитать меню, купить продукты на рынке и рассказать, что вы едите и пьёте: *prendre, boire, manger*, количества.",
    body: `## Три глагола еды

| | prendre (брать) | boire (пить) | manger (есть) |
|---|---|---|---|
| je | prends | bois | mange |
| tu | prends | bois | manges |
| il, elle | prend | boit | mange |
| nous | prenons | buvons | mang**e**ons |
| vous | prenez | buvez | mangez |
| ils, elles | pre**nn**ent | boivent | mangent |

- **prendre** — «брать», а в кафе и за столом «взять, заказать, съесть, выпить»: *Je prends un café.* В *ils prennent* двойная n и звук [ɛ]: [pʁɛn]. Лат. *prehendere* «хватать» (EN *comprehend*, *apprehend*).
- **boire** < лат. *bibere* (ES *beber*, EN *beverage*). Корень меняется: *bois / buvons / boivent* — следы разных ударных и безударных форм латинского слова.
- **manger** — правильный на -er, но в *nous mangeons* стоит e, чтобы g осталась мягкой [ʒ] перед o. Лат. *mandūcāre* «жевать» (ES *comer* — другое слово, от *comedere*).

## Сколько: общее и конкретное

Из модуля про кафе вы знаете *du, de la, des* («сколько-то») и *un kilo de*. Три правила:

1. **Вкус — определённый артикль**: *J'aime **le** fromage* (сыр вообще).
2. **Едим порцию — частичный артикль**: *Je mange **du** fromage* (какое-то количество сыра).
3. **После количества и после отрицания — просто de**: *un kilo **de** pommes*, *beaucoup **de** pain*, *Je ne mange **pas de** viande*.

| Количество | Значение |
|---|---|
| un peu de | немного |
| beaucoup de | много |
| un kilo de, 500 grammes de | килограмм, 500 граммов |
| une bouteille de, un verre de | бутылка, стакан |
| une tranche de | ломтик |
| une boîte de | банка, коробка |
| trop de | слишком много |

Русскому это знакомо: «немного хлеба», «бутылка воды» — тоже родительный падеж после количества.

## Меню в ресторане

Французский обед из трёх частей: **l'entrée** (закуска — не «вход» и не EN *entrée*, которая в США значит основное блюдо), **le plat** (основное блюдо), **le dessert**. *La formule* или *le menu* — набор по фиксированной цене; *à la carte* — по отдельности.

- *Je voudrais la formule à 18 euros.* — Я бы хотел комплексный обед за 18 евро.
- *Comme plat, je prends le poulet.* — На основное беру курицу.
- *Et comme boisson ?* — А из напитков?
- *L'addition, s'il vous plaît.*

*Service compris* — чаевые включены.

## На рынке

- *Je voudrais un kilo de tomates, s'il vous plaît.*
- *Et avec ça ?* — Что-нибудь ещё? *C'est tout, merci.* — Это всё.
- *Ça fait combien ?* — Сколько с меня?

## Слова урока

| Слово | Значение |
|---|---|
| la viande, le poulet, le poisson | мясо, курица, рыба |
| les légumes, les fruits | овощи, фрукты |
| les tomates, les pommes de terre | помидоры, картофель |
| le riz, les pâtes | рис, макароны |
| le fromage, le beurre, les œufs | сыр, масло, яйца |
| le lait, le jus d'orange, le vin | молоко, апельсиновый сок, вино |
| l'entrée, le plat, le dessert | закуска, основное, десерт |
| la boisson | напиток |
| le petit-déjeuner, le déjeuner, le dîner | завтрак, обед, ужин |
| un peu de, trop de, une tranche de | немного, слишком много, ломтик |
| Et avec ça ? C'est tout. | Что-то ещё? Это всё. |
| végétarien, végétarienne | вегетарианец |`,
    traps: `- **l'entrée** — закуска, а не «вход» в ресторане и не главное блюдо, как в американском меню.
- **после pas — de**: *Je ne bois pas **de** vin*, не ~~pas du vin~~.
- **ils prennent** [pʁɛn] — двойная n, гласная меняется; не ~~ils prendent~~.
- **les pommes de terre** — картофель (букв. «земляные яблоки»); *les pommes* — яблоки.
- **le raisin** — виноград, а не изюм (изюм — *les raisins secs*).
- **œufs** во множественном [ø]: f не читается, а в *un œuf* [œf] читается.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Прочитайте меню и ответьте по-русски: сколько стоит обед, что можно взять на закуску и включены ли чаевые? *Formule midi 16 € : entrée + plat ou plat + dessert. Entrées : salade de tomates, soupe du jour. Plats : poulet et riz, poisson et légumes. Desserts : tarte aux pommes, fromage. Boisson non comprise. Service compris.*",
        reference: "Обед стоит 16 евро: закуска и основное или основное и десерт (три блюда нельзя). На закуску — салат из помидоров или суп дня. Напиток не входит. Чаевые включены (*service compris*).",
        points: ["16 €, два блюда, а не три", "салат из помидоров или суп дня", "напиток не входит", "чаевые включены"],
      },
      {
        kind: "transform",
        prompt: "Вставьте du, de la, des, le, la, les или de: 1) J'aime ___ poisson. 2) Je mange ___ poisson le vendredi. 3) Je ne mange pas ___ viande. 4) Un kilo ___ tomates. 5) Je bois ___ lait le matin. 6) Il y a beaucoup ___ fromages en France.",
        reference: "1) *le* (вкус); 2) *du* (порция); 3) *de* (после pas); 4) *de* (после количества); 5) *du*; 6) *de* (после beaucoup).",
        points: ["вкус — le / la / les", "порция — du / de la", "после pas и количества — de"],
      },
      {
        kind: "produce",
        prompt: "Проспрягайте: 1) nous (manger) 2) ils (prendre) 3) vous (boire) 4) je (boire) 5) elles (boire).",
        reference: "1) *nous mangeons*; 2) *ils prennent*; 3) *vous buvez*; 4) *je bois*; 5) *elles boivent*.",
        points: ["mangeons с e", "prennent — двойная n", "buvez, bois, boivent — меняющийся корень"],
      },
      {
        kind: "translate",
        prompt: "Переведите диалог на рынке: «— Здравствуйте, мадам. Я бы хотел килограмм помидоров и немного сыра, пожалуйста. — Что-нибудь ещё? — Бутылку молока. Это всё. Сколько с меня?»",
        reference: "*— Bonjour, madame. Je voudrais un kilo de tomates et un peu de fromage, s'il vous plaît. — Et avec ça ? — Une bouteille de lait. C'est tout. Ça fait combien ?*",
        points: ["un kilo de tomates, un peu de fromage", "Et avec ça ?", "une bouteille de lait", "Ça fait combien ?"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 1: экзаменатор спрашивает *Qu'est-ce que vous mangez le matin ? Et le soir ?* Ответьте 5–6 фразами: что вы едите и пьёте, что любите и чего не едите. Нажмите «Диктовать».",
        reference: "Например: *Le matin, je bois du café et je mange du pain avec du beurre. À midi, je prends un plat au restaurant. Le soir, je mange des légumes et du poisson. J'aime beaucoup le fromage, mais je ne mange pas de viande. Je ne bois pas de lait.*",
        points: ["du / de la для порции", "le / la для вкуса", "pas de после отрицания", "prendre или boire в правильной форме"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-45-pas-de",
        cardType: "grammar",
        prompt: "«Я не пью вина»: pas du vin или pas de vin?",
        shortAnswer: "*Je ne bois pas de vin.* После отрицания и после количества (*beaucoup de, un kilo de*) — просто *de*.",
        answer: `| | |
|---|---|
| вкус | *J'aime le vin.* |
| порция | *Je bois du vin.* |
| отрицание | *Je ne bois pas de vin.* |
| количество | *un verre de vin, beaucoup de vin* |

Русский делает то же: «не пью вина», «стакан вина» — родительный падеж.`,
        say: "J'aime le vin. Je bois du vin. Je ne bois pas de vin. Un verre de vin.",
        tags: ["partitive"],
      },
      {
        slug: "fr-a1-45-boire",
        cardType: "grammar",
        prompt: "Проспрягайте «boire».",
        shortAnswer: "*je bois, tu bois, il boit, nous buvons, vous buvez, ils boivent*.",
        answer: `Корень меняется: *boi-* под ударением в ед. числе и в *boivent*, *buv-* в *nous, vous*. Это следы латинского *bibere*, где ударение падало на разные слоги.

Родня: ES *beber*, EN *beverage*, *imbibe*.`,
        etymologyBridge: { root: "лат. bibere «пить»", en: "beverage, imbibe", es_pt: "ES beber, PT beber" },
        say: "je bois, nous buvons, ils boivent",
        tags: ["verbs"],
      },
      {
        slug: "fr-a1-45-prendre",
        cardType: "grammar",
        prompt: "Как сказать в кафе «я возьму курицу» и как спрягается «prendre» во мн. числе?",
        shortAnswer: "*Je prends le poulet.* Мн. число: *nous prenons, vous prenez, ils prennent* [pʁɛn].",
        answer: `*prendre* в кафе и ресторане — «заказать, взять»: *Je prends un café. Comme plat, je prends le poisson.*

*ils prennent* — двойная n и звук [ɛ]. Лат. *prehendere* «хватать» (EN *comprehend*).`,
        say: "Je prends le poulet. Nous prenons, vous prenez, ils prennent.",
        tags: ["verbs", "restaurant"],
      },
      {
        slug: "fr-a1-45-entree",
        cardType: "false-friend",
        prompt: "Что во французском меню значит «l'entrée»?",
        shortAnswer: "Закуска, первое блюдо из трёх. Не «вход» и не американское *entrée* (основное блюдо).",
        answer: `Французский обед: *l'entrée* (закуска) → *le plat* (основное) → *le dessert*.

*entrée* — буквально «вход» в обед. В американском английском слово сместилось к основному блюду, в британском значит закуску, как во французском.`,
        say: "l'entrée, le plat, le dessert",
        tags: ["false-friends", "restaurant"],
      },
      {
        slug: "fr-a1-45-market",
        cardType: "dialogue",
        prompt: "Как на рынке спросить «что-нибудь ещё?» и ответить «это всё»?",
        shortAnswer: "*Et avec ça ? — C'est tout, merci.*",
        answer: `- *Je voudrais un kilo de tomates, s'il vous plaît.*
- *Et avec ça ?* — Что-нибудь ещё?
- *Un peu de fromage. C'est tout, merci.*
- *Ça fait combien ?* — Сколько с меня?`,
        say: "Et avec ça ? C'est tout, merci. Ça fait combien ?",
        tags: ["shopping"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A1-46
  {
    moduleId: "FR-A1-46",
    videos: [
      { id: "_AiwqEJsLBM", title: "Parler du logement et des meubles en français. Niveau A1 de FLE. 😍English subtitles available!", channel: "La prof Elisabeth" },
      { id: "ZU8kRRX_vX8", title: "French Prepositions Of Place - Entre Sur Sous À côté de ... // French Grammar Course // Lesson 18 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "HHbpRP1txlc", title: "Les prépositions de lieu en français. Sur, sous, devant, entre...English subtitles available! 😉", channel: "La prof Elisabeth" },
    ],
    goal: "Описать квартиру и город и сказать, где что находится: *il y a*, комнаты и мебель, предлоги места, объявление о квартире.",
    body: `## Il y a — «есть, имеется»

*il y a* + существительное = «там есть»: *Il y a une cuisine et deux chambres.* Форма не меняется по числу: *il y a un lit*, *il y a trois lits*. Буквально «оно там имеет» (*y* — «там», *a* — от *avoir*), как ES *hay* (от *haber*).

- Отрицание — **pas de**: *Il n'y a pas de balcon.*
- Вопрос: *Est-ce qu'il y a un ascenseur ?*

## Комнаты и мебель

| Комната | Мебель |
|---|---|
| la cuisine — кухня | la table, la chaise — стол, стул |
| le salon — гостиная | le canapé, la télé — диван, телевизор |
| la chambre — спальня | le lit, l'armoire — кровать, шкаф |
| la salle de bains — ванная | la douche, la baignoire — душ, ванна |
| les toilettes — туалет | |
| le bureau — кабинет | l'ordinateur, la lampe — компьютер, лампа |

*la chambre* — «спальня», а не «камера» и не «палата» вообще (лат. *camera* «свод, комната»; ES *cámara*, рус. «камера» — то же слово). «Комната» вообще — *la pièce*: *un appartement de trois pièces*.

## Где: предлоги места

| Предлог | Значение |
|---|---|
| sur | на |
| sous | под |
| dans | в |
| devant / derrière | перед / за |
| à côté de | рядом с |
| en face de | напротив |
| entre … et … | между |
| près de / loin de | близко от / далеко от |
| à gauche de / à droite de | слева от / справа от |

С *de* сливается артикль: *à côté **du** lit* (de + le), *en face **des** magasins* (de + les), но *à côté **de la** table*.

*sur* < лат. *super*, *sous* < *subtus* (ES *sobre*, EN *super-*, *sub-*).

## Город

- *Dans mon quartier, il y a une boulangerie, une pharmacie et un supermarché.*
- *La gare est en face du parc. La banque est entre la poste et le café.*

## Объявление о квартире

На DELF A1 в чтении бывают такие объявления. Сокращения: *appt* (appartement), *ch.* (chambre), *m²* (mètres carrés), *ét.* (étage), *cc* (charges comprises — коммунальные включены).

> *À louer : appt 2 pièces, 45 m², 3e ét. avec ascenseur. Cuisine équipée, 1 ch., salle de bains. Près du métro. 850 €/mois cc.*

*à louer* — «сдаётся» (*louer* — «сдавать / снимать», лат. *locāre*).

## Слова урока

| Слово | Значение |
|---|---|
| il y a, il n'y a pas de | есть, нет |
| l'appartement, la maison, la pièce | квартира, дом, комната |
| la cuisine, le salon, la chambre | кухня, гостиная, спальня |
| la salle de bains, les toilettes | ванная, туалет |
| le lit, la table, la chaise, le canapé, l'armoire | кровать, стол, стул, диван, шкаф |
| le balcon, l'ascenseur, l'étage | балкон, лифт, этаж |
| sur, sous, dans, devant, derrière | на, под, в, перед, за |
| à côté de, en face de, entre, près de, loin de | рядом, напротив, между, близко, далеко |
| le quartier | район |
| la boulangerie, la pharmacie, la banque, la poste | булочная, аптека, банк, почта |
| le supermarché, le magasin | супермаркет, магазин |
| à louer, le loyer | сдаётся, арендная плата |`,
    traps: `- **la chambre** — спальня; любая комната — *la pièce*. Не путать с «камерой».
- **le magasin** — магазин, а **le magazine** — журнал.
- **à côté du lit** — de + le = du; не ~~à côté de le lit~~.
- **il y a** не меняется: *il y a deux chambres*, не ~~ils y ont~~.
- **le premier étage** — это второй этаж по-русски: первый французский — *le rez-de-chaussée*.
- **loyer ≠ lawyer**: *le loyer* — арендная плата.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Прочитайте объявление и ответьте по-русски: сколько комнат и спален, какой этаж, есть ли лифт, что рядом и сколько платить в месяц. *À louer : appt 3 pièces, 62 m², 2e ét. sans ascenseur. Cuisine, 2 ch., salle de bains, balcon. En face du parc, près de la gare. 1 100 €/mois cc.*",
        reference: "Три комнаты, из них две спальни; третий этаж по-русски (*2e étage*); лифта нет (*sans ascenseur*); напротив парка, рядом с вокзалом; 1 100 евро в месяц с коммунальными (*cc*).",
        points: ["3 комнаты, 2 спальни", "2e étage — третий по-русски", "без лифта", "напротив парка, рядом с вокзалом", "1 100 € с коммунальными"],
      },
      {
        kind: "transform",
        prompt: "Вставьте du, de la, de l' или des: 1) La lampe est à côté ___ lit. 2) La banque est en face ___ poste. 3) Le café est près ___ hôtel. 4) Le parc est loin ___ magasins.",
        reference: "1) *du* (de + le); 2) *de la*; 3) *de l'* (перед гласной/немой h); 4) *des* (de + les).",
        points: ["du = de + le", "de la", "de l' перед гласной", "des = de + les"],
      },
      {
        kind: "produce",
        prompt: "Опишите по-французски, где что стоит: кровать между шкафом и окном (*la fenêtre*), лампа на столе, кошка (*le chat*) под кроватью, диван напротив телевизора.",
        reference: "*Le lit est entre l'armoire et la fenêtre. La lampe est sur la table. Le chat est sous le lit. Le canapé est en face de la télé.*",
        points: ["entre … et …", "sur, sous", "en face de la télé"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «В моей квартире есть кухня, гостиная и две спальни. Балкона нет. В моём районе есть булочная и аптека. Метро недалеко.»",
        reference: "*Dans mon appartement, il y a une cuisine, un salon et deux chambres. Il n'y a pas de balcon. Dans mon quartier, il y a une boulangerie et une pharmacie. Le métro n'est pas loin.*",
        points: ["il y a", "il n'y a pas de balcon", "dans mon quartier", "pas loin"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 1: *Décrivez votre logement.* Опишите вслух свою квартиру или дом (5–6 фраз): комнаты, где что стоит, что рядом. Нажмите «Диктовать».",
        reference: "Например: *J'habite dans un appartement de trois pièces. Il y a un salon, une cuisine et deux chambres. Dans le salon, il y a un canapé en face de la télé. Il n'y a pas de balcon. Le supermarché est à côté et la gare est près de mon appartement.*",
        points: ["il y a / il n'y a pas de", "комнаты и мебель", "хотя бы два предлога места"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-46-il-y-a",
        cardType: "grammar",
        prompt: "Как сказать «в квартире есть две спальни, но нет балкона»?",
        shortAnswer: "*Dans l'appartement, il y a deux chambres, mais il n'y a pas de balcon.*",
        answer: `*il y a* не меняется по числу: *il y a un lit / trois lits*. Как ES *hay* (от *haber*).

Отрицание — *il n'y a pas **de***. Вопрос — *Est-ce qu'il y a…?*`,
        say: "Il y a deux chambres, mais il n'y a pas de balcon.",
        tags: ["il y a"],
      },
      {
        slug: "fr-a1-46-places",
        cardType: "grammar",
        prompt: "«рядом с кроватью», «напротив почты», «между банком и кафе» — по-французски?",
        shortAnswer: "*à côté du lit, en face de la poste, entre la banque et le café.*",
        answer: `*de* сливается с артиклем: *de + le = du*, *de + les = des*; *de la* и *de l'* остаются.

| | |
|---|---|
| sur / sous | на / под |
| devant / derrière | перед / за |
| à côté de | рядом с |
| en face de | напротив |
| près de / loin de | близко / далеко от |`,
        say: "à côté du lit, en face de la poste, entre la banque et le café",
        tags: ["prepositions"],
      },
      {
        slug: "fr-a1-46-chambre-piece",
        cardType: "false-friend",
        prompt: "Чем отличаются «la chambre» и «la pièce»?",
        shortAnswer: "*la chambre* — спальня, *la pièce* — любая комната: *un appartement de trois pièces*.",
        answer: `*chambre* < лат. *camera* «свод, комната со сводом» — отсюда же рус. «камера» и ES *cámara*. Во французском сузилось до спальни (*chambre d'hôtel* — номер).

В объявлениях считают *pièces*: *un deux-pièces* — квартира из двух комнат (гостиная + спальня).`,
        etymologyBridge: { root: "лат. camera «свод»", ru: "камера", en: "chamber, camera", es_pt: "ES cámara" },
        say: "la chambre, la pièce, un appartement de trois pièces",
        tags: ["false-friends", "home"],
      },
      {
        slug: "fr-a1-46-etage",
        cardType: "false-friend",
        prompt: "На каком этаже по-русски «le premier étage»?",
        shortAnswer: "На втором. Первый этаж по-русски — *le rez-de-chaussée*; счёт этажей начинается над ним.",
        answer: `*le rez-de-chaussée* — «вровень с мостовой». *le premier étage* — первый над ним, т. е. второй по-русски.

В объявлении *3e ét.* — четвёртый этаж по-русски.`,
        say: "le rez-de-chaussée, le premier étage",
        tags: ["home"],
      },
      {
        slug: "fr-a1-46-a-louer",
        cardType: "grammar",
        prompt: "Что значит в объявлении «À louer : appt 2 pièces, 45 m², 850 €/mois cc»?",
        shortAnswer: "Сдаётся квартира из двух комнат, 45 м², 850 евро в месяц с коммунальными (*charges comprises*).",
        answer: `Сокращения объявлений: *appt* — appartement, *ch.* — chambre, *ét.* — étage, *cc* — charges comprises.

*louer* — и «сдавать», и «снимать» (лат. *locāre*); *le loyer* — арендная плата.`,
        tags: ["reading", "home"],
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

  // ------------------------------------------------------------------ FR-A1-47
  {
    moduleId: "FR-A1-47",
    videos: [
      { id: "jRESn-jKnc8", title: "Le verbe FAIRE DE avec un nom de sport ou d'activité. Niveau A1 de FLE", channel: "La prof Elisabeth" },
      { id: "5-jSzH92sdA", title: "Jouer à - Jouer de - Faire de // What are the differences between them?", channel: "The perfect French with Dylane" },
      { id: "aPJd2tc60tM", title: "À la salle de sport. Français FLE - Dialogues pour la production orale du Delf A1.😍English subtitles", channel: "La prof Elisabeth" },
    ],
    goal: "Рассказать, чем вы занимаетесь в свободное время и как часто: *faire du / de la*, *jouer à / de*, *souvent, parfois, jamais*, планы на неделю.",
    body: `## Faire du sport, jouer au tennis

Из модуля 07 вы знаете *faire*. Для занятий у французского две конструкции:

| | | |
|---|---|---|
| **faire + du / de la / de l'** | любой спорт и занятие | *faire du vélo, faire de la natation, faire de l'escalade, faire du yoga* |
| **jouer à + au / à la / aux** | игра (часто с мячом) | *jouer au football, jouer au tennis, jouer aux cartes* |
| **jouer de + du / de la** | музыкальный инструмент | *jouer du piano, jouer de la guitare* |

*à* и *de* сливаются с артиклем, как в прошлых уроках: *à + le = au*, *de + le = du*.

Логика *faire du sport* та же, что у *manger du pain*: частичный артикль — «заниматься каким-то количеством спорта». *jouer à* — «играть во что», *jouer de* — «играть на чём»: как в русском, только предлоги другие.

В отрицании — **pas de**: *Je ne fais pas de sport.*

## Как часто

| Слово | Значение |
|---|---|
| toujours | всегда |
| souvent | часто |
| parfois, de temps en temps | иногда, время от времени |
| rarement | редко |
| ne … jamais | никогда |
| tous les jours | каждый день |
| une fois par semaine | раз в неделю |
| le samedi | по субботам |

- Наречие стоит **после глагола**: *Je fais **souvent** du vélo.*
- *ne … jamais* обнимает глагол, как *ne … pas*: *Je **ne** joue **jamais** au football.* После *jamais* тоже *de*: *Je ne fais jamais de sport.*
- *le samedi* (с артиклем) — «по субботам»; *samedi* (без) — «в эту субботу».

*jamais* < лат. *iam magis* «уже больше»; ES *jamás*. *souvent* < лат. *subinde* «вслед за тем».

## Планы на неделю

Ближайшее будущее из модуля 07 — *aller + инфинитив*:

- *Samedi, je vais faire du vélo avec mes amis.*
- *Dimanche, nous allons jouer au tennis.*
- *Ce week-end, je vais aller au cinéma.*

## Занятия

| Слово | Значение |
|---|---|
| le loisir, le temps libre | досуг, свободное время |
| faire du vélo, de la natation, de la course | кататься на велосипеде, плавать, бегать |
| faire du yoga, de la danse | заниматься йогой, танцами |
| faire de la randonnée | ходить в походы |
| jouer au football, au tennis, aux échecs, aux jeux vidéo | играть в футбол, теннис, шахматы, видеоигры |
| jouer du piano, de la guitare | играть на пианино, гитаре |
| lire, aller au cinéma, aller au musée | читать, ходить в кино, в музей |
| la piscine, le stade, la salle de sport | бассейн, стадион, спортзал |

*lire* (читать): *je lis, tu lis, il lit, nous lisons, vous lisez, ils lisent*. Лат. *legere* (EN *legible*, *lecture*).

## Слова урока

| Слово | Значение |
|---|---|
| le temps libre | свободное время |
| pendant | во время (*pendant mon temps libre*) |
| faire du / de la… | заниматься (спортом, занятием) |
| jouer à / jouer de | играть во что / на чём |
| toujours, souvent, parfois, rarement | всегда, часто, иногда, редко |
| ne … jamais | никогда |
| tous les jours, une fois par semaine | каждый день, раз в неделю |
| le samedi | по субботам |
| lire | читать |
| la piscine, la salle de sport | бассейн, спортзал |
| les échecs | шахматы |`,
    traps: `- **jouer au tennis, но jouer du piano**: игра — *à*, инструмент — *de*.
- **ne … jamais** заменяет *pas*: не ~~je ne fais pas jamais~~.
- **pas de / jamais de**: *Je ne fais pas de sport*, не ~~pas du sport~~.
- **le samedi ≠ samedi**: с артиклем — каждую субботу, без — ближайшую.
- **la course** — бег (и «покупки» во мн. ч. *les courses*), не «курс» (*le cours*).
- **la salle de sport** — спортзал; *le gymnase* тоже, но *le gymnasium* по-русски — другое.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Как часто? Отметьте по-русски частоту в каждой фразе: 1) *Je fais du yoga tous les jours.* 2) *Il ne joue jamais au football.* 3) *Nous allons parfois à la piscine.* 4) *Elle joue du piano le mardi.* 5) *Je vais rarement au cinéma.*",
        reference: "1) каждый день; 2) никогда; 3) иногда; 4) каждый вторник; 5) редко.",
        points: ["tous les jours — каждый день", "ne … jamais — никогда", "parfois — иногда", "le mardi — по вторникам", "rarement — редко"],
      },
      {
        kind: "transform",
        prompt: "Вставьте du, de la, de l', au, à la, aux: 1) faire ___ vélo 2) jouer ___ tennis 3) jouer ___ guitare 4) faire ___ natation 5) jouer ___ cartes 6) faire ___ escalade.",
        reference: "1) *du*; 2) *au*; 3) *de la*; 4) *de la*; 5) *aux*; 6) *de l'*.",
        points: ["faire du / de la / de l'", "jouer au / aux — игры", "jouer de la — инструмент"],
      },
      {
        kind: "produce",
        prompt: "Сделайте отрицание с *ne … jamais*: 1) Je fais du sport. 2) Il joue au tennis. 3) Nous allons à la piscine.",
        reference: "1) *Je ne fais jamais de sport.* 2) *Il ne joue jamais au tennis.* 3) *Nous n'allons jamais à la piscine.*",
        points: ["ne … jamais вокруг глагола", "jamais de вместо du", "au и à la не меняются — это не артикль количества"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «В свободное время я часто катаюсь на велосипеде. По субботам я играю в теннис. Я никогда не играю в футбол. В воскресенье я пойду в кино.»",
        reference: "*Pendant mon temps libre, je fais souvent du vélo. Le samedi, je joue au tennis. Je ne joue jamais au football. Dimanche, je vais aller au cinéma.*",
        points: ["fais souvent du vélo", "le samedi", "ne joue jamais au football", "dimanche, je vais aller"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 1: *Qu'est-ce que vous faites pendant votre temps libre ?* Ответьте 5–6 фразами: что, как часто, с кем и что вы будете делать в эти выходные. Нажмите «Диктовать».",
        reference: "Например: *Pendant mon temps libre, je fais du sport. Je fais de la course trois fois par semaine et je joue au tennis le samedi. Je lis souvent le soir. Je ne joue jamais aux jeux vidéo. Ce week-end, je vais faire de la randonnée avec ma femme.*",
        points: ["faire du / jouer à", "хотя бы два слова частоты", "ne … jamais", "aller + инфинитив для плана"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-47-jouer-a-de",
        cardType: "grammar",
        prompt: "«играть в теннис» и «играть на гитаре» — какие предлоги?",
        shortAnswer: "*jouer **au** tennis* (игра — à), *jouer **de la** guitare* (инструмент — de).",
        answer: `| игра | инструмент |
|---|---|
| jouer au football | jouer du piano |
| jouer aux cartes | jouer de la guitare |

Остальной спорт и занятия — *faire du / de la*: *faire du vélo, faire de la natation*.`,
        say: "jouer au tennis, jouer de la guitare, faire du vélo",
        tags: ["leisure"],
      },
      {
        slug: "fr-a1-47-faire-du",
        cardType: "grammar",
        prompt: "Почему «faire du sport», а в отрицании «je ne fais pas de sport»?",
        shortAnswer: "*du* — частичный артикль («сколько-то спорта»), как *manger du pain*; после отрицания он становится *de*.",
        answer: `*faire du vélo, de la natation, de l'escalade*.

Отрицание: *Je ne fais pas de vélo. Je ne fais jamais de sport.*

Но *jouer au tennis* → *Je ne joue pas au tennis*: *au* = *à + le*, это не частичный артикль, он не меняется.`,
        say: "Je fais du sport. Je ne fais pas de sport.",
        tags: ["leisure", "partitive"],
      },
      {
        slug: "fr-a1-47-jamais",
        cardType: "grammar",
        prompt: "Как сказать «я никогда не хожу в бассейн»?",
        shortAnswer: "*Je ne vais jamais à la piscine.* — *ne … jamais* обнимает глагол, как *ne … pas*.",
        answer: `*jamais* занимает место *pas*: не ~~ne … pas jamais~~.

*jamais* < лат. *iam magis* «уже больше», ES *jamás*.

Шкала: *toujours → souvent → parfois → rarement → ne … jamais*.`,
        say: "Je ne vais jamais à la piscine.",
        tags: ["frequency"],
      },
      {
        slug: "fr-a1-47-le-samedi",
        cardType: "grammar",
        prompt: "Чем «samedi» отличается от «le samedi»?",
        shortAnswer: "*samedi* — в эту (ближайшую) субботу; *le samedi* — по субботам, каждую субботу.",
        answer: `- *Samedi, je vais au cinéma.* — В субботу пойду в кино.
- *Le samedi, je joue au tennis.* — По субботам я играю в теннис.

Так же *le matin* — «по утрам».`,
        say: "Samedi, je vais au cinéma. Le samedi, je joue au tennis.",
        tags: ["frequency", "time"],
      },
      {
        slug: "fr-a1-47-lire",
        cardType: "etymology",
        prompt: "Откуда «lire» и как оно спрягается?",
        shortAnswer: "Лат. *legere* «собирать, читать» (EN *legible*, *lecture*). *je lis, il lit, nous lisons, ils lisent*.",
        answer: `*legere* — «собирать» → «собирать буквы» → «читать». Отсюда EN *legible*, *lecture*, *lesson* (через фр. *leçon*), ES *leer*.

Спряжение: *je lis, tu lis, il lit, nous lisons, vous lisez, ils lisent*.`,
        etymologyBridge: { root: "лат. legere «собирать, читать»", en: "legible, lecture, lesson", es_pt: "ES leer, PT ler" },
        say: "je lis, nous lisons, ils lisent",
        tags: ["verbs"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A1-48
  {
    moduleId: "FR-A1-48",
    videos: [
      { id: "QrlJ1muGBao", title: "Avoir mal à + les parties du corps en français. Exprimer la douleur - Niveau A1 de FLE", channel: "La prof Elisabeth" },
      { id: "40iTiyh36kY", title: "10 expressions avec le verbe AVOIR. Première partie. Niveau A1 de FLE. 😍 English subtitles available", channel: "La prof Elisabeth" },
      { id: "lHjrgzWiJco", title: "Vocabulaire - Les maladies + Dialogue chez le docteur 🧑‍⚕️🩺💉💊(FR/ENG)", channel: "Français Facile - Easy French" },
    ],
    goal: "Сказать, где болит, и получить простую помощь в аптеке и у врача: *j'ai mal à*, *avoir faim / soif / froid*.",
    body: `## Тело

| Слово | Значение |
|---|---|
| la tête | голова |
| les yeux (un œil) | глаза (глаз) |
| l'oreille | ухо |
| la gorge | горло |
| le dos | спина |
| le ventre | живот |
| le bras, la main | рука (вся), кисть |
| la jambe, le pied | нога, ступня |
| la dent | зуб |

*la tête* < лат. *testa* «черепок, горшок» — разговорное латинское слово, вытеснившее *caput* (которое осталось в *chef* и EN *capital*). *la dent* < *dentem*, рус. «дантист» — оттуда же.

## Где болит: j'ai mal à

*avoir mal à* + часть тела, с артиклем:

| | |
|---|---|
| à + le = **au** | *J'ai mal au ventre, au dos.* |
| à + la | *J'ai mal à la tête, à la gorge.* |
| à + l' | *J'ai mal à l'oreille.* |
| à + les = **aux** | *J'ai mal aux yeux, aux dents.* |

Буквально «я имею боль в…». Притяжательное не нужно: не ~~ma tête~~, а *à la tête* — и так ясно, чья.

## Avoir там, где в русском «мне …»

Как с возрастом (*j'ai trente ans*), французский описывает состояния через *avoir*. ES устроен так же: *tengo hambre*.

| Французский | Испанский | Русский |
|---|---|---|
| j'ai faim | tengo hambre | я голоден |
| j'ai soif | tengo sed | хочу пить |
| j'ai froid / chaud | tengo frío / calor | мне холодно / жарко |
| j'ai sommeil | tengo sueño | хочу спать |
| j'ai peur | tengo miedo | мне страшно |

**j'ai chaud ≠ il fait chaud**: *il fait chaud* (модуль 08) — о погоде, *j'ai chaud* — о вас.

## В аптеке и у врача

- *Je suis malade.* — Я болен. *Je suis fatigué(e).* — Я устал(а).
- *J'ai de la fièvre.* — У меня температура. *J'ai un rhume.* — У меня насморк. *Je tousse.* — Я кашляю.
- *Vous avez quelque chose pour la gorge ?* — У вас есть что-нибудь от горла?
- *Depuis quand ?* — С какого времени? — *Depuis deux jours.* — Два дня.
- Врач: *Prenez ce médicament trois fois par jour.* (повелительное из модуля 07) *Reposez-vous.* — Отдыхайте.
- *Il faut un rendez-vous ?* — Нужно записаться?

Номер скорой во Франции — **15** (SAMU), общеевропейский — **112**.

## Слова урока

| Слово | Значение |
|---|---|
| части тела | из таблицы выше |
| avoir mal à / au / aux | болеть (о части тела) |
| avoir faim, soif, froid, chaud, sommeil, peur | быть голодным, хотеть пить, мёрзнуть, жарко, хотеть спать, бояться |
| malade, fatigué(e) | больной, уставший |
| la fièvre, un rhume, tousser | температура, насморк, кашлять |
| le médicament, la pharmacie | лекарство, аптека |
| le médecin, le docteur | врач |
| depuis | с (какого времени), уже |
| Ça va mieux. | Уже лучше. |`,
    traps: `- **j'ai froid** — «мне холодно», не ~~je suis froid~~ (это «я холодный человек»).
- **j'ai chaud / il fait chaud**: о себе — *avoir*, о погоде — *faire*.
- **mal à la tête**, не ~~mal à ma tête~~: притяжательное с частями тела не нужно.
- **au ventre, aux dents**: à + le = au, à + les = aux.
- **le médecin** — врач, *la médecine* — медицина (наука), *le médicament* — лекарство.
- **la gorge** — горло (не «ущелье» в первую очередь, хотя и это тоже).
- **un œil — des yeux**: множественное от совсем другой основы.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Что у человека болит или какое у него состояние? 1) *J'ai mal aux dents.* 2) *J'ai soif.* 3) *J'ai mal au dos.* 4) *J'ai de la fièvre depuis hier.* 5) *J'ai froid.*",
        reference: "1) болят зубы; 2) хочет пить; 3) болит спина; 4) температура со вчерашнего дня; 5) ему холодно.",
        points: ["mal aux dents — зубы", "soif — жажда", "mal au dos — спина", "fièvre depuis hier", "froid — холодно"],
      },
      {
        kind: "transform",
        prompt: "Вставьте au, à la, à l' или aux: J'ai mal ___ tête, ___ ventre, ___ oreille, ___ jambes, ___ gorge, ___ pied.",
        reference: "*à la tête, au ventre, à l'oreille, aux jambes, à la gorge, au pied.*",
        points: ["au — муж. род", "à la — жен. род", "à l' — гласная", "aux — множественное"],
      },
      {
        kind: "produce",
        prompt: "Скажите по-французски через avoir или faire: 1) мне жарко; 2) на улице жарко; 3) я голоден; 4) мне страшно; 5) сегодня холодно.",
        reference: "1) *J'ai chaud.* 2) *Il fait chaud.* 3) *J'ai faim.* 4) *J'ai peur.* 5) *Aujourd'hui, il fait froid.*",
        points: ["о себе — avoir", "о погоде — il fait"],
      },
      {
        kind: "translate",
        prompt: "Переведите диалог в аптеке: «— Здравствуйте. У меня болит горло и температура. — С какого времени? — Два дня. — Вот лекарство: три раза в день. Отдыхайте!»",
        reference: "*— Bonjour. J'ai mal à la gorge et j'ai de la fièvre. — Depuis quand ? — Depuis deux jours. — Voilà un médicament : trois fois par jour. Reposez-vous !*",
        points: ["j'ai mal à la gorge", "j'ai de la fièvre", "Depuis quand ? — Depuis deux jours", "trois fois par jour", "Reposez-vous"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 3 (диалог): вы в аптеке. Нажмите «Диктовать» и скажите свою часть: поздоровайтесь, скажите, что болит и с какого времени, спросите лекарство и цену, поблагодарите.",
        reference: "Например: *Bonjour, madame. Je suis malade. J'ai mal à la tête et à la gorge depuis trois jours. Vous avez quelque chose pour la gorge, s'il vous plaît ? C'est combien ? Merci beaucoup. Au revoir !*",
        points: ["приветствие и прощание", "j'ai mal à + часть тела", "depuis + время", "просьба и цена"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-48-mal-a",
        cardType: "grammar",
        prompt: "«У меня болит голова / живот / уши» по-французски?",
        shortAnswer: "*J'ai mal à la tête, au ventre, aux oreilles.*",
        answer: `*avoir mal à* + артикль: *à la*, *au* (à + le), *à l'*, *aux* (à + les).

Притяжательное не нужно: не ~~mal à ma tête~~.`,
        say: "J'ai mal à la tête. J'ai mal au ventre. J'ai mal aux oreilles.",
        tags: ["health"],
      },
      {
        slug: "fr-a1-48-avoir-faim",
        cardType: "grammar",
        prompt: "«Я голоден», «хочу пить», «мне холодно» — через какой глагол?",
        shortAnswer: "Через *avoir*: *j'ai faim, j'ai soif, j'ai froid* — как ES *tengo hambre, tengo sed, tengo frío*.",
        answer: `Состояние — то, что «имеешь»: *avoir faim, soif, froid, chaud, sommeil, peur*.

*je suis froid* значит «я холодный (по характеру)». О погоде — *il fait froid*.`,
        etymologyBridge: { root: "лат. habēre «иметь» + существительное", es_pt: "ES tener hambre / sed / frío" },
        say: "J'ai faim. J'ai soif. J'ai froid.",
        tags: ["health", "avoir"],
      },
      {
        slug: "fr-a1-48-depuis",
        cardType: "dialogue",
        prompt: "Врач спрашивает «Depuis quand ?». Что ответить, если болит два дня?",
        shortAnswer: "*Depuis deux jours.* — «Уже два дня»; глагол в настоящем: *J'ai mal à la tête depuis deux jours.*",
        answer: `*depuis* + время = «уже столько-то и продолжается». Поэтому глагол в настоящем времени, как в русском «болит два дня».

*depuis hier* — со вчерашнего дня, *depuis lundi* — с понедельника.`,
        say: "Depuis quand ? Depuis deux jours.",
        tags: ["health"],
      },
      {
        slug: "fr-a1-48-medecin",
        cardType: "false-friend",
        prompt: "Чем отличаются «le médecin», «la médecine» и «le médicament»?",
        shortAnswer: "*le médecin* — врач, *la médecine* — медицина, *le médicament* — лекарство.",
        answer: `Все от лат. *medērī* «лечить». Русскому уху *médecin* кажется «медициной», а это человек.

*Je vais chez le médecin* — иду к врачу. *Prenez ce médicament* — принимайте это лекарство.`,
        etymologyBridge: { root: "лат. medērī «лечить»", en: "medicine, medic", es_pt: "ES médico, medicina, medicamento" },
        say: "le médecin, la médecine, le médicament",
        tags: ["false-friends", "health"],
      },
      {
        slug: "fr-a1-48-tete",
        cardType: "etymology",
        prompt: "Почему «голова» по-французски «la tête», а не что-то от латинского «caput»?",
        shortAnswer: "Народная латынь шутливо называла голову *testa* «черепок, горшок»; слово вытеснило *caput*, которое осталось в *chef* и EN *capital*.",
        answer: `*testa* «глиняный черепок» → *teste* → *tête*; крышечка над ê — пропавшая s.

*caput* дожило в *le chef* «глава, шеф», *le chapitre*, EN *capital*, *captain*. ES *cabeza* — от *capitia*, производного от *caput*.`,
        etymologyBridge: { root: "лат. testa «черепок» (вытеснило caput)", en: "head (герм.), но capital, chief от caput", es_pt: "ES cabeza < capitia" },
        say: "la tête",
        tags: ["body"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A1-49
  {
    moduleId: "FR-A1-49",
    videos: [
      { id: "-8fNU7kkf6M", title: "TEF Compréhension Écrite Exercise (Panneaux petites annonces)", channel: "Learn French With Alexa" },
      { id: "anFoolfdwVY", title: "DELF A1 - Compréhension des écrits - Writing  Comprehension Level A1 - Video 01", channel: "Français Facile - Easy French" },
      { id: "vYEjy1XWKWQ", title: "DELF A1 - Compréhension des écrits - Writing  Comprehension Level A1 - Video 02", channel: "Français Facile - Easy French" },
    ],
    goal: "Понять таблички, часы работы, короткие объявления и частные объявления — так, как это проверяет DELF A1, Compréhension des écrits.",
    body: `## Что проверяет DELF A1 в чтении

Compréhension des écrits — 30 минут, 25 баллов, четыре-пять коротких текстов: табличка, расписание, объявление, письмо или сообщение. Вопросы — выбор из вариантов, картинки или короткий ответ (часто цифра, день, место).

**Стратегия:** сначала прочитайте вопросы, потом ищите в тексте только ответ. Каждое слово понимать не нужно. Числа, дни и время из модуля 03 — половина ответов.

## Таблички: запрет и разрешение

| Табличка | Значение |
|---|---|
| Interdit de fumer / Défense de fumer | Курить запрещено |
| Il est interdit de… | Запрещено… |
| Ne pas toucher | Не трогать |
| Entrée / Sortie | Вход / Выход |
| Sortie de secours | Запасной выход |
| Poussez / Tirez | От себя / На себя |
| Accès réservé au personnel | Только для персонала |
| Hors service / En panne | Не работает |
| Complet | Мест нет |
| Libre / Occupé | Свободно / Занято |
| Attention ! | Внимание! |
| Fermé pour travaux | Закрыто на ремонт |

*interdit* < лат. *interdictum* «запрещённое» (EN *interdict*). *Défense de* — «запрет на» (не «оборона»).

## Часы работы

> *Horaires d'ouverture : du lundi au vendredi de 9 h à 18 h 30, le samedi de 10 h à 13 h. Fermé le dimanche et les jours fériés.*

- *horaires* — часы работы; *ouverture* — открытие.
- *9 h* — так пишут время: «9 heures»; *18 h 30* — 18:30.
- *de … à …* — с … до …; *du … au …* — с (дня) по (день).
- *les jours fériés* — праздничные дни.
- *sauf* — кроме: *tous les jours sauf le lundi*.
- *Fermeture exceptionnelle le 14 juillet* — закрыто в виде исключения 14 июля.

## Короткие объявления

> *Cours de yoga pour débutants. Le mardi à 19 h, salle 3. 10 € la séance. Inscription à l'accueil.*

| Слово | Значение |
|---|---|
| le cours, la séance | занятие, сеанс |
| pour débutants | для начинающих |
| l'inscription, s'inscrire | запись, записаться |
| gratuit | бесплатно |
| le tarif, le prix | тариф, цена |
| à partir de | начиная с |
| réduit, la réduction | сниженный, скидка |

## Частные объявления (petites annonces)

> *Vends vélo bleu, très bon état, 80 €. Tél. : 06 12 34 56 78 (le soir).*
> *Cherche baby-sitter le mercredi après-midi. Contactez Marie au 07…*

- *Vends* — «продаю» (*vendre*, как *attendre*: *je vends*). *Cherche* — «ищу».
- *très bon état* — в отличном состоянии; *neuf* — новый.
- В объявлениях опускают *je*: телеграфный стиль.

## Слова урока

| Слово | Значение |
|---|---|
| interdit de, défense de | запрещено |
| l'entrée, la sortie | вход, выход |
| poussez, tirez | от себя, на себя |
| hors service, en panne | не работает |
| complet, libre, occupé | мест нет, свободно, занято |
| les horaires, l'ouverture, la fermeture | часы работы, открытие, закрытие |
| les jours fériés | праздничные дни |
| sauf | кроме |
| le cours, la séance, l'inscription | занятие, сеанс, запись |
| gratuit, le tarif, la réduction | бесплатно, тариф, скидка |
| vendre, chercher | продавать, искать |
| l'état, neuf | состояние, новый |`,
    traps: `- **Tirez = на себя**, *Poussez* = от себя. Русскому глазу *tirez* хочется прочитать как «толкайте».
- **Défense de fumer** — не «оборона», а «запрещено курить».
- **Complet** — «мест нет», не «полный комплект».
- **libre** — «свободно», а не «книга» (*le livre*).
- **sauf** — «кроме», легко принять за *sous* или *sur*.
- **gratuit** — бесплатно, не «благодарный».
- **9 h** пишется с пробелом и без двоеточия: *9 h 30*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Где вы увидите каждую табличку и что она значит? 1) *Poussez* 2) *Hors service* 3) *Complet* 4) *Accès réservé au personnel* 5) *Sortie de secours*",
        reference: "1) на двери: толкайте от себя; 2) на лифте или автомате: не работает; 3) у гостиницы, парковки, зала: мест нет; 4) на служебной двери: только для персонала; 5) запасной выход.",
        points: ["poussez — от себя", "hors service — не работает", "complet — мест нет", "réservé au personnel — для персонала", "sortie de secours — запасной выход"],
      },
      {
        kind: "transform",
        prompt: "Прочитайте часы работы и ответьте цифрами: *Pharmacie du Centre. Du lundi au samedi de 8 h 30 à 19 h 30. Le dimanche de 9 h à 12 h. Fermée les jours fériés.* 1) Можно ли прийти в субботу в 19:00? 2) А в воскресенье в 14:00? 3) А 1 мая?",
        reference: "1) Да: в субботу открыто до 19:30. 2) Нет: в воскресенье только с 9 до 12. 3) Нет: 1 мая — праздник (*jour férié*), закрыто.",
        points: ["суббота — до 19:30", "воскресенье — только утром", "праздник — закрыто"],
      },
      {
        kind: "produce",
        prompt: "DELF A1, Compréhension des écrits: прочитайте объявление и ответьте по-русски. *Cours de français gratuits pour adultes. Débutants : le lundi et le jeudi de 18 h à 19 h 30. Inscription à la mairie, du lundi au vendredi, sauf le mercredi. Apportez une photo.* 1) Сколько стоит? 2) Когда занятия? 3) Где и когда записаться? 4) Что принести?",
        reference: "1) Бесплатно. 2) По понедельникам и четвергам с 18:00 до 19:30. 3) В мэрии (*la mairie*), с понедельника по пятницу, кроме среды. 4) Фотографию.",
        points: ["gratuits — бесплатно", "lundi et jeudi, 18 h–19 h 30", "mairie, sauf le mercredi", "une photo"],
      },
      {
        kind: "translate",
        prompt: "Напишите по-французски объявление в телеграфном стиле: «Продаю красный диван, отличное состояние, 150 €. Звонить вечером. Ищу шкаф.»",
        reference: "*Vends canapé rouge, très bon état, 150 €. Appelez le soir. Cherche armoire.* (или *Tél. le soir*)",
        points: ["vends без je", "très bon état", "cherche", "прилагательное цвета после существительного"],
      },
      {
        kind: "speak",
        prompt: "Прочитайте вслух, как читают таблички и время: *Ouvert du lundi au vendredi de 9 h à 18 h 30. Fermé le dimanche. Entrée gratuite.* Нажмите «Диктовать».",
        reference: "*Ouvert du lundi au vendredi de neuf heures à dix-huit heures trente. Fermé le dimanche. Entrée gratuite.* — *h* читается как *heures*, 18 h 30 — *dix-huit heures trente*.",
        points: ["9 h — neuf heures", "18 h 30 — dix-huit heures trente", "du … au …, de … à …"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-49-poussez-tirez",
        cardType: "false-friend",
        prompt: "На двери написано «Tirez». Толкать или тянуть?",
        shortAnswer: "Тянуть на себя. *Poussez* — толкать от себя.",
        answer: `*tirer* — тянуть (и «стрелять»: *tirer* из лука — натягивать тетиву). *pousser* — толкать (лат. *pulsāre*, EN *push*, *pulse*).

Русскому глазу *tirez* похоже на «толкайте» — ловушка.`,
        say: "Poussez. Tirez.",
        tags: ["signs", "false-friends"],
      },
      {
        slug: "fr-a1-49-interdit",
        cardType: "grammar",
        prompt: "Как читаются таблички «Interdit de fumer» и «Défense de stationner»?",
        shortAnswer: "«Курить запрещено», «Стоянка запрещена». *interdit de / défense de* + инфинитив = запрещено.",
        answer: `Оба оборота — запрет: *Il est interdit de…*, *Défense de…*. *défense* здесь «запрет», не «оборона».

Мягче: *Merci de ne pas fumer* — «Просьба не курить».`,
        say: "Interdit de fumer. Défense de stationner.",
        tags: ["signs"],
      },
      {
        slug: "fr-a1-49-horaires",
        cardType: "grammar",
        prompt: "Что значит «Du lundi au samedi de 9 h à 19 h, sauf jours fériés»?",
        shortAnswer: "С понедельника по субботу с 9 до 19, кроме праздников.",
        answer: `- *du … au …* — с (дня) по (день)
- *de … à …* — с (часа) до (часа)
- *sauf* — кроме
- *les jours fériés* — праздники

Время пишут *9 h*, *18 h 30*, читают *neuf heures*, *dix-huit heures trente*.`,
        say: "Du lundi au samedi de neuf heures à dix-neuf heures, sauf les jours fériés.",
        tags: ["reading", "time"],
      },
      {
        slug: "fr-a1-49-complet",
        cardType: "false-friend",
        prompt: "Что значит «Complet» на табличке гостиницы?",
        shortAnswer: "«Мест нет». Не «комплект».",
        answer: `*complet* — «полный, заполненный»: всё занято. Обратное — *Chambres libres* или *Il reste des places*.

*libre* — свободно; *occupé* — занято (на туалете).`,
        say: "Complet. Libre. Occupé.",
        tags: ["signs", "false-friends"],
      },
      {
        slug: "fr-a1-49-annonce",
        cardType: "grammar",
        prompt: "Почему в объявлении «Vends vélo, très bon état» нет «je» и артикля?",
        shortAnswer: "Частные объявления пишут телеграфным стилем: *Vends* = «продаю», *Cherche* = «ищу», без *je* и часто без артикля.",
        answer: `*Vends vélo bleu, très bon état, 80 €.* = «Продаю синий велосипед в отличном состоянии».

*vendre* спрягается как *attendre*: *je vends, il vend, nous vendons*.`,
        say: "Vends vélo bleu, très bon état, quatre-vingts euros.",
        tags: ["reading"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A1-50
  {
    moduleId: "FR-A1-50",
    videos: [
      { id: "TvoFkogqPvs", title: "Exercices de compréhension orale FLE. SERIE 1.Préparation au Delf A1.French Listening Exercises", channel: "La prof Elisabeth" },
      { id: "Rin7y69PtrQ", title: "Compréhension orale. SÉRIE 2  Niveau A1 de FLE. Entrainement au DELF A1. French Listening Exercises", channel: "La prof Elisabeth" },
      { id: "l9t7YcZvZ5E", title: "DELF A1 - Compréhension de l'oral (no 30) Listening Comprehension Online Practice", channel: "Français Facile - Easy French" },
    ],
    goal: "Выхватить главное из короткого объявления или голосового сообщения: где, когда, сколько — так, как это проверяет DELF A1, Compréhension de l'oral.",
    body: `## Что проверяет DELF A1 в аудировании

Compréhension de l'oral — около 20 минут, 25 баллов. Четыре-пять коротких записей: объявление на вокзале или в магазине, сообщение на автоответчике, короткий диалог. **Каждую запись дают прослушать два раза.** Перед прослушиванием есть время прочитать вопросы.

**Стратегия:**
1. Прочитайте вопросы и подчеркните, что ищете: **время, место, число, цена, день**.
2. При первом прослушивании ловите только это.
3. При втором — проверьте и дополните.

Как и в чтении, понимать всё не нужно.

## Числа на слух

Главная сложность — числа. Повторите модуль 03 и слушайте внимательно:
- **70–99**: *soixante-dix* (70), *quatre-vingts* (80), *quatre-vingt-dix* (90) — первое слово может обмануть: *soixante-quinze* — это 75, а не 60.
- **Номер телефона** читают парами: *06 12 34 56 78* — «zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit».
- **Время по-вокзальному**: *le train de 17 h 42* — «dix-sept heures quarante-deux».

## Объявление на вокзале

> *Mesdames et messieurs, le train TER à destination de Lyon, départ prévu à 14 h 25, partira avec un retard de 20 minutes, voie 7. Nous vous prions de nous excuser.*

| Слово | Значение |
|---|---|
| à destination de | следующий в |
| en provenance de | прибывающий из |
| le départ, l'arrivée | отправление, прибытие |
| prévu | запланированный |
| le retard, en retard | опоздание, с опозданием |
| la voie, le quai | путь, платформа |
| annulé | отменён |
| la porte (в аэропорту) | выход |
| l'embarquement | посадка |

*partira* — будущее время от *partir* («отправится»); на A1 его достаточно узнавать.

## Объявление в магазине

> *Chers clients, profitez de nos promotions : moins 30 % sur tous les vêtements au premier étage. Le magasin fermera dans 15 minutes.*

*les promotions, les soldes* — скидки, распродажа; *moins 30 %* — минус 30 %; *fermera* — закроется (будущее от *fermer*).

## Сообщение на автоответчике

> *Bonjour Paul, c'est Julie. Nous allons au restaurant samedi soir avec Marc. Rendez-vous à 20 h devant le cinéma. Rappelle-moi au 06 45 22 18 90. À bientôt !*

Схема почти всегда одна: **кто звонит → зачем → когда и где → что сделать (перезвонить, принести)**.

- *C'est Julie.* — Это Жюли.
- *Rappelle-moi / Rappelez-moi.* — Перезвони(те) мне.
- *Je t'appelle pour…* — Звоню тебе, чтобы…
- *Vous êtes bien sur le répondeur de…* — Вы позвонили на автоответчик…
- *Laissez un message après le bip.* — Оставьте сообщение после сигнала.

## Слова урока

| Слово | Значение |
|---|---|
| à destination de, en provenance de | в (направлении), из |
| le départ, l'arrivée | отправление, прибытие |
| le retard, annulé | опоздание, отменён |
| la voie, le quai | путь, платформа |
| la porte, l'embarquement | выход, посадка (в аэропорту) |
| les soldes, les promotions | распродажа, скидки |
| le répondeur, le message, le bip | автоответчик, сообщение, сигнал |
| rappeler, laisser | перезвонить, оставить |
| Mesdames et messieurs | Дамы и господа |`,
    traps: `- **soixante-quinze** — 75, а не 60 + что-то: дослушивайте число до конца.
- **quatre-vingts** — 80, а не «4 и 20».
- **la voie** — путь (номер платформы на табло), **le quai** — сама платформа.
- **en provenance de** — «прибывает **из**», а *à destination de* — «едет **в**». Их легко перепутать.
- **la porte** в аэропорту — выход на посадку, не «дверь».
- **retard** — опоздание; *en retard* — опаздывает. Не «ретардация».
- **Le magasin fermera** — будущее: «закроется», а не «закрыт».`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Прочитайте расшифровку объявления, как будто слышите его, и ответьте: куда поезд, во сколько отправление, на сколько опаздывает и с какого пути? *Le train à destination de Marseille, départ prévu à 16 h 50, partira avec un retard de 15 minutes, voie 4.*",
        reference: "В Марсель; отправление по расписанию в 16:50; опаздывает на 15 минут (уйдёт в 17:05); путь 4.",
        points: ["à destination de Marseille", "16 h 50", "15 минут → 17:05", "voie 4"],
      },
      {
        kind: "transform",
        prompt: "Запишите цифрами, как на слух: 1) *soixante-dix-sept* 2) *quatre-vingt-quatorze* 3) телефон *zéro six, quinze, quatre-vingts, soixante-douze, onze* 4) *dix-neuf heures quarante-cinq*.",
        reference: "1) 77; 2) 94; 3) 06 15 80 72 11; 4) 19:45.",
        points: ["77", "94", "06 15 80 72 11", "19:45"],
      },
      {
        kind: "produce",
        prompt: "DELF A1, Compréhension de l'oral: прочитайте сообщение и заполните по-русски: кто звонит, куда приглашают, когда, где встреча, что сделать. *Salut Anna, c'est Thomas. Je t'appelle pour dimanche : nous allons faire une randonnée avec Léa. Rendez-vous à la gare à 9 h 15. Apporte de l'eau ! Rappelle-moi ce soir. À plus !*",
        reference: "Звонит Тома; приглашает в поход с Леа; в воскресенье; встреча на вокзале в 9:15; взять воду и перезвонить вечером.",
        points: ["Thomas", "randonnée, dimanche", "gare, 9 h 15", "apporter de l'eau, rappeler ce soir"],
      },
      {
        kind: "translate",
        prompt: "Оставьте сообщение на автоответчике по-французски (4–5 фраз): вы — Иван, звоните Софи, приглашаете в кино в пятницу, встреча в 19:30 перед кинотеатром, попросите перезвонить.",
        reference: "*Bonjour Sophie, c'est Ivan. Je t'appelle pour vendredi : tu viens au cinéma ? Rendez-vous à 19 h 30 devant le cinéma. Rappelle-moi, s'il te plaît. À bientôt !*",
        points: ["c'est Ivan", "je t'appelle pour…", "rendez-vous à … devant…", "rappelle-moi"],
      },
      {
        kind: "speak",
        prompt: "Прочитайте вслух, как диктор: *Mesdames et messieurs, le train en provenance de Paris arrive voie 3. Le train de 18 h 42 à destination de Bordeaux est annulé.* Нажмите «Диктовать».",
        reference: "*Mesdames et messieurs, le train en provenance de Paris arrive voie trois. Le train de dix-huit heures quarante-deux à destination de Bordeaux est annulé.*",
        points: ["en provenance de / à destination de", "18 h 42 — dix-huit heures quarante-deux", "annulé"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-50-provenance-destination",
        cardType: "grammar",
        prompt: "«Le train en provenance de Lyon» и «le train à destination de Lyon» — в чём разница?",
        shortAnswer: "*en provenance de* — прибывает **из** Лиона, *à destination de* — едет **в** Лион.",
        answer: `Это главная пара вокзальных объявлений. *provenance* — «происхождение» (EN *provenance*), *destination* — «пункт назначения».

Рядом: *le départ* (отправление), *l'arrivée* (прибытие), *la voie* (путь).`,
        say: "le train en provenance de Lyon, le train à destination de Lyon",
        tags: ["listening", "travel"],
      },
      {
        slug: "fr-a1-50-retard",
        cardType: "dialogue",
        prompt: "Что значит «partira avec un retard de 20 minutes, voie 7»?",
        shortAnswer: "«Отправится с опозданием на 20 минут, путь 7».",
        answer: `*partira* — будущее от *partir*; *le retard* — опоздание; *la voie* — путь.

Ещё: *annulé* — отменён, *le quai* — платформа, *Nous vous prions de nous excuser* — «приносим извинения».`,
        say: "Le train partira avec un retard de vingt minutes, voie sept.",
        tags: ["listening", "travel"],
      },
      {
        slug: "fr-a1-50-phone-numbers",
        cardType: "pronunciation",
        prompt: "Как по-французски продиктовать номер 06 78 91 15 70?",
        shortAnswer: "Парами: *zéro six, soixante-dix-huit, quatre-vingt-onze, quinze, soixante-dix*.",
        answer: `Французы читают номер по две цифры. Поэтому на слух нужны все числа до 99.

Ловушки: *soixante-dix* = 70, *quatre-vingts* = 80, *quatre-vingt-onze* = 91.`,
        say: "zéro six, soixante-dix-huit, quatre-vingt-onze, quinze, soixante-dix",
        tags: ["listening", "numbers"],
      },
      {
        slug: "fr-a1-50-voicemail",
        cardType: "dialogue",
        prompt: "Как построить сообщение на автоответчике?",
        shortAnswer: "Кто → зачем → когда и где → что сделать: *Bonjour, c'est Ivan. Je t'appelle pour samedi. Rendez-vous à 20 h devant le cinéma. Rappelle-moi !*",
        answer: `- *C'est …* — это …
- *Je t'appelle / Je vous appelle pour…* — звоню насчёт…
- *Rendez-vous à … devant / à …*
- *Rappelle-moi / Rappelez-moi au 06…*

Та же схема в заданиях DELF A1 на аудирование: вопросы спрашивают именно эти четыре вещи.`,
        say: "Bonjour, c'est Ivan. Je t'appelle pour samedi. Rendez-vous à vingt heures devant le cinéma. Rappelle-moi !",
        tags: ["listening", "phone"],
      },
      {
        slug: "fr-a1-50-voie-quai",
        cardType: "false-friend",
        prompt: "Чем «la voie» отличается от «le quai»?",
        shortAnswer: "*la voie* — путь (номер на табло: *voie 7*), *le quai* — платформа, на которой стоят.",
        answer: `*voie* < лат. *via* «дорога» (EN *via*, рус. «виадук»). *quai* — набережная, причал, платформа.

На табло ищите *voie*; *quai* звучит в «*Éloignez-vous de la bordure du quai*» — «отойдите от края платформы».`,
        etymologyBridge: { root: "лат. via «дорога»", ru: "виадук", en: "via", es_pt: "ES vía" },
        say: "la voie, le quai",
        tags: ["travel", "false-friends"],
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
  // ------------------------------------------------------------------ FR-A1-51
  {
    moduleId: "FR-A1-51",
    videos: [
      { id: "FIjEsHtZ5ts", title: "Réserver une chambre d'hôtel-Dialogue simulé pour la production orale du DELF A1-👉English subtitles!", channel: "La prof Elisabeth" },
      { id: "ydDjmrLoX3c", title: "Booking A Hotel in France: Quick Guide for French Beginners", channel: "Comme une Française" },
      { id: "yInM6Gq49qI", title: "21 \"HOTEL\" phrases to help you book a French hotel", channel: "Learn French With Alexa" },
    ],
    goal: "Забронировать номер в гостинице по email и понять ответ: даты, цены, завтрак, заезд.",
    body: `## Письмо в гостиницу: схема

Формальное письмо на A1 короткое, но со своими формулами. Из модуля 08 вы знаете *je voudrais*, *pouvoir*, *vouloir*.

| Часть | Формула |
|---|---|
| Обращение | *Madame, Monsieur,* (если не знаете имени) |
| Цель | *Je voudrais réserver une chambre pour deux personnes.* |
| Даты | *du 12 au 15 juin* (с 12 по 15 июня), *pour trois nuits* |
| Детали | *avec salle de bains*, *avec vue sur la mer* |
| Вопросы | *Quel est le prix ? Est-ce que le petit-déjeuner est compris ?* |
| Вежливый конец | *Merci d'avance.* / *Cordialement,* |
| Подпись | *Ivan Petrov* |

*Cordialement* — стандартная подпись в деловом письме («с уважением»), букв. «сердечно» (лат. *cor, cordis* «сердце»; EN *cordial*). Не путать с открыткой другу: там *Bisous !* или *À bientôt !*.

## Номер и условия

| Слово | Значение |
|---|---|
| une chambre simple / double | одноместный / двухместный номер |
| une chambre pour deux personnes | номер на двоих |
| un grand lit / deux lits | одна большая кровать / две кровати |
| la nuit, la nuitée | ночь (в гостинице) |
| le petit-déjeuner compris / en supplément | завтрак включён / за доплату |
| le parking, le wifi gratuit | парковка, бесплатный wifi |
| l'arrivée, le départ | заезд, выезд |
| la réservation, réserver | бронь, бронировать |
| annuler, l'annulation | отменить, отмена |
| la réception | стойка регистрации |

## Вопросы, которые задают

- *Est-ce que vous avez une chambre libre du 3 au 5 mai ?*
- *Quel est le prix par nuit ?*
- *Est-ce que le petit-déjeuner est compris ?*
- *À quelle heure est l'arrivée ?* — Во сколько заезд?
- *Est-ce qu'on peut annuler ?*
- *Est-ce qu'il y a un parking ?*

## Ответ гостиницы

> *Madame, Monsieur,*
> *Merci pour votre message. Nous avons une chambre double libre du 12 au 15 juin. Le prix est de 95 € par nuit, petit-déjeuner compris (de 7 h à 10 h). L'arrivée est possible à partir de 15 h, le départ avant 11 h. Le parking coûte 12 € par jour.*
> *Cordialement,*
> *Hôtel du Port*

*à partir de 15 h* — начиная с 15:00; *avant 11 h* — до 11:00; *coûter* — стоить.

## Слова урока

| Слово | Значение |
|---|---|
| Madame, Monsieur, | Уважаемые господа (обращение) |
| réserver, la réservation | бронировать, бронь |
| une chambre simple / double | одно- / двухместный номер |
| pour … nuits, par nuit | на … ночей, за ночь |
| compris, en supplément | включено, за доплату |
| l'arrivée, le départ | заезд, выезд |
| à partir de, avant | начиная с, до |
| coûter | стоить |
| annuler | отменить |
| Merci d'avance. Cordialement, | Заранее спасибо. С уважением, |`,
    traps: `- **Cordialement** — подпись в формальном письме, а не «сердечный привет» другу.
- **du 12 au 15 juin** — без *de … à …*: с датами *du … au …*.
- **la nuit** в гостинице — «ночь проживания»; *pour trois nuits*, не ~~trois soirs~~.
- **compris** — включено; *non compris* или *en supplément* — нет.
- **une chambre double** — двухместный номер, не обязательно с одной кроватью (*un grand lit* — да).
- **la réception** — стойка регистрации, не «приём» в смысле вечеринки.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Прочитайте ответ гостиницы и ответьте по-русски: какой номер свободен, на какие даты, сколько стоит, включён ли завтрак, когда заезд и выезд, сколько стоит парковка. (Текст — в уроке, раздел «Ответ гостиницы».)",
        reference: "Двухместный номер, с 12 по 15 июня, 95 € за ночь, завтрак включён (с 7 до 10), заезд с 15:00, выезд до 11:00, парковка 12 € в день.",
        points: ["chambre double, 12–15 июня", "95 € за ночь", "завтрак включён", "заезд с 15:00, выезд до 11:00", "парковка 12 € в день"],
      },
      {
        kind: "transform",
        prompt: "Сделайте вежливые вопросы с *Est-ce que*: 1) у вас есть свободный номер; 2) завтрак включён; 3) можно отменить; 4) есть парковка.",
        reference: "1) *Est-ce que vous avez une chambre libre ?* 2) *Est-ce que le petit-déjeuner est compris ?* 3) *Est-ce qu'on peut annuler ?* 4) *Est-ce qu'il y a un parking ?*",
        points: ["Est-ce que / Est-ce qu' перед гласной", "compris", "on peut annuler", "il y a un parking"],
      },
      {
        kind: "produce",
        prompt: "Вставьте подходящее: *du, au, par, pour, à partir de, avant*. 1) Une chambre ___ 10 ___ 14 juillet. 2) 80 € ___ nuit. 3) ___ deux personnes. 4) L'arrivée ___ 14 h. 5) Le départ ___ midi.",
        reference: "1) *du* 10 *au* 14 juillet; 2) *par* nuit; 3) *pour* deux personnes; 4) *à partir de* 14 h; 5) *avant* midi.",
        points: ["du … au …", "par nuit", "pour deux personnes", "à partir de, avant"],
      },
      {
        kind: "translate",
        prompt: "DELF A1, Production écrite: напишите письмо в гостиницу (40–50 слов). Вы хотите номер на двоих с 3 по 6 августа, спрашиваете цену, включён ли завтрак и есть ли парковка.",
        reference: "*Madame, Monsieur,\nJe voudrais réserver une chambre double pour deux personnes du 3 au 6 août (trois nuits). Quel est le prix par nuit ? Est-ce que le petit-déjeuner est compris ? Est-ce qu'il y a un parking ?\nMerci d'avance.\nCordialement,\nIvan Petrov*",
        points: ["Madame, Monsieur,", "je voudrais réserver + даты du … au …", "три вопроса", "Merci d'avance. Cordialement + подпись", "40–50 слов"],
      },
      {
        kind: "speak",
        prompt: "DELF A1, Production orale, часть 3: вы звоните в гостиницу. Нажмите «Диктовать» и скажите свою часть: поздоровайтесь, попросите номер на две ночи, спросите цену и время заезда, поблагодарите.",
        reference: "Например: *Bonjour, monsieur. Je voudrais réserver une chambre pour une personne, pour deux nuits, du vendredi au dimanche. Quel est le prix par nuit ? Est-ce que le petit-déjeuner est compris ? À quelle heure est l'arrivée ? Merci beaucoup. Au revoir !*",
        points: ["je voudrais réserver", "даты и число ночей", "вопрос о цене и заезде", "вежливые приветствие и прощание"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-51-reserver",
        cardType: "dialogue",
        prompt: "Как попросить номер на двоих с 12 по 15 июня?",
        shortAnswer: "*Je voudrais réserver une chambre pour deux personnes du 12 au 15 juin.*",
        answer: `Даты — *du … au …*; число ночей — *pour trois nuits*; цена — *par nuit*.

*une chambre double* — двухместный; *un grand lit* — одна большая кровать; *deux lits* — две кровати.`,
        say: "Je voudrais réserver une chambre pour deux personnes du douze au quinze juin.",
        tags: ["travel", "hotel"],
      },
      {
        slug: "fr-a1-51-compris",
        cardType: "dialogue",
        prompt: "Как спросить, включён ли завтрак, и понять ответ?",
        shortAnswer: "*Est-ce que le petit-déjeuner est compris ?* — *Oui, il est compris* или *Non, il est en supplément (10 €)*.",
        answer: `*compris* — включено (причастие от *comprendre*: «охваченный»). *en supplément* — за доплату.

Так же *service compris* в ресторане и *charges comprises* в объявлении о квартире.`,
        say: "Est-ce que le petit-déjeuner est compris ?",
        tags: ["hotel"],
      },
      {
        slug: "fr-a1-51-cordialement",
        cardType: "grammar",
        prompt: "Как начать и закончить письмо в гостиницу?",
        shortAnswer: "*Madame, Monsieur,* … *Merci d'avance. Cordialement,* + имя.",
        answer: `| | формально | другу |
|---|---|---|
| начало | *Madame, Monsieur,* | *Cher Paul, / Chère Anna,* |
| конец | *Cordialement,* | *Bisous ! À bientôt !* |

*cordialement* < лат. *cor, cordis* «сердце» (EN *cordial*).`,
        etymologyBridge: { root: "лат. cor, cordis «сердце»", en: "cordial", es_pt: "ES cordialmente" },
        say: "Madame, Monsieur. Merci d'avance. Cordialement.",
        tags: ["writing"],
      },
      {
        slug: "fr-a1-51-a-partir-de",
        cardType: "grammar",
        prompt: "«L'arrivée est possible à partir de 15 h, le départ avant 11 h» — что значит?",
        shortAnswer: "Заезд начиная с 15:00, выезд до 11:00.",
        answer: `*à partir de* — начиная с (времени, даты, цены: *à partir de 50 €*). *avant* — до, раньше. *après* — после.

*l'arrivée* — заезд, *le départ* — выезд (те же слова, что на вокзале).`,
        say: "L'arrivée est possible à partir de quinze heures, le départ avant onze heures.",
        tags: ["hotel", "time"],
      },
      {
        slug: "fr-a1-51-reception",
        cardType: "false-friend",
        prompt: "Что такое «la réception» в гостинице?",
        shortAnswer: "Стойка регистрации (ресепшен). Вечеринка-приём — тоже *une réception*, но в гостинице это стойка.",
        answer: `*Adressez-vous à la réception.* — Обратитесь на стойку регистрации.

В учреждении то же место называют *l'accueil* (модуль 07).`,
        say: "Adressez-vous à la réception.",
        tags: ["hotel"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-A1-52
  {
    moduleId: "FR-A1-52",
    videos: [
      { id: "zGDsABvVKL8", title: "DELF A1. EXEMPLE D'EXAMEN", channel: "Français avec Pierre" },
      { id: "vKeH5TeN1qQ", title: "Production orale du DELF A1.Echange d'informations.Poser des questions en français à partir de mots.", channel: "La prof Elisabeth" },
      { id: "gcstx0BjcrI", title: "Exercice DELF A1 se présenter | Entraînez-vous la compréhension orale DELF A1 #françaisfacile", channel: "Français Facile - Easy French" },
    ],
    goal: "Знать, из чего состоит DELF A1: четыре части, время, задания и как их оценивают, — и подойти к пробному экзамену с планом.",
    body: `## Экзамен целиком

DELF A1 — экзамен France Éducation International (бывший CIEP). Четыре части по 25 баллов, всего 100.

| Часть | Время | Что внутри |
|---|---|---|
| Compréhension de l'oral (CO) | ~20 мин | 4–5 коротких записей (объявления, сообщения, диалоги), каждую дают дважды |
| Compréhension des écrits (CE) | 30 мин | 4–5 коротких текстов: табличка, объявление, письмо, расписание |
| Production écrite (PE) | 30 мин | анкета + короткий текст 40–50 слов (открытка, письмо, сообщение) |
| Production orale (PO) | 5–7 мин + 10 мин подготовки | три части: беседа, обмен вопросами, диалог-ситуация |

Первые три части пишут вместе в аудитории (около 1 ч 20 мин). Устная — отдельно, один на один с экзаменатором.

**Порог:** 50 из 100 в сумме **и** не меньше 5 из 25 в каждой части. Провал одной части (4,5 балла) — провал всего экзамена, даже с 80 в сумме. Поэтому слабую часть подтягивают до безопасных 12–15, а не гонятся за максимумом в сильной.

Диплом DELF бессрочный.

## Production écrite: как оценивают

**Анкета** (*fiche*): фамилия, имя, национальность, адрес, дата рождения, причина поездки — модуль 07. Каждое поле — балл; ошибки в написании цифр и дат теряют баллы.

**Короткий текст** оценивают по:
- **выполнению задания**: все пункты из условия есть, 40–50 слов, формат (открытка, письмо) соблюдён;
- **лексике и орфографии**: слова верные и записаны правильно;
- **грамматике**: *être / avoir*, согласование, простые времена;
- **связности**: *et, mais, parce que, d'abord, ensuite*.

Совет: перечитайте условие и отметьте каждый пункт галочкой в своём тексте.

## Production orale: три части

**1. Entretien dirigé (~1 мин).** Экзаменатор спрашивает о вас: имя, возраст, работа, семья, увлечения, где живёте (модули 04, 05, 43, 44, 47). Ответ — 2–3 фразы, не одно слово.

**2. Échange d'informations (~2 мин).** Вам дают карточки со словами (*famille ? travail ? sport ? week-end ?*), и вы **задаёте** экзаменатору вопросы с каждым словом. Здесь проверяют вопросы из модуля 06: *Est-ce que vous avez des enfants ? Qu'est-ce que vous faites le week-end ? Quel sport vous aimez ?*

**3. Dialogue simulé (~2 мин).** Ситуация с картинками предметов и ценами: магазин, кафе, вокзал, гостиница (модули 06, 08, 45, 51). Вы покупаете или заказываете, спрашиваете цену и «платите» картинками денег.

Оценивают: выполнение каждой части, лексику, грамматику и произношение. Ошибки допустимы, если смысл понятен.

**Можно и нужно** переспрашивать: *Pardon ? Vous pouvez répéter, s'il vous plaît ?* (модуль 41). Это не снижает балл.

## Стратегии по частям

| Часть | Главное |
|---|---|
| CO | прочитать вопросы до записи; ловить числа, время, место; первое прослушивание — ответы, второе — проверка |
| CE | вопросы сначала; искать ответ, не переводить всё; цифры и дни |
| PE | анкета без ошибок в цифрах; в тексте — каждый пункт условия, 40–50 слов, приветствие и подпись |
| PO | 10 минут подготовки — набросать вопросы ко всем карточкам части 2; говорить полными фразами; *vous* с экзаменатором |

## Что дальше

После этого модуля — **пробный экзамен FR-EXAM-A1** (команда \`/delf-mock A1\`). Он проходит в формате настоящего, с баллами по каждой части, и только он подтверждает уровень A1 в Recall.

## Слова урока

| Слово | Значение |
|---|---|
| la compréhension de l'oral / des écrits | понимание на слух / письменного текста |
| la production écrite / orale | письменная / устная речь |
| l'entretien dirigé | беседа по вопросам экзаменатора |
| l'échange d'informations | обмен информацией |
| le dialogue simulé | диалог-ситуация |
| la fiche, remplir | анкета, заполнить |
| la consigne | задание, инструкция |
| la note, le seuil | оценка, порог |
| réussir, être admis(e) | сдать, быть принятым |
| l'épreuve | часть экзамена, испытание |`,
    traps: `- **5 из 25 в каждой части** — обязательный минимум. 80 в сумме с 4 баллами за одну часть — провал.
- **Часть 2 устного**: вопросы задаёте **вы**, а не экзаменатор. Многие начинают отвечать на карточки вместо того, чтобы спрашивать.
- **Слишком коротко в PE**: меньше 40 слов теряет баллы за выполнение задания; лишние 10–15 слов не штрафуют.
- **tu с экзаменатором** — ошибка регистра; только *vous*.
- **la consigne** — «задание, инструкция», не «камера хранения» (это тоже *consigne*, но на экзамене — задание).
- **la note** — оценка, а не «нота» или «записка» в первую очередь.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Сдан ли экзамен? 1) CO 18, CE 20, PE 15, PO 12. 2) CO 4,5, CE 25, PE 24, PO 25. 3) CO 12, CE 13, PE 12, PO 12,5.",
        reference: "1) Сдан: 65 из 100, все части выше 5. 2) Не сдан: CO 4,5 < 5, хотя в сумме 78,5. 3) Не сдан: 12 + 13 + 12 + 12,5 = 49,5, до 50 не хватает полбалла, хотя каждая часть выше 5.",
        points: ["1 — сдан, 65", "2 — не сдан из-за CO < 5", "3 — 49,5 < 50, не сдан"],
      },
      {
        kind: "transform",
        prompt: "Часть 2 устного: превратите карточки в вопросы экзаменатору (на *vous*): *famille ?*, *sport ?*, *habiter ?*, *week-end ?*, *profession ?*",
        reference: "*Est-ce que vous avez des enfants ? / Vous avez une grande famille ?*; *Quel sport vous aimez ? / Est-ce que vous faites du sport ?*; *Où est-ce que vous habitez ?*; *Qu'est-ce que vous faites le week-end ?*; *Quelle est votre profession ?*",
        points: ["вопрос на каждую карточку", "vous, а не tu", "est-ce que / quel / où / qu'est-ce que"],
      },
      {
        kind: "produce",
        prompt: "DELF A1, Production écrite: напишите открытку другу (40–50 слов) из отпуска: где вы, какая погода, что вы делаете, когда вернётесь. Затем посчитайте слова и проверьте, все ли четыре пункта есть.",
        reference: "Например: *Cher Paul,\nJe suis à Nice avec ma femme. Il fait beau et chaud. Le matin, nous allons à la plage et l'après-midi, nous visitons la ville. Le soir, nous mangeons du poisson au restaurant. Je rentre samedi.\nÀ bientôt !\nIvan* (≈ 45 слов)",
        points: ["обращение и подпись", "где, погода, занятия, возвращение — все четыре", "40–50 слов", "форма открытки"],
      },
      {
        kind: "translate",
        prompt: "Переведите и выучите фразы для устной части: «Простите, можете повторить?», «Я не понимаю слово…», «Можно я начну?», «Помедленнее, пожалуйста».",
        reference: "*Pardon, vous pouvez répéter, s'il vous plaît ?*; *Je ne comprends pas le mot…*; *Je peux commencer ?*; *Plus lentement, s'il vous plaît.*",
        points: ["vous pouvez répéter", "je ne comprends pas le mot", "je peux commencer", "plus lentement"],
      },
      {
        kind: "speak",
        prompt: "Пробная часть 1 устного (1 минута): нажмите «Диктовать» и ответьте на *Présentez-vous, s'il vous plaît.* — имя, возраст, страна и город, работа, семья, увлечения, 6–8 фраз.",
        reference: "Например: *Bonjour. Je m'appelle Ivan Petrov. J'ai trente-deux ans. Je suis russe et j'habite à Lyon. Je suis développeur. Je suis marié et j'ai un fils. Pendant mon temps libre, je fais du vélo et je lis. J'aime beaucoup la cuisine française.*",
        points: ["vous-регистр, приветствие", "6–8 полных фраз", "être / avoir без ошибок", "увлечения с faire du / jouer à"],
      },
    ],
    cards: [
      {
        slug: "fr-a1-52-pass-mark",
        cardType: "grammar",
        prompt: "Сколько нужно набрать, чтобы сдать DELF A1?",
        shortAnswer: "50 из 100 в сумме **и** не меньше 5 из 25 в каждой из четырёх частей.",
        answer: `Четыре части по 25 баллов: CO, CE, PE, PO. Меньше 5 в любой части — провал, даже с высокой суммой.

Поэтому выгоднее поднять слабую часть до 12–15, чем добирать сильную до 25.`,
        tags: ["exam"],
      },
      {
        slug: "fr-a1-52-oral-parts",
        cardType: "dialogue",
        prompt: "Из каких трёх частей состоит устный DELF A1?",
        shortAnswer: "1) *entretien dirigé* — рассказ о себе; 2) *échange d'informations* — вы задаёте вопросы по карточкам; 3) *dialogue simulé* — ситуация в магазине, кафе или гостинице.",
        answer: `5–7 минут разговора и 10 минут подготовки (для частей 2 и 3).

Часть 2 — ловушка: вопросы задаёте **вы**: *famille ?* → *Est-ce que vous avez des enfants ?*`,
        say: "Est-ce que vous avez des enfants ? Qu'est-ce que vous faites le week-end ?",
        tags: ["exam", "oral"],
      },
      {
        slug: "fr-a1-52-timing",
        cardType: "grammar",
        prompt: "Сколько длится каждая письменная часть DELF A1?",
        shortAnswer: "CO ~20 мин (записи дважды), CE 30 мин, PE 30 мин; вместе около 1 ч 20 мин. PO — отдельно, 5–7 мин + 10 мин подготовки.",
        answer: `| Часть | Время |
|---|---|
| Compréhension de l'oral | ~20 мин |
| Compréhension des écrits | 30 мин |
| Production écrite | 30 мин |
| Production orale | 5–7 мин + 10 мин подготовки |`,
        tags: ["exam"],
      },
      {
        slug: "fr-a1-52-pe-checklist",
        cardType: "grammar",
        prompt: "Что проверить в открытке или письме на DELF A1 перед сдачей?",
        shortAnswer: "Все пункты задания есть; 40–50 слов; обращение и подпись; согласование и *être / avoir*; связки *et, mais, parce que*.",
        answer: `Баллы за выполнение задания теряют чаще всего из-за пропущенного пункта условия.

Метод: подчеркните каждый пункт в *consigne* и отметьте его в своём тексте.`,
        tags: ["exam", "writing"],
      },
      {
        slug: "fr-a1-52-consigne",
        cardType: "false-friend",
        prompt: "Что значит «Lisez la consigne» на экзамене?",
        shortAnswer: "«Прочитайте задание (инструкцию)». *la consigne* — задание; на вокзале то же слово значит «камера хранения».",
        answer: `*consigne* < лат. *consignāre* «отмечать печатью». На экзамене — формулировка задания, в школе — инструкция учителя, на вокзале — камера хранения.

Рядом: *l'épreuve* — часть экзамена, *la note* — оценка.`,
        say: "Lisez la consigne.",
        tags: ["exam", "false-friends"],
      },
    ],
  },
];
