// The comparative cheatsheet: sound laws, shifts, suffix maps, pronunciation
// traps, false friends. Lessons and cards cite sections by id. Correspondences
// are tendencies that explain inherited words; loanwords skip them.

export const cheatsheet = [
  {
    id: "grimm",
    group: "Germanic: EN ↔ DE",
    title: "Grimm's law (PIE → Proto-Germanic): why EN/DE differ from Latin, Greek and Russian",
    tracks: ["de"],
    body: `| PIE | Germanic | Latin / Greek / RU keep | EN | DE |
|---|---|---|---|---|
| \\*p | f | **p**ater, **p**iscis, **п**ена | **f**ather, **f**ish, **f**oam | **V**ater, **F**isch |
| \\*t | θ (th) | **t**res, **т**ри | **th**ree | **d**rei |
| \\*k | h | **c**entum, **c**ornu | **h**undred, **h**orn | **h**undert, **H**orn |
| \\*d | t | **d**uo, **д**ва | **t**wo | **z**wei |
| \\*g | k | **g**enu, **g**ranum, **з**ерно | **k**nee, **c**orn | **K**nie, **K**orn |
| \\*bʰ | b | **f**rater, **б**рат | **b**rother | **B**ruder |
| \\*dʰ | d | **f**ores, **д**верь | **d**oor | **T**ür |
| \\*gʰ | g | **h**ostis, **г**ость | **g**uest | **G**ast |

Use: a RU or Latin root with p/t/k usually reaches EN/DE with f/th(d)/h.`,
  },
  {
    id: "second-shift",
    group: "Germanic: EN ↔ DE",
    title: "Second (High German) consonant shift: EN keeps the older consonant",
    tracks: ["de"],
    body: `| EN | DE | Position | Examples |
|---|---|---|---|
| p | pf | start, after consonant, doubled | pound → **Pf**und, apple → A**pf**el, copper → Ku**pf**er |
| p | f / ff | after a vowel | ship → Schi**ff**, sleep → schla**f**en, deep → tie**f** |
| t | z [ts] | start, after consonant, doubled | ten → **z**ehn, tongue → **Z**unge, heart → Her**z**, sit → si**tz**en |
| t | ss / ß | after a vowel | water → Wa**ss**er, eat → e**ss**en, street → Stra**ß**e, white → wei**ß** |
| k | ch | after a vowel | make → ma**ch**en, book → Bu**ch**, week → Wo**ch**e |
| d | t | most positions | day → **T**ag, bed → Be**tt**, daughter → **T**ochter |
| th | d | everywhere | thing → **D**ing, three → **d**rei, thank → **d**anken |
| v / f (medial) | b | between vowels | have → ha**b**en, give → ge**b**en, over → ü**b**er |
| y / -ay | g | from older g | day → Ta**g**, way → We**g**, yesterday → **g**estern |
| gh (silent) | ch | after a vowel | night → Na**ch**t, light → Li**ch**t, right → re**ch**t |

Vowels: EN *ea / ee* often ↔ DE *ie / ei*: deep → tief, three → drei, sea → See.
EN *ou / ow* ↔ DE *au*: house → Haus, mouse → Maus, brown → braun.`,
  },
  {
    id: "ablaut",
    group: "Germanic: EN ↔ DE",
    title: "Ablaut (vowel gradation) in strong verbs",
    tracks: ["de"],
    body: `The same PIE mechanism gives EN and DE the same vowel patterns. Learn the class,
not the verb.

| Class | Pattern (DE) | DE | EN |
|---|---|---|---|
| 1 | ei – i/ie – i/ie | schreiben – schrieb – geschrieben | write – wrote – written |
| 2 | ie – o – o | fliegen – flog – geflogen | fly – flew – flown |
| 3a | i – a – u | singen – sang – gesungen, trinken – trank – getrunken | sing – sang – sung, drink – drank – drunk |
| 3b | e – a – o | helfen – half – geholfen | help (now weak) |
| 4 | e – a – o | sprechen – sprach – gesprochen, nehmen – nahm – genommen | speak – spoke – spoken |
| 5 | e – a – e | geben – gab – gegeben, sehen – sah – gesehen | give – gave – given |
| 6 | a – u – a | fahren – fuhr – gefahren, tragen – trug – getragen | (shake – shook – shaken) |
| 7 | a/au/ei – ie – a/au/ei | fallen – fiel – gefallen, laufen – lief – gelaufen | fall – fell – fallen |`,
  },
  {
    id: "prefixes",
    group: "Germanic: EN ↔ DE",
    title: "Prefixes ↔ EN phrasal verbs",
    tracks: ["de"],
    body: `| DE separable | EN | DE inseparable | Meaning shift |
|---|---|---|---|
| **auf**stehen | get **up** | **ver**stehen | under*stand* (not "stand") |
| **aus**gehen | go **out** | **ent**gehen | escape, miss |
| **an**kommen | come **on** → arrive | **be**kommen | get (≠ become!) |
| **mit**bringen | bring **along** | **ver**bringen | spend (time) |
| **ab**schalten | switch **off** | **zer**brechen | break to pieces |

Inseparable prefixes (be-, ge-, er-, ver-, zer-, ent-, emp-, miss-) are unstressed
and take no *ge-* in the participle: *verstanden*, not \\*geverstanden.`,
  },
  {
    id: "cases",
    group: "Germanic: EN ↔ DE",
    title: "RU as a case bridge",
    tracks: ["de"],
    body: `| DE | RU | Question | Typical trigger |
|---|---|---|---|
| Nominativ | именительный | wer? was? | subject |
| Akkusativ | винительный | wen? was? wohin? | direct object, motion *into* (in die Stadt — в город) |
| Dativ | дательный (+ предложный for place) | wem? wo? | indirect object, location (in der Stadt — в городе) |
| Genitiv | родительный | wessen? | possession, wegen / trotz / während |

RU final devoicing (*хлеб* [хлеп]) works the same way in DE (*Hund* [hʊnt]).`,
  },
  {
    id: "latin-to-french",
    group: "Romance: Latin → ES / PT → FR",
    title: "Sound changes that make FR look \"compressed\"",
    tracks: ["fr", "es", "pt"],
    body: `| Change | Latin | ES / PT | FR | EN (borrowed from FR) |
|---|---|---|---|---|
| ca- → cha- | **ca**ntare, **ca**sa, **ca**ballus | cantar, casa, caballo / cavalo | **cha**nter, **ch**ez, **che**val | chant, chivalry |
| ga- → ja- | **ga**mba, **ga**udium | gamba (it.) | **ja**mbe, **jo**ie | joy |
| intervocalic consonant drops | vi**t**a, ma**t**urus, se**c**urus | vida, maduro, seguro | vie, mûr, sûr | — |
| s + consonant → é- / ^ | **sc**hola, **st**ella, **sp**ongia | escuela, estrella, esponja | **é**cole, **é**toile, **é**ponge | school, star, sponge |
| s before consonant → ^ | fe**s**ta, ho**s**pitale, fore**s**tis | fiesta / festa, hospital | f**ê**te, h**ô**tel, for**ê**t | feast, hostel, forest |
| ct → it | no**ct**e, la**ct**e, fa**ct**um | noche / noite, leche / leite, hecho / feito | nu**it**, la**it**, fa**it** | — |
| pl-, cl-, fl- kept | **pl**enus, **cl**avis, **fl**amma | lleno / cheio, llave / chave | **pl**ein, **cl**é, **fl**amme | plenty, flame |
| stressed a → e | m**a**re, n**a**sus | mar, nariz | m**e**r, n**e**z | — |
| final unstressed vowels drop | portu, muru | puerto / porto, muro | port, mur | — |`,
  },
  {
    id: "suffix-map",
    group: "Romance: Latin → ES / PT → FR",
    title: "Suffix map (learn once, unlock hundreds of words)",
    tracks: ["fr", "es", "pt"],
    body: `| ES | PT | FR | EN | Example |
|---|---|---|---|---|
| -ción | -ção | -tion | -tion | nación / nação / nation |
| -dad | -dade | -té | -ty | ciudad / cidade / cité; libertad / liberdade / liberté |
| -oso | -oso | -eux / -euse | -ous | famoso / fameux / famous |
| -mente | -mente | -ment | -ly | rápidamente / rapidement / rapidly |
| -ista | -ista | -iste | -ist | turista / touriste / tourist |
| -ble | -vel | -ble | -ble | posible / possível / possible |
| -ario | -ário | -aire | -ary | necesario / nécessaire / necessary |
| -ía | -ia | -ie | -y | geografía / géographie / geography |
| -ico | -ico | -ique | -ic(al) | público / public / public |
| -miento | -mento | -ment | -ment | movimiento / mouvement / movement |
| -tor | -tor | -teur | -tor | actor / acteur / actor |
| -ar (verb) | -ar | -er | — | cantar / chanter |`,
  },
  {
    id: "es-pt-grammar",
    group: "Romance: Latin → ES / PT → FR",
    title: "Grammar bridges from ES / PT",
    tracks: ["fr"],
    body: `- Gender of nouns mostly matches ES/PT, with known flips (*la mer* vs *el mar*, *le lait* vs *la leche*).
- **être** covers both *ser* and *estar*. **avoir** = *haber/tener* for possession and as an auxiliary.
- Passé composé uses *avoir* like ES *he cantado* but serves as the main past tense (like PT pretérito perfeito simples in meaning).
- Imparfait ↔ ES/PT imperfecto, same split with the perfective past.
- Futur simple: infinitive + forms of *avoir* (*chanter-ai*), like ES *cantar-é* (< *cantare habeo*).
- **y** (< *ibi*) and **en** (< *inde*) survive in FR, not in modern ES/PT (cf. Catalan *hi / en*, Old Spanish *y*).
- Partitive *du / de la / des* has no ES/PT equivalent: *je bois du café* = *bebo café*.`,
  },
  {
    id: "doublets",
    group: "Romance: Latin → ES / PT → FR",
    title: "Learned vs popular doublets",
    tracks: ["fr"],
    body: `Popular words went through sound changes; later scholars re-borrowed the Latin
form. Both coexist: *hôtel / hôpital* (hospitale), *chose / cause* (causa),
*frêle / fragile* (fragilis), *loyal / légal* (legalis), *sevrer / séparer* (separare).
EN usually borrowed the learned one.`,
  },
  {
    id: "es-pt-bridge",
    group: "Romance: ES ↔ PT",
    title: "Where Spanish and Portuguese pull apart",
    tracks: ["es", "pt"],
    body: `Learning both at once is mostly free vocabulary, with a handful of traps where
they diverge:

| Point | ES | PT | Note |
|---|---|---|---|
| "you" (informal) | tú | tu (PT-PT) / você (PT-BR, takes 3rd person verbs) | BR almost never uses *tu* in speech |
| "you all" | vosotros (Spain) / ustedes (LatAm) | vocês | this course's ES is LatAm, so *vosotros* is passive knowledge only |
| nasal vowels | none | ã, õ, nasal diphthongs (não, pão) | the single biggest pronunciation gap |
| personal infinitive | none | infinitive takes person endings: *para nós fazermos* | has no ES equivalent at all |
| future subjunctive | rare, literary | alive in conditionals: *se eu puder, eu vou* | ES uses present subjunctive here: *si puedo* |
| "to be" | ser / estar, clean split | ser / estar, same split, more estar-tolerant | mostly transfers |
| continuous tense | estar + gerundio | estar + gerúndio (BR) / a + infinitive (PT-PT) | BR matches ES; PT-PT doesn't |
| diminutive | -ito/-ita | -inho/-inha, used constantly, even on adjectives | PT uses it far more, including to soften tone |
| direct object pronoun placement | before the verb (lo veo) | after, hyphenated, in BR often skipped (vejo ele, informal) | formal PT keeps ES-like placement |

Lexicon overlaps enough that passive reading transfers almost immediately; the
traps above are what actually causes mistakes in speech.`,
  },
  {
    id: "sounds-fr",
    group: "Pronunciation traps for Russian speakers",
    title: "Pronunciation traps: French",
    tracks: ["fr"],
    body: `- Nasal vowels [ɑ̃ ɔ̃ ɛ̃]: no [n] after them (*bon* is not "бон").
- [y] (*tu*) vs [u] (*tout*): round the lips for [u], say [i] behind them for [y].
- Uvular [ʁ], not a rolled [r].
- Stress falls on the last syllable of the rhythmic group, not the word.
- No palatalization: *dire* is not "дирэ" with a soft [дʲ].
- [e] *été* vs [ɛ] *père*: closed vs open; RU has only one "э".
- Silent final consonants, except liaison contexts (*les‿amis*) and CaReFuL (c, r, f, l often pronounced).`,
  },
  {
    id: "sounds-de",
    group: "Pronunciation traps for Russian speakers",
    title: "Pronunciation traps: German",
    tracks: ["de"],
    body: `- Long vs short vowels change meaning: *Staat / Stadt*, *Miete / Mitte*.
- ü [y], ö [ø]: round the lips over [i] / [e].
- ich-Laut [ç] (soft, like RU *хи* in *хитрый*) vs ach-Laut [x] (like RU *х*).
- Glottal stop before vowel-initial words and morphemes: *be|achten*.
- Vocalized r: *Lehrer* ends in [ɐ], not [эр].
- *h* is a breath [h], not RU [х].
- Final devoicing already feels natural; don't add it inside compounds too early.`,
  },
  {
    id: "sounds-en",
    group: "Pronunciation traps for Russian speakers",
    title: "Pronunciation traps: English",
    tracks: ["en"],
    body: `- [θ / ð] are not [s / z] or [f / v].
- [w] vs [v]: *west / vest*.
- Short vs long: *ship / sheep*, *full / fool*.
- [æ] in *bad, man*: open, not RU "э".
- No final devoicing: *bed / bet*, *dog / dock* differ by vowel length too.
- Aspirated p / t / k at the start of stressed syllables.
- Weak forms: *to, for, can, and* → [tə, fə, kən, ən] in connected speech.
- Articles and plural/3rd-person *-s* are dropped most often under pressure: rehearse them.`,
  },
  {
    id: "sounds-es",
    group: "Pronunciation traps for Russian speakers",
    title: "Pronunciation traps: Spanish",
    tracks: ["es"],
    body: `- Tapped [r] (*pero*) vs trilled [r] (*perro*): the trill is a real contrast, not emphasis.
- [β ð ɣ] between vowels (*lobo, nada, lago*): soft, not RU [б д г]; don't fully stop the airflow.
- [x] (*j*, soft *g*): like RU *х*, not [h] and not [дж].
- No vowel reduction: unstressed vowels stay full and short, unlike RU and unlike EN schwa.
- [ɲ] (*ñ*) is one sound, not RU [нь] + [й].
- Stress is phonemic and often unmarked: *papa* (potato, LatAm) vs *papá* (dad) differ only in stress.
- LatAm *seseo*: *c/z* before e/i and *s* are all [s] — no [θ] as in Spain.`,
  },
  {
    id: "sounds-pt",
    group: "Pronunciation traps for Russian speakers",
    title: "Pronunciation traps: Brazilian Portuguese",
    tracks: ["pt"],
    body: `- Nasal vowels and diphthongs (*não, mãe, põe*): airflow through the nose, no RU equivalent at all — the single biggest gap.
- Unstressed final *-e*, *-o* reduce to [i], [u]: *de* → [dʲi], *gato* → [ˈgatu].
- *lh* [ʎ] vs *nh* [ɲ]: *filho* ≠ *filho* said with RU [л] + [й].
- *r* varies by position: tapped between vowels, a guttural [h]-like sound at the start of a word or before a consonant (*carro, rua*) — not the Spanish trill.
- *s/z* at a syllable's end often becomes [ʃ]/[ʒ] in Rio-style speech: *mas* → [maʃ].
- *d/t* before *i* palatalize: *dia* → [ˈdʲia], *tia* → [ˈtʲia] — don't say them as plain RU [д]/[т].
- Open vs closed vowels change meaning: *avó* (grandmother) vs *avô* (grandfather).`,
  },
  {
    id: "false-friends-es-pt",
    group: "False friends (starter list)",
    title: "False friends: ES ↔ PT",
    tracks: ["es", "pt"],
    body: `| ES | PT | Trap |
|---|---|---|
| embarazada (pregnant) | embaraçada (embarrassed) | the classic one; never use the ES word's look-alike for "embarrassed" |
| exquisito (exquisite, delicious) | esquisito (weird, odd) | opposite register |
| borracho (drunk) | borracha (eraser; rubber) | unrelated meanings, same root sound |
| vaso (drinking glass) | vaso (vase, flowerpot; also "vessel" as in blood vessel) | a glass in PT is *copo* |
| rato (a little while, as in *un rato*) | rato (mouse, the rodent) | PT *um rato* is an animal, not a moment |
| cena (dinner) | cena (scene, as in a movie) | dinner in PT is *jantar* |
| sitio (place; also "farm" in Spain) | sítio (place, website) | close, but PT also uses it for "website" |
| taza (cup) | taça (trophy; a stemmed glass) | a everyday cup in PT is *xícara* |
| apellido (surname) | apelido (nickname) | PT surname is *sobrenome* |
| largo (long) | largo (wide) | same word, opposite dimension |`,
  },
  {
    id: "false-friends-fr",
    group: "False friends (starter list)",
    title: "False friends: FR ↔ EN / ES / PT",
    tracks: ["fr"],
    body: `| FR | Looks like | Actually means |
|---|---|---|
| actuellement | actually | currently |
| éventuellement | eventually | possibly |
| librairie | library | bookshop (library = bibliothèque) |
| sensible | sensible | sensitive (sensible = raisonnable) |
| attendre | attend | wait (attend = assister à) |
| demander | demand | ask (demand = exiger) |
| rester | rest | stay (rest = se reposer) |
| location | location | rental |
| embarrassé | embarrassed / ES embarazada | awkward, cluttered (never "pregnant") |
| constipé | ES constipado | constipated (ES = having a cold) |
| large | large | wide (large = grand) |
| entrée | entrée (US main course) | starter |
| crayon | crayon | pencil |
| ES/PT *salir / sair* | — | FR *sortir*; FR *salir* = to dirty |
| ES *exprimir* | FR *exprimer* | FR = to express; ES = to squeeze |`,
  },
  {
    id: "false-friends-de",
    group: "False friends (starter list)",
    title: "False friends: DE ↔ EN / RU",
    tracks: ["de"],
    body: `| DE | Looks like | Actually means |
|---|---|---|
| bekommen | become | get, receive (become = werden) |
| Gift | gift | poison (gift = Geschenk) |
| also | also | so, therefore (also = auch) |
| eventuell | eventually | possibly (eventually = schließlich) |
| aktuell | actual | current (actual = tatsächlich) |
| sensibel | sensible | sensitive |
| Chef | chef | boss |
| Handy | handy | mobile phone |
| fast | fast | almost (fast = schnell) |
| bald | bald | soon |
| still | still | quiet, silent (still = noch) |
| wer | where | who (where = wo) |
| will | will | want(s) (will = werden) |
| Rente | rent | pension (rent = Miete) |
| Termin | term | appointment |
| RU *фамилия* ↔ Familie | — | family (surname = Nachname) |
| RU *шрифт* ↔ Schrift | — | writing, script (also font) |
| RU *бутерброд* ↔ Butterbrot | — | bread with butter only |`,
  },
];
