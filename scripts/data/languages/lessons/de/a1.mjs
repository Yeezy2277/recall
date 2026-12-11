// DE A1 lessons (Goethe-Zertifikat A1 / Start Deutsch 1), in syllabus order.
// Format and rules: CLAUDE.md, "Writing a lesson". A1 starts from zero: every
// German word a task needs is taught in that lesson or an earlier one.
// Explanations in Russian through B1, examples in German; bridges through
// English (the shared Germanic layer) and Russian cases.

export const a1 = [
  // ------------------------------------------------------------------ DE-A1-01
  {
    moduleId: "DE-A1-01",
    goal: "Читать немецкое слово по написанию: долгие и краткие гласные, умлауты, *ich*- и *ach*-Laut, оглушение на конце — как в русском.",
    body: `## Хорошая новость: немецкий читается почти как пишется

В отличие от английского и французского, немецкая орфография близка к произношению. Правил немного, и почти все исключения — заимствования. Выучив их, вы прочитаете любое слово, даже не зная его значения.

## Ударение

Ударение в исконно немецких словах — **на первом слоге корня**: *Vater, Mutter, arbeiten*. Приставки *be-, ge-, er-, ver-, zer-* ударения не берут: *bezahlen, Geschenk, verstehen*. Это наследие прагерманского: ударение «прилипло» к началу корня ещё две тысячи лет назад, поэтому безударные окончания со временем ослабли до [ə].

## Долгий или краткий гласный

Долгота в немецком различает слова (*Staat* «государство» — *Stadt* «город»). Правило читается по письму:

| Гласный долгий, если… | Пример |
|---|---|
| удвоен | *Tee, Boot, Saal* |
| после него h (немая) | *fahren, Uhr, sehr* |
| ie | *Liebe, viel, Bier* [iː] |
| за ним одна согласная (в открытом слоге) | *Name, Tag, gut* |

| Гласный краткий, если… | Пример |
|---|---|
| за ним две согласные или удвоенная | *Mutter, kommen, Bett, Mann* |
| перед ck, tz | *Zucker, Katze* |

Немое **h** после гласного — только знак долготы, оно не звучит: *Uhr* [uːɐ̯], *sehr* [zeːɐ̯]. В начале слова h звучит: *Haus*.

## Умлауты

Две точки над гласным — след древнего «умляута»: гласный в корне сдвигался вперёд под влиянием *i* в следующем слоге. Та же история дала в английском *man — men, foot — feet, mouse — mice*.

| Буква | Звук | Как произнести | Пример |
|---|---|---|---|
| ä | [ɛ], [ɛː] | как русское «э» | *Männer, Käse* |
| ö | [ø], [œ] | губы для «о», язык для «э» | *schön, können* |
| ü | [y] | губы для «у», язык для «и» | *über, müde* |

**ö** и **ü** — те же звуки, что французские *eu* и *u*.

## Буквосочетания

| Пишется | Звук | Пример |
|---|---|---|
| ei | [aɪ] «ай» | *mein, drei, Bein* |
| ie | [iː] «и» долгое | *Liebe, vier* |
| eu, äu | [ɔʏ] «ой» | *neu, Häuser* |
| au | [aʊ] «ау» | *Haus, Frau* |
| sch | [ʃ] «ш» | *Schule, schön* |
| sp, st в начале | [ʃp], [ʃt] | *sprechen, Straße* |
| tsch | [tʃ] «ч» | *Deutsch* |
| z | [ts] «ц» | *Zeit, zehn* |
| v | [f] «ф» | *Vater, viel* |
| w | [v] «в» | *Wasser, wer* |
| s перед гласной | [z] «з» | *Sonne, sie* |
| ß | [s] «с» после долгого гласного | *Straße, groß* |
| j | [j] «й» | *ja, Jahr* |

**ei** и **ie** — главная ловушка: читайте **вторую** букву. *ei* → «ай» (как EN *eye*), *ie* → «и».

## ich-Laut и ach-Laut

Буквы **ch** дают два звука, и выбор зависит от предыдущего гласного:

- после **a, o, u, au** — **ach-Laut** [x], как русское «х»: *ach, Buch, auch, Nacht*;
- после **e, i, ä, ö, ü, ei, eu**, после согласной и в *-chen* — **ich-Laut** [ç], мягкое «хь», как в начале русского «хитрый»: *ich, nicht, Milch, Mädchen*.

Русскому уху [ç] легко: скажите «хи» и уберите «и».

Окончание **-ig** на конце читается как [ɪç]: *zwanzig, richtig*.

## Оглушение на конце — как в русском

Звонкие **b, d, g** на конце слова и перед согласной оглушаются: *Hund* [hʊnt], *Tag* [taːk], *gelb* [gɛlp]. Это знакомо по русскому «дуб» [дуп], «год» [гот]. Во множественном, где появляется гласный, звонкость возвращается: *Hunde* [hʊndə], *Tage* [taːgə].

## Слова урока

| Слово | Звук | Значение |
|---|---|---|
| ja / nein | [jaː] / [naɪn] | да / нет |
| der Vater, die Mutter | [ˈfaːtɐ], [ˈmʊtɐ] | отец, мать |
| das Haus | [haʊs] | дом |
| die Frau, der Mann | [fʁaʊ], [man] | женщина, мужчина |
| das Wasser | [ˈvasɐ] | вода |
| das Buch | [buːx] | книга |
| ich | [ɪç] | я |
| neu | [nɔʏ] | новый |
| schön | [ʃøːn] | красивый |
| die Liebe | [ˈliːbə] | любовь |
| der Tag | [taːk] | день |
| der Hund | [hʊnt] | собака |
| sehr | [zeːɐ̯] | очень |`,
    traps: `- **ei — «ай», ie — «и»**: *mein* [maɪn], *Liebe* [ˈliːbə]. Читайте вторую букву.
- **v — [f], w — [v]**: *Vater* [ˈfaːtɐ], *Wasser* [ˈvasɐ]. Русскому глазу хочется наоборот.
- **z — [ts]**, а не «з»: *Zeit* [tsaɪt].
- **s перед гласной — [z]**: *sie* [ziː], *Sonne* [ˈzɔnə].
- **st, sp в начале — «шт», «шп»**: *Straße* [ˈʃtʁaːsə], не «страссе».
- **ü не «ю»**: *über* [ˈyːbɐ] — губы трубочкой, язык для «и», без «й» впереди.
- **ich-Laut не «ихь» с твёрдым х**: *ich* [ɪç], *nicht* [nɪçt]. Твёрдое «х» только после a, o, u, au.
- **-er на конце — [ɐ]**, почти «а»: *Vater* [ˈfaːtɐ], *Mutter* [ˈmʊtɐ]. Не раскатывать r.
- **Немое h**: *sehr* [zeːɐ̯], *Uhr* [uːɐ̯] — h только удлиняет гласный.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Какой гласный долгий, какой краткий? *Staat — Stadt, Bett — Tee, Mann — Name, Uhr — Mutter*",
        reference: "Долгий: *Staat* (удвоение), *Tee* (удвоение), *Name* (одна согласная после), *Uhr* (немое h). Краткий: *Stadt* (две согласные), *Bett* (удвоенная t), *Mann* (удвоенная n), *Mutter* (удвоенная t).",
        points: ["Staat, Tee, Name, Uhr — долгие", "Stadt, Bett, Mann, Mutter — краткие", "причина: удвоение / h / число согласных"],
      },
      {
        kind: "transform",
        prompt: "Какой звук у ch: [x] (как «х») или [ç] (мягкое «хь»)? *Buch, ich, Nacht, Milch, auch, nicht, Mädchen, acht*",
        reference: "[x]: *Buch, Nacht, auch, acht* (после u, a, au). [ç]: *ich, Milch, nicht, Mädchen* (после i, согласной, в -chen).",
        points: ["после a, o, u, au — [x]", "после e, i, умлаутов, согласных и в -chen — [ç]"],
      },
      {
        kind: "produce",
        prompt: "Запишите, как читаются (русскими буквами или IPA): *mein, Liebe, neu, Zeit, Vater, Wasser, Straße, Tag*.",
        reference: "*mein* «майн», *Liebe* «либэ» [ˈliːbə], *neu* «ной», *Zeit* «цайт», *Vater* «фатер» [ˈfaːtɐ], *Wasser* «васер», *Straße* «штрасэ», *Tag* «так» (оглушение).",
        points: ["ei — ай, ie — и, eu — ой", "z — ц, v — ф, w — в", "st — шт", "g на конце — к"],
      },
      {
        kind: "translate",
        prompt: "Переведите на немецкий (слова из таблицы урока): «да», «нет», «дом», «вода», «книга», «отец и мать», «очень красивый».",
        reference: "*ja, nein, das Haus, das Wasser, das Buch, der Vater und die Mutter, sehr schön.*",
        points: ["ja, nein", "das Haus, das Wasser, das Buch", "Vater, Mutter", "sehr schön"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и прочитайте вслух: *Ja, das Haus ist sehr schön. Ich liebe Wasser. Der Hund und das Buch.* Следите за *ei / ie*, за [ç] в *ich*, за [ʃ] в *schön* и за оглушением в *Hund*.",
        reference: "*Ja, das Haus ist sehr schön. Ich liebe Wasser. Der Hund und das Buch.* [jaː das haʊs ɪst zeːɐ̯ ʃøːn | ɪç ˈliːbə ˈvasɐ | deːɐ̯ hʊnt ʊnt das buːx]",
        points: ["все слова распознаны", "ich с мягким [ç], Buch с твёрдым [x]", "Hund — [t] на конце"],
      },
    ],
    cards: [
      {
        slug: "de-a1-01-ei-ie",
        cardType: "pronunciation",
        prompt: "Как читаются «ei» и «ie»?",
        shortAnswer: "*ei* — [aɪ] «ай» (*mein, drei*), *ie* — [iː] долгое «и» (*Liebe, vier*). Читайте вторую букву.",
        answer: `Немецкая пара, которую путают все начинающие:

| | звук | пример |
|---|---|---|
| ei | [aɪ] | *mein, Zeit, drei* |
| ie | [iː] | *Liebe, viel, vier* |

Подсказка: звучит название **второй** буквы по-английски: *e-i* → «ай» (как EN *I*), *i-e* → «и» (как EN *E*).`,
        say: "mein, drei, Zeit. Liebe, vier, viel.",
        tags: ["sounds"],
      },
      {
        slug: "de-a1-01-umlaut",
        cardType: "etymology",
        prompt: "Откуда в немецком умлауты и при чём тут английское «man — men»?",
        shortAnswer: "Древний сдвиг: гласный корня сдвигался вперёд под влиянием *i* в следующем слоге. Тот же процесс дал EN *man — men, foot — feet*.",
        answer: `В прагерманском множественное *\\*manniz* имело *i* в окончании; оно «перекрасило» гласный корня, а потом окончание отпало. Результат: DE *Mann — Männer*, EN *man — men*.

В немецком изменённый гласный отмечают точками: ä, ö, ü. В английском написание тоже изменилось, но без знака.`,
        etymologyBridge: { root: "прагерм. i-умляут", en: "man — men, foot — feet, mouse — mice", phoneticRule: "a → ä, o → ö, u → ü перед i в следующем слоге" },
        say: "Mann, Männer. Fuß, Füße.",
        tags: ["sounds", "etymology"],
      },
      {
        slug: "de-a1-01-final-devoicing",
        cardType: "pronunciation",
        prompt: "Как читаются «Tag», «Hund», «gelb» и почему?",
        shortAnswer: "[taːk], [hʊnt], [gɛlp]: b, d, g на конце оглушаются — как в русском «дуб» [дуп].",
        answer: `Оглушение на конце (*Auslautverhärtung*) у немецкого и русского общее. Во множественном, где после согласной появляется гласный, звонкость возвращается: *Tage* [ˈtaːgə], *Hunde* [ˈhʊndə].

Английский оглушения не знает: *dog* [dɒg].`,
        say: "Tag, Tage. Hund, Hunde.",
        tags: ["sounds"],
      },
      {
        slug: "de-a1-01-v-w-z",
        cardType: "pronunciation",
        prompt: "Как читаются буквы v, w и z в «Vater», «Wasser», «Zeit»?",
        shortAnswer: "v — [f] (*Vater*), w — [v] (*Wasser*), z — [ts] (*Zeit*).",
        answer: `| буква | звук | пример |
|---|---|---|
| v | [f] | *Vater, viel* |
| w | [v] | *Wasser, wer* |
| z | [ts] | *Zeit, zehn* |

*Vater* родственно EN *father* и лат. *pater* (закон Гримма: p → f).`,
        say: "Vater, Wasser, Zeit",
        tags: ["sounds"],
      },
      {
        slug: "de-a1-01-long-short",
        cardType: "pronunciation",
        prompt: "Как по написанию понять, что гласный долгий?",
        shortAnswer: "Удвоен (*Tee*), после него немое h (*Uhr, sehr*), ie (*Liebe*) или одна согласная в открытом слоге (*Name*). Перед двумя согласными — краткий (*Mutter, Bett*).",
        answer: `Долгота различает слова: *Staat* [ʃtaːt] «государство» — *Stadt* [ʃtat] «город»; *Bett* «кровать» — *Beet* «грядка».

Немое h после гласного не произносится, оно только знак долготы.`,
        say: "Staat, Stadt. Bett, Tee. Uhr, Mutter.",
        tags: ["sounds"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-41
  {
    moduleId: "DE-A1-41",
    goal: "Поздороваться в нужном регистре (*du* или *Sie*), продиктовать по буквам имя, сказать, откуда вы и на каких языках говорите.",
    body: `## Du или Sie

Немецкий различает «ты» и «вы», как русский:

- **du** — друзьям, семье, детям, коллегам, которые предложили (*Wir können uns duzen*).
- **Sie** (с большой буквы) — незнакомым, старшим, на работе, в магазине, на экзамене.

**Sie** — это форма 3-го лица множественного «они» (*sie*), которую стали использовать для вежливости в XVII–XVIII веках, и пишут её с заглавной, чтобы отличать. Поэтому глагол с *Sie* такой же, как с «они»: *Sie kommen* — «вы приходите / они приходят».

На экзамене Goethe и с незнакомыми — всегда **Sie**.

## Приветствия и прощания

| С Sie (нейтрально) | С du (по-дружески) | Значение |
|---|---|---|
| Guten Morgen! | Morgen! | Доброе утро (до ~11) |
| Guten Tag! | Hallo! Hi! | Добрый день |
| Guten Abend! | Hallo! | Добрый вечер (после ~18) |
| Wie geht es Ihnen? | Wie geht's? | Как дела? |
| Gut, danke. Und Ihnen? | Gut, danke. Und dir? | Хорошо, спасибо. А вам / тебе? |
| Auf Wiedersehen! | Tschüss! | До свидания / пока |
| Gute Nacht! | | Спокойной ночи (перед сном) |

- **Guten Tag** — «доброго дня» в винительном падеже (*ich wünsche Ihnen einen guten Tag*), поэтому окончание *-en*. Так же *Guten Morgen, Guten Abend*.
- **Auf Wiedersehen** — «до нового свидания»: *wieder* «снова» + *sehen* «видеть». Почти дословно как русское «до свидания».
- **Tschüss** — из нижненемецкого *adjüs* < исп. *adiós* / фр. *adieu*.
- На юге Германии и в Австрии говорят **Grüß Gott!** и **Servus!**.

## Вежливые слова

| Слово | Значение |
|---|---|
| bitte | пожалуйста; не за что |
| danke, danke schön | спасибо, большое спасибо |
| Entschuldigung! | Извините! |
| Wie bitte? | Простите? (переспросить) |
| Ich verstehe nicht. | Я не понимаю. |
| Noch einmal, bitte. | Ещё раз, пожалуйста. |
| Langsam, bitte. | Медленнее, пожалуйста. |

*danke* родственно EN *thank* (прагерм. *\\*þankōn*): немецкое d на месте английского th — закон второго сдвига, о нём в модуле 02.

## Алфавит: ловушки при диктовке

Большинство букв читаются как звук + «э»: B [beː], D [deː], F [ɛf], L [ɛl], M [ɛm], N [ɛn], O [oː], P [peː], S [ɛs], T [teː], W [veː]. Ловушки:

| Буква | Название | Ловушка |
|---|---|---|
| A | [aː] | |
| E | [eː] | «э», не «е» |
| I | [iː] | |
| H | [haː] | «ха» |
| J | [jɔt] | «йот» |
| Q | [kuː] | |
| R | [ɛʁ] | |
| U | [uː] | |
| V | [faʊ] | «фау» |
| W | [veː] | «вэ» |
| Y | [ˈʏpsilɔn] | |
| Z | [tsɛt] | «цэт» |
| ä, ö, ü | a-Umlaut, o-Umlaut, u-Umlaut | |
| ß | [ɛsˈtsɛt] | «эсцэт» |

- Две одинаковые буквы: *doppel-l*, *doppel-n*.
- Вопрос: *Wie schreibt man das?* — Как это пишется? *Können Sie das buchstabieren?* — Можете продиктовать по буквам?

## Откуда вы, на каком языке говорите

- *Ich heiße Ivan.* — Меня зовут Иван. *Wie heißen Sie? / Wie heißt du?*
- *Ich komme aus Russland.* — Я из России. *Woher kommen Sie?* — Откуда вы?
- *Ich wohne in Berlin.* — Я живу в Берлине.
- *Ich spreche Russisch und Englisch.* — Я говорю по-русски и по-английски.

| Страна | Язык |
|---|---|
| Deutschland | Deutsch |
| Russland | Russisch |
| England, die USA | Englisch |
| Frankreich | Französisch |
| Spanien | Spanisch |
| Österreich, die Schweiz | Deutsch |

С большинством стран — *aus* без артикля. Исключения с артиклем: *aus der Schweiz, aus den USA, aus der Türkei*.

## Слова урока

| Слово | Значение |
|---|---|
| Guten Morgen / Tag / Abend | доброе утро / день / вечер |
| Hallo! Tschüss! | привет, пока |
| Auf Wiedersehen! | до свидания |
| Wie geht es Ihnen? / Wie geht's? | как дела? |
| gut, danke; und Ihnen? und dir? | хорошо, спасибо; а вам? а тебе? |
| bitte, danke, Entschuldigung | пожалуйста, спасибо, извините |
| Wie bitte? Ich verstehe nicht. | Простите? Я не понимаю. |
| Ich heiße … / Wie heißen Sie? | меня зовут … / как вас зовут? |
| Ich komme aus … / Woher kommen Sie? | я из … / откуда вы? |
| Ich wohne in … | я живу в … |
| Ich spreche … | я говорю на … |
| buchstabieren | диктовать по буквам |
| ein bisschen | немного |`,
    traps: `- **Sie / sie**: с заглавной — вежливое «вы», со строчной — «она» или «они». В устной речи различает только глагол и контекст.
- **Hallo и Tschüss — неформальные**; на экзамене и с незнакомыми — *Guten Tag* и *Auf Wiedersehen*.
- **bitte** — и «пожалуйста» (просьба), и «не за что» (ответ на *danke*), и «вот, возьмите».
- **V — «фау», W — «вэ»** при диктовке. Русскому уху хочется наоборот.
- **E — [eː]**, звучит как «э», а не «е».
- **Ich komme aus Russland** — без артикля; но *aus der Schweiz*.
- **heißen**, а не «hassen» (ненавидеть) и не *heiß* (жарко).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Кому вы скажете du, а кому Sie? 1) другу; 2) врачу; 3) экзаменатору Goethe; 4) ребёнку; 5) продавцу в магазине.",
        reference: "1) *du*; 2) *Sie*; 3) *Sie*; 4) *du*; 5) *Sie*.",
        points: ["друг и ребёнок — du", "врач, экзаменатор, продавец — Sie"],
      },
      {
        kind: "transform",
        prompt: "Переведите разговор с du на Sie (вы говорите с незнакомым мужчиной вечером): *Hallo! Wie geht's? — Gut, danke. Und dir? — Tschüss!*",
        reference: "*Guten Abend! Wie geht es Ihnen? — Gut, danke. Und Ihnen? — Auf Wiedersehen!*",
        points: ["Hallo → Guten Abend", "Wie geht's? → Wie geht es Ihnen?", "und dir → und Ihnen", "Tschüss → Auf Wiedersehen"],
      },
      {
        kind: "produce",
        prompt: "Запишите, как продиктовать по-немецки по буквам: *Jürgen*, *Weiß*, *Volkov*.",
        reference: "*Jürgen*: J [jɔt], U-Umlaut, R [ɛʁ], G [geː], E [eː], N [ɛn]. *Weiß*: W [veː], E [eː], I [iː], Eszett. *Volkov*: V [faʊ], O [oː], L [ɛl], K [kaː], O, V [faʊ].",
        points: ["J — jot", "ü — u-Umlaut, ß — Eszett", "W — we, V — fau", "E — [eː]"],
      },
      {
        kind: "translate",
        prompt: "Переведите (с Sie): «Добрый день! Меня зовут Иван. Я из России, живу в Берлине. Я говорю по-русски и по-английски. Простите? Я не понимаю. Медленнее, пожалуйста.»",
        reference: "*Guten Tag! Ich heiße Ivan. Ich komme aus Russland und wohne in Berlin. Ich spreche Russisch und Englisch. Wie bitte? Ich verstehe nicht. Langsam, bitte.*",
        points: ["Guten Tag", "ich heiße / komme aus / wohne in", "ich spreche Russisch und Englisch", "Wie bitte? Ich verstehe nicht."],
      },
      {
        kind: "speak",
        prompt: "Goethe A1, Sprechen, Teil 1 (sich vorstellen) в миниатюре: нажмите «Диктовать» и скажите: приветствие, имя и как оно пишется по буквам, откуда вы, где живёте, какие языки знаете, прощание.",
        reference: "Например: *Guten Tag! Ich heiße Ivan, I-V-A-N. Ich komme aus Russland. Ich wohne in Berlin. Ich spreche Russisch, Englisch und ein bisschen Deutsch. Auf Wiedersehen!*",
        points: ["приветствие с Sie", "имя и диктовка по буквам", "komme aus / wohne in / spreche", "прощание"],
      },
    ],
    cards: [
      {
        slug: "de-a1-41-du-sie",
        cardType: "grammar",
        prompt: "Когда говорить «du», а когда «Sie»? Почему «Sie» с большой буквы?",
        shortAnswer: "*du* — друзьям, семье, детям; *Sie* — незнакомым, на работе, на экзамене. *Sie* — это «они», взятое для вежливости, заглавная отличает его от *sie*.",
        answer: `Глагол с *Sie* — как с «они»: *Sie kommen, Sie heißen, Sie sind*.

С незнакомыми и на Goethe — всегда *Sie*. Переход на «ты»: *Wollen wir uns duzen?*`,
        say: "Wie heißt du? Wie heißen Sie?",
        tags: ["greetings", "register"],
      },
      {
        slug: "de-a1-41-greetings",
        cardType: "dialogue",
        prompt: "Как поздороваться и попрощаться утром, днём и вечером — вежливо и по-дружески?",
        shortAnswer: "Вежливо: *Guten Morgen / Guten Tag / Guten Abend*, прощание *Auf Wiedersehen*. По-дружески: *Hallo*, *Tschüss*.",
        answer: `*Guten Tag* — винительный падеж (*einen guten Tag* «желаю доброго дня»), отсюда *-en*.

*Gute Nacht* — только перед сном. На юге: *Grüß Gott, Servus*.`,
        say: "Guten Morgen! Guten Tag! Guten Abend! Auf Wiedersehen! Tschüss!",
        tags: ["greetings"],
      },
      {
        slug: "de-a1-41-alphabet",
        cardType: "pronunciation",
        prompt: "Как по-немецки называются буквы J, V, W, Z и ß?",
        shortAnswer: "J — *jot*, V — *fau*, W — *we*, Z — *zett*, ß — *Eszett*.",
        answer: `| буква | название |
|---|---|
| J | [jɔt] |
| V | [faʊ] |
| W | [veː] |
| Z | [tsɛt] |
| ß | [ɛsˈtsɛt] |
| ä, ö, ü | a-, o-, u-Umlaut |

Двойные буквы: *doppel-n, doppel-l*.`,
        say: "J, V, W, Z, Eszett",
        tags: ["alphabet"],
      },
      {
        slug: "de-a1-41-woher",
        cardType: "dialogue",
        prompt: "Как спросить «Откуда вы?» и ответить «Я из России, живу в Берлине»?",
        shortAnswer: "*Woher kommen Sie? — Ich komme aus Russland und wohne in Berlin.*",
        answer: `- *Woher?* — откуда? (*wo* «где» + *her* «сюда»)
- *Ich komme aus …* — без артикля для большинства стран; *aus der Schweiz, aus den USA*.
- *Ich wohne in …* — живу в (городе, стране).`,
        say: "Woher kommen Sie? Ich komme aus Russland und wohne in Berlin.",
        tags: ["introductions"],
      },
      {
        slug: "de-a1-41-wie-bitte",
        cardType: "dialogue",
        prompt: "Как переспросить экзаменатора, если вы не поняли?",
        shortAnswer: "*Wie bitte? Ich verstehe nicht. Noch einmal, bitte. Langsam, bitte.*",
        answer: `На Goethe эти фразы не снижают балл.

- *Wie bitte?* — Простите?
- *Ich verstehe nicht.* — Я не понимаю.
- *Noch einmal, bitte.* — Ещё раз, пожалуйста.
- *Langsam, bitte.* — Медленнее, пожалуйста.
- *Wie schreibt man das?* — Как это пишется?`,
        say: "Wie bitte? Ich verstehe nicht. Noch einmal, bitte.",
        tags: ["survival", "exam"],
      },
      {
        slug: "de-a1-41-danke",
        cardType: "etymology",
        prompt: "Почему «danke» похоже на английское «thank»?",
        shortAnswer: "Общий прагерманский корень *\\*þankōn*. В немецком th ([θ]) перешло в d — как *the → der, three → drei*.",
        answer: `Немецкое **d** часто стоит на месте английского **th**:

| EN | DE |
|---|---|
| thank | danken |
| the | der, die, das |
| three | drei |
| thing | Ding |

Это сдвиг þ → d в немецком и нидерландском (*drie, ding*); английский сохранил древнее þ.`,
        etymologyBridge: { root: "прагерм. *þankōn", en: "thank, think", phoneticRule: "þ (th) → d: three → drei, thing → Ding" },
        say: "danke, drei, das Ding",
        tags: ["etymology"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-02
  {
    moduleId: "DE-A1-02",
    goal: "Узнавать сотни немецких слов через английский по двум законам: закону Гримма (общему для всех германских) и второму сдвигу согласных (только немецкому).",
    body: `## Немецкий и английский — родные братья

Оба языка происходят из прагерманского, на котором говорили около 500 г. до н. э. Английский ушёл со своими носителями в Британию в V веке, немецкий остался на континенте. Поэтому базовые слова — семья, тело, числа, еда — у них общие, только звучат по-разному. Различия не случайны: они подчиняются законам.

## Закон 1: закон Гримма (германский против остальных)

Ещё в прагерманском согласные индоевропейского сдвинулись. Русский и латынь сохранили старое, германские языки — новое:

| Индоевропейское | → германское | Латынь / русский | EN | DE |
|---|---|---|---|---|
| *p | f | *pater*, лат. | father | Vater |
| *t | þ (th) → в DE d | *trēs*, три | three | drei |
| *k | h | *cor* «сердце», *centum* | heart, hundred | Herz, hundert |
| *d | t | *duo*, два | two | zwei (через сдвиг 2) |
| *g | k | *genu* «колено» | knee | Knie |
| *bʰ | b | брат | brother | Bruder |
| *dʰ | d | дочь (*дъчи*) | daughter | Tochter (через сдвиг 2) |

Отсюда пары, которые русскому видны сразу: **брат — Bruder, сестра — Schwester, мать — Mutter, сын — Sohn, нос — Nase, новый — neu, три — drei, вода — Wasser**. Это не заимствования, а общие индоевропейские слова.

## Закон 2: второй сдвиг согласных (немецкий против английского)

Около VI–VIII веков на юге германского мира согласные сдвинулись ещё раз. Английский и нидерландский в этом не участвовали, поэтому английский — ключ к немецкому:

| EN | DE | Примеры |
|---|---|---|
| p | **pf** в начале, **f / ff** после гласного | *apple → Apfel, pound → Pfund; ship → Schiff, open → offen* |
| t | **z** [ts] в начале, **ss / ß** после гласного | *ten → zehn, tongue → Zunge; water → Wasser, eat → essen, that → dass* |
| k | **ch** после гласного | *make → machen, book → Buch, week → Woche* |
| d | **t** | *day → Tag, drink → trinken, daughter → Tochter* |
| th | **d** | *three → drei, thank → danken, the → der* |
| v / f | **b** (иногда) | *give → geben, have → haben* |

Правило работает в обе стороны: видите немецкое *z*, *pf*, *ch* — подставьте английские *t*, *p*, *k*.

## Тренировка на словах

| DE | Подставьте EN | Значение |
|---|---|---|
| Zeit | t-ime (z→t) | время (*tide*, *time*) |
| Herz | heart | сердце |
| Pfeffer | pepper | перец |
| Salz | salt | соль |
| Katze | cat | кошка |
| Wasser | water | вода |
| Schiff | ship | корабль |
| machen | make | делать |
| trinken | drink | пить |
| Tag | day | день |
| Tür | door | дверь (и рус. «дверь» — родня!) |
| Garten | garden | сад |
| gut | good | хороший |

**Где закон обманывает:** значения иногда разошлись. *Zeit* — «время», а EN *tide* — «прилив». *Tier* — «животное», EN *deer* — «олень». Подробнее о ложных друзьях — в отдельных модулях.

## Слова урока

| DE | EN | Значение |
|---|---|---|
| der Apfel | apple | яблоко |
| das Wasser | water | вода |
| die Zeit | time / tide | время |
| zehn | ten | десять |
| das Herz | heart | сердце |
| das Salz, der Pfeffer | salt, pepper | соль, перец |
| die Katze | cat | кошка |
| machen | make | делать |
| trinken | drink | пить |
| essen | eat | есть |
| der Bruder, die Schwester | brother, sister | брат, сестра |
| der Sohn, die Tochter | son, daughter | сын, дочь |
| die Tür | door | дверь |
| gut | good | хороший |`,
    traps: `- **Значения могли разойтись**: *Zeit* — время (не «прилив»), *Tier* — животное (не «олень»), *bekommen* — получать (не «становиться»).
- **z читается [ts]**: *zehn* [tseːn], *Zeit* [tsaɪt] — не «зейн».
- **pf — два звука сразу** [pf]: *Apfel*, *Pfund*. Не глотать p.
- **Не каждое английское t → z**: правило действует в начале слова и после согласной (*Herz*), после гласного — ss/ß (*Wasser, essen*).
- **Сдвиг не тронул заимствования**: *Party, Computer, Team* — без изменений.
- **Буква в слове ≠ буква закона**: в *Tag* немецкая t из английского d (*day*), а не из t.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Угадайте значение по английскому: *Pfanne, Zunge, Schiff, Buch, trinken, Salz, offen, Tag*.",
        reference: "*Pfanne* — pan, сковорода; *Zunge* — tongue, язык; *Schiff* — ship, корабль; *Buch* — book, книга; *trinken* — drink, пить; *Salz* — salt, соль; *offen* — open, открытый; *Tag* — day, день.",
        points: ["pf ← p", "z ← t", "ff ← p", "ch ← k", "t ← d"],
      },
      {
        kind: "transform",
        prompt: "Восстановите немецкое слово из английского по второму сдвигу: *ten, apple, water, make, drink, three, heart*.",
        reference: "*zehn, Apfel, Wasser, machen, trinken, drei, Herz*.",
        points: ["t → z (zehn, Herz)", "p → pf (Apfel)", "t → ss (Wasser)", "k → ch (machen)", "d → t (trinken)", "th → d (drei)"],
      },
      {
        kind: "produce",
        prompt: "Найдите русское слово того же индоевропейского корня (закон Гримма): *Bruder, Schwester, Mutter, Sohn, Nase, neu, drei*.",
        reference: "*Bruder* — брат; *Schwester* — сестра; *Mutter* — мать; *Sohn* — сын; *Nase* — нос; *neu* — новый; *drei* — три.",
        points: ["все пары — общие индоевропейские слова, не заимствования"],
      },
      {
        kind: "translate",
        prompt: "Переведите на немецкий (только слова урока): «вода и соль», «десять яблок» (во мн. ч. *Äpfel*), «брат и сестра», «пить и есть», «день и время».",
        reference: "*Wasser und Salz, zehn Äpfel, Bruder und Schwester, trinken und essen, Tag und Zeit*.",
        points: ["Wasser, Salz", "zehn Äpfel", "Bruder, Schwester", "trinken, essen"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и прочитайте пары, следя за [ts] и [pf]: *ten — zehn, apple — Apfel, water — Wasser, heart — Herz, salt — Salz, drink — trinken.*",
        reference: "*zehn* [tseːn], *Apfel* [ˈapfl̩], *Wasser* [ˈvasɐ], *Herz* [hɛʁts], *Salz* [zalts], *trinken* [ˈtʁɪŋkn̩].",
        points: ["z — [ts]", "pf — оба звука", "s перед гласной — [z] в Salz"],
      },
    ],
    cards: [
      {
        slug: "de-a1-02-second-shift",
        cardType: "etymology",
        prompt: "Как английские p, t, k превращаются в немецкие? Примеры.",
        shortAnswer: "Второй сдвиг согласных: p → pf / ff (*apple → Apfel, ship → Schiff*), t → z / ss (*ten → zehn, water → Wasser*), k → ch (*make → machen*).",
        answer: `Около VI–VIII веков в южных германских диалектах согласные сдвинулись ещё раз. Английский и нидерландский в этом не участвовали.

| EN | DE |
|---|---|
| p | pf, ff |
| t | z, ss, ß |
| k | ch |
| d | t |
| th | d |`,
        etymologyBridge: { root: "второй (верхненемецкий) сдвиг согласных", en: "apple, ten, water, make, day", phoneticRule: "p→pf/ff, t→z/ss, k→ch, d→t, þ→d" },
        say: "Apfel, zehn, Wasser, machen, Tag, drei",
        tags: ["etymology", "cognates"],
      },
      {
        slug: "de-a1-02-grimm",
        cardType: "etymology",
        prompt: "Почему «Vater» начинается с f-звука, а латинское «pater» с p?",
        shortAnswer: "Закон Гримма: индоевропейское *p в германских языках стало f. Латынь сохранила p: *pater* — EN *father*, DE *Vater*.",
        answer: `Закон Гримма — сдвиг согласных в прагерманском:

| ПИЕ | германское | пример |
|---|---|---|
| *p | f | *pater* → *Vater* |
| *t | þ | *trēs* → *three*, *drei* |
| *k | h | *centum* → *hundert* |
| *bʰ | b | брат → *Bruder* |

Поэтому русские и немецкие слова одного корня выглядят по-разному, но узнаваемо.`,
        etymologyBridge: { root: "ПИЕ *ph₂tḗr «отец»", ru: "— (рус. «отец» — другой корень)", en: "father", es_pt: "ES padre, PT pai", phoneticRule: "закон Гримма: *p → f" },
        say: "Vater, Bruder, hundert",
        tags: ["etymology"],
      },
      {
        slug: "de-a1-02-family-cognates",
        cardType: "etymology",
        prompt: "Какие немецкие слова семьи родственны русским?",
        shortAnswer: "*Bruder* — брат, *Schwester* — сестра, *Mutter* — мать, *Sohn* — сын, *Tochter* — дочь: общие индоевропейские корни.",
        answer: `| DE | RU | EN |
|---|---|---|
| Bruder | брат | brother |
| Schwester | сестра | sister |
| Mutter | мать | mother |
| Sohn | сын | son |
| Tochter | дочь | daughter |

Это не заимствования: слова унаследованы обоими языками от праиндоевропейского.`,
        etymologyBridge: { root: "ПИЕ *bʰréh₂tēr, *swésōr, *méh₂tēr, *suHnús, *dʰugh₂tḗr", ru: "брат, сестра, мать, сын, дочь", en: "brother, sister, mother, son, daughter" },
        say: "der Bruder, die Schwester, die Mutter, der Sohn, die Tochter",
        tags: ["etymology", "family"],
      },
      {
        slug: "de-a1-02-zeit-tide",
        cardType: "false-friend",
        prompt: "«Zeit» родственно английскому «tide». Что значат оба слова?",
        shortAnswer: "*die Zeit* — время; EN *tide* — прилив (раньше тоже «время»: *Christmastide*, *Time and tide wait for no man*).",
        answer: `Звуковое соответствие точное: t → z. Но значения разошлись: в английском *tide* сузилось до прилива, а «время» взяло другое слово — *time* (того же корня).

Ещё пары с разными значениями: *Tier* (животное) — *deer* (олень); *bekommen* (получать) — *become* (становиться).`,
        say: "die Zeit",
        tags: ["false-friends", "etymology"],
      },
      {
        slug: "de-a1-02-tur",
        cardType: "etymology",
        prompt: "Что общего у «Tür», английского «door» и русского «дверь»?",
        shortAnswer: "Один индоевропейский корень *dʰwer- «дверь». В немецком d → t по второму сдвигу.",
        answer: `ПИЕ *dʰwer- → рус. «дверь», EN *door*, DE *Tür*, лат. *forēs* «двери» (отсюда EN *forest* — «то, что за воротами», связь обсуждается).

Немецкое t из германского d: *door → Tür*, как *day → Tag*.`,
        etymologyBridge: { root: "ПИЕ *dʰwer- «дверь»", ru: "дверь", en: "door", phoneticRule: "d → t (второй сдвиг)" },
        say: "die Tür",
        tags: ["etymology"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-03
  {
    moduleId: "DE-A1-03",
    goal: "Понимать на слух числа, цены и время в объявлениях; говорить числа в немецком порядке «один-и-двадцать».",
    body: `## Числа 0–20

| | | | |
|---|---|---|---|
| 0 null | 1 eins | 2 zwei | 3 drei |
| 4 vier | 5 fünf | 6 sechs | 7 sieben |
| 8 acht | 9 neun | 10 zehn | 11 elf |
| 12 zwölf | 13 dreizehn | 14 vierzehn | 15 fünfzehn |
| 16 sechzehn | 17 siebzehn | 18 achtzehn | 19 neunzehn |
| 20 zwanzig | | | |

- *elf, zwölf* — как EN *eleven, twelve*: «один остался», «два осталось» (прагерм. *\\*ainlif, \\*twalif*, *-lif* «остаток», ПИЕ *\\*leikʷ-* «оставлять»).
- **16 sech-zehn** и **17 sieb-zehn** теряют часть: не *sechszehn*, не *siebenzehn*.
- **zwei** по телефону и в объявлениях часто заменяют на **zwo**, чтобы не спутать с *drei*.

## 21–99: сначала единицы

Немецкий называет двузначные числа **с конца**: 21 = *einundzwanzig* «один-и-двадцать». Так говорили и в старом английском: *four and twenty blackbirds* в детском стишке.

| | |
|---|---|
| 21 einundzwanzig | 30 dreißig |
| 22 zweiundzwanzig | 40 vierzig |
| 35 fünfunddreißig | 50 fünfzig |
| 47 siebenundvierzig | 60 sechzig |
| 58 achtundfünfzig | 70 siebzig |
| 99 neunundneunzig | 80 achtzig, 90 neunzig |

- **30 — dreißig** (с ß, не *dreizig*); **60 — sechzig, 70 — siebzig** теряют буквы, как 16 и 17.
- В 21, 31 … **eins → ein**: *einundzwanzig*, не *einsundzwanzig*.

**На слух:** число записывайте так, как слышите: сначала вторую цифру, потом первую. *sechsundachtzig* → «6 … 80» → 86.

## Сотни и тысячи

- 100 *hundert* (или *einhundert*), 200 *zweihundert*.
- 1000 *tausend*, 2024 *zweitausendvierundzwanzig*.
- 365 *dreihundertfünfundsechzig* — одним словом.
- Год: 1990 — *neunzehnhundertneunzig*; с 2000 — *zweitausend…*.

## Цены

- 3,50 € — *drei Euro fünfzig*; 0,99 € — *neunundneunzig Cent*.
- В немецком дробь отделяется **запятой**, а тысячи — точкой: *1.200,00 €*.
- *Was kostet das?* — Сколько это стоит? *Das kostet …* — Это стоит … *Wie viel kostet …?*

## Время (официальное)

В объявлениях, на вокзале, в расписаниях время говорят по 24-часовой шкале:

- 14:30 — *vierzehn Uhr dreißig*;
- 8:05 — *acht Uhr fünf*;
- 21:15 — *einundzwanzig Uhr fünfzehn*.

*Wie spät ist es? / Wie viel Uhr ist es?* — Который час? *Es ist zehn Uhr.* — Десять часов. *um 9 Uhr* — в 9 часов.

Разговорное время (*halb drei, Viertel nach*) — в модуле про время и встречи.

## Слова урока

| Слово | Значение |
|---|---|
| числа 0–100 | из таблиц выше |
| hundert, tausend | сто, тысяча |
| der Euro, der Cent | евро, цент |
| Was kostet das? / Das kostet … | Сколько стоит? / Стоит … |
| Wie viel? | Сколько? |
| die Uhr | час (время), часы |
| Wie spät ist es? | Который час? |
| um … Uhr | в … часов |
| die Telefonnummer | номер телефона |
| zwo | два (по телефону) |
| der Zug, das Gleis | поезд, путь (на вокзале) |
| die Fahrkarte | билет |
| heute | сегодня |
| nach München | в Мюнхен (город) |
| fährt | едет, отправляется |`,
    traps: `- **Порядок**: *achtundsechzig* = 68, а не 86. Пишите вторую цифру первой.
- **dreißig** — с ß; *sechzig, siebzig, sechzehn, siebzehn* теряют буквы.
- **einundzwanzig**, не *einsundzwanzig*; но отдельно — *eins*.
- **Запятая и точка наоборот**: *2,50 €* — два евро пятьдесят; *1.000* — тысяча.
- **zwo** = *zwei* — не новое число.
- **Uhr** — и «час» во времени (*zehn Uhr*), и «часы» (*die Uhr*); «один час» по длительности — *eine Stunde*.
- **neun [nɔʏn]** и **neu [nɔʏ]** звучат похоже: дослушивайте n.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Запишите цифрами: *dreiundvierzig, siebenundachtzig, sechzehn, neunundneunzig, dreißig, zweihundertfünfzig*.",
        reference: "43, 87, 16, 99, 30, 250.",
        points: ["43 и 87 — единицы первыми", "16, 30", "250"],
      },
      {
        kind: "transform",
        prompt: "Запишите словами: 21, 34, 67, 78, 92, 1990.",
        reference: "*einundzwanzig, vierunddreißig, siebenundsechzig, achtundsiebzig, zweiundneunzig, neunzehnhundertneunzig*.",
        points: ["единицы + und + десятки", "ein в 21", "siebzig без en", "год — neunzehnhundert…"],
      },
      {
        kind: "produce",
        prompt: "Скажите по-немецки цену и время: 4,80 €; 0,60 €; 12,99 €; 7:45; 18:20; 23:05.",
        reference: "*vier Euro achtzig; sechzig Cent; zwölf Euro neunundneunzig; sieben Uhr fünfundvierzig; achtzehn Uhr zwanzig; dreiundzwanzig Uhr fünf.*",
        points: ["Euro + центы без слова Cent", "под 1 € — только Cent", "Uhr между часами и минутами"],
      },
      {
        kind: "translate",
        prompt: "Goethe A1, Hören в миниатюре: прочитайте объявление, как будто слышите, и ответьте по-русски: какой поезд, во сколько и с какого пути, сколько стоит билет? *Der ICE nach München fährt heute um vierzehn Uhr achtundvierzig von Gleis zwo. Eine Fahrkarte kostet neunundsiebzig Euro.*",
        reference: "Поезд ICE в Мюнхен, сегодня в 14:48, путь 2 (*zwo*), билет 79 евро.",
        points: ["14:48", "Gleis 2 (zwo)", "79 €"],
      },
      {
        kind: "speak",
        prompt: "Нажмите «Диктовать» и продиктуйте по-немецки номер телефона парами: 0176 23 45 88, а затем скажите: *Das kostet 34,50 Euro. Der Zug kommt um 16:15 Uhr.*",
        reference: "*null eins sieben sechs, dreiundzwanzig, fünfundvierzig, achtundachtzig. Das kostet vierunddreißig Euro fünfzig. Der Zug kommt um sechzehn Uhr fünfzehn.*",
        points: ["пары с единицами первыми", "Euro + центы", "sechzehn Uhr fünfzehn"],
      },
    ],
    cards: [
      {
        slug: "de-a1-03-einundzwanzig",
        cardType: "grammar",
        prompt: "Как сказать 21, 46, 98 по-немецки?",
        shortAnswer: "*einundzwanzig, sechsundvierzig, achtundneunzig* — сначала единицы, потом десятки, через *und*.",
        answer: `«Один-и-двадцать» — древний германский порядок; в английском он остался в старых текстах (*four and twenty*).

На слух записывайте вторую цифру первой.

В 21, 31 … — *ein*, не *eins*.`,
        say: "einundzwanzig, sechsundvierzig, achtundneunzig",
        tags: ["numbers"],
      },
      {
        slug: "de-a1-03-irregular-tens",
        cardType: "grammar",
        prompt: "Как пишутся 16, 17, 30, 60, 70?",
        shortAnswer: "*sechzehn, siebzehn, dreißig, sechzig, siebzig* — без s в *sechs* и без -en в *sieben*; 30 с ß.",
        answer: `| | |
|---|---|
| 16 | sechzehn (не sechszehn) |
| 17 | siebzehn (не siebenzehn) |
| 30 | dreißig |
| 60 | sechzig |
| 70 | siebzig |`,
        say: "sechzehn, siebzehn, dreißig, sechzig, siebzig",
        tags: ["numbers"],
      },
      {
        slug: "de-a1-03-elf-zwolf",
        cardType: "etymology",
        prompt: "Почему «elf» и «zwölf» не похожи на «zehn»?",
        shortAnswer: "Прагерм. *\\*ainlif, \\*twalif* — «один остался, два осталось» (после десяти). EN *eleven, twelve* — то же.",
        answer: `*-lif* — от ПИЕ *\\*leikʷ-* «оставлять» (лат. *linquere*, EN *relinquish*). То есть 11 — «один сверх (десяти)».

С 13 начинается обычное *-zehn*: *dreizehn*.`,
        etymologyBridge: { root: "прагерм. *ainlif, *twalif «один / два остаётся»; ПИЕ *leikʷ-", en: "eleven, twelve; relinquish (через латынь)" },
        say: "elf, zwölf, dreizehn",
        tags: ["numbers", "etymology"],
      },
      {
        slug: "de-a1-03-prices",
        cardType: "dialogue",
        prompt: "Как спросить цену и сказать «3,50 €»?",
        shortAnswer: "*Was kostet das? — Das kostet drei Euro fünfzig.*",
        answer: `Центы называют без слова *Cent*: *drei Euro fünfzig*. Меньше евро — *neunundneunzig Cent*.

На письме дробь через запятую: *3,50 €*, тысячи через точку: *1.200 €*.`,
        say: "Was kostet das? Das kostet drei Euro fünfzig.",
        tags: ["numbers", "shopping"],
      },
      {
        slug: "de-a1-03-zwo",
        cardType: "pronunciation",
        prompt: "Почему на вокзале говорят «Gleis zwo», а не «zwei»?",
        shortAnswer: "*zwo* — разговорный вариант *zwei*, чтобы на слух не спутать с *drei*.",
        answer: `*zwei* и *drei* отличаются одним звуком, а по громкой связи или телефону это легко потерять. *zwo* — старая форма (средневерхненемецкое женского рода), её оставили для ясности.

На экзамене Goethe её стоит узнавать.`,
        say: "zwei, zwo, drei",
        tags: ["numbers", "listening"],
      },
      {
        slug: "de-a1-03-time",
        cardType: "grammar",
        prompt: "Как прочитать время в объявлении: 14:30, 8:05, 21:15?",
        shortAnswer: "*vierzehn Uhr dreißig, acht Uhr fünf, einundzwanzig Uhr fünfzehn* — часы, *Uhr*, минуты.",
        answer: `Официальное время — по 24 часам: часы + *Uhr* + минуты.

*um* — «в» с временем: *um acht Uhr*. Вопрос: *Wie spät ist es?*`,
        say: "vierzehn Uhr dreißig, acht Uhr fünf, einundzwanzig Uhr fünfzehn",
        tags: ["time"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-04
  {
    moduleId: "DE-A1-04",
    goal: "Представиться полностью: *sein* и *haben*, личные местоимения, род существительных (*der, die, das*) и неопределённый артикль.",
    body: `## Два главных глагола

| | sein (быть) | haben (иметь) |
|---|---|---|
| ich | **bin** | **habe** |
| du | **bist** | **hast** |
| er, sie, es | **ist** | **hat** |
| wir | **sind** | **haben** |
| ihr | **seid** | **habt** |
| sie / Sie | **sind** | **haben** |

- **sein** — самый неправильный глагол в индоевропейских языках, и неправильный одинаково: *ist* — EN *is*, лат. *est*, рус. «есть». *bin* — от другого корня (ср. EN *be*). Сшитые из разных корней формы есть и в русском: «быть — есть».
- **haben** — EN *have* (v → b, как *give → geben*). Не родственно латинскому *habēre*, хотя похоже: это совпадение, которое этимологи разбирают давно.
- **ihr** — «вы» множественное, когда вы на «ты» с каждым: *Ihr seid Freunde*. **Sie** — вежливое «вы» одному или многим.

В отличие от русского, **глагол-связка не опускается**: «Я — инженер» = *Ich **bin** Ingenieur.*

## Возраст и профессия

- *Ich bin dreißig Jahre alt.* — Мне тридцать лет. (Через *sein*, как EN *I am thirty*, а не через «иметь», как во французском.)
- *Ich bin Ingenieur / Entwickler.* — Я инженер / разработчик. С профессией **артикля нет**, как в русском.
- Женская профессия часто через **-in**: *Entwickler → Entwicklerin, Lehrer → Lehrerin, Student → Studentin*.

## Три рода, как в русском

В немецком три рода, и это главная опора для русского: *der* — мужской, *die* — женский, *das* — средний.

| | мужской | женский | средний | мн. число |
|---|---|---|---|---|
| определённый | **der** | **die** | **das** | **die** |
| неопределённый | **ein** | **eine** | **ein** | — |
| местоимение | er | sie | es | sie |

Роды часто **совпадают с русскими**: *der Vater* — отец, *die Mutter* — мать, *der Tisch* — стол, *die Lampe* — лампа. Но не всегда: *das Mädchen* (девочка) — средний (все слова на *-chen* среднего рода), *der Löffel* — ложка, *die Sonne* — солнце, *das Buch* — книга.

**Учите существительное всегда с артиклем**: не *Tisch*, а *der Tisch*. Род по слову обычно не угадать.

Подсказки, которые работают почти всегда:
- **-chen, -lein** → *das*: *das Mädchen, das Brötchen*.
- **-ung, -heit, -keit, -schaft, -ion** → *die*: *die Zeitung, die Freiheit, die Nation*.
- **-er** (кто делает) → *der*: *der Lehrer, der Computer*.
- **Существительные пишутся с заглавной** — все, а не только имена.

## Как представиться полностью

- *Ich heiße Anna Petrova.* — Меня зовут Анна Петрова.
- *Ich bin dreißig Jahre alt.*
- *Ich komme aus Russland.* *Ich wohne in Berlin.*
- *Ich bin Entwicklerin.*
- *Ich habe einen Bruder.* — У меня есть брат. (Почему *einen* — в следующем модуле.)
- *Ich bin verheiratet / ledig.* — Я женат (замужем) / холост (не замужем).

## Слова урока

| Слово | Значение |
|---|---|
| sein, haben | быть, иметь |
| ich, du, er, sie, es, wir, ihr, Sie | я, ты, он, она, оно, мы, вы (мн.), Вы |
| alt, … Jahre alt | старый, … лет |
| der Ingenieur, der Entwickler / die Entwicklerin | инженер, разработчик / -ца |
| der Lehrer / die Lehrerin | учитель / -ница |
| der Student / die Studentin | студент / -ка |
| der Tisch, die Lampe, das Auto | стол, лампа, машина |
| der Freund / die Freundin | друг / подруга |
| das Mädchen, das Kind | девочка, ребёнок |
| verheiratet, ledig | женат / замужем, холост / не замужем |
| ein, eine | неопределённый артикль |`,
    traps: `- **Связку не пропускать**: *Ich bin Ingenieur*, не ~~Ich Ingenieur~~.
- **Возраст через sein**: *Ich bin 30 Jahre alt*, не ~~Ich habe 30 Jahre~~ (это французская и испанская модель).
- **Род не по русскому**: *das Mädchen* (оно!), *die Sonne*, *der Löffel*, *das Buch*. Учите с артиклем.
- **sie / Sie / sie**: «она», «они», «Вы» — различают глагол (*sie ist / sie sind*) и заглавная буква.
- **ihr — это «вы» множественное**, а *Ihr* с заглавной — «Ваш». Не путать с *ihr* «её» (модуль про притяжательные).
- **Существительные с заглавной**: *der Tisch*, *die Lampe*.
- **ist [ɪst] не «ист» с мягким с**: s здесь глухая, потому что перед t.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Какой глагол и какая форма? *Ich bin 30. Du hast ein Auto. Wir sind Freunde. Sie hat eine Tochter. Ihr seid in Berlin.*",
        reference: "*bin* — sein, ich; *hast* — haben, du; *sind* — sein, wir; *hat* — haben, sie (она); *seid* — sein, ihr.",
        points: ["bin, sind, seid — sein", "hast, hat — haben", "лицо по местоимению"],
      },
      {
        kind: "transform",
        prompt: "Поставьте der, die или das, а затем ein или eine: Tisch, Lampe, Mädchen, Vater, Buch, Zeitung, Lehrer, Kind.",
        reference: "*der / ein Tisch, die / eine Lampe, das / ein Mädchen, der / ein Vater, das / ein Buch, die / eine Zeitung, der / ein Lehrer, das / ein Kind.*",
        points: ["-chen → das", "-ung → die", "-er (профессия) → der", "ein для der и das, eine для die"],
      },
      {
        kind: "produce",
        prompt: "Вставьте форму sein или haben: 1) Ich ___ Entwickler. 2) Er ___ 25 Jahre alt. 3) Wir ___ ein Kind. 4) ___ du verheiratet? 5) Sie (Вы) ___ ein Auto?",
        reference: "1) *bin*; 2) *ist*; 3) *haben*; 4) *Bist*; 5) *Haben*.",
        points: ["возраст — sein", "иметь — haben", "в вопросе глагол первым"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Меня зовут Анна. Мне тридцать два года. Я из России, живу в Гамбурге. Я разработчица. Я замужем, у меня есть ребёнок (*ein Kind*).»",
        reference: "*Ich heiße Anna. Ich bin zweiunddreißig Jahre alt. Ich komme aus Russland und wohne in Hamburg. Ich bin Entwicklerin. Ich bin verheiratet und habe ein Kind.*",
        points: ["ich bin … Jahre alt", "Entwicklerin без артикля", "verheiratet", "habe ein Kind"],
      },
      {
        kind: "speak",
        prompt: "Goethe A1, Sprechen, Teil 1: экзаменатор даёт карточки *Name? Alter? Land? Wohnort? Sprachen? Beruf?* Нажмите «Диктовать» и ответьте полными фразами на каждую.",
        reference: "Например: *Ich heiße Ivan. Ich bin vierunddreißig Jahre alt. Ich komme aus Russland. Ich wohne in Berlin. Ich spreche Russisch und Englisch. Ich bin Entwickler.*",
        points: ["шесть полных фраз", "sein в возрасте и профессии", "профессия без артикля"],
      },
    ],
    cards: [
      {
        slug: "de-a1-04-sein",
        cardType: "grammar",
        prompt: "Проспрягайте «sein» в настоящем времени.",
        shortAnswer: "*ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind*.",
        answer: `Самый неправильный глагол — и родственный во всех индоевропейских: *ist* — EN *is*, лат. *est*, рус. «есть».

Связку нельзя пропустить: *Ich bin Ingenieur.* Возраст — тоже через *sein*: *Ich bin 30 Jahre alt.*`,
        etymologyBridge: { root: "ПИЕ *h₁es- «быть»", ru: "есть", en: "is", es_pt: "ES es, PT é" },
        say: "ich bin, du bist, er ist, wir sind, ihr seid, sie sind",
        tags: ["verbs"],
      },
      {
        slug: "de-a1-04-haben",
        cardType: "grammar",
        prompt: "Проспрягайте «haben».",
        shortAnswer: "*ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben*.",
        answer: `*haben* — EN *have* (v ↔ b, как *give — geben*).

Похожесть на лат. *habēre* — по общему мнению, случайная: *haben* от ПИЕ *\\*keh₂p-* «хватать» (лат. *capere*), а *habēre* от другого корня.`,
        etymologyBridge: { root: "ПИЕ *keh₂p- «хватать»", en: "have", es_pt: "не родственно ES haber (лат. habēre)" },
        say: "ich habe, du hast, er hat, wir haben, ihr habt",
        tags: ["verbs"],
      },
      {
        slug: "de-a1-04-gender",
        cardType: "grammar",
        prompt: "Какого рода «Mädchen», «Zeitung», «Lehrer» и почему?",
        shortAnswer: "*das Mädchen* (-chen → das), *die Zeitung* (-ung → die), *der Lehrer* (-er, кто делает → der).",
        answer: `Три рода, как в русском, но совпадают не всегда: *das Mädchen* — средний, хотя «девочка».

Надёжные окончания:
- -chen, -lein → *das*
- -ung, -heit, -keit, -schaft, -ion → *die*
- -er (профессия, прибор) → *der*

Остальное — учить с артиклем.`,
        say: "das Mädchen, die Zeitung, der Lehrer",
        tags: ["gender"],
      },
      {
        slug: "de-a1-04-age",
        cardType: "grammar",
        prompt: "«Мне тридцать лет» — через sein или haben?",
        shortAnswer: "*Ich bin dreißig Jahre alt.* — через *sein*, как EN *I am thirty*.",
        answer: `Французский и испанский говорят «имею лет» (*j'ai trente ans, tengo treinta años*), немецкий — «я тридцать лет старый».

Вопрос: *Wie alt sind Sie? / Wie alt bist du?*`,
        say: "Wie alt sind Sie? Ich bin dreißig Jahre alt.",
        tags: ["introductions"],
      },
      {
        slug: "de-a1-04-beruf",
        cardType: "grammar",
        prompt: "«Я разработчица» — с артиклем или без? Как образуется женская форма?",
        shortAnswer: "*Ich bin Entwicklerin.* — профессия без артикля; женская форма через *-in*.",
        answer: `*der Entwickler → die Entwicklerin, der Lehrer → die Lehrerin, der Student → die Studentin*.

Без артикля, как в русском «я инженер». С артиклем — только с прилагательным (*Ich bin ein guter Lehrer*), это позже.`,
        say: "Ich bin Entwicklerin. Er ist Lehrer.",
        tags: ["introductions"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-42
  {
    moduleId: "DE-A1-42",
    goal: "Сказать, что у вас есть, что нужно и что хотите, с правильным артиклем в винительном падеже (*den, einen*), и образовать множественное число.",
    body: `## Винительный падеж — тот же, что в русском

В русском «вижу стол», «вижу маму» — винительный падеж (кого? что?). В немецком он называется **Akkusativ** и работает так же: это прямое дополнение после большинства глаголов.

Немецкий меняет не столько слово, сколько **артикль**. И меняется только **мужской род**:

| | мужской | женский | средний | мн. |
|---|---|---|---|---|
| Nominativ (кто? что?) | der / ein | die / eine | das / ein | die / — |
| Akkusativ (кого? что?) | **den / einen** | die / eine | das / ein | die / — |

Русскому это знакомо: «стол» в винительном не меняется (*вижу стол*), а «мама» меняется (*вижу маму*). В немецком наоборот: меняется только мужской род, но меняется всегда.

Окончание **-n** в *den, einen* — остаток древнего винительного падежа на *-m / -n*, того же, что в латинском *-um* (*dominum*).

## Глаголы, которые требуют Akkusativ

| Глагол | Значение | Пример |
|---|---|---|
| haben | иметь | *Ich habe **einen** Bruder.* |
| brauchen | нуждаться | *Ich brauche **einen** Computer.* |
| möchten | хотел бы | *Ich möchte **einen** Kaffee.* |
| kaufen | покупать | *Ich kaufe **den** Tisch.* |
| suchen | искать | *Ich suche **eine** Wohnung.* |
| es gibt | есть, имеется | *Es gibt **einen** Park.* |

**möchten** — вежливое «хотел бы» (как EN *would like*): *ich möchte, du möchtest, er möchte, wir möchten*. В кафе и магазине используйте его, а не прямое *ich will*.

**Отрицание — kein:** *Ich habe **keinen** Bruder* (не «nicht einen»). *kein* склоняется как *ein*: *keinen, keine, kein*, во мн. *keine*.

## Множественное число

У немецкого пять главных способов образовать множественное. Учите его вместе со словом: *der Tisch, die Tische*.

| Окончание | Пример | Когда часто |
|---|---|---|
| **-e** (часто с умлаутом) | *der Tisch → die Tische, der Stuhl → die Stühle* | мужской род |
| **-(e)n** | *die Lampe → die Lampen, die Frau → die Frauen* | почти весь женский род |
| **-er** (с умлаутом) | *das Kind → die Kinder, das Buch → die Bücher* | средний род |
| **—** (без окончания, иногда умлаут) | *der Lehrer → die Lehrer, der Vater → die Väter* | на -er, -el, -en |
| **-s** | *das Auto → die Autos, das Handy → die Handys* | заимствования |

Артикль во множественном — всегда **die** (в Akkusativ тоже *die*).

Умлаут во множественном — тот же древний процесс, что в EN *foot — feet*: *Buch — Bücher*.

## Слова урока

| Слово | Мн. ч. | Значение |
|---|---|---|
| der Computer | die Computer | компьютер |
| der Kaffee | — | кофе |
| der Tee | — | чай |
| der Stuhl | die Stühle | стул |
| der Bruder | die Brüder | брат |
| die Schwester | die Schwestern | сестра |
| die Wohnung | die Wohnungen | квартира |
| das Handy | die Handys | мобильный телефон |
| das Kind | die Kinder | ребёнок |
| brauchen, kaufen, suchen | | нуждаться, покупать, искать |
| möchten | | хотел бы |
| es gibt | | есть, имеется |
| kein, keine | | никакой, нет |
| aber | | но |
| der Park | die Parks | парк |`,
    traps: `- **Меняется только мужской род**: *Ich habe eine Schwester* (без изменений), но *Ich habe einen Bruder*.
- **kein, не nicht ein**: *Ich habe keinen Computer*, не ~~nicht einen~~.
- **das Handy** — мобильный телефон; в английском так не говорят (EN *handy* — «удобный»).
- **Множественное не по-английски**: не ~~Tischs~~, а *Tische*; -s только у заимствований.
- **die во множественном** даже у мужских и средних: *der Tisch → die Tische*.
- **möchte без -t**: *er möchte*, не ~~er möchtet~~.
- **es gibt + Akkusativ**: *Es gibt einen Park*, не ~~ein Park~~.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "В каком падеже выделенное слово, Nominativ или Akkusativ? 1) *Der Tisch* ist neu. 2) Ich kaufe *den Tisch*. 3) *Eine Frau* kommt. 4) Ich suche *eine Wohnung*. 5) Ich habe *einen Bruder*.",
        reference: "1) Nominativ (кто/что? подлежащее); 2) Akkusativ (что покупаю?); 3) Nominativ; 4) Akkusativ (женский — форма та же); 5) Akkusativ (*einen*).",
        points: ["подлежащее — Nominativ", "после kaufen, suchen, haben — Akkusativ", "женский род не меняется"],
      },
      {
        kind: "transform",
        prompt: "Поставьте артикль в Akkusativ: Ich brauche ___ Computer (ein). Ich möchte ___ Kaffee (ein). Ich suche ___ Wohnung (eine). Ich habe ___ Kind (ein). Ich kaufe ___ Stuhl (der).",
        reference: "*einen Computer, einen Kaffee, eine Wohnung, ein Kind, den Stuhl.*",
        points: ["мужской: einen, den", "женский и средний не меняются"],
      },
      {
        kind: "produce",
        prompt: "Образуйте множественное число с артиклем: der Tisch, die Lampe, das Kind, der Lehrer, das Auto, das Buch, die Frau, der Stuhl.",
        reference: "*die Tische, die Lampen, die Kinder, die Lehrer, die Autos, die Bücher, die Frauen, die Stühle.*",
        points: ["-e (Tische, Stühle с умлаутом)", "-n (Lampen, Frauen)", "-er (Kinder, Bücher)", "без окончания (Lehrer)", "-s (Autos)"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «У меня есть брат, но нет сестры. Мне нужен новый компьютер (*einen neuen Computer*). Я бы хотел кофе. Я ищу квартиру.»",
        reference: "*Ich habe einen Bruder, aber keine Schwester. Ich brauche einen neuen Computer. Ich möchte einen Kaffee. Ich suche eine Wohnung.*",
        points: ["einen Bruder, keine Schwester", "brauche einen … Computer", "möchte einen Kaffee", "suche eine Wohnung"],
      },
      {
        kind: "speak",
        prompt: "Goethe A1, Sprechen, Teil 2 в миниатюре: на карточке тема *Einkaufen* и слова *Computer? Handy? Wohnung?* Нажмите «Диктовать» и скажите про каждое, есть ли у вас, нужно ли вам или хотите ли вы.",
        reference: "Например: *Ich habe einen Computer, aber ich brauche einen neuen. Ich habe ein Handy. Ich habe keine Wohnung, ich suche eine Wohnung in Berlin.*",
        points: ["Akkusativ мужского рода — einen", "kein / keine для отрицания", "haben / brauchen / suchen / möchten"],
      },
    ],
    cards: [
      {
        slug: "de-a1-42-akkusativ",
        cardType: "grammar",
        prompt: "Что происходит с артиклем в винительном падеже (Akkusativ)?",
        shortAnswer: "Меняется только мужской род: *der → den, ein → einen*. Женский, средний и множественное — как в Nominativ.",
        answer: `| | м. | ж. | ср. | мн. |
|---|---|---|---|---|
| Nom. | der / ein | die / eine | das / ein | die |
| Akk. | den / einen | die / eine | das / ein | die |

*Ich habe einen Bruder und eine Schwester.*

Русский тоже меняет в винительном лишь часть слов: «вижу стол» — «вижу маму».`,
        etymologyBridge: { root: "ПИЕ винительный на *-m", ru: "в.п. (вижу маму)", es_pt: "лат. -um (dominum)" },
        say: "Ich habe einen Bruder und eine Schwester.",
        tags: ["cases"],
      },
      {
        slug: "de-a1-42-kein",
        cardType: "grammar",
        prompt: "«У меня нет брата» — nicht или kein?",
        shortAnswer: "*Ich habe keinen Bruder.* — отрицание существительного с *ein* → *kein* (склоняется как *ein*).",
        answer: `*kein* = «никакой»: *keinen* (м., Akk.), *keine* (ж. и мн.), *kein* (ср.).

*nicht* — для глагола и прилагательного: *Ich komme nicht. Das ist nicht gut.* (подробно — в модуле про вопросы и отрицание).`,
        say: "Ich habe keinen Bruder und keine Schwester.",
        tags: ["negation"],
      },
      {
        slug: "de-a1-42-moechten",
        cardType: "dialogue",
        prompt: "Как вежливо попросить кофе в кафе?",
        shortAnswer: "*Ich möchte einen Kaffee, bitte.*",
        answer: `*möchten* — «хотел бы», вежливее, чем *wollen* («хочу»): *ich möchte, du möchtest, er möchte, wir möchten*.

*Kaffee* мужского рода → *einen Kaffee*. *Tee* тоже: *einen Tee*.`,
        say: "Ich möchte einen Kaffee, bitte.",
        tags: ["requests"],
      },
      {
        slug: "de-a1-42-plural",
        cardType: "grammar",
        prompt: "Множественное число: der Tisch, die Lampe, das Kind, der Lehrer, das Auto?",
        shortAnswer: "*die Tische, die Lampen, die Kinder, die Lehrer, die Autos*.",
        answer: `Пять типов:
- -e: *Tische, Stühle*
- -(e)n: *Lampen, Frauen* (почти весь женский род)
- -er: *Kinder, Bücher*
- без окончания: *Lehrer, Väter*
- -s: *Autos, Handys* (заимствования)

Артикль во мн. ч. — всегда *die*. Учите слово сразу с мн. ч.`,
        say: "die Tische, die Lampen, die Kinder, die Lehrer, die Autos",
        tags: ["plural"],
      },
      {
        slug: "de-a1-42-handy",
        cardType: "false-friend",
        prompt: "Что значит «das Handy»?",
        shortAnswer: "Мобильный телефон. По-английски так не говорят: EN *handy* — «удобный», телефон — *mobile / cell phone*.",
        answer: `*Handy* — псевдоанглицизм: слово выглядит английским, но в таком значении есть только в немецком.

Ещё: *der Beamer* (проектор), *das Home-Office* (удалённая работа).`,
        say: "Das ist ein Handy. Ich brauche ein Handy.",
        tags: ["false-friends"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-43
  {
    moduleId: "DE-A1-43",
    goal: "Сказать, чьё это, и рассказать о членах семьи: *mein, dein, sein, ihr, unser, euer, Ihr* в Nominativ и Akkusativ.",
    body: `## Притяжательные: склоняются как ein

Притяжательное слово ведёт себя ровно как **ein / kein**: те же окончания, и в Akkusativ меняется только мужской род.

| | я | ты | он, оно | она | мы | вы (мн.) | они | Вы |
|---|---|---|---|---|---|---|---|---|
| основа | **mein** | **dein** | **sein** | **ihr** | **unser** | **euer** | **ihr** | **Ihr** |

| | мужской | женский | средний | мн. |
|---|---|---|---|---|
| Nominativ | mein Vater | mein**e** Mutter | mein Kind | mein**e** Eltern |
| Akkusativ | mein**en** Vater | mein**e** Mutter | mein Kind | mein**e** Eltern |

Окончание берётся от **предмета** (рода и падежа), а основа — от **владельца**:

- *sein Bruder* — его брат; *ihr Bruder* — её брат.
- *seine Schwester* — его сестра; *ihre Schwester* — её сестра.

В отличие от французского, где *son / sa* не различают «его» и «её», немецкий различает их так же чётко, как русский: **sein** — его, **ihr** — её.

- *mein, dein, sein* — как EN *mine, thine*, лат. *meus, tuus, suus*, рус. «мой, твой, свой».
- *unser* — EN *our*, *euer* — устаревшее EN *your* (*ye*). В *euer* с окончанием выпадает e: *eure Kinder*.
- **ihr** многозначно: «её», «их», «вы» (мн.), а **Ihr** с заглавной — «Ваш».

Русского «свой» отдельно нет: *Er liebt seine Frau* — «он любит свою жену».

## Семья

| Слово | Значение |
|---|---|
| die Eltern | родители (только мн. ч.) |
| der Vater, die Mutter | отец, мать |
| der Sohn, die Tochter | сын, дочь |
| der Bruder, die Schwester | брат, сестра |
| die Geschwister | братья и сёстры (мн. ч.) |
| der Großvater, die Großmutter | дедушка, бабушка |
| die Großeltern | бабушка и дедушка |
| der Onkel, die Tante | дядя, тётя |
| der Mann, die Frau | муж, жена (и мужчина, женщина) |
| der Partner, die Partnerin | партнёр, партнёрша |
| das Kind, die Kinder | ребёнок, дети |

*die Geschwister* — от *Schwester*: изначально «сёстры», потом «братья и сёстры». В русском такого общего слова нет.

*Groß-* «большой»: *Großvater* — буквально «большой отец», как EN *grandfather* (через французское *grand*).

## Как рассказать о семье

- *Das ist meine Familie.* — Это моя семья.
- *Ich habe zwei Geschwister: einen Bruder und eine Schwester.*
- *Mein Bruder heißt Max. Er ist 25 Jahre alt.*
- *Meine Schwester wohnt in Wien. Ihr Mann ist Lehrer.*
- *Wie heißt Ihre Frau?* — Как зовут Вашу жену?

## Слова урока

| Слово | Значение |
|---|---|
| mein, dein, sein, ihr | мой, твой, его, её |
| unser, euer, ihr, Ihr | наш, ваш, их, Ваш |
| die Familie | семья |
| die Eltern, die Geschwister, die Großeltern | родители, братья и сёстры, бабушка с дедушкой |
| der Großvater, die Großmutter | дедушка, бабушка |
| der Onkel, die Tante | дядя, тётя |
| der Mann, die Frau | муж, жена |
| Das ist … | Это … |
| lieben, besuchen | любить, навещать |`,
    traps: `- **sein / ihr по владельцу**: «её брат» — *ihr Bruder*, не ~~sein Bruder~~. Немецкий, как русский, различает «его» и «её».
- **Окончание по предмету**: *ihr Bruder*, но *ihre Schwester*; *seinen Sohn* (Akk.).
- **ihr — три значения**: её, их, вы (мн.). *Ihr* с заглавной — Ваш.
- **die Eltern, die Geschwister** — только во множественном числе.
- **der Mann / die Frau** — и «мужчина / женщина», и «муж / жена»: *mein Mann* — мой муж.
- **euer → eure**: *eure Kinder*, не ~~euere~~.
- **mein в Akkusativ**: *Ich liebe meinen Vater* (м.), *meine Mutter* (ж.).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Чьё? Переведите: *sein Auto, ihr Auto, ihre Tochter, seine Tochter, unser Kind, eure Eltern, Ihr Name*.",
        reference: "*sein Auto* — его машина; *ihr Auto* — её (или их) машина; *ihre Tochter* — её / их дочь; *seine Tochter* — его дочь; *unser Kind* — наш ребёнок; *eure Eltern* — ваши родители; *Ihr Name* — Ваше имя.",
        points: ["sein — его, ihr — её / их", "окончание -e по предмету женского рода", "Ihr с заглавной — Ваш"],
      },
      {
        kind: "transform",
        prompt: "Вставьте притяжательное с правильным окончанием: 1) Anna und ___ (её) Bruder. 2) Max und ___ (его) Schwester. 3) Ich liebe ___ (мой) Vater. 4) Wir besuchen ___ (наш) Großeltern. 5) Wie heißt ___ (Ваш) Sohn?",
        reference: "1) *ihr Bruder*; 2) *seine Schwester*; 3) *meinen Vater* (Akk., м.); 4) *unsere Großeltern* (мн.); 5) *Ihr Sohn*.",
        points: ["ihr / sein по владельцу", "-e по предмету ж. р. и мн. ч.", "meinen в Akkusativ м. р."],
      },
      {
        kind: "produce",
        prompt: "Напишите 4 фразы о семье по образцу *Mein Bruder heißt …, er ist … Jahre alt und wohnt in …* — о матери, отце, брате или сестре и бабушке.",
        reference: "Например: *Meine Mutter heißt Olga, sie ist 60 Jahre alt und wohnt in Moskau. Mein Vater heißt Sergej. Meine Schwester heißt Anna, sie wohnt in Wien. Meine Großmutter ist 85 Jahre alt.*",
        points: ["meine / mein по роду", "er / sie по роду", "heißen, sein, wohnen"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Это моя семья. У меня есть брат и сестра. Мою сестру зовут Анна, её муж — инженер. Мой брат живёт в Берлине. Как зовут Ваших детей?»",
        reference: "*Das ist meine Familie. Ich habe einen Bruder und eine Schwester. Meine Schwester heißt Anna, ihr Mann ist Ingenieur. Mein Bruder wohnt in Berlin. Wie heißen Ihre Kinder?*",
        points: ["meine Familie, meine Schwester", "ihr Mann — её муж", "Ihre Kinder, heißen во мн."],
      },
      {
        kind: "speak",
        prompt: "Goethe A1, Sprechen, Teil 2: тема *Familie*, карточки *Geschwister? Eltern? Kinder?* Нажмите «Диктовать»: сначала задайте экзаменатору по вопросу с каждой карточкой (на Sie), потом ответьте на них о себе.",
        reference: "Вопросы: *Haben Sie Geschwister? Wo wohnen Ihre Eltern? Haben Sie Kinder?* Ответы: *Ich habe einen Bruder. Meine Eltern wohnen in Moskau. Ich habe keine Kinder.*",
        points: ["вопросы с Sie и Ihre", "ответы с mein / meine", "kein / keine для «нет»"],
      },
    ],
    cards: [
      {
        slug: "de-a1-43-sein-ihr",
        cardType: "grammar",
        prompt: "«Его сестра» и «её брат» по-немецки?",
        shortAnswer: "*seine Schwester* (его — sein + окончание ж. р.), *ihr Bruder* (её — ihr + окончание м. р.).",
        answer: `Основа — от владельца (*sein* — его, *ihr* — её), окончание — от предмета (*Schwester* ж. р. → *-e*).

В отличие от французского *son / sa*, немецкий, как русский, различает «его» и «её».`,
        say: "seine Schwester, ihr Bruder",
        tags: ["possessives"],
      },
      {
        slug: "de-a1-43-possessive-endings",
        cardType: "grammar",
        prompt: "Как склоняется «mein» в Nominativ и Akkusativ?",
        shortAnswer: "Как *ein*: *mein / meine / mein / meine*; в Akk. м. р. — *meinen*.",
        answer: `| | м. | ж. | ср. | мн. |
|---|---|---|---|---|
| Nom. | mein | meine | mein | meine |
| Akk. | meinen | meine | mein | meine |

Так же *dein, sein, ihr, unser, euer (eure), Ihr*.`,
        say: "mein Vater, meine Mutter, ich liebe meinen Vater",
        tags: ["possessives"],
      },
      {
        slug: "de-a1-43-geschwister",
        cardType: "grammar",
        prompt: "Что значат «die Geschwister» и «die Eltern»?",
        shortAnswer: "*die Geschwister* — братья и сёстры, *die Eltern* — родители; оба только во мн. ч.",
        answer: `*Geschwister* — от *Schwester*: собирательное «братья и сёстры». *Haben Sie Geschwister?* — «У вас есть братья или сёстры?»

*Eltern* — от *alt* «старый»: «старшие» (EN *elder*).`,
        etymologyBridge: { root: "Schwester; alt «старый»", ru: "сестра", en: "sister; elder" },
        say: "Haben Sie Geschwister? Meine Eltern wohnen in Berlin.",
        tags: ["family"],
      },
      {
        slug: "de-a1-43-ihr-meanings",
        cardType: "grammar",
        prompt: "Сколько значений у «ihr / Ihr»?",
        shortAnswer: "*ihr* — её; их; вы (мн., на «ты»). *Ihr* с заглавной — Ваш.",
        answer: `- *ihr Bruder* — её брат / их брат
- *Ihr seid nett.* — вы (мн.) милые
- *Ihr Name?* — Ваше имя?

Различают по контексту и по глаголу: *ihr seid* (вы) против *ihr Bruder ist* (её брат).`,
        say: "ihr Bruder, ihr seid, Ihr Name",
        tags: ["possessives", "pronouns"],
      },
      {
        slug: "de-a1-43-mann-frau",
        cardType: "grammar",
        prompt: "Как сказать «мой муж» и «моя жена»?",
        shortAnswer: "*mein Mann, meine Frau* — те же слова, что «мужчина, женщина».",
        answer: `*der Mann* — мужчина и муж, *die Frau* — женщина и жена. Значение даёт притяжательное: *mein Mann* — мой муж.

Вежливое обращение: *Frau Müller, Herr Müller*.`,
        say: "Das ist mein Mann. Das ist meine Frau.",
        tags: ["family"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-05
  {
    moduleId: "DE-A1-05",
    goal: "Рассказать о семье и работе простыми фразами: спряжение в настоящем времени и главное правило порядка слов — глагол на втором месте (V2).",
    body: `## Настоящее время: одна схема для большинства глаголов

Отбросьте **-en** от инфинитива и добавьте окончание:

| | wohnen (жить) | arbeiten (работать) | heißen |
|---|---|---|---|
| ich | wohn**e** | arbeit**e** | heiß**e** |
| du | wohn**st** | arbeit**est** | heiß**t** |
| er, sie, es | wohn**t** | arbeit**et** | heiß**t** |
| wir | wohn**en** | arbeit**en** | heiß**en** |
| ihr | wohn**t** | arbeit**et** | heiß**t** |
| sie / Sie | wohn**en** | arbeit**en** | heiß**en** |

- Основа на **-t, -d** вставляет **e** для произношения: *du arbeitest, er arbeitet* (иначе «arbeitt»).
- Основа на **-s, -ß, -z**: в *du* только **-t**: *du heißt, du tanzt*.
- *wir* и *sie / Sie* — всегда форма инфинитива.

Окончания — потомки общих индоевропейских: *-t* в 3-м лице, как лат. *amat*, рус. «живё-т».

Так же: *kommen, wohnen, spielen, lernen, machen, studieren, kochen, trinken*.

## Глагол на втором месте

Главное правило немецкого предложения: **спрягаемый глагол стоит вторым**. Первым может быть что угодно — подлежащее, время, место, — но глагол всё равно второй, а подлежащее тогда встаёт **после** глагола.

| 1 | 2 (глагол) | дальше |
|---|---|---|
| Ich | **arbeite** | in Berlin. |
| In Berlin | **arbeite** | ich. |
| Heute | **arbeite** | ich zu Hause. |
| Mein Bruder | **wohnt** | in Wien. |

Русский порядок свободный, английский жёстко «подлежащее — глагол». Немецкий — третий вариант: «что-то — глагол — подлежащее». Так было и в старом английском; след остался в *Here comes the sun*.

В вопросах без вопросительного слова глагол — первый: *Arbeitest du in Berlin?* (подробно — в модуле про вопросы).

## О работе

- *Was sind Sie von Beruf?* — Кто вы по профессии?
- *Ich bin Entwickler. Ich arbeite bei Siemens / zu Hause.*
- *Ich arbeite als Ingenieur.* — Я работаю инженером (*als* — «в качестве»).
- *Meine Frau ist Ärztin. Sie arbeitet im Krankenhaus.*
- *Ich lerne Deutsch.* — Я учу немецкий.

*bei* + название фирмы: *bei Google, bei BMW*.

## Слова урока

| Слово | Значение |
|---|---|
| arbeiten | работать |
| lernen, studieren | учить, учиться в университете |
| spielen, kochen | играть, готовить |
| der Beruf | профессия |
| die Firma | фирма |
| bei (+ фирма) | в (фирме) |
| als | в качестве, кем |
| zu Hause | дома |
| der Arzt, die Ärztin | врач |
| das Krankenhaus | больница |
| heute | сегодня |
| jetzt | сейчас |
| auch | тоже |
| der Fußball | футбол |`,
    traps: `- **Глагол второй, даже после времени и места**: *Heute arbeite ich*, не ~~Heute ich arbeite~~.
- **du arbeitest, er arbeitet** — вставное e после основ на -t, -d.
- **du heißt** — без лишнего s: не ~~heißst~~.
- **studieren ≠ «изучать предмет»**: *studieren* — учиться в вузе; учить язык — *lernen*: *Ich lerne Deutsch*.
- **bei Siemens**, не ~~in Siemens~~, когда речь о работодателе.
- **als Ingenieur** — без артикля: «работаю инженером».
- **die Firma** — фирма, компания; *die Fabrik* — завод (не «фабрика» в русском широком смысле).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Какое слово стоит на первом месте и где подлежащее? 1) *Heute arbeite ich zu Hause.* 2) *Mein Vater kocht heute.* 3) *In Wien wohnt meine Schwester.* 4) *Jetzt lerne ich Deutsch.*",
        reference: "1) первое — *Heute*, подлежащее *ich* после глагола; 2) первое — подлежащее *Mein Vater*; 3) первое — *In Wien*, подлежащее *meine Schwester* после глагола; 4) первое — *Jetzt*, подлежащее *ich* после глагола. Глагол во всех — второй.",
        points: ["глагол всегда второй", "если первым не подлежащее — оно идёт сразу после глагола"],
      },
      {
        kind: "transform",
        prompt: "Начните предложение с выделенного слова: 1) Ich arbeite *heute* zu Hause. 2) Meine Schwester wohnt *in Wien*. 3) Wir lernen *jetzt* Deutsch. 4) Er spielt *heute* Fußball.",
        reference: "1) *Heute arbeite ich zu Hause.* 2) *In Wien wohnt meine Schwester.* 3) *Jetzt lernen wir Deutsch.* 4) *Heute spielt er Fußball.*",
        points: ["выделенное — на первое место", "глагол — второй", "подлежащее — после глагола"],
      },
      {
        kind: "produce",
        prompt: "Проспрягайте в нужном лице: 1) du (arbeiten) 2) er (heißen) 3) ihr (wohnen) 4) sie, она (lernen) 5) du (kochen) 6) Sie (studieren).",
        reference: "1) *du arbeitest*; 2) *er heißt*; 3) *ihr wohnt*; 4) *sie lernt*; 5) *du kochst*; 6) *Sie studieren*.",
        points: ["arbeitest — вставное e", "heißt — без лишнего s", "ihr -t, Sie = инфинитив"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я работаю разработчиком в Siemens в Берлине. Сегодня я работаю дома. Моя жена — врач, она работает в больнице. Сейчас мы учим немецкий.»",
        reference: "*Ich arbeite als Entwickler bei Siemens in Berlin. Heute arbeite ich zu Hause. Meine Frau ist Ärztin, sie arbeitet im Krankenhaus. Jetzt lernen wir Deutsch.*",
        points: ["als Entwickler", "Heute arbeite ich — V2", "Ärztin без артикля", "Jetzt lernen wir"],
      },
      {
        kind: "speak",
        prompt: "Goethe A1, Sprechen, Teil 1: *Erzählen Sie: Familie und Beruf.* Нажмите «Диктовать» и скажите 6–7 фраз: о себе, работе, семье. Хотя бы две фразы начните не с подлежащего (*Heute…, In Berlin…*).",
        reference: "Например: *Ich heiße Ivan und bin Entwickler. Ich arbeite bei Siemens in Berlin. Heute arbeite ich zu Hause. Meine Frau heißt Anna, sie ist Lehrerin. Wir haben einen Sohn. In Moskau wohnen meine Eltern. Jetzt lerne ich Deutsch.*",
        points: ["глагол на втором месте во всех фразах", "минимум две фразы с инверсией", "работа через als / bei", "семья с притяжательными"],
      },
    ],
    cards: [
      {
        slug: "de-a1-05-v2",
        cardType: "grammar",
        prompt: "«Сегодня я работаю дома» — где глагол и где «я»?",
        shortAnswer: "*Heute **arbeite** ich zu Hause.* — глагол всегда второй; если первым стоит не подлежащее, подлежащее идёт сразу после глагола.",
        answer: `Правило V2: спрягаемый глагол — на втором месте в повествовательном предложении.

| 1 | 2 | 3 |
|---|---|---|
| Ich | arbeite | heute zu Hause |
| Heute | arbeite | ich zu Hause |

След в английском: *Here comes the sun.*`,
        say: "Ich arbeite heute zu Hause. Heute arbeite ich zu Hause.",
        tags: ["word order"],
      },
      {
        slug: "de-a1-05-present",
        cardType: "grammar",
        prompt: "Проспрягайте «arbeiten» в настоящем времени.",
        shortAnswer: "*ich arbeite, du arbeitest, er arbeitet, wir arbeiten, ihr arbeitet, sie arbeiten*.",
        answer: `Окончания: -e, -st, -t, -en, -t, -en. После основы на -t / -d вставляется e: *du arbeitest*, *er findet*.

После -s, -ß, -z в *du* — только -t: *du heißt*.`,
        say: "ich arbeite, du arbeitest, er arbeitet, wir arbeiten",
        tags: ["verbs"],
      },
      {
        slug: "de-a1-05-als-bei",
        cardType: "grammar",
        prompt: "«Я работаю инженером в Siemens» по-немецки?",
        shortAnswer: "*Ich arbeite als Ingenieur bei Siemens.*",
        answer: `- *als* + профессия без артикля — «в качестве».
- *bei* + работодатель — «в (фирме)».
- *in* + место или город: *in Berlin*, *im Krankenhaus*.`,
        say: "Ich arbeite als Ingenieur bei Siemens in Berlin.",
        tags: ["work"],
      },
      {
        slug: "de-a1-05-lernen-studieren",
        cardType: "false-friend",
        prompt: "«Ich studiere Deutsch» или «Ich lerne Deutsch»?",
        shortAnswer: "*Ich lerne Deutsch* — учу язык. *studieren* — учиться в университете (*Ich studiere Informatik*).",
        answer: `*studieren* = быть студентом, изучать дисциплину в вузе. Язык на курсах или самостоятельно — *lernen*.

*lernen* родственно EN *learn*; *studieren* — из лат. *studēre* «усердствовать».`,
        say: "Ich lerne Deutsch. Ich studiere Informatik.",
        tags: ["false-friends"],
      },
      {
        slug: "de-a1-05-beruf",
        cardType: "dialogue",
        prompt: "Как спросить «Кто вы по профессии?» и ответить?",
        shortAnswer: "*Was sind Sie von Beruf? — Ich bin Entwickler.*",
        answer: `- *Was sind Sie von Beruf?* (вежливо) / *Was machst du beruflich?*
- *Ich bin Entwickler / Ärztin / Lehrer.*
- *Ich arbeite als … bei …*`,
        say: "Was sind Sie von Beruf? Ich bin Entwickler.",
        tags: ["work"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-44
  {
    moduleId: "DE-A1-44",
    goal: "Говорить о еде, чтении и поездках: глаголы, у которых в *du* и *er* меняется гласный корня (*fährt, isst, liest, nimmt*).",
    body: `## Что меняется и где

У части самых частых глаголов гласный корня меняется **только в du и er / sie / es**. Окончания обычные.

| | fahren (a → ä) | essen (e → i) | lesen (e → ie) | nehmen (e → i) |
|---|---|---|---|---|
| ich | fahre | esse | lese | nehme |
| du | f**ä**hrst | **i**sst | l**ie**st | n**imm**st |
| er, sie, es | f**ä**hrt | **i**sst | l**ie**st | n**imm**t |
| wir | fahren | essen | lesen | nehmen |
| ihr | fahrt | esst | lest | nehmt |
| sie / Sie | fahren | essen | lesen | nehmen |

- **a → ä**: *fahren, schlafen* → *du schläfst*; **au → äu**: *laufen* → *er läuft*.
- **e → i**: *essen, sprechen* (*du sprichst*), *treffen* (*er trifft*), *geben* (*er gibt* — отсюда *es gibt*).
- **e → ie** (долгое): *lesen, sehen* (*du siehst*).
- *du isst, du liest* — окончание только **-t**: основа уже на -s.
- *nehmen* меняет и согласные: *du nimmst, er nimmt*.

## Почему

В древневерхненемецком окончания 2-го и 3-го лица начинались с **i**: *faris → feris, ferit*; *nimis, nimit*. Этот *i* «подтягивал» гласный корня к себе — то же самое явление, что дало EN *man → men*, *food → feed*. Окончания потом стёрлись, а изменённый гласный остался.

Поэтому это не исключения «просто так»: меняется только та гласная, которую мог подвинуть *i*.

## Примеры

- *Was isst du?* — *Ich esse Brot und Fisch.*
- *Er isst kein Fleisch.*
- *Meine Mutter liest die Zeitung.*
- *Sprichst du Englisch?*
- *Ich nehme den Bus. Mein Bruder nimmt das Auto.*
- *Der Zug fährt nach München.*
- *Das Kind schläft.*

## Слова урока

| Слово | Значение |
|---|---|
| fahren, du fährst | ехать |
| essen, du isst | есть |
| lesen, du liest | читать |
| nehmen, du nimmst | брать |
| sprechen, du sprichst | говорить |
| sehen, du siehst | видеть, смотреть |
| schlafen, du schläfst | спать |
| laufen, du läufst | бегать, идти |
| treffen, du triffst | встречать |
| das Brot, der Fisch, das Fleisch | хлеб, рыба, мясо |
| das Obst, das Gemüse | фрукты, овощи |
| die Zeitung, der Film, der Bus | газета, фильм, автобус |
| viel | много |`,
    traps: `- **Меняется только du и er**: *wir fahren*, *ihr fahrt* — без умлаута.
- **du isst / du liest**: не ~~du issst~~, не ~~du liesst~~.
- **er ist ≠ er isst**: звучат одинаково, но *ist* — «есть, является», *isst* — «ест».
- **nimmt**, не ~~nehmt~~ (*ihr nehmt* — только для «вы»).
- **das Obst** — всегда ед. число: «фрукты» как одно целое.
- **sehen** — ie читается как долгое «и»: *er sieht* [зиːт].
- **essen** (есть) и **das Essen** (еда) различаются заглавной буквой.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Назовите инфинитив и переведите: *er nimmt, du siehst, sie läuft, er trifft, du sprichst, es gibt*.",
        reference: "*nehmen* — он берёт; *sehen* — ты видишь; *laufen* — она бежит; *treffen* — он встречает; *sprechen* — ты говоришь; *geben* — имеется (буквально «оно даёт»).",
        points: ["инфинитив восстанавливается без изменения гласного", "перевод лица"],
      },
      {
        kind: "transform",
        prompt: "Замените *ich* на *er*: 1) Ich esse Fisch. 2) Ich fahre Bus. 3) Ich lese die Zeitung. 4) Ich nehme den Kaffee. 5) Ich schlafe viel.",
        reference: "1) *Er isst Fisch.* 2) *Er fährt Bus.* 3) *Er liest die Zeitung.* 4) *Er nimmt den Kaffee.* 5) *Er schläft viel.*",
        points: ["isst, fährt, liest, nimmt, schläft"],
      },
      {
        kind: "produce",
        prompt: "Напишите 4 фразы о том, что кто-то в вашей семье ест, читает, смотрит и на чём ездит.",
        reference: "Например: *Meine Mutter isst viel Gemüse. Mein Vater liest die Zeitung. Meine Schwester sieht einen Film. Mein Bruder fährt Auto.*",
        points: ["изменённый гласный в 3-м лице", "притяжательное по роду", "Akkusativ: einen Film"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Что ты ешь? Мой брат не ест мяса. Ты говоришь по-английски? Я беру автобус, а моя жена берёт машину.»",
        reference: "*Was isst du? Mein Bruder isst kein Fleisch. Sprichst du Englisch? Ich nehme den Bus, aber meine Frau nimmt das Auto.*",
        points: ["isst, sprichst, nimmt", "kein Fleisch", "den Bus — Akkusativ"],
      },
      {
        kind: "speak",
        prompt: "Goethe A1, Sprechen, Teil 2, тема *Essen und Trinken*. Нажмите «Диктовать»: задайте два вопроса на *du* и ответьте на них о себе.",
        reference: "*Was isst du? Trinkst du Kaffee? — Ich esse viel Obst und Brot. Ich trinke Tee, aber keinen Kaffee.*",
        points: ["вопрос с isst на du", "ответ в 1-м лице без изменения гласного", "kein / keinen для отрицания"],
      },
    ],
    cards: [
      {
        slug: "de-a1-44-where",
        cardType: "grammar",
        prompt: "В каких лицах меняется гласный у «fahren, essen, lesen»?",
        shortAnswer: "Только в *du* и *er / sie / es*: *du fährst, er isst, sie liest*.",
        answer: `Остальные формы обычные: *ich fahre, wir fahren, ihr fahrt*.

Типы: a → ä, au → äu, e → i, e → ie.`,
        say: "ich fahre, du fährst, er fährt, wir fahren",
        tags: ["verbs"],
      },
      {
        slug: "de-a1-44-why-umlaut",
        cardType: "etymology",
        prompt: "Почему «er fährt», а не «er fahrt»?",
        shortAnswer: "В древности окончание начиналось с *i* и подтянуло гласный корня — тот же умлаут, что в EN *man → men*.",
        answer: `Древневерхненемецкое *ferit* «едет» из более раннего *\\*farit*: *i* следующего слога сдвинул *a* к *e* (сегодня пишут *ä*).

Окончание потом стёрлось, а гласный остался.`,
        etymologyBridge: { root: "PGmc *faraną «ехать»", en: "fare, ferry; man → men (тот же умлаут)", phoneticRule: "i-умлаут: a → e/ä перед i" },
        say: "er fährt",
        tags: ["umlaut", "etymology"],
      },
      {
        slug: "de-a1-44-nehmen",
        cardType: "grammar",
        prompt: "Проспрягайте «nehmen» в du и er.",
        shortAnswer: "*du nimmst, er nimmt* — меняются и гласный, и согласные.",
        answer: `*ich nehme, du nimmst, er nimmt, wir nehmen, ihr nehmt, sie nehmen*.

*Ich nehme den Bus* — «поеду на автобусе»; в магазине *Ich nehme das* — «беру».`,
        say: "ich nehme, du nimmst, er nimmt",
        tags: ["verbs"],
      },
      {
        slug: "de-a1-44-ist-isst",
        cardType: "pronunciation",
        prompt: "«er ist» и «er isst» — в чём разница?",
        shortAnswer: "Звучат одинаково [ɪst]; *ist* — «является», *isst* — «ест» (*essen*).",
        answer: `*Er ist Arzt.* — Он врач. *Er isst Fisch.* — Он ест рыбу.

Русское «есть» тоже совмещает оба значения: *\\*h₁es-* «быть» и *\\*h₁ed-* «есть» в русском совпали по звучанию.`,
        say: "Er ist Arzt. Er isst Fisch.",
        tags: ["pronunciation"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-06
  {
    moduleId: "DE-A1-06",
    goal: "Спрашивать и отвечать: вопросы с W-словом и без него, *ja / nein / doch*, и выбор между *nicht* и *kein*.",
    body: `## Вопрос с W-словом

Вопросительное слово — первое, глагол — **второй** (то же правило V2).

| Слово | Значение | Пример |
|---|---|---|
| wer | кто | *Wer ist das?* |
| wen | кого | *Wen besuchst du?* |
| was | что | *Was liest du?* |
| wo | где | *Wo wohnst du?* |
| wohin | куда | *Wohin fährst du?* |
| woher | откуда | *Woher kommen Sie?* |
| wann | когда | *Wann kommt der Zug?* |
| wie | как | *Wie heißen Sie?* |
| wie viel | сколько | *Wie viel kostet das?* |
| warum | почему | *Warum lernst du Deutsch?* |

*wer / wen* — та же пара, что «кто / кого». *wo / wohin / woher* различаются, как «где / куда / откуда».

Немецкие *w-* — это английские *wh-* и русские «к-»: всё из индоевропейского *\\*kʷ-* (лат. *quis*, *quando*).

## Вопрос без W-слова

Глагол встаёт **первым**: *Kommst du? Haben Sie Kinder? Ist das dein Auto?*

## ja, nein, doch

- На обычный вопрос: *ja* или *nein*.
- На вопрос с отрицанием, когда ответ «нет, как раз да» — **doch**:
  *Hast du kein Auto?* — ***Doch**, ich habe ein Auto.*

В русском эту роль играет «нет, есть» или «почему же», во французском — *si*.

## nicht или kein

- **kein** отрицает существительное, у которого было бы *ein* или не было артикля: *Ich habe **kein** Auto. Er isst **kein** Fleisch.*
- **nicht** отрицает всё остальное: глагол, прилагательное, имя, существительное с *der / mein*.
  *Ich komme **nicht**. Das ist **nicht** gut. Das ist **nicht** mein Bruder.*

Где стоит *nicht*: если отрицается вся фраза — в конце (*Ich verstehe das nicht*); если одно слово, прилагательное или место — прямо перед ним (*Ich wohne nicht in Berlin*).

## ein или der

*ein* — когда предмет появляется впервые, *der* — когда уже известен: *Ich habe **ein** Auto. **Das** Auto ist neu.* По-русски это передаёт порядок слов или «этот».

## Слова урока

| Слово | Значение |
|---|---|
| wer, wen, was | кто, кого, что |
| wo, wohin, woher | где, куда, откуда |
| wann, warum | когда, почему |
| wie, wie viel | как, сколько |
| nicht | не |
| doch | нет, наоборот да |
| morgen | завтра |
| Warum nicht? | Почему бы и нет? |`,
    traps: `- **wer ≠ где**: *wer* — «кто» (не EN *where*), «где» — *wo*.
- **wo / wohin**: *Wo wohnst du?*, но *Wohin fährst du?*
- **nicht ein → kein**: не ~~Ich habe nicht ein Auto~~.
- **nicht** не стоит перед глаголом, как русское «не»: *Ich komme nicht*, не ~~Ich nicht komme~~.
- **doch** на отрицательный вопрос: ответ *ja* здесь прозвучит странно.
- **morgen** (завтра) и **der Morgen** (утро) — различаются заглавной буквой.
- В вопросе нет аналога EN *do*: *Kommst du?*, а не ~~Tust du kommen?~~`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Переведите вопросы: *Wer ist das? Wo arbeitet er? Wohin fährt der Bus? Woher kommt deine Frau? Wann kommst du?*",
        reference: "Кто это? Где он работает? Куда едет автобус? Откуда твоя жена? Когда ты придёшь?",
        points: ["wer — кто", "wo / wohin / woher", "wann — когда"],
      },
      {
        kind: "transform",
        prompt: "Сделайте отрицательными: 1) Ich habe ein Auto. 2) Das ist gut. 3) Er isst Fleisch. 4) Ich komme. 5) Das ist mein Handy.",
        reference: "1) *Ich habe kein Auto.* 2) *Das ist nicht gut.* 3) *Er isst kein Fleisch.* 4) *Ich komme nicht.* 5) *Das ist nicht mein Handy.*",
        points: ["kein при ein и без артикля", "nicht при прилагательном, глаголе, притяжательном"],
      },
      {
        kind: "produce",
        prompt: "Задайте вопросы к ответам: 1) *Ich wohne in Wien.* 2) *Ich heiße Anna.* 3) *Ich lerne Deutsch.* 4) *Ja, ich habe Geschwister.* (на du)",
        reference: "1) *Wo wohnst du?* 2) *Wie heißt du?* 3) *Was lernst du?* 4) *Hast du Geschwister?*",
        points: ["W-слово первое, глагол второй", "в общем вопросе глагол первый"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Куда ты едешь завтра? Почему ты не ешь мясо? У тебя нет машины? — Нет, есть, у меня есть машина.»",
        reference: "*Wohin fährst du morgen? Warum isst du kein Fleisch? Hast du kein Auto? — Doch, ich habe ein Auto.*",
        points: ["wohin", "kein Fleisch, kein Auto", "doch"],
      },
      {
        kind: "speak",
        prompt: "Goethe A1, Sprechen, Teil 2, тема *Wohnen und Arbeit*. Нажмите «Диктовать»: задайте на *Sie* три вопроса с разными W-словами и один без W-слова.",
        reference: "*Wo wohnen Sie? Was sind Sie von Beruf? Wann arbeiten Sie? Haben Sie Kinder?*",
        points: ["три разных W-слова", "общий вопрос с глаголом на первом месте", "Sie и форма глагола на -en"],
      },
    ],
    cards: [
      {
        slug: "de-a1-06-w-words",
        cardType: "grammar",
        prompt: "«Где, куда, откуда» по-немецки?",
        shortAnswer: "*wo, wohin, woher*.",
        answer: `*Wo wohnst du? Wohin fährst du? Woher kommst du?*

*hin* — «туда», *her* — «сюда».`,
        say: "wo, wohin, woher",
        tags: ["questions"],
      },
      {
        slug: "de-a1-06-wer-wo",
        cardType: "false-friend",
        prompt: "Что значат «wer» и «wo»?",
        shortAnswer: "*wer* — кто, *wo* — где. Не путать с EN *where* и *who*.",
        answer: `*wer* звучит как EN *where*, но значит *who*; *wo* похоже на *who*, а значит *where*.

Оба из *\\*kʷ-*, как русские «кто», «где».`,
        say: "Wer ist das? Wo ist er?",
        tags: ["false-friends", "questions"],
      },
      {
        slug: "de-a1-06-nicht-kein",
        cardType: "grammar",
        prompt: "Когда «nicht», а когда «kein»?",
        shortAnswer: "*kein* — вместо *ein* или перед существительным без артикля; *nicht* — во всех остальных случаях.",
        answer: `- *Ich habe kein Auto.*
- *Das ist nicht gut.*
- *Ich komme nicht.*
- *Das ist nicht mein Auto.*`,
        say: "Ich habe kein Auto. Das ist nicht gut.",
        tags: ["negation"],
      },
      {
        slug: "de-a1-06-doch",
        cardType: "dialogue",
        prompt: "«Du hast kein Auto?» — как сказать «нет, есть»?",
        shortAnswer: "*Doch! Ich habe ein Auto.*",
        answer: `*doch* опровергает отрицание в вопросе. *ja* на отрицательный вопрос звучит неясно, *nein* подтверждает: «да, нет машины».`,
        say: "Hast du kein Auto? Doch, ich habe ein Auto.",
        tags: ["questions"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-45
  {
    moduleId: "DE-A1-45",
    goal: "Купить еду и одежду: количество, цена, цвет и размер.",
    body: `## Количество: без «of» и без родительного

После меры стоит просто название: **ein Kilo Äpfel** — килограмм яблок, **eine Flasche Wasser** — бутылка воды.

| | |
|---|---|
| ein Kilo | килограмм |
| ein Pfund | полкило (500 г) |
| 200 Gramm | 200 граммов |
| ein Liter | литр |
| eine Flasche, zwei Flaschen | бутылка |
| eine Packung, zwei Packungen | упаковка |

Меры мужского и среднего рода не меняются по числу: *zwei Kilo, drei Pfund, fünf Euro*. Женские — меняются: *zwei Flaschen*.

*Pfund* — раннее заимствование из лат. *pondō* «весом»: в нём виден второй сдвиг *p → pf*. То же слово — EN *pound* и русский «пуд».

## В магазине

- *Ich möchte ein Kilo Kartoffeln.*
- *Was kostet der Käse?* — *Was kosten die Eier?* (мн. ч. — *kosten*)
- *Ich nehme das.* — Беру.
- *Sonst noch etwas?* — Что-нибудь ещё?
- *Nein, danke. Das ist alles.*
- *Wo ist die Kasse?*

## Цвета и размер

*rot, blau, grün, gelb, schwarz, weiß, braun, grau* — после *sein* без окончаний: *Die Jacke ist blau.*

- *Haben Sie die Hose in Blau?*
- *Welche Größe haben Sie?* — *Größe 38 / M.*
- *Die Schuhe sind **zu** groß.* — Туфли велики. (*zu* — «слишком»)

## Слова урока

| Слово | Значение |
|---|---|
| die Milch, der Käse, das Ei (die Eier) | молоко, сыр, яйцо |
| die Tomate, die Kartoffel | помидор, картофель |
| die Flasche, die Packung | бутылка, упаковка |
| das Kilo, das Pfund, das Gramm, der Liter | меры |
| die Hose, das Hemd, die Jacke | брюки, рубашка, куртка |
| das Kleid, der Pullover, die Schuhe | платье, свитер, обувь |
| rot, blau, grün, gelb | красный, синий, зелёный, жёлтый |
| schwarz, weiß, braun, grau | чёрный, белый, коричневый, серый |
| groß, klein | большой, маленький |
| die Größe | размер |
| welche | какая |
| zu (groß) | слишком |
| kosten | стоить |
| die Kasse | касса |
| Sonst noch etwas? Das ist alles. | Что-то ещё? Это всё. |`,
    traps: `- **ein Kilo Äpfel**, не ~~ein Kilo von Äpfel~~.
- **zwei Kilo, drei Euro** — без множественного.
- **die Hose** — в немецком брюки в единственном числе: *Die Hose ist neu.*
- **die Jacke** — куртка или пиджак, не «жакет» в узком смысле.
- **kostet / kosten**: *Die Eier kosten 3 Euro.*
- **Kartoffel** — ударение на *-tof-*; женский род.
- **zu groß** — «слишком большой»; «очень большой» — *sehr groß*.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Что покупают? *zwei Flaschen Milch, ein Pfund Tomaten, 200 Gramm Käse, eine Packung Tee*.",
        reference: "Две бутылки молока; полкило помидоров; 200 граммов сыра; упаковку чая.",
        points: ["Pfund — 500 г", "название после меры без предлога"],
      },
      {
        kind: "transform",
        prompt: "Поставьте во множественное и согласуйте: 1) eine Flasche → drei … 2) ein Kilo → zwei … 3) Das Ei kostet … → Die … 4) ein Euro → fünf …",
        reference: "1) *drei Flaschen*; 2) *zwei Kilo*; 3) *Die Eier kosten …*; 4) *fünf Euro*.",
        points: ["Flaschen, но Kilo и Euro без изменения", "kosten во мн. ч."],
      },
      {
        kind: "produce",
        prompt: "Вы покупаете одежду. Напишите 4 фразы: что ищете, какой цвет, какой размер и что не подходит.",
        reference: "Например: *Ich suche eine Jacke. Haben Sie die Jacke in Schwarz? Ich habe Größe M. Die Jacke ist zu klein.*",
        points: ["eine Jacke — Akkusativ", "цвет через in …", "zu + прилагательное"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Мне килограмм картофеля и бутылку молока, пожалуйста. Сколько стоят яйца? Это всё, спасибо.»",
        reference: "*Ich möchte ein Kilo Kartoffeln und eine Flasche Milch, bitte. Was kosten die Eier? Das ist alles, danke.*",
        points: ["ein Kilo Kartoffeln", "was kosten — мн. ч.", "Das ist alles"],
      },
      {
        kind: "speak",
        prompt: "Goethe A1, Sprechen, Teil 3 (просьбы). Нажмите «Диктовать» и разыграйте покупку: поприветствуйте, попросите два товара с количеством, спросите цену, попрощайтесь.",
        reference: "*Guten Tag! Ich möchte ein Pfund Tomaten und 200 Gramm Käse, bitte. Was kostet das? Danke. Auf Wiedersehen!*",
        points: ["приветствие и прощание", "два товара с мерой", "вопрос о цене"],
      },
    ],
    cards: [
      {
        slug: "de-a1-45-quantity",
        cardType: "grammar",
        prompt: "«Килограмм яблок» и «две бутылки воды» по-немецки?",
        shortAnswer: "*ein Kilo Äpfel*, *zwei Flaschen Wasser* — без предлога и без родительного.",
        answer: `Мужские и средние меры не меняются по числу (*zwei Kilo*), женские меняются (*zwei Flaschen*).`,
        say: "ein Kilo Äpfel, zwei Flaschen Wasser",
        tags: ["shopping"],
      },
      {
        slug: "de-a1-45-pfund",
        cardType: "etymology",
        prompt: "Что такое «ein Pfund» и откуда слово?",
        shortAnswer: "500 граммов; из лат. *pondō*, родня EN *pound* и русскому «пуд».",
        answer: `Заимствовано германцами рано, поэтому прошло второй сдвиг: *p → pf*.

Русское «пуд» пришло из древнескандинавского *pund*.`,
        etymologyBridge: { root: "лат. pondō «весом»", ru: "пуд", en: "pound", phoneticRule: "p → pf" },
        say: "ein Pfund Tomaten",
        tags: ["shopping", "etymology"],
      },
      {
        slug: "de-a1-45-prices",
        cardType: "dialogue",
        prompt: "Фразы покупателя: спросить цену, взять, закончить.",
        shortAnswer: "*Was kostet das? Ich nehme das. Das ist alles, danke.*",
        answer: `Продавец спросит *Sonst noch etwas?* — «что-нибудь ещё?»`,
        say: "Was kostet das? Ich nehme das. Das ist alles, danke.",
        tags: ["shopping"],
      },
      {
        slug: "de-a1-45-zu-sehr",
        cardType: "false-friend",
        prompt: "«Zu groß» и «sehr groß» — в чём разница?",
        shortAnswer: "*zu groß* — слишком большой (не подходит); *sehr groß* — очень большой.",
        answer: `*Die Schuhe sind zu groß* — нужна меньшая пара. *Das Haus ist sehr groß* — просто большой.

*zu* родственно EN *too* и *to*.`,
        say: "Die Schuhe sind zu groß.",
        tags: ["shopping"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-46
  {
    moduleId: "DE-A1-46",
    goal: "Описать квартиру и понять простое объявление о съёме.",
    body: `## Комнаты и мебель

| Комнаты | Мебель и техника |
|---|---|
| das Wohnzimmer — гостиная | das Sofa — диван |
| das Schlafzimmer — спальня | das Bett — кровать |
| das Kinderzimmer — детская | der Schrank — шкаф |
| die Küche — кухня | der Kühlschrank — холодильник |
| das Bad — ванная | das Regal — полка, стеллаж |
| der Flur — коридор | der Tisch, der Stuhl — стол, стул |
| der Balkon — балкон | die Lampe — лампа |

Немецкий склеивает слова: *Schlaf + Zimmer*, *kühl + Schrank*. Род берётся от **последней** части: *das Zimmer → das Wohnzimmer*, *der Schrank → der Kühlschrank*.

*Zimmer* родственно EN *timber*: сначала «дерево для постройки», потом «деревянная постройка, комната».

## Прилагательное после sein — без окончаний

*Die Küche ist **hell**. Das Bad ist **klein**. Die Zimmer sind **ruhig**.*

В русском краткая и полная формы меняются по роду («тиха», «тих»), а немецкое прилагательное после *sein* не меняется вообще.

Пары: *hell — dunkel, groß — klein, teuer — billig, neu — alt, ruhig — laut*.

## Что в квартире

*Meine Wohnung hat drei Zimmer. Es gibt einen Balkon, aber keinen Flur.* (после *hat* и *es gibt* — Akkusativ)

## Объявление

> 2-Zi-Wohnung, 55 m², Balkon, EBK, KM 700 € + NK 150 €, ab sofort

| Сокращение | Значение |
|---|---|
| Zi (Zimmer) | комнаты; кухня и ванная не считаются |
| m² (Quadratmeter) | квадратные метры |
| EBK (Einbauküche) | встроенная кухня |
| KM (Kaltmiete) | аренда без расходов |
| NK (Nebenkosten) | коммунальные расходы |
| WM (Warmmiete) | аренда с расходами |
| ab sofort | с сегодняшнего дня, сразу |

Сколько комнат — *Wie viele Zimmer?*

## Слова урока

| Слово | Значение |
|---|---|
| das Zimmer | комната |
| das Wohnzimmer, das Schlafzimmer, das Kinderzimmer | гостиная, спальня, детская |
| die Küche, das Bad, der Flur, der Balkon | кухня, ванная, коридор, балкон |
| das Sofa, das Bett, der Schrank, das Regal, der Kühlschrank | мебель и техника |
| die Miete | арендная плата |
| hell, dunkel | светлый, тёмный |
| teuer, billig | дорогой, дешёвый |
| ruhig, laut | тихий, шумный |
| gemütlich | уютный |
| ab sofort | сразу, с этого дня |`,
    traps: `- **die Küche** (кухня) и **der Kuchen** (пирог): разные гласные.
- **Род по последней части**: *der Kühlschrank*, *das Schlafzimmer*.
- **die Wohnung ist hell**, без окончания: не ~~helle~~.
- **2-Zimmer-Wohnung** — «двушка»: считаются только комнаты.
- **KM — не километры** в объявлении, а *Kaltmiete*.
- **die Miete** [ˈmiːtə] — аренда, не путать с EN *meet*.
- **billig** может звучать как «дешёвка»: о качестве говорите осторожно.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Прочитайте: *3-Zi-Wohnung, 80 m², Balkon, EBK, WM 1100 €, ab sofort*. Сколько комнат, какая площадь, входит ли в цену коммуналка и когда можно въехать?",
        reference: "Три комнаты (кухня и ванная сверх того), 80 кв. м, есть балкон и встроенная кухня; 1100 € — тёплая аренда, расходы входят; въехать можно сразу.",
        points: ["Zi — только комнаты", "WM — с расходами", "ab sofort"],
      },
      {
        kind: "transform",
        prompt: "Скажите наоборот, через противоположное прилагательное: 1) Die Küche ist hell. 2) Die Wohnung ist teuer. 3) Das Zimmer ist klein. 4) Das Haus ist alt. 5) Die Wohnung ist ruhig.",
        reference: "1) *dunkel*; 2) *billig*; 3) *groß*; 4) *neu*; 5) *laut*.",
        points: ["пары прилагательных", "без окончаний"],
      },
      {
        kind: "produce",
        prompt: "Опишите свою квартиру в 5 фразах: сколько комнат, что есть и чего нет, какая она.",
        reference: "Например: *Meine Wohnung hat zwei Zimmer. Es gibt eine Küche und ein Bad. Es gibt keinen Balkon. Das Wohnzimmer ist groß und hell. Die Wohnung ist gemütlich.*",
        points: ["hat / es gibt + Akkusativ", "keinen Balkon", "прилагательные после sein без окончаний"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Моя квартира новая. Она маленькая, но уютная. В ней есть кухня и балкон. У меня нет холодильника. Аренда не дорогая.»",
        reference: "*Meine Wohnung ist neu. Sie ist klein, aber gemütlich. Es gibt eine Küche und einen Balkon. Ich habe keinen Kühlschrank. Die Miete ist nicht teuer.*",
        points: ["sie для die Wohnung", "einen Balkon, keinen Kühlschrank", "nicht teuer"],
      },
      {
        kind: "speak",
        prompt: "Goethe A1, Sprechen, Teil 2, тема *Wohnen*, карточки *Zimmer? Küche? Miete?* Нажмите «Диктовать»: задайте по вопросу на *Sie* и ответьте о себе.",
        reference: "*Wie viele Zimmer hat Ihre Wohnung? Ist Ihre Küche groß? Ist die Miete teuer? — Meine Wohnung hat zwei Zimmer. Die Küche ist klein. Die Miete ist nicht teuer.*",
        points: ["три вопроса", "Ihre / meine", "прилагательные без окончаний"],
      },
    ],
    cards: [
      {
        slug: "de-a1-46-compounds",
        cardType: "grammar",
        prompt: "Какого рода «Kühlschrank» и почему?",
        shortAnswer: "*der* — род сложного слова берётся от последней части (*der Schrank*).",
        answer: `*das Zimmer → das Schlafzimmer*, *der Schrank → der Kühlschrank*, *die Küche → die Einbauküche*.`,
        say: "der Kühlschrank, das Schlafzimmer",
        tags: ["compounds", "gender"],
      },
      {
        slug: "de-a1-46-zimmer-timber",
        cardType: "etymology",
        prompt: "С каким английским словом родственно «Zimmer»?",
        shortAnswer: "*timber* — строевой лес.",
        answer: `Прагерманское *\\*timbrą* «строение, строевое дерево». В немецком: *t → z* (как *ten — zehn*) и значение «комната».`,
        etymologyBridge: { root: "PGmc *timbrą", en: "timber", phoneticRule: "t → z" },
        say: "das Zimmer",
        tags: ["etymology", "home"],
      },
      {
        slug: "de-a1-46-advert",
        cardType: "grammar",
        prompt: "Что значат «KM», «NK», «WM» в объявлении о квартире?",
        shortAnswer: "*Kaltmiete* — аренда без расходов, *Nebenkosten* — расходы, *Warmmiete* — всё вместе.",
        answer: `*KM + NK = WM*. *EBK* — встроенная кухня, *Zi* — комнаты.`,
        say: "Kaltmiete, Nebenkosten, Warmmiete",
        tags: ["home", "reading"],
      },
      {
        slug: "de-a1-46-kueche-kuchen",
        cardType: "pronunciation",
        prompt: "«die Küche» и «der Kuchen» — что есть что?",
        shortAnswer: "*Küche* [ˈkʏçə] — кухня; *Kuchen* [ˈkuːxən] — пирог.",
        answer: `Умлаут меняет и гласный, и звук *ch*: после *ü* мягкий [ç], после *u* — твёрдый [x].

*Küche* — из поздней латыни *coquīna*; русское «кухня» пришло оттуда же через немецкий и польский.`,
        say: "die Küche, der Kuchen",
        tags: ["pronunciation"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-47
  {
    moduleId: "DE-A1-47",
    goal: "Договориться о встрече: разговорное время, дни недели и месяцы, предлоги am / um / im.",
    body: `## Разговорное время

Модуль 03 дал официальное время (*14 Uhr 30*). В разговоре немцы называют час по-другому — **через следующий час**, как в русском «половина пятого» (= 4:30):

| | |
|---|---|
| 3:00 | **drei** (Uhr) |
| 3:15 | **Viertel nach drei** |
| 3:30 | **halb vier** — буквально «половина четвёртого» |
| 3:45 | **Viertel vor vier** |

*halb vier* = половина **четвёртого**, то есть 3:30 — так же, как в русском «половина четвёртого», а не «половина третьего». В этом немецкий и русский совпадают, а не как EN *half past three*.

*Viertel* — «четверть» (от *vier* «четыре»). *vor* — «до», *nach* — «после».

## Дни недели и месяцы

| Дни | |
|---|---|
| Montag, Dienstag, Mittwoch | понедельник, вторник, среда |
| Donnerstag, Freitag | четверг, пятница |
| Samstag (Sonnabend), Sonntag | субботы, воскресенье |

*Montag* — «день Луны» (Mond + Tag), как и в русском «понедельник» (после недели = воскресенья). *Mittwoch* — буквально «середина недели»: единственный день недели без имени бога или светила.

Месяцы почти как в русском: *Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember* — из того же латинского календаря.

## am, um, im

| Предлог | Когда | Пример |
|---|---|---|
| **am** | день недели, дата | *am Montag, am 3. Mai* |
| **um** | точное время | *um drei Uhr, um halb vier* |
| **im** | месяц | *im Mai, im Winter* |

*am* = *an + dem* (слитно), *im* = *in + dem*: предлог и артикль Dativ слиплись — дальше вы разберёте это подробно, сейчас просто запомните эти три формулы.

## Договориться о встрече

- *Haben Sie am Montag Zeit?* — У вас есть время в понедельник?
- *Wann passt es Ihnen?* — Когда вам удобно?
- *Passt es um drei Uhr?* — Удобно в три?
- *Das passt mir gut. / Das passt mir nicht.*
- *Können wir den Termin verschieben?* — Можем перенести встречу?
- *Bis Montag!* — До понедельника!

## Слова урока

| Слово | Значение |
|---|---|
| Montag … Sonntag | дни недели |
| Januar … Dezember | месяцы |
| halb, Viertel vor / nach | половина, четверть до / после |
| am, um, im | предлоги времени |
| der Termin | встреча, приём (назначенный) |
| passen | подходить (по времени) |
| verschieben | перенести |
| Wann passt es Ihnen? | Когда вам удобно? |
| Bis Montag! | До понедельника! |`,
    traps: `- **halb vier = 3:30**, не 4:30: немецкий считает к следующему часу, как русское «половина четвёртого».
- **am Montag**, но **um drei Uhr**, но **im Mai** — три разных предлога, не один универсальный «в».
- **der Termin** — не «термин» (слово), а назначенная встреча, приём у врача.
- **Mittwoch** — без бога и планеты, просто «середина недели».
- **Samstag / Sonnabend** — то же слово; на юге и западе — *Samstag*, на севере и востоке — *Sonnabend*.
- **passen** требует Dativ лица: *Das passt **mir**.*, не ~~mich~~ — запомните эту фразу целиком, падеж разберёте позже.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Переведите время: *halb fünf, Viertel nach zwei, Viertel vor acht, halb zehn*.",
        reference: "*halb fünf* — 4:30; *Viertel nach zwei* — 2:15; *Viertel vor acht* — 7:45; *halb zehn* — 9:30.",
        points: ["halb — к следующему часу", "vor / nach"],
      },
      {
        kind: "transform",
        prompt: "Вставьте am, um или im: 1) Der Termin ist ___ Montag. 2) Wir kommen ___ drei Uhr. 3) ___ Winter ist es kalt. 4) Ich habe ___ 5. Mai Geburtstag.",
        reference: "1) *am Montag*; 2) *um drei Uhr*; 3) *Im Winter*; 4) *am 5. Mai*.",
        points: ["am — день и дата", "um — точное время", "im — месяц, сезон"],
      },
      {
        kind: "produce",
        prompt: "Договоритесь о встрече в 4 фразах: спросите, когда удобно, предложите день и время, подтвердите.",
        reference: "Например: *Wann passt es Ihnen? Haben Sie am Dienstag Zeit? Passt es um halb vier? — Ja, das passt mir gut.*",
        points: ["Wann passt es Ihnen?", "am + день, um + время", "passt mir"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «У вас есть время в среду? Удобно в половине третьего? Можем перенести на четверг? До среды!»",
        reference: "*Haben Sie am Mittwoch Zeit? Passt es um halb drei? Können wir auf Donnerstag verschieben? Bis Mittwoch!*",
        points: ["am Mittwoch", "halb drei", "verschieben"],
      },
      {
        kind: "speak",
        prompt: "Goethe A1, Sprechen, Teil 3 (просьба и реакция). Нажмите «Диктовать»: предложите встречу коллеге на конкретный день и время, затем перенесите её.",
        reference: "*Haben Sie am Freitag Zeit? Passt es um zwei Uhr? — Das passt mir nicht. Können wir auf Montag verschieben? — Ja, das passt.*",
        points: ["предложение дня и времени", "реакция passt / passt nicht", "перенос на другой день"],
      },
    ],
    cards: [
      {
        slug: "de-a1-47-halb",
        cardType: "grammar",
        prompt: "Сколько времени — «halb vier»?",
        shortAnswer: "3:30 — «половина **четвёртого**», как в русском: считают к следующему часу.",
        answer: `*Viertel nach drei* — 3:15, *halb vier* — 3:30, *Viertel vor vier* — 3:45.

В EN это *half past three* (к прошедшему часу) — противоположная логика.`,
        say: "halb vier, Viertel nach drei, Viertel vor vier",
        tags: ["time"],
      },
      {
        slug: "de-a1-47-am-um-im",
        cardType: "grammar",
        prompt: "Какой предлог: день, время, месяц?",
        shortAnswer: "*am Montag, um drei Uhr, im Mai*.",
        answer: `*am* = *an + dem*, *im* = *in + dem* — предлог слился с артиклем Dativ.`,
        say: "am Montag, um drei Uhr, im Mai",
        tags: ["prepositions", "time"],
      },
      {
        slug: "de-a1-47-montag",
        cardType: "etymology",
        prompt: "Откуда название «Montag»?",
        shortAnswer: "«День Луны» — *Mond + Tag*, как и в русском «понедельник» дни недели называли по-разному, но оба восходят к общей недельной системе.",
        answer: `*Dienstag* — день бога Тиу (германский аналог Марса); *Mittwoch* — просто «середина недели», без бога.

Романские языки сохранили римских богов: франц. *mardi* (Марс), *mercredi* (Меркурий).`,
        etymologyBridge: { root: "Mond + Tag", ru: "понедельник (после недели)" },
        say: "Montag, Dienstag, Mittwoch",
        tags: ["etymology"],
      },
      {
        slug: "de-a1-47-termin",
        cardType: "dialogue",
        prompt: "Как договориться о встрече?",
        shortAnswer: "*Wann passt es Ihnen? Passt es um drei Uhr? Das passt mir gut.*",
        answer: `*der Termin* — назначенная встреча, не «термин».

Отказ: *Das passt mir nicht. Können wir verschieben?*`,
        say: "Wann passt es Ihnen? Das passt mir gut.",
        tags: ["appointments"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-48
  {
    moduleId: "DE-A1-48",
    goal: "Рассказать о своём дне, досуге и погоде: разделяемые глаголы и *gern / lieber / am liebsten*.",
    body: `## Разделяемые глаголы: приставка улетает в конец

У многих немецких глаголов есть приставка, которая в простом предложении **отрывается и становится последним словом**:

| Инфинитив | Значение | Пример |
|---|---|---|
| aufstehen | вставать | *Ich stehe um sieben **auf**.* |
| einkaufen | делать покупки | *Wir kaufen am Samstag **ein**.* |
| anrufen | звонить | *Ich rufe meine Mutter **an**.* |
| fernsehen | смотреть телевизор | *Er sieht abends fern.* |

Спрягается только корень (*steh-e, steh-st, steh-t*), глагол всё равно второй по правилу V2 — просто приставка улетает в самый конец фразы.

EN сохранил ровно ту же картину: *get up, call up, look up* — глагол и частица тоже могут разъезжаться (*I called my mother **up**.*). Приставки *auf-, ein-, an-* всегда ударные и отделяются; приставки без ударения (*ver-, be-*, их разберёте позже) никогда не отделяются.

## Распорядок дня

- *Ich stehe um 7 Uhr auf.*
- *Ich dusche und frühstücke.*
- *Um 9 Uhr fange ich an zu arbeiten.* (*anfangen* — начинать)
- *Am Abend sehe ich fern oder lese ich.*
- *Am Wochenende kaufe ich ein und treffe Freunde.*

## gern, lieber, am liebsten

*gern* (а не глагол!) показывает, что нравится:

- *Ich lese **gern**.* — Я люблю читать (буквально «читаю охотно»).
- *Ich lese **lieber** als ich fernsehe.* — Я предпочитаю читать, а не смотреть ТВ.
- *Am liebsten* koche ich. — Больше всего я люблю готовить.

Это не прилагательное при существительном, а наречие при глаголе: *gern* всегда стоит рядом с глаголом, который характеризует.

## Погода

- *Wie ist das Wetter?* — *Es ist sonnig / regnet / schneit / ist kalt / ist warm.*
- *Im Sommer ist es warm, im Winter kalt.*

*es* здесь — безличное подлежащее, как в русском «идёт дождь»: действия без реального деятеля.

## Слова урока

| Слово | Значение |
|---|---|
| aufstehen, ich stehe … auf | вставать |
| einkaufen, ich kaufe … ein | делать покупки |
| anrufen, ich rufe … an | звонить |
| anfangen, ich fange … an | начинать |
| fernsehen, ich sehe … fern | смотреть телевизор |
| duschen, frühstücken | мыться под душем, завтракать |
| gern, lieber, am liebsten | охотно, предпочтительнее, больше всего |
| das Wetter | погода |
| sonnig, regnen, schneien | солнечно, идти (дождь), идти (снег) |
| kalt, warm | холодно, тепло |
| der Sommer, der Winter | лето, зима |
| das Wochenende | выходные |
| der Freund, die Freundin | друг, подруга |`,
    traps: `- **Приставка в конец**: *Ich stehe auf*, не ~~Ich aufstehe~~.
- **gern — не прилагательное**: *Ich trinke gern Tee*, не ~~Ich bin gern~~.
- **lieber** — сравнительная форма *gern*, не отдельное слово «любимый».
- **es regnet, es schneit** — безличное *es* нельзя убрать.
- **fernsehen** пишется и спрягается как один глагол с отделяемой приставкой *fern-*, хотя по смыслу «видеть далеко».
- **anrufen** — звонить по телефону; «звать» в общем смысле — *rufen* без приставки.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Найдите приставку и переведите: *Ich kaufe am Montag ein. Er ruft seine Schwester an. Wir stehen früh auf. Sie sieht gern fern.*",
        reference: "*einkaufen* — я делаю покупки в понедельник; *anrufen* — он звонит своей сестре; *aufstehen* — мы встаём рано; *fernsehen* — она любит смотреть телевизор.",
        points: ["приставка в конце", "инфинитив — одно слово"],
      },
      {
        kind: "transform",
        prompt: "Поставьте глагол в правильную форму и порядок: 1) ich / aufstehen / um sechs. 2) er / anrufen / seine Mutter. 3) wir / einkaufen / am Samstag. 4) sie (она) / fernsehen / gern.",
        reference: "1) *Ich stehe um sechs auf.* 2) *Er ruft seine Mutter an.* 3) *Wir kaufen am Samstag ein.* 4) *Sie sieht gern fern.*",
        points: ["корень на 2-м месте", "приставка в конце"],
      },
      {
        kind: "produce",
        prompt: "Опишите свой типичный день в 5 фразах, используя минимум два разделяемых глагола.",
        reference: "Например: *Ich stehe um 7 Uhr auf. Ich frühstücke und fange um 9 Uhr an zu arbeiten. Am Abend sehe ich fern. Am Wochenende kaufe ich ein. Ich koche gern.*",
        points: ["разделяемые глаголы с приставкой в конце", "gern для предпочтения"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я встаю в семь. По субботам я делаю покупки и звоню родителям. Вечером я люблю читать, а не смотреть телевизор. Сегодня идёт дождь.»",
        reference: "*Ich stehe um sieben auf. Am Samstag kaufe ich ein und rufe meine Eltern an. Am Abend lese ich lieber, als ich fernsehe. Heute regnet es.*",
        points: ["три разделяемых глагола", "lieber als", "es regnet"],
      },
      {
        kind: "speak",
        prompt: "Goethe A1, Sprechen, Teil 1, тема *Tagesablauf*. Нажмите «Диктовать» и опишите свой день, 5–6 фраз, с погодой сегодня в конце.",
        reference: "*Ich stehe um sieben auf. Ich frühstücke und fahre zur Arbeit. Am Abend sehe ich gern fern. Am Wochenende kaufe ich ein. Heute ist es sonnig.*",
        points: ["разделяемые глаголы", "gern / lieber", "погода в конце"],
      },
    ],
    cards: [
      {
        slug: "de-a1-48-separable",
        cardType: "grammar",
        prompt: "Где стоит приставка у разделяемого глагола?",
        shortAnswer: "В конце простого предложения: *Ich stehe um sieben **auf**.*",
        answer: `Спрягается корень: *ich stehe, du stehst*, приставка (*auf-*) улетает в конец. Инфинитив — одно слово: *aufstehen*.`,
        say: "Ich stehe um sieben auf.",
        tags: ["verbs"],
      },
      {
        slug: "de-a1-48-en-bridge",
        cardType: "en-upgrade",
        prompt: "Какая английская конструкция работает так же, как немецкие разделяемые глаголы?",
        shortAnswer: "Фразовые глаголы: *call up, get up, look up* — частица может отрываться от глагола.",
        answer: "В обеих языках частица-приставка может стоять после дополнения: EN *I called my mother up*, DE *Ich rufe meine Mutter an*. Это не совпадение: английский — тоже германский язык, и у него осталась та же модель «глагол + частица».",
        upgrade: { b2: "I called my mother.", c1: "I called my mother up.", context: "частица up после дополнения — та же логика, что немецкая приставка в конце" },
        say: "I called my mother up.",
        tags: ["false-friends"],
      },
      {
        slug: "de-a1-48-gern",
        cardType: "grammar",
        prompt: "«Я люблю готовить» — как сказать через gern?",
        shortAnswer: "*Ich koche gern.* — буквально «готовлю охотно».",
        answer: `*gern* — наречие при глаголе, не прилагательное. Сравнение: *gern → lieber → am liebsten*.

*Ich koche lieber, als ich putze.* — Я предпочитаю готовить, а не убирать.`,
        say: "Ich koche gern. Am liebsten koche ich.",
        tags: ["adverbs"],
      },
      {
        slug: "de-a1-48-weather",
        cardType: "dialogue",
        prompt: "Как спросить и ответить о погоде?",
        shortAnswer: "*Wie ist das Wetter? — Es regnet. / Es ist sonnig.*",
        answer: `*es* — безличное подлежащее, как в русском «идёт дождь».`,
        say: "Wie ist das Wetter? Es regnet.",
        tags: ["weather"],
      },
    ],
  },
  // ------------------------------------------------------------------ DE-A1-49
  {
    moduleId: "DE-A1-49",
    goal: "Сказать, что вы можете, должны, хотите и вам разрешено: четыре модальных глагола и их особое спряжение.",
    body: `## Модальные глаголы: без окончания в ich и er

У *können, müssen, wollen, dürfen* (и *sollen*, который встретится позже) гласный корня меняется, а в **ich** и **er / sie / es** вообще **нет личного окончания**:

| | können (мочь) | müssen (быть должным) | wollen (хотеть) | dürfen (иметь разрешение) |
|---|---|---|---|---|
| ich | kann | muss | will | darf |
| du | kannst | musst | willst | darfst |
| er, sie, es | kann | muss | will | darf |
| wir | können | müssen | wollen | dürfen |
| ihr | könnt | müsst | wollt | dürft |
| sie / Sie | können | müssen | wollen | dürfen |

*ich kann*, не ~~ich kanne~~ — такой же тип, как в русском «могу» (без окончания на гласную), в отличие от обычных *ich wohne*.

## Второй глагол — инфинитив в конец

Модальный глагол стоит на 2-м месте (V2), а смысловой глагол — **инфинитивом в самом конце**:

- *Ich **kann** gut Deutsch **sprechen**.*
- *Du **musst** das Formular **ausfüllen**.*
- *Wir **wollen** nach Berlin **fahren**.*
- *Hier **darf** man nicht **rauchen**.*

Разделяемые глаголы (модуль 48) в инфинитиве не разделяются: *Ich muss früh aufstehen.*

## Разница между ними

- **können** — способность или возможность: *Ich kann schwimmen.*
- **müssen** — необходимость: *Ich muss arbeiten.*
- **wollen** — желание: *Ich will Deutsch lernen.*
- **dürfen** — разрешение: *Man darf hier parken.*
- Отрицание *müssen* — не «не обязан», а **nicht dürfen** = «нельзя»: *Du darfst hier **nicht** rauchen.* (запрет, не отсутствие обязанности)

*man* — безличное «один, кто-то», как франц. *on*: *Man darf hier nicht rauchen* — «здесь нельзя курить» (кому угодно).

## Слова урока

| Слово | Значение |
|---|---|
| können, ich kann | мочь, уметь |
| müssen, ich muss | быть должным |
| wollen, ich will | хотеть |
| dürfen, ich darf | иметь разрешение |
| man | безличное «кто-то, любой» |
| das Formular, ausfüllen | формуляр, заполнять |
| schwimmen, rauchen, parken | плавать, курить, парковаться |
| die Regel | правило |
| leider | к сожалению |`,
    traps: `- **ich kann, ich muss, ich will, ich darf** — без -e на конце, в отличие от *ich wohne*.
- **Второй глагол — инфинитив в конце**: *Ich muss arbeiten*, не ~~Ich muss zu arbeiten~~ (без *zu* с модальными).
- **nicht müssen ≠ dürfen nicht**: «не обязан» — *nicht müssen*; «нельзя» — *nicht dürfen*.
- **wollen ≠ «хотел бы»**: *wollen* прямое, вежливое «хотел бы» — *möchten* (модуль 42), который спрягается по-другому.
- **man** — не «мужчина» (*der Mann*): разные слова, пишутся почти одинаково.
- **dürfen** звучит похоже на *müssen*, но значит противоположное по формальности — разрешение, а не обязанность.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Переведите: *Ich kann Deutsch sprechen. Du musst das Formular ausfüllen. Wir wollen nach Wien fahren. Hier darf man nicht rauchen.*",
        reference: "Я умею говорить по-немецки. Ты должен заполнить формуляр. Мы хотим поехать в Вену. Здесь нельзя курить.",
        points: ["können — уметь", "müssen — обязанность", "dürfen nicht — запрет"],
      },
      {
        kind: "transform",
        prompt: "Вставьте нужный модальный глагол: 1) Ich ___ (уметь) gut kochen. 2) Du ___ (быть должен) arbeiten. 3) Wir ___ (хотеть) Urlaub machen. 4) Man ___ (нельзя) hier parken.",
        reference: "1) *kann*; 2) *musst*; 3) *wollen*; 4) *darf nicht*.",
        points: ["kann / musst / wollen без лишнего окончания", "darf nicht — запрет"],
      },
      {
        kind: "produce",
        prompt: "Напишите 4 фразы о себе: что вы умеете, что должны, что хотите и что вам нельзя (или можно).",
        reference: "Например: *Ich kann gut kochen. Ich muss morgen arbeiten. Ich will Deutsch lernen. Ich darf heute nicht ausgehen.*",
        points: ["4 разных модальных глагола", "инфинитив в конце"],
      },
      {
        kind: "translate",
        prompt: "Переведите: «Я должен заполнить этот формуляр. Можно здесь курить? — Нет, здесь нельзя курить. Мы хотим поехать на выходных в Берлин.»",
        reference: "*Ich muss dieses Formular ausfüllen. Darf man hier rauchen? — Nein, hier darf man nicht rauchen. Wir wollen am Wochenende nach Berlin fahren.*",
        points: ["muss … ausfüllen", "darf man / darf nicht", "wollen … fahren"],
      },
      {
        kind: "speak",
        prompt: "Goethe A1, Sprechen, Teil 3 (просьба о разрешении). Нажмите «Диктовать»: спросите разрешения на что-то и ответьте отказом с причиной.",
        reference: "*Darf ich hier rauchen? — Nein, das dürfen Sie hier nicht. Hier darf man nicht rauchen.*",
        points: ["darf ich", "отказ через nicht dürfen", "причина"],
      },
    ],
    cards: [
      {
        slug: "de-a1-49-no-ending",
        cardType: "grammar",
        prompt: "Какое окончание у «ich kann, ich muss, ich will, ich darf»?",
        shortAnswer: "Никакого: в ich и er у модальных глаголов нет личного окончания.",
        answer: `*ich kann, er kann* — одна и та же форма. Обычные глаголы: *ich wohne, er wohnt* — разные.

Та же логика в русском «я могу», без окончания на согласную/гласную ряда обычных глаголов.`,
        say: "ich kann, ich muss, ich will, ich darf",
        tags: ["verbs"],
      },
      {
        slug: "de-a1-49-infinitive-end",
        cardType: "grammar",
        prompt: "Где стоит смысловой глагол при модальном?",
        shortAnswer: "В конце, инфинитивом, без *zu*: *Ich muss heute **arbeiten**.*",
        answer: `Модальный глагол — на 2-м месте (V2), смысловой — в самом конце.

Разделяемые глаголы в инфинитиве не разделяются: *Ich muss früh aufstehen.*`,
        say: "Ich muss heute arbeiten. Ich muss früh aufstehen.",
        tags: ["word order"],
      },
      {
        slug: "de-a1-49-nicht-duerfen",
        cardType: "grammar",
        prompt: "«Нельзя» и «не обязан» — разные конструкции?",
        shortAnswer: "Да: «нельзя» — *nicht dürfen*; «не обязан» — *nicht müssen*.",
        answer: `*Du darfst hier nicht rauchen* — запрет. *Du musst nicht kommen* — можешь не приходить, но и не запрещено.`,
        say: "Du darfst hier nicht rauchen. Du musst nicht kommen.",
        tags: ["negation"],
      },
      {
        slug: "de-a1-49-man",
        cardType: "false-friend",
        prompt: "«man» и «der Mann» — одно и то же?",
        shortAnswer: "Нет: *man* — безличное «кто-то, любой» (как франц. *on*), *der Mann* — мужчина.",
        answer: `*Man darf hier nicht parken.* — Здесь нельзя парковаться (кому угодно).

*man* пишется с одним n, *der Mann* — с двумя.`,
        say: "Man darf hier nicht parken.",
        tags: ["false-friends"],
      },
    ],
  },
];
