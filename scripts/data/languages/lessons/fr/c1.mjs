// FR C1 lessons (DALF C1), in syllabus order. Format and rules: CLAUDE.md,
// "Writing a lesson". Explanations and examples are in French throughout,
// per lessons/fr.mjs's header comment (B2 onward).

export const c1 = [
  // ------------------------------------------------------------------ FR-C1-33
  {
    moduleId: "FR-C1-33",
    videos: [
      { id: "juT_f3lggF0", title: "L'ACADEMIE Francais avec Pierre", channel: "Français avec Pierre" },
      { id: "2bLUu3YY0sw", title: "L'Académie se Mobilise contre le Coronavirus ! 😘✊", channel: "Français avec Pierre" },
      { id: "VX7P-HKMfus", title: "French IMPERSONAL VERBS // French conjugation Course // Lesson 18", channel: "The perfect French with Dylane" },
    ],
    goal: "Écrire dans un registre académique impersonnel: nominalisation, constructions impersonnelles, mise en relief.",
    body: `## La syntaxe académique

Le français académique privilégie un style **impersonnel et nominal** par rapport à l'oral: *On observe une augmentation → Une augmentation est observée / On note une hausse.* Le sujet humain (je, nous) s'efface derrière le phénomène étudié.

## Constructions impersonnelles fréquentes

**il convient de, il importe de, il s'avère que**: *Il convient de noter que cette méthode présente des limites.* Ces formules remplacent «je pense qu'il faut noter...» par une distance académique.

## Mise en relief académique

**C'est... qui/que** peut structurer une affirmation forte dans un texte académique: *C'est précisément cette variable qui explique l'écart observé.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| il convient de, il importe de | il convient de, il importe de |
| il s'avère que | il s'avère que |`,
    traps: `- **le style académique évite je/nous au profit de constructions impersonnelles** — ce n'est pas une règle absolue mais une forte préférence stylistique.
- **il s'avère que introduit un résultat souvent inattendu ou significatif**, pas n'importe quelle constatation neutre.
- **la nominalisation (déjà vue au B2) devient systématique au niveau académique C1**, pas occasionnelle.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le registre: «Je pense que cette méthode a des limites» vs «Il convient de noter que cette méthode présente des limites.»",
        reference: "Personnel/oral vs académique/impersonnel.",
        points: ["distinction entre registre personnel et académique"],
      },
      {
        kind: "transform",
        prompt: "Rendez impersonnel: «Je note une augmentation significative des cas.»",
        reference: "*On observe une augmentation significative des cas.* (ou: *Une augmentation significative des cas est observée.*)",
        points: ["transformation vers le registre impersonnel"],
      },
      {
        kind: "produce",
        prompt: "Écrivez deux phrases académiques utilisant il convient de et il s'avère que.",
        reference: "Par exemple: *Il convient de distinguer ces deux phénomènes. Il s'avère que les résultats contredisent l'hypothèse initiale.*",
        points: ["usage correct du registre académique"],
      },
      {
        kind: "translate",
        prompt: "Traduisez en registre académique: «Il faut noter que cette théorie a des limites importantes.»",
        reference: "*Il convient de noter que cette théorie présente des limites importantes.*",
        points: ["il convient de noter"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et présentez un résultat de recherche en registre académique impersonnel.",
        reference: "Par exemple: *Il s'avère que les données confirment l'hypothèse de départ.*",
        points: ["usage correct du registre académique à l'oral"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-33-impersonal-style",
        cardType: "grammar",
        prompt: "Quelle préférence stylistique caractérise le registre académique français?",
        shortAnswer: "Un style impersonnel et nominal, qui efface le sujet humain derrière le phénomène étudié.",
        answer: "On observe une augmentation plutôt que je note une augmentation.",
        say: "On observe une augmentation significative.",
        tags: ["c1-academic-syntax"],
      },
      {
        slug: "fr-c1-33-il-convient-de",
        cardType: "grammar",
        prompt: "Que signifie il convient de + infinitif dans un texte académique?",
        shortAnswer: "«Il est approprié de» — introduit une remarque méthodologique ou analytique à distance.",
        answer: "Remplace «je pense qu'il faut» par une formule impersonnelle et académique.",
        say: "Il convient de noter que cette méthode présente des limites.",
        tags: ["c1-academic-syntax"],
      },
      {
        slug: "fr-c1-33-il-savere-que",
        cardType: "grammar",
        prompt: "Quand utiliser il s'avère que?",
        shortAnswer: "Pour introduire un résultat souvent inattendu ou significatif, pas une constatation neutre quelconque.",
        answer: "Porte une nuance de révélation ou de surprise analytique.",
        say: "Il s'avère que les résultats contredisent l'hypothèse initiale.",
        tags: ["c1-academic-syntax"],
      },
      {
        slug: "fr-c1-33-mise-en-relief",
        cardType: "grammar",
        prompt: "Comment structurer une affirmation forte dans un texte académique avec la mise en relief?",
        shortAnswer: "*C'est... qui/que*: *C'est précisément cette variable qui explique l'écart observé.*",
        answer: "Donne du poids à l'élément mis en avant dans l'argumentation.",
        say: "C'est précisément cette variable qui explique l'écart.",
        tags: ["c1-academic-syntax"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-121
  {
    moduleId: "FR-C1-121",
    videos: [
      { id: "qE6ruGR8jjY", title: "LIEU, ENDROIT, PLACE ou COIN ? | Les différences - Vocabulaire français", channel: "Français avec Pierre" },
      { id: "AfJYxwFzxNY", title: "7 ways to use the verb PASSER in French | Expand your French vocabulary", channel: "The perfect French with Dylane" },
      { id: "AqF1NyyYytU", title: "Where To Place French Adverbs // French Grammar Course // Lesson 43 🇫🇷", channel: "The perfect French with Dylane" },
    ],
    goal: "Lire et écrire le style nominal de la presse et des rapports.",
    body: `## Du verbe au nom et retour

La presse et les rapports officiels compactent l'information en transformant systématiquement les verbes en noms: *les prix augmentent → la hausse des prix*, *on met en place une réforme → la mise en place d'une réforme*.

## Décoder un titre nominal

*«Hausse des prix: le gouvernement annonce de nouvelles mesures.»* → en phrase verbale: «Les prix augmentent; le gouvernement annonce de nouvelles mesures.»

## Encoder: passer du verbal au nominal pour un style de rapport

*Le gouvernement va mettre en place une réforme* → *la mise en place d'une réforme par le gouvernement*. Cette transformation permet des phrases plus denses, typiques des rapports et comptes-rendus officiels.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la hausse, la baisse | the rise, the fall |
| la mise en place, la mise en œuvre | the setting up, the implementation |`,
    traps: `- **le style nominal compacte l'information mais peut rendre un titre ambigu** sans contexte — toujours vérifier le sens en cas de doute.
- **la mise en place et la mise en œuvre ne sont pas strictement synonymes**: mise en place (installation initiale) vs mise en œuvre (exécution continue).
- **décoder un titre nominal demande de reconstruire le sujet et le verbe implicites**, pas seulement de traduire mot à mot.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Décodez le titre nominal: «Hausse des prix: le gouvernement annonce de nouvelles mesures.»",
        reference: "Les prix augmentent; le gouvernement annonce de nouvelles mesures.",
        points: ["décodage correct d'un titre nominal en phrase verbale"],
      },
      {
        kind: "transform",
        prompt: "Transformez en style nominal: «Le gouvernement va mettre en place une réforme.»",
        reference: "*La mise en place d'une réforme par le gouvernement.*",
        points: ["nominalisation correcte pour un style de rapport"],
      },
      {
        kind: "produce",
        prompt: "Écrivez un titre de style nominal à partir de cette information: «Le chômage a baissé de deux pour cent.»",
        reference: "*Baisse du chômage de deux pour cent.*",
        points: ["création d'un titre nominal cohérent"],
      },
      {
        kind: "translate",
        prompt: "Traduisez en style nominal: «La mise en œuvre de cette politique a pris plusieurs mois.»",
        reference: "*La mise en œuvre de cette politique a pris plusieurs mois.*",
        points: ["la mise en œuvre"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et décodez oralement un titre nominal de votre choix.",
        reference: "Par exemple: *«Mise en place d'une réforme» signifie que le gouvernement met en place une réforme.*",
        points: ["décodage clair et correct d'un titre nominal"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-121-nominal-style",
        cardType: "grammar",
        prompt: "Comment la presse compacte-t-elle l'information dans ses titres?",
        shortAnswer: "En transformant systématiquement les verbes en noms: les prix augmentent → la hausse des prix.",
        answer: "Cette transformation crée des titres plus denses et compacts.",
        say: "La hausse des prix, la mise en place d'une réforme.",
        tags: ["c1-nominal-style"],
      },
      {
        slug: "fr-c1-121-mise-en-place-vs-oeuvre",
        cardType: "grammar",
        prompt: "Quelle est la différence entre mise en place et mise en œuvre?",
        shortAnswer: "mise en place (installation initiale) vs mise en œuvre (exécution continue d'une politique).",
        answer: "Deux nuances distinctes malgré leur ressemblance de forme.",
        say: "La mise en place d'une réforme, la mise en œuvre d'une politique.",
        tags: ["c1-nominal-style"],
      },
      {
        slug: "fr-c1-121-decoding-headlines",
        cardType: "grammar",
        prompt: "Comment décoder un titre nominal ambigu?",
        shortAnswer: "Reconstruire le sujet et le verbe implicites à partir du contexte, pas seulement traduire mot à mot.",
        answer: "Sans cette reconstruction, le sens exact peut rester flou.",
        say: "Hausse des prix: les prix augmentent.",
        tags: ["c1-nominal-style"],
      },
      {
        slug: "fr-c1-121-reverse-nominalization",
        cardType: "grammar",
        prompt: "Comment passer du style verbal au style nominal pour un rapport?",
        shortAnswer: "Transformer le verbe en nom et restructurer la phrase: *mettre en place → la mise en place de.*",
        answer: "Technique essentielle pour écrire dans un registre de rapport officiel.",
        say: "La mise en place d'une réforme par le gouvernement.",
        tags: ["c1-nominal-style"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-120
  {
    moduleId: "FR-C1-120",
    videos: [
      { id: "BaggJAGt8lw", title: "30 Expressions Indispensables avec le verbe METTRE 🤩", channel: "Français avec Pierre" },
      { id: "5wwnPdAO6V0", title: "METTRE (TO PUT) Past, Present & Future (French verbs conjugated by Learn French With Alexa)", channel: "Learn French With Alexa" },
      { id: "IZugiOgPP4o", title: "BATTRE - METTRE // Conjugation of verbs ending in TTRE // French conjugation course // Lesson 13", channel: "The perfect French with Dylane" },
    ],
    goal: "Décrire ce que fait un texte ou une étude avec des verbes académiques précis.",
    body: `## Verbes académiques pour décrire un texte

| Verbe | Sens |
|---|---|
| **mettre en évidence** | révéler clairement, démontrer |
| **souligner** | insister sur un point important |
| **nuancer** | apporter une précision qui tempère une affirmation |
| **remettre en cause** | contester, mettre en doute |
| **s'inscrire dans** | faire partie d'un courant, d'une tradition plus large |

*Cette étude met en évidence un lien entre les deux variables.* *L'auteur nuance son propos en reconnaissant des exceptions.* *Ce travail s'inscrit dans la tradition structuraliste.*

## Choisir le bon verbe selon l'intention

**souligner** (insister, renforcer) est différent de **nuancer** (tempérer, complexifier) — l'un renforce, l'autre relativise.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| mettre en évidence, souligner | to highlight, to emphasize |
| nuancer, remettre en cause | to qualify, to call into question |`,
    traps: `- **souligner et nuancer ont des fonctions opposées**: l'un renforce une affirmation, l'autre la tempère — ne pas les confondre.
- **remettre en cause est plus fort que nuancer**: contestation vs simple tempérance.
- **s'inscrire dans décrit une filiation intellectuelle**, pas une simple localisation temporelle.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le verbe approprié: l'auteur insiste sur un point vs l'auteur tempère une affirmation.",
        reference: "souligner, nuancer.",
        points: ["distinction entre souligner et nuancer"],
      },
      {
        kind: "transform",
        prompt: "Décrivez ce texte avec remettre en cause: «L'étude conteste la théorie dominante.»",
        reference: "*L'étude remet en cause la théorie dominante.*",
        points: ["usage correct de remettre en cause"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une phrase décrivant un texte avec s'inscrire dans.",
        reference: "Par exemple: *Ce travail s'inscrit dans la tradition de la sociologie critique.*",
        points: ["usage correct de s'inscrire dans"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Cette étude met en évidence un lien important entre les deux phénomènes.»",
        reference: "*Cette étude met en évidence un lien important entre les deux phénomènes.*",
        points: ["mettre en évidence"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et décrivez un texte en utilisant nuancer.",
        reference: "Par exemple: *L'auteur nuance son propos en reconnaissant des cas particuliers.*",
        points: ["usage correct de nuancer à l'oral"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-120-souligner-vs-nuancer",
        cardType: "grammar",
        prompt: "Quelle est l'opposition entre souligner et nuancer?",
        shortAnswer: "souligner renforce une affirmation; nuancer la tempère ou la complexifie.",
        answer: "Deux fonctions opposées dans la description académique d'un texte.",
        say: "L'auteur souligne... L'auteur nuance...",
        tags: ["c1-academic-verbs"],
      },
      {
        slug: "fr-c1-120-remettre-en-cause",
        cardType: "grammar",
        prompt: "Que signifie remettre en cause, et en quoi diffère-t-il de nuancer?",
        shortAnswer: "«Contester, mettre en doute» — plus fort que nuancer, qui tempère sans forcément contester.",
        answer: "remettre en cause implique un désaccord plus net avec l'affirmation initiale.",
        say: "L'étude remet en cause la théorie dominante.",
        tags: ["c1-academic-verbs"],
      },
      {
        slug: "fr-c1-120-sinscrire-dans",
        cardType: "grammar",
        prompt: "Que signifie s'inscrire dans un contexte académique?",
        shortAnswer: "Faire partie d'un courant ou d'une tradition intellectuelle plus large, pas simplement une date.",
        answer: "Décrit une filiation intellectuelle, utile pour situer un travail dans son champ.",
        say: "Ce travail s'inscrit dans la tradition structuraliste.",
        tags: ["c1-academic-verbs"],
      },
      {
        slug: "fr-c1-120-mettre-en-evidence",
        cardType: "grammar",
        prompt: "Que signifie mettre en évidence dans un contexte académique?",
        shortAnswer: "Révéler clairement, démontrer un lien ou un résultat.",
        answer: "Fréquent pour introduire le résultat principal d'une étude.",
        say: "Cette étude met en évidence un lien entre les deux variables.",
        tags: ["c1-academic-verbs"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-115
  {
    moduleId: "FR-C1-115",
    videos: [
      { id: "CpRgC8zjGlY", title: "PASSÉ COMPOSÉ vs IMPARFAIT in the same sentence // French conjugation course // Lesson 29", channel: "The perfect French with Dylane" },
      { id: "ijX_dsuwdCc", title: "Grammaire française : L'imparfait vs le passé composé", channel: "Français Facile - Easy French" },
      { id: "dUNDg2ImeeI", title: "Mastering the 15 Most Used French Irregular Verbs in Imperfect Tense (Imparfait)", channel: "Learn French with Lexie" },
    ],
    goal: "Lire des textes littéraires et historiques au passé simple et reconnaître l'imparfait du subjonctif.",
    body: `## Le passé simple: le temps du récit littéraire

Jamais utilisé à l'oral courant, le passé simple structure le récit littéraire et historique: *Il naquit en 1850 et mourut en 1920.* (naître → naquit, mourir → mourut) C'est un temps à **reconnaître à la lecture**, pas à produire activement.

## Le passé antérieur: l'antériorité au passé simple

Comme le plus-que-parfait pour le passé composé, le passé antérieur marque l'antériorité par rapport au passé simple: *Quand il eut fini son discours, l'assemblée applaudit.* (avoir au passé simple + participe)

## Reconnaître l'imparfait du subjonctif

Temps littéraire rare, reconnaissable par son radical proche du passé simple + terminaisons -sse, -sses, -ât/ît/ût, -ssions, -ssiez, -ssent: *Il fallait qu'il vînt.* («Il fallait qu'il vienne» en français moderne.)

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| il naquit, il mourut | il est né, il est mort (passé simple) |
| il eut fini, il vînt | il avait fini (passé antérieur), qu'il vienne (imparfait du subjonctif) |`,
    traps: `- **le passé simple et l'imparfait du subjonctif ne se produisent plus à l'oral courant** — il s'agit de compétences de reconnaissance en lecture, pas de production active.
- **le passé antérieur suit la même logique que le plus-que-parfait**, mais avec le passé simple comme temps de référence.
- **certaines formes du passé simple sont très irrégulières** (naquit, mourut, vint) et doivent être reconnues par cœur.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le temps: *Il naquit en 1850. Quand il eut fini son discours, l'assemblée applaudit.*",
        reference: "passé simple (naquit), passé antérieur (eut fini) + passé simple (applaudit).",
        points: ["reconnaissance des temps littéraires"],
      },
      {
        kind: "transform",
        prompt: "Transformez en français moderne (non littéraire): *Il fallait qu'il vînt.*",
        reference: "*Il fallait qu'il vienne.*",
        points: ["transformation de l'imparfait du subjonctif vers le subjonctif présent moderne"],
      },
      {
        kind: "produce",
        prompt: "Identifiez le sens de cette phrase littéraire sans la produire vous-même: «Napoléon naquit en Corse et mourut à Sainte-Hélène.»",
        reference: "Napoléon est né en Corse et est mort à Sainte-Hélène.",
        points: ["compréhension correcte d'une phrase au passé simple"],
      },
      {
        kind: "translate",
        prompt: "Traduisez en identifiant le temps: «Quand il eut terminé son travail, il se reposa.»",
        reference: "Passé antérieur (eut terminé) + passé simple (se reposa) — «Il s'est reposé après avoir terminé son travail.»",
        points: ["identification correcte des temps littéraires"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez pourquoi le passé simple n'est pas utilisé à l'oral.",
        reference: "Par exemple: *Le passé simple est réservé à l'écrit littéraire et historique, jamais utilisé dans la conversation courante.*",
        points: ["explication claire de l'usage du passé simple"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-115-passe-simple",
        cardType: "grammar",
        prompt: "Où le passé simple est-il utilisé, et faut-il le produire activement?",
        shortAnswer: "Dans le récit littéraire et historique écrit; compétence de reconnaissance, pas de production à l'oral.",
        answer: "Il naquit, il mourut — jamais utilisés dans la conversation courante.",
        say: "Il naquit en 1850 et mourut en 1920.",
        tags: ["c1-literary-tenses"],
      },
      {
        slug: "fr-c1-115-passe-anterieur",
        cardType: "grammar",
        prompt: "Que marque le passé antérieur, et comment se forme-t-il?",
        shortAnswer: "L'antériorité par rapport au passé simple; avoir/être au passé simple + participe: *il eut fini.*",
        answer: "Équivalent du plus-que-parfait, mais avec le passé simple comme temps de référence.",
        say: "Quand il eut fini son discours, l'assemblée applaudit.",
        tags: ["c1-literary-tenses"],
      },
      {
        slug: "fr-c1-115-imparfait-subjonctif",
        cardType: "grammar",
        prompt: "Comment reconnaître l'imparfait du subjonctif?",
        shortAnswer: "Radical proche du passé simple + terminaisons -sse, -sses, -ât/ît/ût, -ssions, -ssiez, -ssent.",
        answer: "Un temps littéraire rare, à reconnaître mais plus utilisé dans le français moderne parlé.",
        say: "Il fallait qu'il vînt.",
        tags: ["c1-literary-tenses"],
      },
      {
        slug: "fr-c1-115-irregular-forms",
        cardType: "grammar",
        prompt: "Les formes du passé simple sont-elles toujours régulières?",
        shortAnswer: "Non — certaines sont très irrégulières (naquit, mourut, vint) et doivent être reconnues par cœur.",
        answer: "La reconnaissance à la lecture reste l'objectif, pas la mémorisation productive de toutes les formes.",
        say: "Il naquit, il mourut, il vint.",
        tags: ["c1-literary-tenses"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-116
  {
    moduleId: "FR-C1-116",
    videos: [
      { id: "LwfZhJXqvLw", title: "Peut-on vraiment vivre sans plastique ? - 5 minutes de français", channel: "Français avec Pierre" },
      { id: "NEzgQuSa_qI", title: "Differences between PEUT-ÊTRE and PEUT ÊTRE in French  | Become fluent in French", channel: "The perfect French with Dylane" },
      { id: "5CzHoeytgUI", title: "How to Use ÊTRE EN TRAIN DE in French? | French Rule Explained in 4 Minutes", channel: "The perfect French with Dylane" },
    ],
    goal: "Utiliser l'inversion et la mise en relief comme le font les écrivains formels.",
    body: `## Inversion après aussi, peut-être, sans doute en début de phrase

Quand ces adverbes ouvrent la phrase, l'inversion du sujet et du verbe est fréquente dans un style formel/littéraire: *Aussi décida-t-il de partir.* («C'est pourquoi il décida de partir» — aussi ici = «c'est pourquoi», pas «également».) *Peut-être viendra-t-il demain.*

## Aussi: deux sens selon la position

**aussi** en milieu/fin de phrase = «également»; **aussi** en début de phrase (avec inversion) = «c'est pourquoi» (sens causal, registre soutenu).

## L'inversion stylistique dans la littérature

Les écrivains utilisent l'inversion pour varier le rythme de la phrase ou mettre en relief un élément: *Rarement avait-on vu une telle foule.* (plutôt que «On avait rarement vu...»)

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| aussi décida-t-il, peut-être viendra-t-il | c'est pourquoi il décida, peut-être viendra-t-il |
| rarement avait-on vu | rarement on avait vu (inversion stylistique) |`,
    traps: `- **aussi en début de phrase avec inversion signifie «c'est pourquoi»**, pas «également» — un piège de sens fréquent.
- **l'inversion après peut-être/sans doute en début de phrase est un marqueur de registre soutenu**, pas une erreur grammaticale si absente à l'oral.
- **l'inversion stylistique vise un effet rythmique ou emphatique**, elle n'est jamais obligatoire grammaticalement.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sens de aussi: «Il était fatigué; aussi décida-t-il de rentrer.» vs «Il aime le sport. Il aime aussi la musique.»",
        reference: "c'est pourquoi (causal, début de phrase, inversion); également (milieu de phrase).",
        points: ["distinction entre les deux sens de aussi"],
      },
      {
        kind: "transform",
        prompt: "Transformez avec inversion stylistique: «Peut-être il viendra demain.»",
        reference: "*Peut-être viendra-t-il demain.*",
        points: ["inversion correcte après peut-être"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une phrase avec aussi en début de phrase, sens causal, avec inversion.",
        reference: "Par exemple: *Il n'avait pas d'argent; aussi dut-il renoncer à ce voyage.*",
        points: ["usage correct de aussi causal avec inversion"],
      },
      {
        kind: "translate",
        prompt: "Traduisez en registre soutenu avec inversion: «Peut-être le gouvernement prendra-t-il de nouvelles mesures.»",
        reference: "*Peut-être le gouvernement prendra-t-il de nouvelles mesures.*",
        points: ["inversion après peut-être en registre soutenu"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et utilisez aussi au sens causal avec inversion.",
        reference: "Par exemple: *Il était en retard; aussi décida-t-il de prendre un taxi.*",
        points: ["usage correct de l'inversion stylistique"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-116-aussi-two-meanings",
        cardType: "false-friend",
        prompt: "Quels sont les deux sens de aussi selon sa position?",
        shortAnswer: "Milieu/fin de phrase: «également». Début de phrase avec inversion: «c'est pourquoi» (causal).",
        answer: "Un piège de sens fréquent pour les apprenants qui ne connaissent que le sens «également».",
        say: "Il était fatigué; aussi décida-t-il de rentrer.",
        tags: ["c1-inversion", "false-friend"],
      },
      {
        slug: "fr-c1-116-peut-etre-inversion",
        cardType: "grammar",
        prompt: "Quelle construction suit peut-être en début de phrase en registre soutenu?",
        shortAnswer: "L'inversion sujet-verbe: *Peut-être viendra-t-il demain.*",
        answer: "Marqueur de registre soutenu, non obligatoire à l'oral courant.",
        say: "Peut-être viendra-t-il demain.",
        tags: ["c1-inversion"],
      },
      {
        slug: "fr-c1-116-stylistic-inversion",
        cardType: "grammar",
        prompt: "Pourquoi les écrivains utilisent-ils l'inversion stylistique?",
        shortAnswer: "Pour varier le rythme de la phrase ou mettre en relief un élément.",
        answer: "Jamais obligatoire grammaticalement, c'est un choix stylistique.",
        say: "Rarement avait-on vu une telle foule.",
        tags: ["c1-inversion"],
      },
      {
        slug: "fr-c1-116-register-marker",
        cardType: "grammar",
        prompt: "L'inversion après ces adverbes est-elle obligatoire à l'oral courant?",
        shortAnswer: "Non — c'est un marqueur de registre soutenu, absent du français oral courant sans être une erreur.",
        answer: "Reconnaître cette inversion à la lecture est plus important que la produire systématiquement.",
        say: "Peut-être le gouvernement prendra-t-il de nouvelles mesures.",
        tags: ["c1-inversion"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-117
  {
    moduleId: "FR-C1-117",
    videos: [
      { id: "xROOAwT6JEA", title: "Read French With Me: A1, B1 and C1 level | Beginner to Advanced", channel: "Learn French With Alexa" },
      { id: "0D0YP9E-gLA", title: "CERTAINS, QUELQUES ou DES ? 🤔 Comment les utiliser correctement.", channel: "Français avec Pierre" },
      { id: "6gwhRZ21KRs", title: "Grammaire Française: Bien que, Malgré et Malgré que 📚", channel: "Français avec Pierre" },
    ],
    goal: "Concéder un point de plusieurs façons tout en maintenant sa position.",
    body: `## Si... que, quelque... que, tout... que + subjonctif

Ces constructions marquent une concession forte, souvent avec inversion de l'adjectif: *Si intelligent qu'il soit, il ne peut pas tout savoir.* *Quelque difficile que soit la tâche, nous la mènerons à bien.* *Tout fatigué qu'il était, il a continué.* (tout... que peut parfois prendre l'indicatif, nuance de registre)

## Avoir beau + infinitif

**avoir beau** + infinitif exprime une concession avec un sens de «en vain»: *Il a beau essayer, il n'y arrive pas.* («Peu importe combien il essaie, il n'y arrive pas.»)

## Quand bien même + conditionnel (révision et renforcement)

*Quand bien même il pleuvrait, nous sortirions.* Déjà vu au B2, confirmé ici comme registre très soutenu pour la concession extrême.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| si... que, quelque... que | si... que ce soit, quelque... que ce soit |
| avoir beau | avoir beau (en vain) |`,
    traps: `- **avoir beau + infinitif n'a pas besoin de subjonctif** — structure fixe avec infinitif, différente des autres concessions de cette leçon.
- **si... que et quelque... que exigent le subjonctif**, avec inversion de l'adjectif en tête de construction.
- **tout... que peut prendre l'indicatif ou le subjonctif** selon le degré de certitude — nuance subtile, moins fixe que les autres.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la construction: *Si intelligent qu'il soit... Il a beau essayer...*",
        reference: "si... que + subjonctif (concession), avoir beau + infinitif (en vain).",
        points: ["distinction entre les constructions de concession"],
      },
      {
        kind: "transform",
        prompt: "Transformez avec avoir beau: «Il essaie, mais il n'y arrive pas.»",
        reference: "*Il a beau essayer, il n'y arrive pas.*",
        points: ["avoir beau + infinitif"],
      },
      {
        kind: "produce",
        prompt: "Écrivez deux concessions fortes: une avec si... que, une avec quelque... que.",
        reference: "Par exemple: *Si difficile que soit ce projet, nous le réussirons. Quelque compétent qu'il soit, il a besoin d'aide parfois.*",
        points: ["usage correct des deux constructions"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il a beau travailler dur, il n'obtient pas de promotion. Si riche qu'il soit, il n'est pas heureux.»",
        reference: "*Il a beau travailler dur, il n'obtient pas de promotion. Si riche qu'il soit, il n'est pas heureux.*",
        points: ["avoir beau", "si... que + subjonctif"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et exprimez une concession forte avec avoir beau.",
        reference: "Par exemple: *J'ai beau essayer de comprendre, cette théorie reste obscure pour moi.*",
        points: ["usage correct de la concession"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-117-si-que",
        cardType: "grammar",
        prompt: "Comment fonctionne la construction si... que pour exprimer une concession forte?",
        shortAnswer: "Adjectif inversé + si... que + subjonctif: *Si intelligent qu'il soit, il ne peut pas tout savoir.*",
        answer: "Une des constructions de concession les plus fortes du registre soutenu.",
        say: "Si intelligent qu'il soit, il ne peut pas tout savoir.",
        tags: ["c1-concession"],
      },
      {
        slug: "fr-c1-117-avoir-beau",
        cardType: "grammar",
        prompt: "Que signifie avoir beau + infinitif?",
        shortAnswer: "«En vain» — exprime une concession où l'effort ne mène pas au résultat attendu.",
        answer: "Structure fixe avec infinitif, pas de subjonctif contrairement aux autres constructions de cette leçon.",
        say: "Il a beau essayer, il n'y arrive pas.",
        tags: ["c1-concession"],
      },
      {
        slug: "fr-c1-117-quelque-que",
        cardType: "grammar",
        prompt: "Comment fonctionne quelque... que pour une concession?",
        shortAnswer: "quelque + adjectif + que + subjonctif: *Quelque difficile que soit la tâche, nous la mènerons à bien.*",
        answer: "Variante stylistique de si... que, même mode (subjonctif).",
        say: "Quelque difficile que soit la tâche, nous réussirons.",
        tags: ["c1-concession"],
      },
      {
        slug: "fr-c1-117-tout-que",
        cardType: "grammar",
        prompt: "tout... que exige-t-il toujours le subjonctif?",
        shortAnswer: "Non — il peut prendre l'indicatif ou le subjonctif selon le degré de certitude, une nuance plus souple que les autres.",
        answer: "Moins fixe que si... que ou quelque... que dans son choix de mode.",
        say: "Tout fatigué qu'il était/soit, il a continué.",
        tags: ["c1-concession"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-118
  {
    moduleId: "FR-C1-118",
    videos: [
      { id: "Nn6q9AK47NI", title: "QUE L'ON ou QU'ON ? | NE Explétif et L, S, T Euphoniques", channel: "Français avec Pierre" },
      { id: "-o3x1uqn24s", title: "BEAUCOUP, TRÈS, TROP en Français", channel: "Français avec Pierre" },
      { id: "siP_SMsn4Qc", title: "The NE EXPLÉTIF Finally Explained | French Grammar Lesson", channel: "The perfect French with Dylane" },
    ],
    goal: "Reconnaître et utiliser les marqueurs fins du français formel: le ne explétif et les degrés de certitude.",
    body: `## Le ne explétif

Après certains verbes/conjonctions exprimant la crainte, le doute ou l'évitement, un **ne** peut apparaître sans valeur négative réelle, en registre soutenu: *Je crains qu'il ne soit trop tard.* (= je crains qu'il soit trop tard, sans ne). *Avant qu'il ne parte, dis-lui au revoir.*

## Quand le ne explétif apparaît

Après **avant que**, **de peur que**, **craindre que**, **éviter que** — jamais après une négation réelle avec pas (cela créerait une double négation ambiguë).

## Degrés fins de certitude

Le français formel distingue des nuances précises: **il est certain que** (certitude totale) > **il est probable que** (forte probabilité) > **il est possible que** (possibilité) > **il n'est pas impossible que** (possibilité faible, souvent au subjonctif).

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| je crains qu'il ne soit, avant qu'il ne parte | ne explétif après crainte/avant que |
| il n'est pas impossible que | il n'est pas impossible que |`,
    traps: `- **le ne explétif n'a pas de valeur négative** — ne pas le traduire comme une négation dans ces contextes précis.
- **le ne explétif n'apparaît jamais avec pas** — ce serait une double négation, structure différente et incorrecte ici.
- **il n'est pas impossible que reste une formule de probabilité faible**, pas une double négation annulant simplement «impossible».`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le ne explétif (sans valeur négative): *Je crains qu'il ne soit trop tard. Avant qu'il ne parte, dis-lui au revoir.*",
        reference: "Les deux ne sont explétifs, sans valeur négative réelle.",
        points: ["reconnaissance du ne explétif"],
      },
      {
        kind: "transform",
        prompt: "Réécrivez sans le ne explétif, même sens: «Je crains qu'il ne soit trop tard.»",
        reference: "*Je crains qu'il soit trop tard.* (même sens, moins formel)",
        points: ["compréhension que le ne explétif est optionnel stylistiquement"],
      },
      {
        kind: "produce",
        prompt: "Ordonnez du plus certain au moins certain: il est possible que, il est certain que, il est probable que.",
        reference: "il est certain que > il est probable que > il est possible que.",
        points: ["classement correct des degrés de certitude"],
      },
      {
        kind: "translate",
        prompt: "Traduisez en registre formel: «J'ai peur qu'il soit trop tard. Il n'est pas impossible qu'il vienne.»",
        reference: "*Je crains qu'il ne soit trop tard. Il n'est pas impossible qu'il vienne.*",
        points: ["ne explétif", "il n'est pas impossible que"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et exprimez une crainte en utilisant le ne explétif.",
        reference: "Par exemple: *Je crains qu'il ne soit déjà trop tard pour réserver.*",
        points: ["usage correct du ne explétif à l'oral formel"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-118-ne-expletif",
        cardType: "grammar",
        prompt: "Qu'est-ce que le ne explétif, et quand apparaît-il?",
        shortAnswer: "Un ne sans valeur négative, après avant que, de peur que, craindre que, éviter que, en registre soutenu.",
        answer: "Je crains qu'il ne soit trop tard = je crains qu'il soit trop tard.",
        say: "Je crains qu'il ne soit trop tard.",
        tags: ["c1-ne-expletif"],
      },
      {
        slug: "fr-c1-118-ne-expletif-no-pas",
        cardType: "grammar",
        prompt: "Le ne explétif peut-il apparaître avec pas?",
        shortAnswer: "Non — cela créerait une double négation ambiguë, différente de la structure du ne explétif.",
        answer: "Le ne explétif est toujours seul, sans pas, pour conserver son absence de valeur négative.",
        say: "Avant qu'il ne parte, dis-lui au revoir.",
        tags: ["c1-ne-expletif"],
      },
      {
        slug: "fr-c1-118-certainty-degrees",
        cardType: "grammar",
        prompt: "Quels sont les degrés de certitude du plus fort au plus faible?",
        shortAnswer: "il est certain que > il est probable que > il est possible que > il n'est pas impossible que.",
        answer: "Ces nuances permettent une expression précise du degré de confiance dans une affirmation.",
        say: "Il est certain que, il est probable que, il est possible que.",
        tags: ["c1-ne-expletif"],
      },
      {
        slug: "fr-c1-118-il-nest-pas-impossible",
        cardType: "grammar",
        prompt: "Que signifie il n'est pas impossible que?",
        shortAnswer: "Une possibilité faible, pas une simple annulation du mot «impossible».",
        answer: "Formule de prudence pour évoquer une possibilité sans s'engager davantage.",
        say: "Il n'est pas impossible qu'il vienne.",
        tags: ["c1-ne-expletif"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-34
  {
    moduleId: "FR-C1-34",
    videos: [
      { id: "1H5Iv1HdBug", title: "15 French Expressions & Idioms About MONEY | French Expressions Course | Lesson 10", channel: "The perfect French with Dylane" },
      { id: "5haUOt49Cxs", title: "20 French Expressions & Idioms Including Body Parts | French Expressions Course | Lesson 16", channel: "The perfect French with Dylane" },
      { id: "5gxd07fg0L0", title: "5 French expression easy to learn (Lesson in French)", channel: "Comme une Française" },
    ],
    goal: "Reconnaître et utiliser la variation idiomatique et stylistique, et les doublets savants/populaires.",
    body: `## Doublets savants vs populaires: deux mots, une même racine latine

Certains mots latins ont donné **deux** mots français: un **populaire** (évolution orale normale, avec érosion phonétique) et un **savant** (emprunté plus tard directement du latin, forme proche de l'original): *hôtel* (populaire, du latin *hospitale*) / *hôpital* (savant, emprunt plus tardif, même origine). *frêle* (populaire) / *fragile* (savant) — tous deux du latin *fragilis*.

## Pourquoi ces doublets existent

Le mot populaire a subi l'évolution phonétique normale du latin au français (plusieurs siècles); le mot savant a été réintroduit plus tard par les clercs/lettrés directement depuis le latin écrit, sans cette érosion.

## Expressions imagées et registres

Le français riche en expressions imagées (idiomes) nécessite de connaître le registre associé: *casser sa pipe* (familier, «mourir»), *décéder* (soutenu, «mourir»), *clamser* (très familier/argotique).

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| hôtel/hôpital, frêle/fragile | doublets populaire/savant |
| casser sa pipe, décéder | mourir (familier/soutenu) |`,
    traps: `- **le mot savant n'est pas «plus correct» que le populaire** — ce sont deux évolutions différentes, souvent avec des sens légèrement différenciés aujourd'hui.
- **les doublets ont souvent divergé de sens** au fil du temps, pas seulement de forme — vérifier le sens actuel de chaque mot.
- **le registre d'une expression imagée doit correspondre au contexte** — utiliser casser sa pipe dans un contexte formel serait déplacé.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le doublet populaire et le doublet savant: hôtel/hôpital, frêle/fragile.",
        reference: "hôtel (populaire), hôpital (savant); frêle (populaire), fragile (savant).",
        points: ["reconnaissance des doublets savants/populaires"],
      },
      {
        kind: "transform",
        prompt: "Choisissez le registre approprié pour «mourir» dans un contexte formel vs familier.",
        reference: "décéder (formel), casser sa pipe (familier).",
        points: ["choix correct du registre selon le contexte"],
      },
      {
        kind: "produce",
        prompt: "Trouvez un autre exemple de doublet savant/populaire (ou utilisez un exemple connu) et expliquez son origine.",
        reference: "Par exemple: *chaire (populaire, siège d'autorité) / cathèdre (savant, rare) — tous deux du latin cathedra.*",
        points: ["compréhension du phénomène de doublets"],
      },
      {
        kind: "translate",
        prompt: "Traduisez en registre soutenu: «Il est mort l'année dernière.»",
        reference: "*Il est décédé l'année dernière.*",
        points: ["décéder en registre soutenu"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez la différence entre hôtel et hôpital du point de vue étymologique.",
        reference: "Par exemple: *Hôtel et hôpital viennent tous deux du latin hospitale, mais ont évolué différemment: l'un par évolution orale populaire, l'autre par emprunt savant.*",
        points: ["explication claire de l'origine des doublets"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-34-doublets",
        cardType: "etymology",
        prompt: "Qu'est-ce qu'un doublet savant/populaire?",
        shortAnswer: "Deux mots français issus d'une même racine latine: le populaire (évolution orale) et le savant (emprunt direct plus tardif).",
        answer: "hôtel/hôpital, frêle/fragile — tous deux issus du latin hospitale et fragilis respectivement.",
        say: "Hôtel et hôpital viennent du même mot latin: hospitale.",
        tags: ["c1-idioms", "etymology"],
      },
      {
        slug: "fr-c1-34-why-doublets",
        cardType: "etymology",
        prompt: "Pourquoi ces doublets existent-ils?",
        shortAnswer: "Le mot populaire a subi l'évolution phonétique normale; le savant a été réemprunté plus tard directement du latin écrit.",
        answer: "Deux chemins différents depuis la même source latine.",
        say: "Frêle (évolution populaire) et fragile (emprunt savant).",
        tags: ["c1-idioms", "etymology"],
      },
      {
        slug: "fr-c1-34-register-idioms",
        cardType: "grammar",
        prompt: "Pourquoi faut-il connaître le registre d'une expression imagée avant de l'utiliser?",
        shortAnswer: "Pour éviter un décalage de ton — casser sa pipe est familier, décéder est soutenu, pour le même sens «mourir».",
        answer: "Le choix du mot/expression signale le registre du discours tout entier.",
        say: "Casser sa pipe (familier), décéder (soutenu).",
        tags: ["c1-idioms"],
      },
      {
        slug: "fr-c1-34-sense-divergence",
        cardType: "false-friend",
        prompt: "Les doublets ont-ils toujours le même sens aujourd'hui?",
        shortAnswer: "Pas forcément — leur sens a souvent divergé avec le temps, pas seulement leur forme.",
        answer: "Toujours vérifier le sens actuel de chaque mot plutôt que supposer une parfaite synonymie.",
        say: "Hôtel (lieu d'hébergement) et hôpital (établissement de soins) ont des sens bien distincts aujourd'hui.",
        tags: ["c1-idioms", "false-friend"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-138
  {
    moduleId: "FR-C1-138",
    videos: [
      { id: "6sXrBG4DerY", title: "Le Verbe TENIR en Français", channel: "Français avec Pierre" },
      { id: "MvQwAqXEQ3g", title: "“Tu me manques” ou “Je te manque” ? Le verbe “manquer” en français", channel: "Français avec Pierre" },
      { id: "R0HkCr69YP0", title: "French Verbs With Different Prepositions (and meanings) // French Grammar Course // Lesson 22 🇫🇷", channel: "The perfect French with Dylane" },
    ],
    goal: "Utiliser les verbes avec leur préposition correcte et des collocations naturelles au niveau C1.",
    body: `## Verbes dont le sens change selon la préposition

**tenir à** (être attaché à, vouloir absolument): *Je tiens à cette tradition.* vs **tenir de** (ressembler à, hériter de): *Il tient de son père.* **manquer à** (faire défaut à quelqu'un, être regretté): *Tu me manques.* vs **manquer de** (ne pas avoir assez de): *Il manque de patience.*

## Collocations fréquentes au C1

Certains mots s'associent presque exclusivement avec certains verbes/adjectifs: **jouer un rôle** (pas «faire un rôle»), **prendre conscience** (pas «avoir conscience» dans ce sens précis), **tirer des conclusions** (pas «faire des conclusions»).

## Pourquoi ces nuances comptent au C1

Au niveau C1, la précision des prépositions et des collocations distingue un locuteur avancé d'un locuteur natif — ces erreurs restent souvent la marque d'un niveau non natif même après de longues années d'étude.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| tenir à, tenir de | être attaché à; ressembler à |
| manquer à, manquer de | faire défaut à; ne pas avoir assez de |`,
    traps: `- **tenir à et tenir de ont des sens complètement différents** malgré la ressemblance de forme — vérifier systématiquement la préposition.
- **manquer à (quelqu'un regrette) et manquer de (insuffisance) sont des structures grammaticalement différentes**, pas de simples variantes.
- **les collocations ne se déduisent pas logiquement d'une langue à l'autre** — il faut les mémoriser comme des unités.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sens: *Je tiens à cette tradition. Il tient de son père.*",
        reference: "être attaché à (tenir à), ressembler à (tenir de).",
        points: ["distinction entre tenir à et tenir de"],
      },
      {
        kind: "transform",
        prompt: "Choisissez la bonne préposition: «Il manque (à/de) patience. Tu me manques (à/de).»",
        reference: "*Il manque de patience. Tu me manques.* (structure différente: tu + me manques, pas «je manque à toi»)",
        points: ["usage correct des deux constructions avec manquer"],
      },
      {
        kind: "produce",
        prompt: "Écrivez deux phrases avec des collocations fréquentes: jouer un rôle et tirer des conclusions.",
        reference: "Par exemple: *Ce facteur joue un rôle important. Nous pouvons tirer des conclusions claires de cette étude.*",
        points: ["usage correct des collocations"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Tu me manques beaucoup. Il manque de confiance en lui.»",
        reference: "*Tu me manques beaucoup. Il manque de confiance en lui.*",
        points: ["tu me manques", "manquer de confiance"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et utilisez tenir à dans une phrase sur une valeur importante pour vous.",
        reference: "Par exemple: *Je tiens beaucoup à l'honnêteté dans mes relations.*",
        points: ["usage correct de tenir à"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-138-tenir-a-de",
        cardType: "grammar",
        prompt: "Quelle est la différence entre tenir à et tenir de?",
        shortAnswer: "tenir à (être attaché à, vouloir absolument) vs tenir de (ressembler à, hériter de).",
        answer: "Deux sens complètement différents malgré la ressemblance de forme du verbe.",
        say: "Je tiens à cette tradition. Il tient de son père.",
        tags: ["c1-collocations"],
      },
      {
        slug: "fr-c1-138-manquer-a-de",
        cardType: "grammar",
        prompt: "Quelle est la différence entre manquer à et manquer de?",
        shortAnswer: "manquer à (faire défaut à quelqu'un, être regretté) vs manquer de (ne pas avoir assez de).",
        answer: "Tu me manques utilise une structure inversée par rapport à l'anglais «I miss you».",
        say: "Tu me manques. Il manque de patience.",
        tags: ["c1-collocations"],
      },
      {
        slug: "fr-c1-138-collocations",
        cardType: "grammar",
        prompt: "Que sont les collocations, et pourquoi faut-il les mémoriser comme des unités?",
        shortAnswer: "Des associations fixes de mots (jouer un rôle, tirer des conclusions) qui ne se déduisent pas logiquement.",
        answer: "Une traduction littérale d'une autre langue produirait souvent une collocation incorrecte.",
        say: "Jouer un rôle, tirer des conclusions, prendre conscience.",
        tags: ["c1-collocations"],
      },
      {
        slug: "fr-c1-138-marker-of-level",
        cardType: "grammar",
        prompt: "Pourquoi les erreurs de préposition/collocation persistent-elles souvent même à un niveau avancé?",
        shortAnswer: "Elles ne se déduisent pas de la logique grammaticale générale et nécessitent une mémorisation spécifique.",
        answer: "Au niveau C1, cette précision distingue un locuteur très avancé d'un locuteur natif.",
        say: "Tenir à, tenir de, manquer à, manquer de — à mémoriser précisément.",
        tags: ["c1-collocations"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-139
  {
    moduleId: "FR-C1-139",
    videos: [
      { id: "2aH7xiDPBRo", title: "MORE Faux Amis: ‘False Friends’ in French Vocabulary", channel: "Comme une Française" },
      { id: "2IY4C-5psgw", title: "25 False Friends Between French and English", channel: "The perfect French with Dylane" },
      { id: "cLpzVtIl-qU", title: "Les articles partitifs et les prépositions DE et D' . Apprendre le français. FLE", channel: "La prof Elisabeth" },
    ],
    goal: "Repérer et corriger les erreurs typiques des russophones qui persistent au niveau C1.",
    body: `## Les articles: le piège persistant pour les russophones

Le russe n'a pas d'articles, ce qui rend leur usage français difficile à automatiser même à un niveau avancé: oublier l'article devant un nom abstrait (*La patience est une vertu*, pas *Patience est une vertu*), ou choisir entre défini/indéfini selon si le nom est générique ou spécifique.

## Les prépositions: calques du russe

Certaines prépositions sont calquées à tort sur le russe: *penser à* (pas *penser sur*, calque de «думать о»), *dépendre de* (pas *dépendre sur*, calque possible de l'anglais via le russe).

## L'aspect à travers les temps français

Le russe marque l'aspect par le verbe lui-même (perfectif/imperfectif); le français le marque par le choix du temps (imparfait = aspect imperfectif, passé composé = aspect perfectif) — un russophone doit reconstruire cette distinction via le temps, pas le verbe.

## Faux amis tardifs

Certains faux amis ne sont remarqués qu'à un niveau avancé: *actuellement* (= «en ce moment», pas «en fait» malgré la ressemblance avec «actually»), *résumer* (= «faire un résumé», pas «reprendre» comme en russe «резюмировать» pourrait suggérer dans certains contextes).

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| penser à, dépendre de | to think about, to depend on |
| actuellement | currently (pas «en fait») |`,
    traps: `- **l'absence d'article en russe rend l'omission de l'article français une erreur systématique et difficile à corriger** — un effort conscient reste nécessaire même au C1.
- **l'aspect russe (perfectif/imperfectif) ne correspond pas directement à un temps français unique** — c'est le choix du temps qui porte cette distinction en français.
- **actuellement est un faux ami classique et persistant** — ne signifie jamais «en fait» malgré la ressemblance avec l'anglais «actually».`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez l'erreur typique: «Patience est une vertu importante» (erreur d'article fréquente chez les russophones).",
        reference: "Il manque l'article défini: *La patience est une vertu importante.*",
        points: ["reconnaissance de l'erreur d'article typique"],
      },
      {
        kind: "transform",
        prompt: "Corrigez le calque: «Je pense sur ce problème depuis des jours.»",
        reference: "*Je pense à ce problème depuis des jours.*",
        points: ["correction du calque de préposition"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une phrase utilisant correctement actuellement (sens «en ce moment»).",
        reference: "Par exemple: *Je travaille actuellement sur un nouveau projet.*",
        points: ["usage correct de actuellement"],
      },
      {
        kind: "translate",
        prompt: "Traduisez en évitant les calques: «Je dépends de cette décision. Actuellement, je suis en vacances.»",
        reference: "*Je dépends de cette décision. Actuellement, je suis en vacances.*",
        points: ["dépendre de", "actuellement"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et utilisez correctement un article devant un nom abstrait.",
        reference: "Par exemple: *La liberté est une valeur fondamentale dans notre société.*",
        points: ["usage correct de l'article devant un nom abstrait"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-139-articles-russian",
        cardType: "false-friend",
        prompt: "Pourquoi les articles restent-ils difficiles pour les russophones même au C1?",
        shortAnswer: "Le russe n'a pas d'articles, ce qui rend leur usage français difficile à automatiser pleinement.",
        answer: "Un effort conscient reste nécessaire, surtout devant les noms abstraits.",
        say: "La patience est une vertu importante.",
        tags: ["c1-russian-errors", "false-friend"],
      },
      {
        slug: "fr-c1-139-penser-a-calque",
        cardType: "false-friend",
        prompt: "Pourquoi dit-on penser à et non penser sur?",
        shortAnswer: "penser sur serait un calque incorrect du russe думать о — la préposition française correcte est à.",
        answer: "Vérifier systématiquement la préposition plutôt que de calquer sur sa langue maternelle.",
        say: "Je pense à ce problème depuis des jours.",
        tags: ["c1-russian-errors", "false-friend"],
      },
      {
        slug: "fr-c1-139-aspect-through-tense",
        cardType: "grammar",
        prompt: "Comment le français exprime-t-il l'aspect que le russe marque par le verbe?",
        shortAnswer: "Par le choix du temps: imparfait (imperfectif) vs passé composé (perfectif).",
        answer: "Une reconstruction nécessaire pour un russophone habitué à marquer l'aspect dans le verbe lui-même.",
        say: "Il lisait (imperfectif) vs il a lu (perfectif).",
        tags: ["c1-russian-errors"],
      },
      {
        slug: "fr-c1-139-actuellement",
        cardType: "false-friend",
        prompt: "Que signifie actuellement, et quel est le piège fréquent?",
        shortAnswer: "«En ce moment» — jamais «en fait» malgré la ressemblance avec l'anglais actually.",
        answer: "Un faux ami classique souvent remarqué seulement à un niveau avancé.",
        say: "Je travaille actuellement sur un nouveau projet.",
        tags: ["c1-russian-errors", "false-friend"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-119
  {
    moduleId: "FR-C1-119",
    videos: [
      { id: "_FxXYvzRAeg", title: "Bien Meaning in French: What Most English-Speakers Get Wrong", channel: "Comme une Française" },
      { id: "-wT5tI0CiPg", title: "20 French Regular verbs vs Reflexive verbs with different meanings | Never mix them up again", channel: "The perfect French with Dylane" },
      { id: "A7luB53o3wY", title: "Clichés in French Journalism: Reading Between the Lines", channel: "Comme une Française" },
    ],
    goal: "Saisir ce qu'un texte journalistique implique, son ironie et sa position.",
    body: `## Connotation vs dénotation

La **dénotation** est le sens littéral d'un mot; la **connotation** est le sens affectif/culturel associé: *régime* (dénotation: système politique) peut avoir une connotation négative selon le contexte (*un régime autoritaire*).

## L'implicite journalistique

Les journalistes utilisent souvent des guillemets pour marquer une distance ironique sans l'affirmer explicitement: *Le ministre a annoncé une «réforme historique».* (les guillemets suggèrent un doute sur ce qualificatif.)

## Repérer le ton et la position de l'auteur

Le choix des adjectifs, l'ordre de présentation des arguments (le dernier argument est souvent celui que l'auteur privilégie), et les citations choisies révèlent la position de l'auteur même dans un article prétendument neutre.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la connotation, la dénotation | connotation, denotation |
| les guillemets ironiques | ironic quotation marks |`,
    traps: `- **les guillemets dans un article peuvent marquer une distance ironique**, pas simplement une citation neutre — toujours interpréter selon le contexte.
- **l'ordre de présentation des arguments dans un article n'est jamais neutre** — souvent révélateur de la position de l'auteur.
- **la connotation d'un mot peut varier selon le contexte politique/culturel** — pas une propriété fixe et universelle.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez l'ironie implicite: «Le ministre a annoncé une «réforme historique».»",
        reference: "Les guillemets suggèrent un doute ou une distance ironique de l'auteur sur ce qualificatif.",
        points: ["reconnaissance de l'ironie par les guillemets"],
      },
      {
        kind: "transform",
        prompt: "Identifiez la connotation du mot régime dans: «Ce régime autoritaire opprime son peuple.»",
        reference: "Connotation très négative, renforcée par «autoritaire» et «opprime».",
        points: ["identification de la connotation négative"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une phrase où l'ordre des arguments révèle une position, sans l'affirmer explicitement.",
        reference: "Par exemple: *Certains soulignent les avantages économiques de cette mesure. D'autres, plus nombreux, dénoncent ses effets sur les plus vulnérables.* (l'ordre et «plus nombreux» suggèrent où va la sympathie de l'auteur)",
        points: ["construction d'un implicite par la structure"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Les guillemets autour de ce mot suggèrent un doute de l'auteur.»",
        reference: "*Les guillemets autour de ce mot suggèrent un doute de l'auteur.*",
        points: ["les guillemets ironiques"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez comment repérer la position implicite d'un auteur dans un article.",
        reference: "Par exemple: *On peut repérer la position de l'auteur par le choix des adjectifs et l'ordre de présentation des arguments.*",
        points: ["explication claire de la méthode de repérage"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-119-connotation-denotation",
        cardType: "grammar",
        prompt: "Quelle est la différence entre connotation et dénotation?",
        shortAnswer: "Dénotation: sens littéral. Connotation: sens affectif/culturel associé, qui peut varier selon le contexte.",
        answer: "Régime (dénotation neutre) peut avoir une connotation très négative selon le contexte.",
        say: "Un régime autoritaire (connotation négative de régime).",
        tags: ["c1-journalism-implicit"],
      },
      {
        slug: "fr-c1-119-ironic-quotes",
        cardType: "grammar",
        prompt: "Que peuvent signifier des guillemets autour d'un mot dans un article de presse?",
        shortAnswer: "Une distance ironique ou un doute de l'auteur, sans l'affirmer explicitement.",
        answer: "Le ministre a annoncé une «réforme historique» — les guillemets suggèrent un scepticisme implicite.",
        say: "Le ministre a annoncé une «réforme historique».",
        tags: ["c1-journalism-implicit"],
      },
      {
        slug: "fr-c1-119-argument-order",
        cardType: "grammar",
        prompt: "L'ordre de présentation des arguments dans un article est-il neutre?",
        shortAnswer: "Non — il révèle souvent, implicitement, la position de l'auteur (le dernier argument est souvent privilégié).",
        answer: "Analyser cet ordre aide à percevoir le parti pris même dans un texte prétendument neutre.",
        say: "Certains soulignent les avantages. D'autres, plus nombreux, dénoncent les effets négatifs.",
        tags: ["c1-journalism-implicit"],
      },
      {
        slug: "fr-c1-119-context-dependent-connotation",
        cardType: "grammar",
        prompt: "La connotation d'un mot est-elle fixe et universelle?",
        shortAnswer: "Non — elle peut varier selon le contexte politique ou culturel dans lequel le mot est utilisé.",
        answer: "Toujours analyser la connotation en contexte, pas comme une propriété absolue du mot.",
        say: "Régime peut être neutre ou très négatif selon le contexte.",
        tags: ["c1-journalism-implicit"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-125
  {
    moduleId: "FR-C1-125",
    videos: [
      { id: "2T8OvIA5yK0", title: "S'entraîner au TCF | Compréhension orale | Structures de la langue | Compréhension écrite | Vidéo 14", channel: "Français Facile - Easy French" },
      { id: "Km6LlIHNXQ4", title: "Understand Sentence Structure in French! (C1 Level)", channel: "Learn French With Alexa" },
      { id: "nZv5Dpamw2k", title: "DELF, DALF : Toutes les Explications", channel: "Français avec Pierre" },
    ],
    goal: "Analyser la structure et l'intention de l'auteur dans un texte long et complexe (lecture DALF C1).",
    body: `## Lire un texte de 1500 mots: la stratégie globale

Pour un texte de cette longueur, repérer d'abord la structure globale (introduction, développement en plusieurs parties, conclusion), puis analyser chaque partie pour sa fonction argumentative (exposer, illustrer, nuancer, réfuter).

## L'intention de l'auteur au-delà de la thèse

Au niveau C1, il ne suffit pas d'identifier la thèse: il faut aussi comprendre **pourquoi** l'auteur écrit ce texte (convaincre, informer, dénoncer, nuancer un débat trop polarisé) et **à qui** il s'adresse (grand public, spécialistes, décideurs).

## Repérer les articulations logiques sur un texte long

Les connecteurs structurent le texte à grande échelle: *d'abord... ensuite... enfin* pour une structure chronologique/logique; *cependant... néanmoins... toutefois* pour marquer les nuances successives d'un raisonnement complexe.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| l'intention de l'auteur, le destinataire | the author's intent, the intended reader |
| les articulations logiques | logical connectors/articulations |`,
    traps: `- **identifier la thèse ne suffit pas au niveau C1** — il faut aussi analyser l'intention et le destinataire visé par le texte.
- **un texte long a souvent plusieurs niveaux d'articulation** (globale et locale) — ne pas se limiter aux connecteurs de phrase.
- **un texte peut sembler neutre en surface tout en ayant une intention claire** (informer n'exclut pas de convaincre indirectement).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez l'intention probable d'un texte qui multiplie les exemples chiffrés et les témoignages personnels sur un sujet social.",
        reference: "Probablement convaincre le lecteur de l'urgence ou de l'importance du sujet, pas seulement informer de façon neutre.",
        points: ["analyse de l'intention au-delà de la thèse"],
      },
      {
        kind: "transform",
        prompt: "Identifiez le destinataire probable d'un texte utilisant un vocabulaire technique spécialisé sans l'expliquer.",
        reference: "Des spécialistes du domaine, pas le grand public (qui aurait besoin d'explications supplémentaires).",
        points: ["identification du destinataire à partir d'indices textuels"],
      },
      {
        kind: "produce",
        prompt: "Décrivez la stratégie de lecture pour un texte de 1500 mots au niveau C1.",
        reference: "Par exemple: *Je repère d'abord la structure globale, puis j'analyse la fonction de chaque partie, et j'identifie l'intention et le destinataire de l'auteur.*",
        points: ["description claire d'une stratégie de lecture complète"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il faut comprendre non seulement la thèse, mais aussi l'intention de l'auteur.»",
        reference: "*Il faut comprendre non seulement la thèse, mais aussi l'intention de l'auteur.*",
        points: ["l'intention de l'auteur"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez comment analyser l'intention d'un auteur dans un texte long.",
        reference: "Par exemple: *Je regarde le type d'exemples utilisés, le vocabulaire choisi, et la façon dont le texte se conclut pour comprendre l'intention de l'auteur.*",
        points: ["explication claire de la méthode d'analyse"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-125-beyond-thesis",
        cardType: "grammar",
        prompt: "Pourquoi identifier la thèse ne suffit-il pas au niveau C1?",
        shortAnswer: "Il faut aussi comprendre l'intention (convaincre, informer, dénoncer) et le destinataire visé par le texte.",
        answer: "Une analyse plus fine que la simple identification de la position défendue.",
        say: "Il faut comprendre non seulement la thèse, mais aussi l'intention de l'auteur.",
        tags: ["c1-long-reading"],
      },
      {
        slug: "fr-c1-125-identifying-audience",
        cardType: "grammar",
        prompt: "Comment identifier le destinataire visé par un texte?",
        shortAnswer: "Par le niveau de vocabulaire, les explications données ou omises, et le type de références utilisées.",
        answer: "Un vocabulaire technique non expliqué suggère un public de spécialistes.",
        say: "Ce texte semble s'adresser à des spécialistes du domaine.",
        tags: ["c1-long-reading"],
      },
      {
        slug: "fr-c1-125-global-connectors",
        cardType: "grammar",
        prompt: "Comment les connecteurs structurent-ils un texte long à grande échelle?",
        shortAnswer: "d'abord/ensuite/enfin pour une structure chronologique; cependant/néanmoins/toutefois pour des nuances successives.",
        answer: "Repérer ces connecteurs aide à suivre l'architecture globale d'un texte complexe.",
        say: "D'abord... ensuite... enfin. Cependant... néanmoins...",
        tags: ["c1-long-reading"],
      },
      {
        slug: "fr-c1-125-neutral-surface",
        cardType: "grammar",
        prompt: "Un texte en apparence neutre peut-il avoir une intention claire?",
        shortAnswer: "Oui — informer n'exclut pas de convaincre indirectement par le choix des faits présentés.",
        answer: "Ne pas confondre neutralité de ton et absence d'intention.",
        say: "Ce texte semble neutre, mais le choix des exemples révèle une intention.",
        tags: ["c1-long-reading"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-35
  {
    moduleId: "FR-C1-35",
    videos: [
      { id: "kEhmYKo6o0w", title: "Alexa interviews French Radio London - The France Show 2018", channel: "Learn French With Alexa" },
      { id: "m7gnI92PQjE", title: "Améliore ta Compréhension Orale en Français 🎧", channel: "Français avec Pierre" },
      { id: "_v8rhTwCp4w", title: "Une histoire vraie en français + transcription | Compréhension Orale 🎓", channel: "Français avec Pierre" },
    ],
    goal: "Suivre une conférence ou une émission longue (France Culture) et prendre des notes utilisables.",
    body: `## Les émissions de France Culture: un registre exigeant

France Culture propose des émissions longues (conférences, débats, documentaires) à un niveau de langue soutenu, avec un rythme souvent plus lent que les débats contradictoires, ce qui facilite la prise de notes progressive.

## Stratégie de prise de notes pour une conférence longue

1. Noter le plan annoncé en introduction (souvent explicite: «Je vais d'abord... puis...»).
2. Suivre ce plan en notant un mot-clé par sous-partie.
3. Noter les exemples/citations marquants séparément, pour pouvoir les retrouver.

## Reconstituer l'argument après l'écoute

À partir des notes, reconstruire la logique: quelle question posée, quelles réponses apportées, quelles objections envisagées.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| une conférence, un documentaire | a lecture, a documentary |
| le plan annoncé | the announced outline |`,
    traps: `- **le plan annoncé en introduction est une aide précieuse pour la prise de notes** — ne pas le négliger en se concentrant uniquement sur le contenu.
- **le rythme de France Culture est soutenu mais souvent plus lent qu'un débat contradictoire** — ne pas se laisser intimider par le niveau de langue.
- **reconstruire l'argument après l'écoute demande de synthétiser**, pas de simplement relire ses notes brutes.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le plan annoncé: «Je vais d'abord présenter le contexte historique, puis analyser les conséquences actuelles.»",
        reference: "Deux parties: contexte historique, puis conséquences actuelles.",
        points: ["repérage du plan annoncé en introduction"],
      },
      {
        kind: "transform",
        prompt: "Transformez des notes brèves en reconstruction de l'argument: notes «contexte hist. → consé. actuelles → solutions proposées».",
        reference: "*L'intervenant présente d'abord le contexte historique, puis analyse les conséquences actuelles, avant de proposer des solutions.*",
        points: ["reconstruction cohérente de l'argument à partir de notes"],
      },
      {
        kind: "produce",
        prompt: "Décrivez votre stratégie de prise de notes pour une conférence longue.",
        reference: "Par exemple: *Je note le plan annoncé en introduction, puis un mot-clé par sous-partie, en séparant les citations marquantes.*",
        points: ["description claire d'une stratégie de prise de notes"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «L'intervenant annonce clairement son plan au début de la conférence.»",
        reference: "*L'intervenant annonce clairement son plan au début de la conférence.*",
        points: ["le plan annoncé"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez pourquoi repérer le plan annoncé facilite la prise de notes.",
        reference: "Par exemple: *Repérer le plan annoncé permet de structurer mes notes à l'avance et de ne pas me perdre pendant l'écoute.*",
        points: ["explication claire de l'utilité du plan annoncé"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-35-announced-plan",
        cardType: "grammar",
        prompt: "Pourquoi le plan annoncé en introduction est-il précieux pour la prise de notes?",
        shortAnswer: "Il permet de structurer les notes à l'avance et de suivre l'argumentation sans se perdre.",
        answer: "Les intervenants de France Culture l'annoncent souvent explicitement.",
        say: "Je vais d'abord présenter le contexte, puis analyser les conséquences.",
        tags: ["c1-long-listening"],
      },
      {
        slug: "fr-c1-35-note-strategy",
        cardType: "grammar",
        prompt: "Quelle stratégie de prise de notes convient à une conférence longue?",
        shortAnswer: "Noter le plan annoncé, un mot-clé par sous-partie, et séparer les citations marquantes.",
        answer: "Cette méthode structure la prise de notes dès le début de l'écoute.",
        say: "Plan annoncé, mots-clés par partie, citations séparées.",
        tags: ["c1-long-listening"],
      },
      {
        slug: "fr-c1-35-reconstructing-argument",
        cardType: "grammar",
        prompt: "Comment reconstruire l'argument après l'écoute d'une conférence?",
        shortAnswer: "Synthétiser les notes pour retrouver la question posée, les réponses apportées et les objections envisagées.",
        answer: "Une reconstruction active, pas une simple relecture passive des notes brutes.",
        say: "L'intervenant pose la question, apporte des réponses, envisage des objections.",
        tags: ["c1-long-listening"],
      },
      {
        slug: "fr-c1-35-france-culture-pace",
        cardType: "grammar",
        prompt: "Le rythme des émissions de France Culture est-il plus rapide qu'un débat contradictoire?",
        shortAnswer: "Non — souvent plus lent, ce qui facilite la prise de notes progressive malgré un niveau de langue soutenu.",
        answer: "Ne pas se laisser intimider par le registre soutenu: le rythme reste généralement accessible.",
        say: "Le rythme de cette conférence est plus lent qu'un débat contradictoire.",
        tags: ["c1-long-listening"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-123
  {
    moduleId: "FR-C1-123",
    videos: [
      { id: "DRmqLuTem1c", title: "DIALOGUE EN FRANÇAIS : Au Restaurant | Exercice de Compréhension Orale en Français", channel: "Français avec Pierre" },
      { id: "HEr_QvRprhc", title: "FRENCH LISTENING COMPREHENSION PRACTICE 6 (with FREE PDF) - French for beginners / intermediate", channel: "The perfect French with Dylane" },
      { id: "I2kEcSn0yZw", title: "FRENCH LISTENING COMPREHENSION PRACTICE 1 - French basics for beginners | The perfect french", channel: "The perfect French with Dylane" },
    ],
    goal: "Prendre des notes efficaces sur un exposé long avec abréviations et reconstruire son argument.",
    body: `## Abréviations et symboles pour la prise de notes rapide

| Symbole/abréviation | Sens |
|---|---|
| **→** | donc, par conséquent |
| **≠** | contrairement à, à la différence de |
| **+/-** | avantage/inconvénient |
| **cf.** | se référer à, comparer avec |
| **qq** | quelque(s) |

## Développer son propre système d'abréviations

Chaque locuteur peut développer ses propres raccourcis pour les mots fréquents dans un domaine (ex: «éco» pour économie, «env.» pour environnement) — la cohérence personnelle compte plus que la standardisation.

## Reconstruire l'argument à partir de symboles

Notes: «Chômage ↓ 2% → croissance éco. mais qq régions ≠ bénéf.» → reconstruction: «Le chômage a diminué de deux pour cent grâce à la croissance économique, mais certaines régions n'ont pas bénéficié de cette amélioration de la même façon.»

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| →, ≠ | donc; contrairement à |
| cf., qq | se référer à; quelque(s) |`,
    traps: `- **les abréviations personnelles ne valent que si elles sont cohérentes** — un système trop complexe ou changeant devient inutilisable sous pression.
- **les symboles standards (→, ≠) accélèrent la prise de notes**, mais doivent rester clairs pour la reconstruction ultérieure.
- **reconstruire l'argument demande de développer les symboles en phrases complètes**, pas de simplement les lire tels quels à voix haute.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sens des symboles: *→, ≠, +/-.*",
        reference: "donc/par conséquent; contrairement à; avantage/inconvénient.",
        points: ["compréhension des symboles de prise de notes"],
      },
      {
        kind: "transform",
        prompt: "Reconstruisez en phrase complète: «Chômage ↓ 2% → croissance éco. mais qq régions ≠ bénéf.»",
        reference: "*Le chômage a diminué de deux pour cent grâce à la croissance économique, mais certaines régions n'en ont pas bénéficié de la même façon.*",
        points: ["reconstruction correcte d'une phrase à partir de symboles"],
      },
      {
        kind: "produce",
        prompt: "Prenez des notes abrégées (avec symboles) sur cette idée: «Les énergies renouvelables se développent, mais leur coût reste un frein pour certains pays.»",
        reference: "Par exemple: *EnR ↑ mais coût = frein qq pays.*",
        points: ["utilisation correcte de symboles personnels"],
      },
      {
        kind: "translate",
        prompt: "Traduisez cette note abrégée: «Prix ↑ → pouvoir d'achat ↓».",
        reference: "*Les prix augmentent, donc le pouvoir d'achat diminue.*",
        points: ["interprétation correcte des symboles"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez pourquoi un système d'abréviations personnel et cohérent est utile.",
        reference: "Par exemple: *Un système cohérent me permet de noter rapidement sans perdre le fil de l'exposé.*",
        points: ["explication claire de l'utilité des abréviations"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-123-symbols",
        cardType: "grammar",
        prompt: "Quels symboles courants accélèrent la prise de notes en français?",
        shortAnswer: "→ (donc), ≠ (contrairement à), +/- (avantage/inconvénient), cf. (se référer à), qq (quelque).",
        answer: "Ces symboles permettent de noter rapidement sans perdre le fil de l'exposé.",
        say: "Chômage ↓ 2% → croissance éco.",
        tags: ["c1-note-taking"],
      },
      {
        slug: "fr-c1-123-personal-system",
        cardType: "grammar",
        prompt: "La standardisation des abréviations est-elle plus importante que la cohérence personnelle?",
        shortAnswer: "Non — la cohérence personnelle compte plus; chacun peut développer son propre système.",
        answer: "Un système trop complexe ou changeant devient inutilisable sous pression.",
        say: "Éco pour économie, env. pour environnement.",
        tags: ["c1-note-taking"],
      },
      {
        slug: "fr-c1-123-reconstruction",
        cardType: "grammar",
        prompt: "Comment reconstruire l'argument à partir de notes abrégées?",
        shortAnswer: "Développer les symboles en phrases complètes, pas simplement les lire tels quels.",
        answer: "Une étape active de synthèse, nécessaire après la prise de notes brutes.",
        say: "Le chômage a diminué, grâce à la croissance économique.",
        tags: ["c1-note-taking"],
      },
      {
        slug: "fr-c1-123-clarity-priority",
        cardType: "grammar",
        prompt: "Que faut-il privilégier dans l'usage des symboles: la vitesse ou la clarté?",
        shortAnswer: "Un équilibre: les symboles accélèrent la prise de notes mais doivent rester clairs pour la relecture.",
        answer: "Un symbole trop ambigu rend la reconstruction de l'argument impossible après l'écoute.",
        say: "Prix ↑ → pouvoir d'achat ↓.",
        tags: ["c1-note-taking"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-124
  {
    moduleId: "FR-C1-124",
    videos: [
      { id: "D7I4Rb13DSw", title: "5 French Cultural Tips to Know Before Visiting France", channel: "Comme une Française" },
      { id: "DZdj6-zJ89Y", title: "Le vin en France : culture ou cliché ? - 5 minutes de français", channel: "Français avec Pierre" },
      { id: "FVQ6x7_xyZ4", title: "French TV & Culture - Au Service de la France", channel: "Comme une Française" },
    ],
    goal: "Suivre un débat radio rapide avec plusieurs locuteurs et identifier qui pense quoi.",
    body: `## Le défi des débats avec locuteurs multiples

Contrairement à une conférence (un seul locuteur), un débat radio implique plusieurs intervenants qui se coupent parfois la parole — il faut identifier **qui parle** et **ce qu'il/elle défend**, pas seulement le contenu général.

## Stratégies pour suivre plusieurs voix

Noter le **nom ou la fonction** de chaque intervenant dès sa première intervention, puis associer chaque idée entendue à cette identification — même en cas de chevauchement de parole.

## Les positions implicites dans un débat rapide

Dans un débat animé, les positions ne sont pas toujours résumées clairement: il faut déduire la position d'un intervenant à partir de ce qu'il approuve, conteste, ou nuance chez les autres.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| couper la parole, le chevauchement | to interrupt, overlapping |
| qui pense quoi | who thinks what |`,
    traps: `- **identifier qui parle est la première difficulté** d'un débat à plusieurs voix — sans cette identification, le contenu devient confus.
- **le chevauchement de parole peut masquer des informations importantes** — accepter de perdre certains détails plutôt que de se bloquer.
- **la position d'un intervenant se déduit parfois indirectement** (ce qu'il conteste chez un autre), pas seulement de ses affirmations directes.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Dans un débat à trois voix, identifiez la stratégie prioritaire pour suivre l'échange.",
        reference: "Identifier qui parle (nom/fonction) avant de suivre le contenu de chaque intervention.",
        points: ["priorisation correcte de la stratégie d'écoute"],
      },
      {
        kind: "transform",
        prompt: "Déduisez la position implicite: un intervenant dit «Je ne suis pas sûr que votre analyse tienne compte de tous les facteurs.»",
        reference: "Position de désaccord nuancé, sans rejet total — l'intervenant conteste la complétude de l'analyse de l'autre.",
        points: ["déduction correcte d'une position implicite"],
      },
      {
        kind: "produce",
        prompt: "Décrivez votre stratégie pour suivre un débat à plusieurs voix qui se coupent la parole.",
        reference: "Par exemple: *Je note d'abord qui parle, puis j'associe chaque idée à cette personne, en acceptant de perdre certains détails pendant les chevauchements.*",
        points: ["description claire d'une stratégie adaptée"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il est parfois difficile de savoir qui pense quoi dans un débat rapide.»",
        reference: "*Il est parfois difficile de savoir qui pense quoi dans un débat rapide.*",
        points: ["qui pense quoi"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez comment déduire la position implicite d'un intervenant.",
        reference: "Par exemple: *On peut déduire la position d'un intervenant par ce qu'il conteste ou approuve chez les autres.*",
        points: ["explication claire de la méthode de déduction"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-124-who-speaks",
        cardType: "grammar",
        prompt: "Quelle est la première difficulté à surmonter dans un débat à plusieurs voix?",
        shortAnswer: "Identifier qui parle (nom/fonction) avant de suivre le contenu de chaque intervention.",
        answer: "Sans cette identification, le contenu devient confus face à plusieurs locuteurs.",
        say: "Je note d'abord qui parle, puis j'associe chaque idée à cette personne.",
        tags: ["c1-debate-listening"],
      },
      {
        slug: "fr-c1-124-overlap-strategy",
        cardType: "grammar",
        prompt: "Comment gérer le chevauchement de parole dans un débat rapide?",
        shortAnswer: "Accepter de perdre certains détails pendant le chevauchement plutôt que de se bloquer complètement.",
        answer: "Une stratégie pragmatique pour ne pas perdre le fil général du débat.",
        say: "Le chevauchement rend certaines parties difficiles à suivre précisément.",
        tags: ["c1-debate-listening"],
      },
      {
        slug: "fr-c1-124-implicit-position",
        cardType: "grammar",
        prompt: "Comment déduire la position implicite d'un intervenant dans un débat?",
        shortAnswer: "À partir de ce qu'il approuve, conteste ou nuance chez les autres, pas seulement de ses affirmations directes.",
        answer: "Les positions ne sont pas toujours résumées clairement dans un débat animé.",
        say: "Je ne suis pas sûr que votre analyse tienne compte de tous les facteurs.",
        tags: ["c1-debate-listening"],
      },
      {
        slug: "fr-c1-124-multi-speaker-challenge",
        cardType: "grammar",
        prompt: "En quoi un débat radio diffère-t-il d'une conférence pour la compréhension?",
        shortAnswer: "Plusieurs intervenants qui se coupent parfois la parole, contre un seul locuteur dans une conférence.",
        answer: "Cela demande une stratégie d'écoute spécifique pour suivre qui pense quoi.",
        say: "Il est parfois difficile de savoir qui pense quoi dans un débat rapide.",
        tags: ["c1-debate-listening"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-137
  {
    moduleId: "FR-C1-137",
    videos: [
      { id: "5L1yoOj3KJ8", title: "Le français familier VS le français soutenu - 5 minutes de français", channel: "Français avec Pierre" },
      { id: "ro4WmrkJ8xA", title: "Expressions Françaises dans le Langage Familier, Courant et Soutenu", channel: "Français avec Pierre" },
      { id: "fl8J_cAwdg4", title: "Le verlan - The Learn French With Alexa Podcast - Season 1: Episode 1", channel: "Learn French With Alexa" },
    ],
    goal: "Comprendre le français parlé informel à rapide dans les films et podcasts, du familier au soutenu.",
    body: `## Les registres: du familier au soutenu

| Registre | Exemple |
|---|---|
| **très familier (argotique)** | *T'es ouf, mec!* |
| **familier** | *C'est pas grave.* |
| **courant** | *Ce n'est pas grave.* |
| **soutenu** | *Il n'y a là rien de bien grave.* |

## Le verlan: inverser les syllabes

Le verlan (à l'envers → verlan) inverse les syllabes d'un mot pour créer un argot jeune: *femme → meuf*, *bizarre → zarbi*, *louche → chelou*. Très fréquent dans les films/podcasts contemporains, presque absent de l'écrit formel.

## Les réductions orales fréquentes

À l'oral rapide: *je ne sais pas → chais pas*, *tu as → t'as*, *il y a → y'a*. Ces réductions sont systématiques à l'oral familier mais jamais à l'écrit formel.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| meuf, zarbi, chelou | femme, bizarre, louche (verlan) |
| chais pas, t'as, y'a | je ne sais pas, tu as, il y a (réductions orales) |`,
    traps: `- **le verlan est quasi absent de l'écrit formel** — le reconnaître à l'oral ne signifie pas qu'il faut l'utiliser en production écrite académique.
- **les réductions orales (chais pas, t'as) sont normales à l'oral familier**, mais inacceptables dans un texte formel ou un examen écrit.
- **le même contenu peut s'exprimer dans tous les registres** — le choix du registre dépend du contexte, pas du sens à transmettre.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le registre: «T'es ouf, mec! C'est pas grave. Il n'y a là rien de bien grave.»",
        reference: "très familier/argotique, familier, soutenu.",
        points: ["distinction entre plusieurs registres de langue"],
      },
      {
        kind: "transform",
        prompt: "Traduisez ce verlan en français standard: meuf, chelou.",
        reference: "*femme, louche (bizarre).*",
        points: ["décodage correct du verlan"],
      },
      {
        kind: "produce",
        prompt: "Transformez cette phrase familière en registre soutenu: «Chais pas, c'est pas grave.»",
        reference: "*Je ne sais pas, cela n'a pas d'importance.*",
        points: ["transformation correcte du registre familier au soutenu"],
      },
      {
        kind: "translate",
        prompt: "Traduisez cette phrase familière en français standard: «T'as vu ce truc chelou hier?»",
        reference: "*Tu as vu cette chose bizarre hier?*",
        points: ["décodage des réductions orales et du verlan"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez pourquoi il faut reconnaître le verlan sans forcément l'utiliser à l'écrit.",
        reference: "Par exemple: *Le verlan est utile à reconnaître pour comprendre les films et podcasts, mais il n'a pas sa place dans un texte formel.*",
        points: ["explication claire de la fonction du verlan selon le registre"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-137-registers",
        cardType: "grammar",
        prompt: "Quels sont les principaux registres de langue du plus informel au plus formel?",
        shortAnswer: "Très familier/argotique, familier, courant, soutenu.",
        answer: "Le même contenu s'exprime différemment selon le registre choisi.",
        say: "T'es ouf, mec! vs Il n'y a là rien de bien grave.",
        tags: ["c1-spoken-registers"],
      },
      {
        slug: "fr-c1-137-verlan",
        cardType: "grammar",
        prompt: "Qu'est-ce que le verlan?",
        shortAnswer: "Un argot qui inverse les syllabes d'un mot: femme → meuf, bizarre → zarbi, louche → chelou.",
        answer: "Fréquent dans les films/podcasts contemporains, quasi absent de l'écrit formel.",
        say: "Meuf, zarbi, chelou.",
        tags: ["c1-spoken-registers"],
      },
      {
        slug: "fr-c1-137-oral-reductions",
        cardType: "grammar",
        prompt: "Quelles réductions orales sont fréquentes à l'oral familier?",
        shortAnswer: "chais pas (je ne sais pas), t'as (tu as), y'a (il y a).",
        answer: "Systématiques à l'oral familier, jamais à l'écrit formel.",
        say: "Chais pas, t'as raison, y'a un problème.",
        tags: ["c1-spoken-registers"],
      },
      {
        slug: "fr-c1-137-recognition-not-production",
        cardType: "grammar",
        prompt: "Faut-il utiliser le verlan et les réductions orales à l'écrit formel?",
        shortAnswer: "Non — les reconnaître à l'oral aide à comprendre films/podcasts, mais ils n'ont pas leur place à l'écrit formel.",
        answer: "Compétence de reconnaissance importante, mais pas de production dans tous les contextes.",
        say: "Le verlan est utile à reconnaître, pas à utiliser dans un texte formel.",
        tags: ["c1-spoken-registers"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-36
  {
    moduleId: "FR-C1-36",
    videos: [
      { id: "jDu9_R9SDVg", title: "Finally Understand Fast French Without Subs or Slowing Down | 7-Day Fast French Challenge", channel: "Learn French with Lexie" },
      { id: "qdCzNl9G4B0", title: "Finally Understand Spoken French Without Subtitles | 25-Day French Challenge", channel: "Learn French with Lexie" },
    ],
    goal: "Reformuler les idées de plusieurs textes sans les copier, en restant objectif.",
    body: `## La synthèse de documents: la compétence clé du DALF C1

Contrairement à l'essai (qui exprime une opinion), la **synthèse** reste totalement **objective**: elle restitue les idées des documents sources sans ajouter l'opinion personnelle du rédacteur.

## Reformuler sans copier: la technique

Pour chaque idée d'un document source: identifier l'idée centrale, la reformuler avec d'autres mots et une structure différente, sans ajouter de commentaire personnel (pas de «je pense que», pas de jugement).

## Rester objectif: attribuer les idées aux sources

*Selon le premier texte,... Le second document souligne que..., tandis que le troisième nuance cette position en...* — toujours attribuer l'idée à son document source, jamais la présenter comme une affirmation personnelle.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la synthèse, objectif | the synthesis, objective |
| selon le premier texte | according to the first text |`,
    traps: `- **la synthèse ne doit jamais contenir l'opinion personnelle du rédacteur** — contrairement à l'essai argumenté, c'est une faute grave dans cet exercice.
- **reformuler sans copier exige de changer structure et mots**, pas seulement quelques synonymes superficiels.
- **chaque idée doit être attribuée à sa source** («selon le texte X») pour rester objectif et traçable.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez l'erreur: une synthèse qui contient la phrase «Je pense que cette mesure est une bonne idée.»",
        reference: "Erreur: l'opinion personnelle n'a pas sa place dans une synthèse objective.",
        points: ["reconnaissance d'une erreur de subjectivité dans une synthèse"],
      },
      {
        kind: "transform",
        prompt: "Attribuez cette idée à sa source: «Le télétravail améliore la productivité» (du premier texte).",
        reference: "*Selon le premier texte, le télétravail améliore la productivité.*",
        points: ["attribution correcte de l'idée à sa source"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une phrase de synthèse qui reformule une idée sans la copier, en restant objectif.",
        reference: "Par exemple: *Le deuxième document souligne les risques d'isolement liés au télétravail, un point que le premier texte n'aborde pas.*",
        points: ["reformulation objective et correctement attribuée"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Selon le deuxième document, cette politique présente des risques importants.»",
        reference: "*Selon le deuxième document, cette politique présente des risques importants.*",
        points: ["selon le deuxième document"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez pourquoi la synthèse doit rester objective.",
        reference: "Par exemple: *La synthèse doit rester objective car son but est de restituer les idées des documents, pas d'exprimer une opinion personnelle.*",
        points: ["explication claire de l'exigence d'objectivité"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-36-objectivity-required",
        cardType: "grammar",
        prompt: "La synthèse peut-elle contenir l'opinion personnelle du rédacteur?",
        shortAnswer: "Non — c'est une faute grave; la synthèse reste totalement objective, contrairement à l'essai argumenté.",
        answer: "Elle restitue les idées des sources, sans jugement ni opinion ajoutée.",
        say: "La synthèse doit rester objective.",
        tags: ["c1-synthese"],
      },
      {
        slug: "fr-c1-36-paraphrase-not-copy",
        cardType: "grammar",
        prompt: "Que signifie reformuler sans copier dans une synthèse?",
        shortAnswer: "Changer la structure et les mots, pas seulement ajouter quelques synonymes superficiels.",
        answer: "Une vraie reformulation, comme déjà vu au B2 mais appliquée systématiquement ici.",
        say: "Le télétravail améliore la productivité, selon le premier texte.",
        tags: ["c1-synthese"],
      },
      {
        slug: "fr-c1-36-attribution",
        cardType: "grammar",
        prompt: "Pourquoi faut-il attribuer chaque idée à sa source dans une synthèse?",
        shortAnswer: "Pour rester objectif et traçable: «selon le texte X» indique clairement l'origine de l'idée.",
        answer: "Sans attribution, le lecteur ne peut pas distinguer les sources des idées présentées.",
        say: "Selon le premier texte... Le second document souligne que...",
        tags: ["c1-synthese"],
      },
      {
        slug: "fr-c1-36-synthese-vs-essai",
        cardType: "grammar",
        prompt: "Quelle est la différence fondamentale entre une synthèse et un essai argumenté?",
        shortAnswer: "La synthèse est objective (restitue des idées de sources); l'essai exprime une opinion personnelle argumentée.",
        answer: "Confondre les deux exercices est une erreur fréquente et pénalisée au DALF C1.",
        say: "La synthèse restitue; l'essai argumente.",
        tags: ["c1-synthese"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-37
  {
    moduleId: "FR-C1-37",
    videos: [
      { id: "aI57xrj8IKM", title: "10 Expressions sur le thème de Noël 🎅", channel: "Français avec Pierre" },
    ],
    goal: "Écrire une synthèse thématique de 220-240 mots à partir de 2-3 textes, organisée par thème.",
    body: `## Organiser par thème, pas par document

Erreur fréquente: résumer document 1, puis document 2, puis document 3 séparément. La bonne méthode: identifier les **thèmes communs** aux documents, puis organiser la synthèse par thème, en croisant les sources dans chaque partie.

## Structurer la synthèse thématique

1. **Introduction**: présenter le sujet commun et les documents (brièvement).
2. **Développement par thème**: 2-3 thèmes, chacun croisant les documents (convergences/divergences).
3. **Conclusion**: brève, sans opinion personnelle, résumant les grandes lignes.

## Gérer le compte de mots (220-240)

Avec un nombre de mots limité, chaque thème doit être traité de façon concise: une idée clé par document et par thème, sans développement excessif.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| organiser par thème | to organize by theme |
| les convergences, les divergences | agreements, disagreements (between sources) |`,
    traps: `- **organiser par document plutôt que par thème est l'erreur la plus fréquente et la plus pénalisée** à cet exercice.
- **croiser les sources dans chaque thème demande de les comparer explicitement** (convergences/divergences), pas de les juxtaposer sans lien.
- **le compte de mots strict (220-240) exige une grande concision** — chaque phrase doit porter une information essentielle.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez l'erreur: une synthèse qui résume document 1, puis document 2, puis document 3 séparément.",
        reference: "Erreur: organisation par document au lieu de par thème — les sources ne sont jamais croisées.",
        points: ["reconnaissance de l'erreur d'organisation par document"],
      },
      {
        kind: "transform",
        prompt: "Réorganisez par thème: deux documents parlent tous deux du télétravail, l'un positivement, l'autre négativement.",
        reference: "*Sur le thème du télétravail, les deux documents s'opposent: le premier souligne ses avantages, tandis que le second insiste sur ses risques d'isolement.*",
        points: ["organisation correcte par thème avec croisement des sources"],
      },
      {
        kind: "produce",
        prompt: "Esquissez le plan d'une synthèse thématique à partir de trois documents sur l'intelligence artificielle.",
        reference: "Par exemple: introduction (sujet commun: l'IA), thème 1 (impact sur l'emploi, croisant les trois textes), thème 2 (questions éthiques, croisant les textes), conclusion brève.",
        points: ["plan cohérent organisé par thème"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Sur ce thème, les documents présentent des points de vue divergents.»",
        reference: "*Sur ce thème, les documents présentent des points de vue divergents.*",
        points: ["les divergences"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez pourquoi organiser par thème est préférable à organiser par document.",
        reference: "Par exemple: *Organiser par thème permet de croiser les sources et de montrer leurs convergences et divergences, ce qu'un résumé document par document ne fait pas.*",
        points: ["explication claire de la méthode thématique"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-37-theme-not-document",
        cardType: "grammar",
        prompt: "Quelle est l'erreur la plus fréquente dans une synthèse de documents?",
        shortAnswer: "Organiser par document (résumer chacun séparément) au lieu de par thème (croiser les sources).",
        answer: "L'erreur la plus pénalisée à cet exercice du DALF C1.",
        say: "Je résume document 1, puis document 2... (erreur)",
        tags: ["c1-synthese"],
      },
      {
        slug: "fr-c1-37-plan-structure",
        cardType: "grammar",
        prompt: "Quelle structure suivre pour la synthèse thématique?",
        shortAnswer: "Introduction (sujet commun), développement par thème (croisant les documents), conclusion brève sans opinion.",
        answer: "Chaque thème doit explicitement croiser au moins deux documents.",
        say: "Introduction, thèmes croisant les sources, conclusion brève.",
        tags: ["c1-synthese"],
      },
      {
        slug: "fr-c1-37-crossing-sources",
        cardType: "grammar",
        prompt: "Que signifie croiser les sources dans un thème?",
        shortAnswer: "Comparer explicitement les documents (convergences/divergences), pas simplement les juxtaposer.",
        answer: "Sur ce thème, les deux documents s'opposent... — exemple de croisement explicite.",
        say: "Sur ce thème, les documents présentent des points de vue divergents.",
        tags: ["c1-synthese"],
      },
      {
        slug: "fr-c1-37-word-count-discipline",
        cardType: "grammar",
        prompt: "Pourquoi le compte de mots strict (220-240) exige-t-il une grande concision?",
        shortAnswer: "Chaque thème doit être traité de façon concise, une idée clé par document et par thème.",
        answer: "Pas de place pour un développement excessif dans cette limite stricte.",
        say: "220 à 240 mots, une concision nécessaire.",
        tags: ["c1-synthese"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-126
  {
    moduleId: "FR-C1-126",
    videos: [
      { id: "Lru_Y5NM-5c", title: "French Reading Practice 3 - Le Canada | French pronunciation course | Lesson 55", channel: "The perfect French with Dylane" },
      { id: "Q4MNUo_WPeE", title: "How to count from 10 to 100 in French - Learn French With Alexa", channel: "Learn French With Alexa" },
      { id: "_7h9MQuTv_M", title: "French reading practice 4 | How to read in French | Mon anniversaire 🎂", channel: "The perfect French with Dylane" },
    ],
    goal: "Écrire une synthèse dans le temps imparti, avec discipline du compte de mots et un titre neutre.",
    body: `## S'entraîner dans les conditions de l'examen

Le DALF C1 impose un temps limité (environ 2h30 pour lecture + synthèse + essai au total). S'entraîner en conditions réelles (chronométrées) habitue à gérer la pression temporelle sans sacrifier la qualité.

## Le titre neutre: une compétence spécifique

La synthèse requiert souvent un titre qui résume le sujet commun **sans révéler de jugement**: *«Le télétravail: avantages et limites»* (neutre) plutôt que *«Le télétravail, un progrès à ne pas négliger»* (orienté).

## Discipline du compte de mots sous pression

Techniques: rédiger un brouillon mental du plan avant d'écrire, compter approximativement les mots par paragraphe plutôt qu'à la fin seulement, éviter les répétitions qui gonflent artificiellement le compte.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| un titre neutre | a neutral title |
| le temps imparti | the allotted time |`,
    traps: `- **un titre orienté (qui révèle un jugement) est une faute dans l'exercice de synthèse** — rester strictement neutre.
- **compter les mots seulement à la fin de la rédaction est risqué** — mieux vaut suivre le compte approximativement pendant l'écriture.
- **s'entraîner sans chronomètre ne prépare pas à la gestion réelle du temps** — l'entraînement chronométré est essentiel.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le titre neutre: «Le télétravail: avantages et limites» vs «Le télétravail, un progrès à ne pas négliger».",
        reference: "Le premier est neutre; le second révèle un jugement positif.",
        points: ["distinction entre titre neutre et titre orienté"],
      },
      {
        kind: "transform",
        prompt: "Rendez neutre ce titre orienté: «L'intelligence artificielle, une menace sous-estimée».",
        reference: "*L'intelligence artificielle: enjeux et débats.*",
        points: ["transformation d'un titre orienté en titre neutre"],
      },
      {
        kind: "produce",
        prompt: "Décrivez une technique pour gérer le compte de mots pendant la rédaction, pas seulement à la fin.",
        reference: "Par exemple: *Je compte approximativement les mots par paragraphe pendant la rédaction pour ajuster la longueur au fur et à mesure.*",
        points: ["description claire d'une technique de gestion du compte de mots"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il faut s'entraîner dans le temps imparti pour l'examen.»",
        reference: "*Il faut s'entraîner dans le temps imparti pour l'examen.*",
        points: ["le temps imparti"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez pourquoi un titre neutre est important dans une synthèse.",
        reference: "Par exemple: *Un titre neutre évite de révéler un jugement personnel, ce qui serait contraire à l'objectivité requise.*",
        points: ["explication claire de l'importance du titre neutre"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-126-neutral-title",
        cardType: "grammar",
        prompt: "Qu'est-ce qu'un titre neutre pour une synthèse, et pourquoi est-il requis?",
        shortAnswer: "Un titre qui résume le sujet sans révéler de jugement — requis par l'objectivité de l'exercice.",
        answer: "Le télétravail: avantages et limites (neutre) vs un progrès à ne pas négliger (orienté).",
        say: "Le télétravail: avantages et limites.",
        tags: ["c1-synthese"],
      },
      {
        slug: "fr-c1-126-timed-practice",
        cardType: "grammar",
        prompt: "Pourquoi s'entraîner chronométré est-il essentiel pour le DALF C1?",
        shortAnswer: "La gestion de la pression temporelle est une compétence à part entière, pas seulement la maîtrise du contenu.",
        answer: "Sans cet entraînement, le temps réel de l'examen peut surprendre et nuire à la qualité.",
        say: "Je m'entraîne dans le temps imparti de l'examen.",
        tags: ["c1-synthese"],
      },
      {
        slug: "fr-c1-126-word-count-tracking",
        cardType: "grammar",
        prompt: "Quelle technique aide à respecter le compte de mots sous pression?",
        shortAnswer: "Compter approximativement par paragraphe pendant la rédaction, pas seulement à la fin.",
        answer: "Permet d'ajuster la longueur au fur et à mesure plutôt que de devoir tout réviser à la fin.",
        say: "Je compte approximativement les mots par paragraphe.",
        tags: ["c1-synthese"],
      },
      {
        slug: "fr-c1-126-avoid-repetition",
        cardType: "grammar",
        prompt: "Pourquoi éviter les répétitions dans une synthèse au compte de mots limité?",
        shortAnswer: "Elles gonflent artificiellement le compte sans ajouter d'information utile.",
        answer: "Chaque mot doit porter une information pertinente dans cet exercice concis.",
        say: "Éviter les répétitions pour respecter le compte de mots.",
        tags: ["c1-synthese"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-122
  {
    moduleId: "FR-C1-122",
    videos: [
      { id: "51B-FleyMBQ", title: "10 Examples of Sexist French", channel: "Comme une Française" },
      { id: "d-9P2YolWlc", title: "50 Most Common French Slang Words (Pronunciation & Example Sentence)", channel: "Learn French with Lexie" },
      { id: "ez5Ri0dvPBM", title: "6 Meanings of Passer in French with Examples", channel: "Comme une Française" },
    ],
    goal: "Construire et reconnaître les procédés classiques de l'argumentation.",
    body: `## Concession et réfutation: la structure classique

**Concéder** un point de l'adversaire avant de le **réfuter** renforce la crédibilité: *Certes, cette mesure a un coût budgétaire. Toutefois, les bénéfices à long terme compensent largement cet investissement.*

## Le raisonnement par l'absurde (reductio ad absurdum)

Pousser une position jusqu'à ses conséquences absurdes pour la réfuter: *Si l'on suit cette logique jusqu'au bout, il faudrait interdire toute activité comportant un risque, y compris sortir de chez soi.*

## L'analogie en argumentation

Comparer une situation à une autre, plus connue, pour clarifier ou persuader: *Réguler l'IA sans comprendre sa technologie, c'est comme légiférer sur l'aviation sans connaître l'aérodynamique.* (l'analogie doit être pertinente, pas superficielle)

## Exemple vs illustration: une nuance

Un **exemple** prouve un point par un cas réel et vérifiable; une **illustration** rend une idée plus concrète sans prétendre à la preuve rigoureuse — ne pas confondre les deux fonctions dans un essai académique.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| concéder, réfuter | to concede, to refute |
| le raisonnement par l'absurde, l'analogie | reductio ad absurdum, analogy |`,
    traps: `- **concéder un point ne signifie pas abandonner sa thèse** — c'est une stratégie rhétorique pour renforcer, pas affaiblir, l'argumentation.
- **le raisonnement par l'absurde doit rester logiquement valide** — une extrapolation déraisonnable affaiblit l'argument plutôt que de le renforcer.
- **une analogie non pertinente nuit à l'argumentation** — elle doit éclairer, pas simplement décorer le propos.
- **exemple (preuve) et illustration (clarté) ont des fonctions différentes** — un essai académique doit distinguer les deux usages.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le procédé: «Certes, cette mesure a un coût. Toutefois, les bénéfices compensent cet investissement.»",
        reference: "Concession suivie d'une réfutation.",
        points: ["reconnaissance du procédé concession/réfutation"],
      },
      {
        kind: "transform",
        prompt: "Construisez un raisonnement par l'absurde contre: «Il faut interdire toute activité risquée.»",
        reference: "*Si l'on suit cette logique jusqu'au bout, il faudrait interdire toute activité comportant un risque, y compris sortir de chez soi.*",
        points: ["construction correcte du raisonnement par l'absurde"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une analogie pertinente pour clarifier un enjeu technologique.",
        reference: "Par exemple: *Réguler l'IA sans comprendre sa technologie, c'est comme légiférer sur l'aviation sans connaître l'aérodynamique.*",
        points: ["construction d'une analogie pertinente"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il concède ce point avant de le réfuter avec des arguments solides.»",
        reference: "*Il concède ce point avant de le réfuter avec des arguments solides.*",
        points: ["concéder", "réfuter"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez la différence entre un exemple et une illustration.",
        reference: "Par exemple: *Un exemple prouve un point avec un cas réel; une illustration rend une idée plus concrète sans prétendre à la preuve.*",
        points: ["explication claire de la nuance exemple/illustration"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-122-concession-refutation",
        cardType: "grammar",
        prompt: "Pourquoi concéder un point avant de le réfuter renforce-t-il l'argumentation?",
        shortAnswer: "Montre une reconnaissance honnête de l'autre position avant de la contester avec des arguments solides.",
        answer: "C'est une stratégie rhétorique classique, pas un signe de faiblesse.",
        say: "Certes, cette mesure a un coût. Toutefois, les bénéfices compensent.",
        tags: ["c1-rhetoric"],
      },
      {
        slug: "fr-c1-122-reductio-ad-absurdum",
        cardType: "grammar",
        prompt: "Qu'est-ce que le raisonnement par l'absurde?",
        shortAnswer: "Pousser une position jusqu'à ses conséquences absurdes pour la réfuter.",
        answer: "Doit rester logiquement valide pour être efficace, pas une simple exagération déraisonnable.",
        say: "Si l'on suit cette logique, il faudrait interdire toute activité risquée.",
        tags: ["c1-rhetoric"],
      },
      {
        slug: "fr-c1-122-analogy",
        cardType: "grammar",
        prompt: "Quelle condition rend une analogie efficace en argumentation?",
        shortAnswer: "Elle doit être pertinente et éclairer le propos, pas simplement le décorer superficiellement.",
        answer: "Une analogie non pertinente peut nuire à la crédibilité de l'argumentation.",
        say: "Réguler l'IA sans la comprendre, c'est comme légiférer sur l'aviation sans aérodynamique.",
        tags: ["c1-rhetoric"],
      },
      {
        slug: "fr-c1-122-exemple-vs-illustration",
        cardType: "grammar",
        prompt: "Quelle est la différence entre un exemple et une illustration dans l'argumentation?",
        shortAnswer: "L'exemple prouve avec un cas réel vérifiable; l'illustration rend une idée concrète sans prétendre à la preuve.",
        answer: "Confondre les deux fonctions affaiblit la rigueur d'un essai académique.",
        say: "Un exemple prouve; une illustration clarifie.",
        tags: ["c1-rhetoric"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-38
  {
    moduleId: "FR-C1-38",
    videos: [
      { id: "3_NISN64KQc", title: "Asking HOW MUCH/MANY questions in French with COMBIEN (French Essentials Lesson 26)", channel: "Learn French With Alexa" },
      { id: "58kpyGQpamQ", title: "Asking questions in French with INVERSIONS (French Essentials Lesson 31)", channel: "Learn French With Alexa" },
      { id: "BP-d4NmI9zY", title: "How to ask a question in French using QUI - QUE - QUOI - QUEL - QUELLE - N'EST-CE PAS | Learn French", channel: "The perfect French with Dylane" },
    ],
    goal: "Écrire un essai argumenté bien construit (250+ mots) sur une question sociale ou scientifique.",
    body: `## Choisir un sujet abstrait au niveau C1

Contrairement au B2 (sujets plus concrets), le C1 aborde des questions sociales ou scientifiques abstraites: le rôle de la technologie dans la société, la responsabilité individuelle vs collective, les limites de la connaissance scientifique.

## La structure d'un essai bien construit au C1

Reprend le plan B2 (introduction, thèses avec exemples, contre-argument, conclusion), mais exige une argumentation plus abstraite et nuancée, avec des connecteurs logiques variés et un vocabulaire précis.

## Éviter les pièges fréquents à ce niveau

Rester trop général sans développer suffisamment un argument; multiplier les exemples sans les analyser; conclure de façon trop simpliste un sujet complexe.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| une question abstraite | an abstract question |
| bien construit | well-constructed |`,
    traps: `- **un sujet abstrait au C1 nécessite une argumentation développée**, pas de simples affirmations générales sans analyse.
- **multiplier les exemples sans les analyser affaiblit l'essai** — mieux vaut développer moins d'exemples mais plus en profondeur.
- **une conclusion trop simpliste sur un sujet complexe déçoit** — la conclusion doit refléter la nuance développée dans l'essai.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le piège: un essai qui multiplie dix exemples sans en analyser aucun en profondeur.",
        reference: "Erreur: multiplier les exemples sans les analyser affaiblit l'essai.",
        points: ["reconnaissance d'un piège fréquent à ce niveau"],
      },
      {
        kind: "transform",
        prompt: "Développez cet argument trop général: «La technologie a des effets sur la société.»",
        reference: "*La technologie transforme en profondeur les rapports sociaux, notamment en modifiant la façon dont les individus communiquent et perçoivent leur identité collective.*",
        points: ["développement d'un argument général vers une analyse plus fine"],
      },
      {
        kind: "produce",
        prompt: "Esquissez un essai (plan) sur la responsabilité individuelle vs collective face au changement climatique.",
        reference: "Par exemple: introduction (présenter la tension entre les deux responsabilités), thèse 1 (responsabilité individuelle, exemple), thèse 2 (responsabilité collective/institutionnelle, exemple), contre-argument, conclusion nuancée.",
        points: ["plan cohérent sur un sujet abstrait"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Cet essai est bien construit, avec des arguments développés en profondeur.»",
        reference: "*Cet essai est bien construit, avec des arguments développés en profondeur.*",
        points: ["bien construit"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et présentez un sujet abstrait pour un essai C1.",
        reference: "Par exemple: *Je voudrais écrire sur les limites de la connaissance scientifique face à des phénomènes complexes.*",
        points: ["présentation claire d'un sujet abstrait approprié au C1"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-38-abstract-topics",
        cardType: "grammar",
        prompt: "Quels types de sujets sont typiques de l'essai C1, par rapport au B2?",
        shortAnswer: "Des questions sociales ou scientifiques plus abstraites: rôle de la technologie, responsabilité individuelle vs collective.",
        answer: "Le B2 reste plus concret et proche du quotidien.",
        say: "La responsabilité individuelle face au changement climatique.",
        tags: ["c1-essay"],
      },
      {
        slug: "fr-c1-38-depth-over-breadth",
        cardType: "grammar",
        prompt: "Pourquoi vaut-il mieux développer moins d'exemples mais en profondeur?",
        shortAnswer: "Multiplier les exemples sans les analyser affaiblit l'essai; la profondeur convainc plus que la quantité.",
        answer: "Un piège fréquent au C1 est de confondre richesse d'exemples et qualité d'analyse.",
        say: "Je développe cet exemple en profondeur plutôt que d'en citer dix.",
        tags: ["c1-essay"],
      },
      {
        slug: "fr-c1-38-nuanced-conclusion",
        cardType: "grammar",
        prompt: "Que doit refléter la conclusion d'un essai C1 sur un sujet complexe?",
        shortAnswer: "La nuance développée dans l'essai, pas une simplification excessive du sujet.",
        answer: "Une conclusion trop simpliste déçoit après un développement nuancé.",
        say: "La conclusion doit refléter la complexité du sujet traité.",
        tags: ["c1-essay"],
      },
      {
        slug: "fr-c1-38-structure-reuse",
        cardType: "grammar",
        prompt: "La structure de l'essai C1 diffère-t-elle fondamentalement de celle du B2?",
        shortAnswer: "Non — même plan (introduction, thèses, contre-argument, conclusion), mais argumentation plus abstraite et nuancée.",
        answer: "La structure reste un outil stable; c'est le niveau d'abstraction qui change.",
        say: "Le plan reste le même, mais l'argumentation est plus abstraite.",
        tags: ["c1-essay"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-127
  {
    moduleId: "FR-C1-127",
    videos: [
      { id: "7CohkZgNxHI", title: "GCSE French Speaking: Do you prefer going out with your friends or stay at home?", channel: "Learn French With Alexa" },
      { id: "cGFXvgwNhwY", title: "Alexa Goes Out (basic French vocabulary from Learn French With Alexa)", channel: "Learn French With Alexa" },
    ],
    goal: "Transformer une question en problématique et choisir entre plan dialectique et plan thématique.",
    body: `## De la question à la problématique

Une **question** simple (*Faut-il réguler l'IA?*) devient une **problématique** quand elle révèle une tension ou un paradoxe: *Comment réguler l'IA sans freiner l'innovation qui en fait la valeur?* La problématique oriente tout l'essai.

## Plan dialectique vs plan thématique

**Plan dialectique** (thèse/antithèse/synthèse): utile quand le sujet appelle un débat clair avec deux positions opposées. **Plan thématique** (plusieurs aspects d'une même question, sans opposition binaire): utile quand le sujet a plusieurs dimensions non contradictoires (économique, sociale, éthique).

## La conclusion qui ouvre une perspective

Au niveau C1, la conclusion ne se contente pas de résumer: elle peut **ouvrir** vers une question connexe ou une perspective future, sans développer un nouvel argument complet: *Cette question en soulève une autre, plus large encore: celle de la place de l'humain dans un monde automatisé.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la problématique, le plan dialectique | the problématique, the dialectical plan |
| ouvrir une perspective | to open a perspective |`,
    traps: `- **la problématique n'est pas simplement une reformulation de la question** — elle doit révéler une tension ou un paradoxe sous-jacent.
- **le plan dialectique convient aux sujets à deux positions opposées**, le thématique aux sujets à plusieurs dimensions non contradictoires — mal choisir nuit à la cohérence.
- **ouvrir une perspective en conclusion ne signifie pas développer un nouvel argument complet** — juste une question ou piste, brièvement évoquée.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Transformez cette question simple en problématique: «Faut-il réguler l'IA?»",
        reference: "*Comment réguler l'IA sans freiner l'innovation qui en fait la valeur?*",
        points: ["transformation correcte en problématique révélant une tension"],
      },
      {
        kind: "transform",
        prompt: "Choisissez le type de plan pour: «Les effets de la mondialisation sur l'économie, la culture et l'environnement.»",
        reference: "Plan thématique — plusieurs dimensions non contradictoires, pas un débat binaire.",
        points: ["choix correct du type de plan selon le sujet"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une conclusion qui ouvre une perspective sur le sujet de l'IA et de l'emploi.",
        reference: "Par exemple: *Cette question en soulève une autre, plus large encore: celle de la place de l'humain dans un monde de plus en plus automatisé.*",
        points: ["conclusion ouvrant une perspective sans nouvel argument développé"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Cette problématique révèle une tension entre innovation et régulation.»",
        reference: "*Cette problématique révèle une tension entre innovation et régulation.*",
        points: ["la problématique"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez la différence entre plan dialectique et plan thématique.",
        reference: "Par exemple: *Le plan dialectique convient à un débat avec deux positions opposées, le plan thématique à un sujet avec plusieurs dimensions non contradictoires.*",
        points: ["explication claire de la différence entre les deux plans"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-127-question-to-problematique",
        cardType: "grammar",
        prompt: "Comment transformer une question en problématique?",
        shortAnswer: "En révélant une tension ou un paradoxe sous-jacent, pas en reformulant simplement la question.",
        answer: "Faut-il réguler l'IA? → Comment réguler l'IA sans freiner l'innovation?",
        say: "Comment réguler l'IA sans freiner l'innovation?",
        tags: ["c1-essay"],
      },
      {
        slug: "fr-c1-127-dialectique-vs-thematique",
        cardType: "grammar",
        prompt: "Quand choisir un plan dialectique plutôt qu'un plan thématique?",
        shortAnswer: "Dialectique: sujet avec deux positions opposées. Thématique: sujet avec plusieurs dimensions non contradictoires.",
        answer: "Mal choisir le type de plan nuit à la cohérence de l'essai.",
        say: "Plan dialectique pour un débat; plan thématique pour plusieurs aspects.",
        tags: ["c1-essay"],
      },
      {
        slug: "fr-c1-127-opening-conclusion",
        cardType: "grammar",
        prompt: "Que signifie une conclusion qui ouvre une perspective?",
        shortAnswer: "Évoquer brièvement une question connexe ou future, sans développer un nouvel argument complet.",
        answer: "Une caractéristique attendue de la conclusion au niveau C1.",
        say: "Cette question en soulève une autre, plus large encore.",
        tags: ["c1-essay"],
      },
      {
        slug: "fr-c1-127-tension-not-restatement",
        cardType: "grammar",
        prompt: "Pourquoi une problématique n'est-elle pas simplement une reformulation de la question?",
        shortAnswer: "Elle doit révéler une tension ou un paradoxe, orientant ainsi tout l'essai.",
        answer: "Sans cette tension, la problématique perd sa fonction structurante.",
        say: "La problématique révèle une tension entre innovation et régulation.",
        tags: ["c1-essay"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-129
  {
    moduleId: "FR-C1-129",
    videos: [
      { id: "G4T0WnRWJpE", title: "Lettres Muettes en Français | Prononciation française", channel: "Français avec Pierre" },
      { id: "InNKSY5lXBU", title: "BASTILLE DAY! Learn about France's GRUESOME history and why we CELEBRATE the 14th of July in France!", channel: "Learn French With Alexa" },
      { id: "Y3nFWHP-Hn4", title: "DELF Pro – Exemples de lettres – Vous allez être en retard au travail, vous prévenez votre collègue.", channel: "Français Facile - Easy French" },
    ],
    goal: "Discuter des textes du domaine lettres et sciences humaines du DALF C1: société, philosophie, histoire.",
    body: `## Le domaine lettres et sciences humaines au DALF C1

Au DALF C1, les candidats choisissent un domaine (lettres et sciences humaines, ou sciences). Ce domaine couvre: philosophie (grandes questions éthiques/existentielles), sociologie (phénomènes sociaux), histoire (événements et leur interprétation).

## Lire un texte philosophique ou sociologique

Ces textes utilisent souvent des concepts abstraits nécessitant une définition implicite ou explicite: *l'aliénation, la reconnaissance, l'habitus* — repérer comment l'auteur définit ou illustre ces concepts dans le texte même.

## Débattre d'une question de société avec un vocabulaire académique

*Ce phénomène s'inscrit dans une évolution plus large de la société contemporaine.* *Cette interprétation historique reste débattue parmi les spécialistes.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| les sciences humaines, l'aliénation | humanities, alienation |
| l'habitus, la reconnaissance | habitus, recognition |`,
    traps: `- **les concepts philosophiques/sociologiques sont souvent définis implicitement dans le texte** — ne pas chercher une définition externe si le texte en fournit déjà une.
- **choisir ce domaine au DALF C1 nécessite un intérêt réel pour ces sujets abstraits** — le vocabulaire et les concepts y sont denses.
- **une interprétation historique n'est jamais la seule possible** — les textes du domaine présentent souvent des débats entre historiens.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le concept abstrait et sa définition implicite dans: «L'aliénation, c'est-à-dire la perte de soi dans un travail dénué de sens...»",
        reference: "Aliénation, définie implicitement comme «la perte de soi dans un travail dénué de sens».",
        points: ["repérage d'une définition implicite d'un concept"],
      },
      {
        kind: "transform",
        prompt: "Reformulez cette phrase académique de façon plus accessible: «Ce phénomène s'inscrit dans une évolution plus large de la société contemporaine.»",
        reference: "*Ce phénomène fait partie d'un changement plus général qui touche la société d'aujourd'hui.*",
        points: ["reformulation correcte d'une phrase académique"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une phrase discutant d'une question de société avec un vocabulaire académique.",
        reference: "Par exemple: *Cette interprétation historique reste débattue parmi les spécialistes, certains y voyant une rupture, d'autres une continuité.*",
        points: ["usage correct du vocabulaire académique pour discuter d'une question de société"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Ce concept philosophique est central dans ce texte sociologique.»",
        reference: "*Ce concept philosophique est central dans ce texte sociologique.*",
        points: ["vocabulaire du domaine lettres et sciences humaines"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et discutez d'un concept philosophique ou sociologique de votre choix.",
        reference: "Par exemple: *L'habitus, selon Bourdieu, désigne les dispositions acquises par l'individu à travers son milieu social.*",
        points: ["discussion claire d'un concept du domaine lettres et sciences humaines"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-129-domaine-coverage",
        cardType: "grammar",
        prompt: "Que couvre le domaine lettres et sciences humaines au DALF C1?",
        shortAnswer: "Philosophie, sociologie et histoire — grandes questions, phénomènes sociaux, événements et leur interprétation.",
        answer: "Un des deux domaines au choix pour l'épreuve du DALF C1.",
        say: "Philosophie, sociologie, histoire.",
        tags: ["c1-humanities"],
      },
      {
        slug: "fr-c1-129-implicit-definitions",
        cardType: "grammar",
        prompt: "Comment les concepts abstraits sont-ils souvent définis dans les textes de sciences humaines?",
        shortAnswer: "De façon implicite ou explicite dans le texte même, pas forcément avec une définition formelle isolée.",
        answer: "Il faut repérer cette définition en contexte, pas seulement reconnaître le mot.",
        say: "L'aliénation, c'est-à-dire la perte de soi dans un travail dénué de sens.",
        tags: ["c1-humanities"],
      },
      {
        slug: "fr-c1-129-historical-interpretation",
        cardType: "grammar",
        prompt: "Les interprétations historiques sont-elles toujours consensuelles?",
        shortAnswer: "Non — les textes présentent souvent des débats entre historiens, pas une seule vérité établie.",
        answer: "Reconnaître ce débat fait partie de la compréhension fine d'un texte historique.",
        say: "Cette interprétation historique reste débattue parmi les spécialistes.",
        tags: ["c1-humanities"],
      },
      {
        slug: "fr-c1-129-key-concepts",
        cardType: "grammar",
        prompt: "Quels concepts clés reviennent souvent en sociologie et philosophie au niveau C1?",
        shortAnswer: "L'aliénation, la reconnaissance, l'habitus, entre autres concepts théoriques fréquents.",
        answer: "Connaître ces concepts facilite la lecture de textes académiques du domaine.",
        say: "L'habitus, la reconnaissance, l'aliénation.",
        tags: ["c1-humanities"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-130
  {
    moduleId: "FR-C1-130",
    videos: [
      { id: "P05BcTVmdEE", title: "The True Story Behind This Popular French Song: Dominique by The Singing Nun", channel: "Comme une Française" },
      { id: "TX0aHIjNQyg", title: "Expression de la Cause (Car, Parce que, Puisque)", channel: "Français avec Pierre" },
      { id: "Z5CV1lNbYxY", title: "How do you Express a Hypothesis in French with SI? | 5-Minute French Lesson", channel: "The perfect French with Dylane" },
    ],
    goal: "Lire et résumer des textes de vulgarisation scientifique: données, causes, effets, hypothèses.",
    body: `## Le domaine sciences au DALF C1

L'autre domaine possible couvre les textes de vulgarisation scientifique: biologie, physique, environnement, technologie — présentés pour un public non spécialiste mais exigeant.

## Décrire des données scientifiques

*Les résultats montrent une corrélation entre X et Y.* **Attention**: corrélation ≠ causalité — un texte rigoureux distingue ces deux notions, et vous devez le remarquer en lisant.

## Formuler des hypothèses à la manière scientifique

*Les chercheurs supposent que ce phénomène serait dû à...* **(conditionnel pour une hypothèse non confirmée)**, *Les chercheurs ont démontré que ce phénomène est dû à...* **(indicatif pour un fait établi)**.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la corrélation, la causalité | correlation, causation |
| une hypothèse, démontrer | a hypothesis, to demonstrate |`,
    traps: `- **corrélation et causalité sont souvent confondues**, même dans certains textes de vulgarisation — toujours vérifier si le texte fait bien la distinction.
- **le conditionnel pour une hypothèse non confirmée** (serait dû à) contraste avec **l'indicatif pour un fait établi** (est dû à) — un indice grammatical précieux pour évaluer le degré de certitude.
- **la vulgarisation scientifique peut simplifier à l'excès** — rester attentif à la perte de nuance par rapport à la recherche originale.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la nuance: «Les chercheurs supposent que ce phénomène serait dû à... Les chercheurs ont démontré que ce phénomène est dû à...»",
        reference: "hypothèse non confirmée (conditionnel), fait établi (indicatif).",
        points: ["distinction entre hypothèse et fait établi par le mode verbal"],
      },
      {
        kind: "transform",
        prompt: "Identifiez l'erreur possible: «Cette étude montre une corrélation, donc X cause Y.»",
        reference: "Erreur: corrélation n'implique pas causalité — l'étude montre seulement un lien statistique, pas une preuve de cause.",
        points: ["reconnaissance de l'erreur corrélation/causalité"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une phrase formulant une hypothèse non confirmée avec le conditionnel.",
        reference: "Par exemple: *Les chercheurs supposent que ce changement climatique serait en partie dû à l'activité humaine, bien que d'autres facteurs restent à explorer.*",
        points: ["usage correct du conditionnel pour une hypothèse"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Les résultats montrent une corrélation, mais pas nécessairement une causalité.»",
        reference: "*Les résultats montrent une corrélation, mais pas nécessairement une causalité.*",
        points: ["corrélation", "causalité"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez la différence entre corrélation et causalité.",
        reference: "Par exemple: *Une corrélation signifie que deux phénomènes évoluent ensemble, sans que l'un cause nécessairement l'autre.*",
        points: ["explication claire de la distinction corrélation/causalité"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-130-correlation-causation",
        cardType: "grammar",
        prompt: "Quelle distinction cruciale faut-il repérer dans un texte scientifique?",
        shortAnswer: "Corrélation (deux phénomènes liés statistiquement) vs causalité (l'un provoque l'autre).",
        answer: "Un texte rigoureux distingue ces deux notions; une confusion est une faiblesse argumentative.",
        say: "Les résultats montrent une corrélation, pas nécessairement une causalité.",
        tags: ["c1-sciences"],
      },
      {
        slug: "fr-c1-130-conditional-hypothesis",
        cardType: "grammar",
        prompt: "Comment le mode verbal signale-t-il le degré de certitude d'une affirmation scientifique?",
        shortAnswer: "Conditionnel pour une hypothèse non confirmée (serait dû à), indicatif pour un fait établi (est dû à).",
        answer: "Un indice grammatical précieux pour évaluer la fiabilité d'une affirmation scientifique.",
        say: "Ce phénomène serait dû à... (hypothèse) vs est dû à... (fait établi)",
        tags: ["c1-sciences"],
      },
      {
        slug: "fr-c1-130-popularization-simplification",
        cardType: "grammar",
        prompt: "Quel risque présente la vulgarisation scientifique?",
        shortAnswer: "Une simplification excessive qui peut faire perdre des nuances importantes de la recherche originale.",
        answer: "Rester attentif à cette perte de nuance en lisant des textes de vulgarisation.",
        say: "La vulgarisation peut simplifier à l'excès des résultats nuancés.",
        tags: ["c1-sciences"],
      },
      {
        slug: "fr-c1-130-domain-choice",
        cardType: "grammar",
        prompt: "Que couvre le domaine sciences au DALF C1?",
        shortAnswer: "Des textes de vulgarisation scientifique: biologie, physique, environnement, technologie, pour un public non spécialiste.",
        answer: "L'autre domaine au choix, en alternative aux lettres et sciences humaines.",
        say: "Biologie, physique, environnement, technologie.",
        tags: ["c1-sciences"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-131
  {
    moduleId: "FR-C1-131",
    videos: [
      { id: "0j0SNIp9BTQ", title: "Chanter (to sing) — Future Tense (French verbs conjugated by Learn French With Alexa)", channel: "Learn French With Alexa" },
      { id: "2cYZfyeySVA", title: "French Made Easy: Le Futur Simple", channel: "Learn French With Alexa" },
      { id: "9Yxi4Imf2wM", title: "Le FUTUR SIMPLE in French - How to use WILL in French | French grammar", channel: "The perfect French with Dylane" },
    ],
    goal: "Discuter des questions économiques avec un vocabulaire précis au niveau C1.",
    body: `## Vocabulaire économique avancé

| Mot | Sens |
|---|---|
| **la mondialisation, les inégalités** | globalization, inequalities |
| **l'avenir du travail, l'automatisation** | the future of work, automation |
| **la redistribution des richesses** | wealth redistribution |
| **le PIB, la croissance** | GDP, growth |

## Discuter de la mondialisation avec nuance

*La mondialisation a permis une réduction de la pauvreté extrême à l'échelle mondiale, tout en accentuant les inégalités au sein même des pays développés.* (deux échelles d'analyse à distinguer: mondiale et nationale)

## L'avenir du travail: un débat économique et social

*L'automatisation pourrait détruire certains emplois tout en créant de nouveaux métiers encore difficiles à anticiper.* Le débat oppose souvent une vision optimiste (adaptation du marché) et une vision pessimiste (destruction nette d'emplois).

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| l'automatisation, la redistribution | automation, redistribution |
| le PIB | GDP |`,
    traps: `- **la mondialisation a des effets différents selon l'échelle d'analyse** (mondiale vs nationale) — ne pas généraliser sans préciser l'échelle.
- **le débat sur l'automatisation oppose deux visions légitimes**, pas une vérité unique à défendre absolument.
- **le PIB mesure la production, pas directement le bien-être** — une nuance importante dans les débats économiques contemporains.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez l'échelle d'analyse: «La mondialisation a réduit la pauvreté mondiale, mais accentué les inégalités nationales.»",
        reference: "Deux échelles distinctes: mondiale (réduction de la pauvreté) et nationale (inégalités accentuées).",
        points: ["distinction entre les échelles d'analyse économique"],
      },
      {
        kind: "transform",
        prompt: "Présentez les deux visions du débat sur l'automatisation.",
        reference: "*Certains estiment que l'automatisation détruira massivement des emplois, tandis que d'autres pensent que le marché s'adaptera en créant de nouveaux métiers.*",
        points: ["présentation équilibrée du débat sur l'automatisation"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une phrase nuançant la notion de PIB comme mesure du bien-être.",
        reference: "Par exemple: *Le PIB mesure la production économique, mais ne reflète pas nécessairement le bien-être réel de la population.*",
        points: ["nuance correcte sur la limite du PIB"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «La redistribution des richesses reste un sujet de débat économique majeur.»",
        reference: "*La redistribution des richesses reste un sujet de débat économique majeur.*",
        points: ["la redistribution des richesses"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et discutez de l'avenir du travail face à l'automatisation.",
        reference: "Par exemple: *L'automatisation transformera le marché du travail, mais son impact net sur l'emploi reste débattu.*",
        points: ["discussion nuancée de l'avenir du travail"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-131-scale-of-analysis",
        cardType: "grammar",
        prompt: "Pourquoi faut-il préciser l'échelle d'analyse en discutant de la mondialisation?",
        shortAnswer: "Ses effets diffèrent selon l'échelle: réduction de la pauvreté mondiale, mais inégalités nationales accentuées.",
        answer: "Généraliser sans préciser l'échelle produit une analyse confuse ou trompeuse.",
        say: "La mondialisation a réduit la pauvreté mondiale, mais accentué les inégalités nationales.",
        tags: ["c1-economics"],
      },
      {
        slug: "fr-c1-131-automation-debate",
        cardType: "grammar",
        prompt: "Quelles sont les deux visions du débat sur l'automatisation du travail?",
        shortAnswer: "Vision pessimiste (destruction nette d'emplois) vs vision optimiste (adaptation du marché, nouveaux métiers).",
        answer: "Deux positions légitimes, pas une vérité unique à défendre absolument.",
        say: "Certains craignent la destruction d'emplois, d'autres l'adaptation du marché.",
        tags: ["c1-economics"],
      },
      {
        slug: "fr-c1-131-pib-limits",
        cardType: "grammar",
        prompt: "Le PIB mesure-t-il le bien-être réel d'une population?",
        shortAnswer: "Non — il mesure la production économique, pas directement le bien-être.",
        answer: "Une nuance importante dans les débats économiques contemporains sur les indicateurs alternatifs.",
        say: "Le PIB mesure la production, pas le bien-être réel.",
        tags: ["c1-economics"],
      },
      {
        slug: "fr-c1-131-vocabulary",
        cardType: "grammar",
        prompt: "Quel vocabulaire économique avancé est utile à ce niveau?",
        shortAnswer: "La mondialisation, les inégalités, l'automatisation, la redistribution des richesses, le PIB.",
        answer: "Ce vocabulaire structure les discussions économiques de niveau C1.",
        say: "La mondialisation, l'automatisation, la redistribution.",
        tags: ["c1-economics"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-132
  {
    moduleId: "FR-C1-132",
    goal: "Peser les compromis des politiques environnementales les unes contre les autres.",
    body: `## La transition écologique: des compromis, pas de solution parfaite

Chaque politique environnementale implique des compromis: le nucléaire réduit les émissions de CO2 mais pose des questions de déchets radioactifs; la taxation carbone réduit les émissions mais peut pénaliser les ménages modestes sans mesures d'accompagnement.

## Vocabulaire pour peser les compromis

*Au prix de..., en contrepartie de..., ce choix implique de sacrifier... pour gagner...* permettent d'exprimer clairement qu'une politique a un coût en échange d'un bénéfice.

## Comparer deux politiques environnementales

*Si la taxation carbone a l'avantage de modifier les comportements rapidement, elle risque, au prix d'une forte opposition sociale, de ne pas être tenable politiquement sur la durée.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la transition écologique, le compromis | ecological transition, trade-off |
| au prix de, en contrepartie de | at the cost of, in exchange for |`,
    traps: `- **aucune politique environnementale n'est sans compromis** — présenter une politique comme une solution parfaite affaiblit l'analyse.
- **au prix de et en contrepartie de sont des formules utiles pour exprimer un compromis**, pas de simples connecteurs neutres.
- **comparer deux politiques nécessite de préciser les critères de comparaison** (coût social, efficacité environnementale, faisabilité politique).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le compromis: «Le nucléaire réduit les émissions de CO2, mais pose des questions de déchets radioactifs.»",
        reference: "Bénéfice (réduction des émissions) au prix d'un coût (gestion des déchets).",
        points: ["identification correcte d'un compromis environnemental"],
      },
      {
        kind: "transform",
        prompt: "Exprimez ce compromis avec au prix de: «La taxation carbone réduit les émissions, mais pénalise les ménages modestes.»",
        reference: "*La taxation carbone réduit les émissions, au prix d'une pénalisation des ménages modestes sans mesures d'accompagnement.*",
        points: ["usage correct de au prix de pour exprimer un compromis"],
      },
      {
        kind: "produce",
        prompt: "Comparez deux politiques environnementales en précisant vos critères de comparaison.",
        reference: "Par exemple: *En termes d'efficacité environnementale, le nucléaire surpasse les énergies fossiles, mais en termes de faisabilité politique, les énergies renouvelables rencontrent moins d'opposition.*",
        points: ["comparaison claire avec critères précisés"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Ce choix implique de sacrifier une partie de la croissance économique pour préserver l'environnement.»",
        reference: "*Ce choix implique de sacrifier une partie de la croissance économique pour préserver l'environnement.*",
        points: ["ce choix implique de sacrifier"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et pesez les compromis d'une politique environnementale de votre choix.",
        reference: "Par exemple: *La transition vers les énergies renouvelables demande des investissements importants, mais elle permet de réduire la dépendance aux énergies fossiles à long terme.*",
        points: ["discussion claire d'un compromis environnemental"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-132-no-perfect-solution",
        cardType: "grammar",
        prompt: "Pourquoi n'existe-t-il pas de politique environnementale sans compromis?",
        shortAnswer: "Chaque choix implique des coûts (sociaux, économiques, techniques) en échange de bénéfices environnementaux.",
        answer: "Présenter une politique comme parfaite affaiblit la crédibilité de l'analyse.",
        say: "Le nucléaire réduit les émissions, mais pose des questions de déchets.",
        tags: ["c1-environment"],
      },
      {
        slug: "fr-c1-132-au-prix-de",
        cardType: "grammar",
        prompt: "Comment exprimer un compromis avec au prix de?",
        shortAnswer: "«La taxation carbone réduit les émissions, au prix d'une pénalisation des ménages modestes.»",
        answer: "Formule utile pour exprimer qu'un bénéfice a un coût correspondant.",
        say: "Au prix de, en contrepartie de.",
        tags: ["c1-environment"],
      },
      {
        slug: "fr-c1-132-comparison-criteria",
        cardType: "grammar",
        prompt: "Que faut-il préciser pour comparer deux politiques environnementales?",
        shortAnswer: "Les critères de comparaison: coût social, efficacité environnementale, faisabilité politique.",
        answer: "Sans ces critères explicites, la comparaison reste vague et peu convaincante.",
        say: "En termes d'efficacité... en termes de faisabilité politique...",
        tags: ["c1-environment"],
      },
      {
        slug: "fr-c1-132-vocabulary",
        cardType: "grammar",
        prompt: "Quel vocabulaire aide à peser des compromis environnementaux?",
        shortAnswer: "la transition écologique, le compromis, au prix de, en contrepartie de.",
        answer: "Ce vocabulaire structure une discussion nuancée sur les politiques environnementales.",
        say: "La transition écologique implique des compromis.",
        tags: ["c1-environment"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-133
  {
    moduleId: "FR-C1-133",
    goal: "Débattre des effets sociaux de la technologie à un niveau abstrait: IA, surveillance, souveraineté numérique.",
    body: `## Vocabulaire de la technologie et de la société à un niveau abstrait

| Mot | Sens |
|---|---|
| **la surveillance de masse** | mass surveillance |
| **la souveraineté numérique** | digital sovereignty |
| **l'autonomisation algorithmique** | algorithmic autonomy/empowerment |
| **le capitalisme de surveillance** | surveillance capitalism |

## La souveraineté numérique: un enjeu géopolitique

Les pays cherchent à réduire leur dépendance aux géants technologiques étrangers (données, infrastructures cloud) — un enjeu à la fois économique, politique et de sécurité nationale.

## Le capitalisme de surveillance: un concept théorique

Désigne un modèle économique où la collecte massive de données personnelles devient la ressource principale de valeur pour les entreprises technologiques, souvent sans un consentement pleinement informé des utilisateurs.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la souveraineté numérique, la surveillance de masse | digital sovereignty, mass surveillance |
| le capitalisme de surveillance | surveillance capitalism |`,
    traps: `- **la souveraineté numérique n'est pas qu'une question technique** — c'est aussi un enjeu politique et de sécurité nationale.
- **le capitalisme de surveillance est un concept théorique précis**, pas simplement une critique générale de la publicité en ligne.
- **l'autonomisation algorithmique peut être positive ou négative selon le contexte** — ne pas la traiter comme nécessairement bonne ou mauvaise.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sujet: «la souveraineté numérique, le capitalisme de surveillance, la surveillance de masse.»",
        reference: "digital sovereignty, surveillance capitalism, mass surveillance.",
        points: ["compréhension du vocabulaire technologique abstrait"],
      },
      {
        kind: "transform",
        prompt: "Expliquez pourquoi la souveraineté numérique est aussi un enjeu politique, pas seulement technique.",
        reference: "*La dépendance aux géants technologiques étrangers pose des questions de sécurité nationale et d'autonomie décisionnelle, pas seulement des questions d'infrastructure.*",
        points: ["explication correcte des multiples dimensions de l'enjeu"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une définition du capitalisme de surveillance en vos propres termes.",
        reference: "Par exemple: *Le capitalisme de surveillance désigne un modèle économique où la collecte massive de données personnelles devient la ressource principale de valeur pour les entreprises technologiques.*",
        points: ["définition claire et correcte du concept"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «La souveraineté numérique est devenue un enjeu géopolitique majeur.»",
        reference: "*La souveraineté numérique est devenue un enjeu géopolitique majeur.*",
        points: ["la souveraineté numérique"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et débattez des effets de la surveillance de masse sur la société.",
        reference: "Par exemple: *La surveillance de masse, justifiée par la sécurité, pose aussi des questions fondamentales sur les libertés individuelles.*",
        points: ["débat clair et nuancé sur un enjeu technologique abstrait"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-133-souverainete-numerique",
        cardType: "grammar",
        prompt: "Pourquoi la souveraineté numérique est-elle un enjeu géopolitique, pas seulement technique?",
        shortAnswer: "La dépendance aux géants technologiques étrangers touche à la sécurité nationale et à l'autonomie décisionnelle d'un pays.",
        answer: "Un enjeu à la fois économique, politique et de sécurité nationale.",
        say: "La souveraineté numérique est devenue un enjeu géopolitique majeur.",
        tags: ["c1-technology"],
      },
      {
        slug: "fr-c1-133-surveillance-capitalism",
        cardType: "grammar",
        prompt: "Qu'est-ce que le capitalisme de surveillance?",
        shortAnswer: "Un modèle économique où la collecte massive de données personnelles devient la ressource principale de valeur pour les entreprises.",
        answer: "Un concept théorique précis, pas simplement une critique générale de la publicité en ligne.",
        say: "Le capitalisme de surveillance repose sur la collecte massive de données.",
        tags: ["c1-technology"],
      },
      {
        slug: "fr-c1-133-algorithmic-autonomy",
        cardType: "grammar",
        prompt: "L'autonomisation algorithmique est-elle nécessairement positive?",
        shortAnswer: "Non — elle peut être positive ou négative selon le contexte, pas un phénomène intrinsèquement bon ou mauvais.",
        answer: "Une analyse nuancée évite de juger ce concept de façon absolue.",
        say: "L'autonomisation algorithmique peut émanciper ou aliéner selon le contexte.",
        tags: ["c1-technology"],
      },
      {
        slug: "fr-c1-133-mass-surveillance",
        cardType: "grammar",
        prompt: "Quelle tension la surveillance de masse soulève-t-elle?",
        shortAnswer: "Entre la sécurité qu'elle est censée garantir et les libertés individuelles qu'elle peut menacer.",
        answer: "Un débat classique mais qui prend une nouvelle ampleur avec les technologies modernes.",
        say: "La surveillance de masse pose des questions sur les libertés individuelles.",
        tags: ["c1-technology"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-134
  {
    moduleId: "FR-C1-134",
    videos: [
      { id: "qAXZQ2OiXcw", title: "Regional Differences in the French Language", channel: "Comme une Française" },
      { id: "BkTcbQC-qAk", title: "An amazing app to learn French and other languages!", channel: "Learn French With Alexa" },
      { id: "dVpN8VQbjvk", title: "How European Are the French? (Easy Languages Collaboration) | Easy French 206", channel: "Easy French" },
    ],
    goal: "Discuter de la langue, de la culture et de l'identité dans le monde francophone.",
    body: `## La francophonie: bien plus que la France

La **francophonie** désigne l'ensemble des locuteurs et pays où le français a un statut officiel ou culturel important: Québec, Belgique, Suisse, de nombreux pays d'Afrique subsaharienne et du Maghreb, où le français coexiste souvent avec des langues locales.

## La politique linguistique: un enjeu identitaire

Certains pays francophones débattent du statut du français face aux langues locales (politique d'enseignement, langue officielle unique ou plurilinguisme reconnu) — un enjeu lié à l'identité nationale et à l'héritage colonial pour certains pays.

## Les langues régionales de France

La France compte aussi des langues régionales historiques (breton, occitan, basque, alsacien, créole) dont le statut et la transmission font débat face à la politique linguistique centralisatrice traditionnelle.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la francophonie, le plurilinguisme | the French-speaking world, multilingualism |
| les langues régionales | regional languages |`,
    traps: `- **la francophonie ne se limite pas à la France** — c'est un ensemble international de locuteurs et de pays, avec des réalités linguistiques et culturelles très diverses.
- **le statut du français dans certains pays africains est lié à l'héritage colonial**, un sujet sensible à traiter avec nuance.
- **les langues régionales de France ne sont pas de simples dialectes du français** — ce sont souvent des langues distinctes avec leur propre histoire.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez l'étendue de la francophonie: Québec, Belgique, Sénégal, Vietnam (historiquement).",
        reference: "Tous font partie de la francophonie à des degrés divers, bien au-delà de la seule France.",
        points: ["compréhension de l'étendue internationale de la francophonie"],
      },
      {
        kind: "transform",
        prompt: "Nuancez cette affirmation: «Le français est juste la langue de la France.»",
        reference: "*Le français est la langue officielle ou culturelle de nombreux pays à travers le monde, formant ce qu'on appelle la francophonie.*",
        points: ["nuance correcte sur l'étendue internationale du français"],
      },
      {
        kind: "produce",
        prompt: "Discutez en 2-3 phrases du débat sur le statut des langues régionales en France.",
        reference: "Par exemple: *Les langues régionales comme le breton ou l'occitan ont longtemps été marginalisées par la politique linguistique centralisatrice. Aujourd'hui, leur transmission et leur reconnaissance restent un sujet de débat.*",
        points: ["discussion nuancée du débat sur les langues régionales"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «La francophonie regroupe des pays très divers sur le plan culturel et linguistique.»",
        reference: "*La francophonie regroupe des pays très divers sur le plan culturel et linguistique.*",
        points: ["la francophonie"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et discutez de l'enjeu identitaire lié à la politique linguistique dans un pays francophone.",
        reference: "Par exemple: *Dans certains pays, le choix entre français et langues locales comme langue d'enseignement touche directement à l'identité nationale.*",
        points: ["discussion claire d'un enjeu identitaire lié à la langue"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-134-francophonie-scope",
        cardType: "grammar",
        prompt: "Que désigne la francophonie?",
        shortAnswer: "L'ensemble des locuteurs et pays où le français a un statut officiel ou culturel important, bien au-delà de la France.",
        answer: "Québec, Belgique, Suisse, de nombreux pays d'Afrique et du Maghreb en font partie.",
        say: "La francophonie regroupe des pays très divers.",
        tags: ["c1-language-identity"],
      },
      {
        slug: "fr-c1-134-colonial-heritage",
        cardType: "grammar",
        prompt: "Pourquoi le statut du français dans certains pays africains est-il un sujet sensible?",
        shortAnswer: "Il est lié à l'héritage colonial et au débat sur la place des langues locales face au français.",
        answer: "Un sujet nécessitant nuance et prudence dans le traitement.",
        say: "Le statut du français est lié à l'histoire coloniale dans certains pays.",
        tags: ["c1-language-identity"],
      },
      {
        slug: "fr-c1-134-regional-languages",
        cardType: "grammar",
        prompt: "Les langues régionales de France sont-elles de simples dialectes du français?",
        shortAnswer: "Non — ce sont souvent des langues distinctes (breton, occitan, basque) avec leur propre histoire.",
        answer: "Leur statut et transmission font débat face à la politique linguistique centralisatrice.",
        say: "Le breton, l'occitan, le basque sont des langues distinctes.",
        tags: ["c1-language-identity"],
      },
      {
        slug: "fr-c1-134-plurilingualism-debate",
        cardType: "grammar",
        prompt: "Quel débat touche la politique linguistique de certains pays francophones?",
        shortAnswer: "Le statut du français face aux langues locales: langue officielle unique ou plurilinguisme reconnu.",
        answer: "Un enjeu identitaire majeur dans de nombreux pays francophones.",
        say: "Le débat entre langue officielle unique et plurilinguisme reconnu.",
        tags: ["c1-language-identity"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-135
  {
    moduleId: "FR-C1-135",
    videos: [
      { id: "7Qc9b3uQn60", title: "20 French Advanced Adjectives to Boost your French Vocabulary", channel: "The perfect French with Dylane" },
      { id: "dPRBkFpl6IA", title: "Basic French Vocabulary: 'BODY' Words (Le Corps)", channel: "Learn French With Alexa" },
      { id: "mwIxRNrbnSs", title: "Test Your French Vocabulary - 30 Questions", channel: "The perfect French with Dylane" },
    ],
    goal: "Lire des textes sur le droit et les institutions, et comprendre le fonctionnement des décisions européennes en grandes lignes.",
    body: `## Vocabulaire juridique de base

| Mot | Sens |
|---|---|
| **une loi, un décret** | a law, a decree |
| **la jurisprudence** | case law |
| **ratifier un traité** | to ratify a treaty |
| **une directive européenne** | an EU directive |

## Comment les décisions européennes sont prises (en grandes lignes)

La **Commission européenne** propose une législation; le **Parlement européen** et le **Conseil de l'UE** (représentant les gouvernements nationaux) doivent l'adopter ensemble (procédure de codécision la plus fréquente); une **directive** doit ensuite être transposée dans le droit national de chaque État membre.

## Loi, décret, directive: des niveaux différents

Une **loi** est votée par le Parlement national; un **décret** est pris par le gouvernement pour appliquer une loi; une **directive européenne** fixe un objectif que chaque pays doit atteindre selon ses propres moyens législatifs.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la jurisprudence, ratifier | case law, to ratify |
| une directive européenne | an EU directive |`,
    traps: `- **une directive européenne n'est pas directement applicable** — elle doit être transposée dans le droit national de chaque pays, contrairement à un règlement européen.
- **loi et décret ne sont pas pris par la même institution** — loi (Parlement), décret (gouvernement) — ne pas les confondre.
- **la procédure de codécision implique deux institutions** (Parlement et Conseil), pas une seule décision unilatérale.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le niveau: *une loi, un décret, une directive européenne.*",
        reference: "votée par le Parlement national, prise par le gouvernement, fixant un objectif européen à transposer.",
        points: ["compréhension des différents niveaux juridiques"],
      },
      {
        kind: "transform",
        prompt: "Expliquez la différence entre une directive et un règlement européen.",
        reference: "*Une directive fixe un objectif que chaque pays transpose dans son droit national, tandis qu'un règlement est directement applicable sans transposition.*",
        points: ["explication correcte de la différence directive/règlement"],
      },
      {
        kind: "produce",
        prompt: "Décrivez en 2-3 phrases le processus de codécision européenne.",
        reference: "Par exemple: *La Commission européenne propose une législation. Le Parlement européen et le Conseil de l'UE doivent ensuite l'adopter ensemble pour qu'elle entre en vigueur.*",
        points: ["description correcte du processus de codécision"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Cette directive européenne doit être transposée dans le droit national de chaque pays membre.»",
        reference: "*Cette directive européenne doit être transposée dans le droit national de chaque pays membre.*",
        points: ["une directive européenne, transposer"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez la différence entre une loi et un décret.",
        reference: "Par exemple: *Une loi est votée par le Parlement, tandis qu'un décret est pris par le gouvernement pour l'appliquer.*",
        points: ["explication claire de la différence entre loi et décret"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-135-loi-vs-decret",
        cardType: "grammar",
        prompt: "Quelle est la différence entre une loi et un décret?",
        shortAnswer: "Une loi est votée par le Parlement national; un décret est pris par le gouvernement pour l'appliquer.",
        answer: "Deux institutions différentes, deux niveaux de la hiérarchie des normes.",
        say: "Une loi est votée par le Parlement; un décret est pris par le gouvernement.",
        tags: ["c1-law-institutions"],
      },
      {
        slug: "fr-c1-135-directive-vs-reglement",
        cardType: "grammar",
        prompt: "Quelle est la différence entre une directive et un règlement européen?",
        shortAnswer: "La directive fixe un objectif à transposer dans le droit national; le règlement est directement applicable.",
        answer: "Une nuance juridique importante dans le fonctionnement de l'Union européenne.",
        say: "Une directive doit être transposée; un règlement est directement applicable.",
        tags: ["c1-law-institutions"],
      },
      {
        slug: "fr-c1-135-codecision",
        cardType: "grammar",
        prompt: "Comment fonctionne la procédure de codécision européenne en grandes lignes?",
        shortAnswer: "La Commission propose, le Parlement européen et le Conseil de l'UE doivent adopter ensemble la législation.",
        answer: "Deux institutions, pas une décision unilatérale d'une seule d'entre elles.",
        say: "La Commission propose, le Parlement et le Conseil adoptent ensemble.",
        tags: ["c1-law-institutions"],
      },
      {
        slug: "fr-c1-135-jurisprudence",
        cardType: "grammar",
        prompt: "Que signifie la jurisprudence?",
        shortAnswer: "L'ensemble des décisions de justice qui créent un précédent ou une interprétation du droit (case law).",
        answer: "Un concept juridique central dans les systèmes de droit s'appuyant sur les décisions passées.",
        say: "La jurisprudence guide l'interprétation des lois.",
        tags: ["c1-law-institutions"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-136
  {
    moduleId: "FR-C1-136",
    goal: "Discuter de questions éthiques en médecine et en science au niveau C1.",
    body: `## Vocabulaire de la santé, de l'éthique et de la bioéthique

| Mot | Sens |
|---|---|
| **le consentement éclairé** | informed consent |
| **l'acharnement thérapeutique** | aggressive/futile medical treatment |
| **l'euthanasie, les soins palliatifs** | euthanasia, palliative care |
| **la procréation médicalement assistée (PMA)** | medically assisted reproduction |

## Le débat sur la fin de vie

*L'euthanasie pose une tension entre le respect de l'autonomie du patient et la protection de la vie humaine, un principe fondamental du droit.* Ce débat varie fortement selon les pays et leurs traditions juridiques/religieuses.

## Peser les arguments éthiques avec nuance

*Si le progrès médical permet de prolonger la vie, il soulève aussi la question de savoir jusqu'où il est légitime d'intervenir, notamment en cas d'acharnement thérapeutique.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| le consentement éclairé, l'euthanasie | informed consent, euthanasia |
| l'acharnement thérapeutique | aggressive/futile treatment |`,
    traps: `- **les débats bioéthiques varient fortement selon les pays** — ne pas présenter une position comme universellement acceptée.
- **l'acharnement thérapeutique désigne un traitement jugé disproportionné ou inutile**, pas simplement «beaucoup de traitement».
- **le consentement éclairé implique une information complète et compréhensible**, pas seulement une signature formelle.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sujet: *le consentement éclairé, l'euthanasie, l'acharnement thérapeutique.*",
        reference: "informed consent, euthanasia, aggressive/futile treatment.",
        points: ["compréhension du vocabulaire bioéthique"],
      },
      {
        kind: "transform",
        prompt: "Nuancez cette affirmation: «L'euthanasie devrait être autorisée partout.»",
        reference: "*L'euthanasie pose une tension entre l'autonomie du patient et la protection de la vie, et les positions varient fortement selon les pays et leurs traditions.*",
        points: ["nuance correcte sur un sujet bioéthique sensible"],
      },
      {
        kind: "produce",
        prompt: "Présentez en 2-3 phrases le dilemme de l'acharnement thérapeutique.",
        reference: "Par exemple: *Le progrès médical permet de prolonger la vie, mais cela soulève la question de savoir jusqu'où il est légitime d'intervenir quand les traitements deviennent disproportionnés.*",
        points: ["présentation nuancée du dilemme éthique"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Le consentement éclairé est essentiel avant toute intervention médicale.»",
        reference: "*Le consentement éclairé est essentiel avant toute intervention médicale.*",
        points: ["le consentement éclairé"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et discutez d'un dilemme bioéthique avec nuance.",
        reference: "Par exemple: *La procréation médicalement assistée soulève des questions éthiques complexes sur les limites de l'intervention médicale dans la reproduction.*",
        points: ["discussion nuancée d'un enjeu bioéthique"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-136-euthanasia-tension",
        cardType: "grammar",
        prompt: "Quelle tension le débat sur l'euthanasie soulève-t-il?",
        shortAnswer: "Entre le respect de l'autonomie du patient et la protection de la vie humaine.",
        answer: "Un débat qui varie fortement selon les pays et leurs traditions juridiques/religieuses.",
        say: "L'euthanasie pose une tension entre autonomie et protection de la vie.",
        tags: ["c1-bioethics"],
      },
      {
        slug: "fr-c1-136-acharnement-therapeutique",
        cardType: "grammar",
        prompt: "Que signifie l'acharnement thérapeutique?",
        shortAnswer: "Un traitement médical jugé disproportionné ou inutile par rapport au bénéfice attendu, pas simplement «beaucoup de traitement».",
        answer: "Un concept précis dans le débat sur la fin de vie et les soins palliatifs.",
        say: "L'acharnement thérapeutique pose des questions sur les limites de l'intervention médicale.",
        tags: ["c1-bioethics"],
      },
      {
        slug: "fr-c1-136-informed-consent",
        cardType: "grammar",
        prompt: "Qu'implique réellement le consentement éclairé?",
        shortAnswer: "Une information complète et compréhensible pour le patient, pas seulement une signature formelle.",
        answer: "Un principe éthique central en médecine, qui dépasse la simple formalité administrative.",
        say: "Le consentement éclairé est essentiel avant toute intervention médicale.",
        tags: ["c1-bioethics"],
      },
      {
        slug: "fr-c1-136-country-variation",
        cardType: "grammar",
        prompt: "Les débats bioéthiques sont-ils identiques dans tous les pays?",
        shortAnswer: "Non — ils varient fortement selon les traditions juridiques, religieuses et culturelles de chaque pays.",
        answer: "Ne pas présenter une position comme universellement acceptée sur ces sujets sensibles.",
        say: "Les positions sur l'euthanasie varient selon les pays.",
        tags: ["c1-bioethics"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-39
  {
    moduleId: "FR-C1-39",
    videos: [
      { id: "obqfmQpSbao", title: "Les pronoms EN et Y en moins de 5 minutes !", channel: "Français avec Pierre" },
      { id: "Qe5RoTfsAF4", title: "Victor Hugo en moins de 7 minutes ! (Par Charlotte, la sœur de Pierre ! )", channel: "Français avec Pierre" },
      { id: "1B0SsWCuiqU", title: "Poser une question OR Demander une question? | 3-Minute French Lesson", channel: "The perfect French with Dylane" },
    ],
    goal: "Présenter un exposé académique de 10 minutes à partir d'un dossier: plan, transitions, minutage.",
    body: `## La structure de l'exposé académique

1. **Introduction**: présenter le sujet, la problématique tirée du dossier, et annoncer le plan.
2. **Développement**: 2-3 parties, chacune développant un aspect de la problématique avec des éléments tirés du dossier.
3. **Conclusion**: synthétiser et, éventuellement, ouvrir une perspective.

## Les transitions entre parties

*Après avoir examiné [partie 1], il convient à présent de s'interroger sur [partie 2].* Les transitions explicites aident l'auditoire à suivre la structure de l'exposé oral, contrairement à l'écrit où les sous-titres peuvent suffire.

## Gérer le minutage de 10 minutes

Répartir le temps: introduction (1-2 min), chaque partie du développement (3-4 min), conclusion (1-2 min) — s'entraîner à voix haute pour calibrer son débit et ne pas dépasser le temps imparti.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| le dossier, les transitions | the document set, transitions |
| le minutage | the timing |`,
    traps: `- **les transitions explicites sont essentielles à l'oral**, contrairement à l'écrit où la structure visuelle (paragraphes, titres) peut suffire.
- **s'entraîner à voix haute est indispensable pour calibrer le minutage** — une estimation mentale seule est souvent imprécise.
- **l'exposé doit s'appuyer sur le dossier fourni**, pas seulement sur des connaissances générales du candidat.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la fonction: «Après avoir examiné les causes économiques, il convient à présent de s'interroger sur les conséquences sociales.»",
        reference: "Transition explicite entre deux parties de l'exposé.",
        points: ["reconnaissance d'une transition explicite"],
      },
      {
        kind: "transform",
        prompt: "Répartissez les 10 minutes de l'exposé en parties avec leur durée approximative.",
        reference: "*Introduction (1-2 min), partie 1 (3-4 min), partie 2 (3-4 min), conclusion (1-2 min).*",
        points: ["répartition réaliste du temps de l'exposé"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une transition entre deux parties d'un exposé sur un sujet de votre choix.",
        reference: "Par exemple: *Après avoir analysé les avantages du télétravail, examinons à présent ses limites.*",
        points: ["construction correcte d'une transition explicite"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il faut s'entraîner à voix haute pour respecter le minutage de l'exposé.»",
        reference: "*Il faut s'entraîner à voix haute pour respecter le minutage de l'exposé.*",
        points: ["le minutage"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et présentez l'introduction d'un exposé académique de 10 minutes.",
        reference: "Par exemple: *Nous allons aujourd'hui examiner la question suivante: comment concilier innovation technologique et protection des données personnelles? Je présenterai d'abord les enjeux, puis les solutions possibles.*",
        points: ["introduction claire annonçant le plan"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-39-expose-structure",
        cardType: "grammar",
        prompt: "Quelle est la structure de l'exposé académique de 10 minutes?",
        shortAnswer: "Introduction (sujet, problématique, plan), développement en 2-3 parties, conclusion (synthèse, perspective).",
        answer: "Une structure claire aide l'auditoire à suivre l'exposé oral.",
        say: "Introduction, développement, conclusion.",
        tags: ["c1-expose"],
      },
      {
        slug: "fr-c1-39-explicit-transitions",
        cardType: "grammar",
        prompt: "Pourquoi les transitions explicites sont-elles essentielles à l'oral?",
        shortAnswer: "Contrairement à l'écrit où la structure visuelle suffit, l'auditoire a besoin d'un repère verbal clair pour suivre.",
        answer: "Après avoir examiné X, il convient à présent de s'interroger sur Y.",
        say: "Après avoir examiné les causes, examinons les conséquences.",
        tags: ["c1-expose"],
      },
      {
        slug: "fr-c1-39-timing-practice",
        cardType: "grammar",
        prompt: "Comment calibrer le minutage d'un exposé de 10 minutes?",
        shortAnswer: "S'entraîner à voix haute — une estimation mentale seule est souvent imprécise.",
        answer: "Répartir le temps entre introduction, parties du développement et conclusion.",
        say: "Je m'entraîne à voix haute pour respecter le temps imparti.",
        tags: ["c1-expose"],
      },
      {
        slug: "fr-c1-39-dossier-based",
        cardType: "grammar",
        prompt: "L'exposé doit-il s'appuyer uniquement sur les connaissances générales du candidat?",
        shortAnswer: "Non — il doit s'appuyer sur les documents du dossier fourni par l'examen.",
        answer: "Les connaissances générales peuvent enrichir, mais le dossier reste la base de l'exposé.",
        say: "L'exposé s'appuie sur les documents du dossier.",
        tags: ["c1-expose"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-128
  {
    moduleId: "FR-C1-128",
    videos: [
      { id: "YeaR6oF6IIc", title: "Telling Time in French: Days, Hours, Minutes", channel: "Comme une Française" },
      { id: "k4aKWpm8_zk", title: "Learn French: how to say the time in 5 minutes.", channel: "Learn French With Alexa" },
      { id: "4nWax2nSwsw", title: "Telling time in French - What time is it?", channel: "The perfect French with Dylane" },
    ],
    goal: "Préparer et présenter une problématique à partir d'un dossier en 60 minutes, en annonçant le plan et en respectant le temps.",
    body: `## Les 60 minutes de préparation: une méthode

1. **Lecture rapide du dossier** (10-15 min): identifier le thème général et les documents disponibles.
2. **Lecture approfondie** (20-25 min): noter les idées clés de chaque document, repérer les convergences/divergences.
3. **Construction de la problématique et du plan** (15-20 min): formuler la problématique, choisir le type de plan, organiser les idées.
4. **Révision et minutage** (5-10 min): relire le plan, vérifier la cohérence, estimer le temps de chaque partie.

## Annoncer clairement le plan en introduction

*Pour répondre à cette problématique, nous verrons d'abord [partie 1], puis [partie 2].* Cette annonce explicite oriente l'auditoire (et l'examinateur) dès le début.

## Respecter le temps sous pression d'examen

La pression du temps limité peut pousser à improviser sans plan solide — mieux vaut consacrer suffisamment de temps à la préparation (étape 3) plutôt que de se précipiter vers la présentation sans structure claire.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la préparation de 60 minutes | the 60-minute preparation |
| annoncer le plan | to announce the outline |`,
    traps: `- **se précipiter sans construire une problématique solide** mène souvent à un exposé décousu malgré une bonne connaissance du sujet.
- **annoncer le plan en introduction n'est pas optionnel** — c'est attendu par les examinateurs et aide à structurer la présentation.
- **les 60 minutes doivent être réparties méthodiquement**, pas consacrées entièrement à la lecture sans laisser de temps pour construire le plan.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez l'étape manquante dans cette préparation: lecture du dossier, lecture approfondie, puis directement la présentation.",
        reference: "Manque l'étape de construction de la problématique et du plan — risque d'un exposé décousu.",
        points: ["reconnaissance d'une étape essentielle omise"],
      },
      {
        kind: "transform",
        prompt: "Annoncez le plan pour un exposé sur les avantages et inconvénients du télétravail.",
        reference: "*Pour répondre à cette problématique, nous verrons d'abord les avantages du télétravail, puis ses limites.*",
        points: ["annonce claire et correcte du plan"],
      },
      {
        kind: "produce",
        prompt: "Répartissez les 60 minutes de préparation en étapes avec leur durée approximative.",
        reference: "Par exemple: *Lecture rapide (10-15 min), lecture approfondie (20-25 min), construction de la problématique et du plan (15-20 min), révision (5-10 min).*",
        points: ["répartition méthodique du temps de préparation"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il est essentiel d'annoncer clairement son plan dès l'introduction.»",
        reference: "*Il est essentiel d'annoncer clairement son plan dès l'introduction.*",
        points: ["annoncer le plan"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et présentez votre méthode de préparation en 60 minutes.",
        reference: "Par exemple: *Je commence par une lecture rapide du dossier, puis j'approfondis ma lecture, avant de construire ma problématique et mon plan.*",
        points: ["présentation claire de la méthode de préparation"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-128-60min-method",
        cardType: "grammar",
        prompt: "Quelle méthode structurer les 60 minutes de préparation du dossier au DALF C1?",
        shortAnswer: "Lecture rapide, lecture approfondie, construction de la problématique et du plan, révision et minutage.",
        answer: "Une répartition méthodique évite de se précipiter sans structure solide.",
        say: "Lecture rapide, lecture approfondie, construction du plan, révision.",
        tags: ["c1-expose"],
      },
      {
        slug: "fr-c1-128-announce-plan",
        cardType: "grammar",
        prompt: "Pourquoi annoncer le plan en introduction n'est-il pas optionnel?",
        shortAnswer: "C'est attendu par les examinateurs et aide l'auditoire à suivre la structure de la présentation.",
        answer: "Pour répondre à cette problématique, nous verrons d'abord..., puis...",
        say: "Pour répondre à cette problématique, nous verrons d'abord les avantages, puis les limites.",
        tags: ["c1-expose"],
      },
      {
        slug: "fr-c1-128-plan-before-presenting",
        cardType: "grammar",
        prompt: "Que risque-t-on en se précipitant vers la présentation sans plan solide?",
        shortAnswer: "Un exposé décousu, même avec une bonne connaissance du sujet et du dossier.",
        answer: "Mieux vaut consacrer suffisamment de temps à la construction du plan.",
        say: "Je prends le temps de construire un plan solide avant de présenter.",
        tags: ["c1-expose"],
      },
      {
        slug: "fr-c1-128-time-pressure",
        cardType: "grammar",
        prompt: "Comment gérer la pression du temps limité pendant la préparation?",
        shortAnswer: "En répartissant méthodiquement les 60 minutes entre les étapes, sans sacrifier la construction du plan.",
        answer: "La pression ne doit pas pousser à improviser sans structure.",
        say: "Je répartis mon temps méthodiquement entre les étapes de préparation.",
        tags: ["c1-expose"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-141
  {
    moduleId: "FR-C1-141",
    videos: [
      { id: "5UnMDn6w13E", title: "Speak French NOW - Interactive Conversation Practice for Beginners", channel: "Learn French with Lexie" },
      { id: "JsvSwqFqrrw", title: "Positive French: Everyday vocabulary to show appreciation in French", channel: "Comme une Française" },
      { id: "tHmL_rY4Lsg", title: "When to Use QUI vs QUE in French | Including an Interactive French Test 🇫🇷📑", channel: "The perfect French with Dylane" },
    ],
    goal: "Interrompre, concéder, orienter une discussion, et maintenir sa position sous objections.",
    body: `## Interrompre poliment mais fermement

*Permettez-moi de vous interrompre un instant... Si je peux me permettre d'ajouter un point ici...* Ces formules permettent d'intervenir dans une discussion animée sans paraître impoli.

## Concéder pour mieux orienter la discussion

*Je vous accorde ce point, mais il me semble que nous devrions aussi considérer...* Concéder un point partiel permet de rediriger la discussion vers un aspect que l'on juge important, sans paraître fermé à l'argument de l'autre.

## Tenir sa position sous une série d'objections

Face à plusieurs objections successives, il faut distinguer celles qui méritent une révision de sa position et celles qui peuvent être nuancées sans l'abandonner: *Ces objections méritent d'être prises en compte, mais elles ne remettent pas fondamentalement en cause ma position initiale.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| permettez-moi de vous interrompre | allow me to interrupt you |
| je vous accorde ce point | I'll grant you that point |`,
    traps: `- **interrompre sans formule de politesse peut paraître agressif** dans une discussion formelle — toujours utiliser une formule d'introduction.
- **concéder un point partiel ne signifie pas abandonner sa position globale** — c'est un outil rhétorique pour orienter, pas pour capituler.
- **toutes les objections ne méritent pas une révision complète de sa position** — distinguer celles qui sont substantielles de celles qui sont mineures.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la fonction: «Permettez-moi de vous interrompre un instant...» «Je vous accorde ce point, mais...»",
        reference: "interruption polie, concession partielle pour réorienter.",
        points: ["reconnaissance des fonctions rhétoriques dans un débat"],
      },
      {
        kind: "transform",
        prompt: "Interrompez poliment pour ajouter un point: «Je voudrais ajouter quelque chose.» (version plus formelle)",
        reference: "*Si je peux me permettre d'ajouter un point ici...*",
        points: ["formule polie d'interruption plus formelle"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une réponse qui concède un point mineur tout en maintenant sa position globale.",
        reference: "Par exemple: *Je vous accorde que le coût initial est élevé, mais cela ne remet pas en cause les bénéfices à long terme de cette mesure.*",
        points: ["réponse nuancée maintenant la position initiale"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Permettez-moi de vous interrompre, mais je pense que ce point mérite d'être clarifié.»",
        reference: "*Permettez-moi de vous interrompre, mais je pense que ce point mérite d'être clarifié.*",
        points: ["permettez-moi de vous interrompre"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et maintenez une position face à une série d'objections.",
        reference: "Par exemple: *Ces objections méritent d'être prises en compte, mais elles ne remettent pas fondamentalement en cause ma position initiale.*",
        points: ["maintien cohérent de la position sous objections"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-141-polite-interruption",
        cardType: "grammar",
        prompt: "Comment interrompre poliment dans une discussion formelle?",
        shortAnswer: "*Permettez-moi de vous interrompre... Si je peux me permettre d'ajouter un point...*",
        answer: "Une formule de politesse évite de paraître agressif en intervenant.",
        say: "Permettez-moi de vous interrompre un instant.",
        tags: ["c1-interaction"],
      },
      {
        slug: "fr-c1-141-conceding-to-redirect",
        cardType: "grammar",
        prompt: "Comment concéder un point pour rediriger la discussion?",
        shortAnswer: "*Je vous accorde ce point, mais il me semble que nous devrions aussi considérer...*",
        answer: "Une concession partielle n'est pas un abandon de la position globale.",
        say: "Je vous accorde ce point, mais nous devrions aussi considérer...",
        tags: ["c1-interaction"],
      },
      {
        slug: "fr-c1-141-distinguishing-objections",
        cardType: "grammar",
        prompt: "Comment réagir face à une série d'objections successives?",
        shortAnswer: "Distinguer les objections substantielles (nécessitant une révision) des mineures (pouvant être nuancées sans abandon).",
        answer: "Ces objections méritent d'être prises en compte, mais ne remettent pas fondamentalement en cause ma position.",
        say: "Ces objections méritent d'être prises en compte, mais ne changent pas ma position.",
        tags: ["c1-interaction"],
      },
      {
        slug: "fr-c1-141-not-capitulation",
        cardType: "grammar",
        prompt: "Concéder un point signifie-t-il capituler sur sa position?",
        shortAnswer: "Non — c'est un outil rhétorique pour orienter la discussion, pas un abandon complet.",
        answer: "On peut concéder un détail tout en maintenant l'essentiel de son argumentation.",
        say: "Je vous accorde ce détail, mais mon argument principal reste valide.",
        tags: ["c1-interaction"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-40
  {
    moduleId: "FR-C1-40",
    goal: "Défendre et nuancer sa position dans un débat exigeant avec le jury du DALF C1.",
    body: `## La structure du débat avec le jury

Après l'exposé de 10 minutes, le jury pose des questions et des objections pendant environ 10 minutes. L'objectif: tester la capacité à **défendre**, **nuancer** et parfois **concéder** sa position de façon cohérente.

## Défendre sans être rigide

*Je maintiens que cette analyse reste pertinente, tout en reconnaissant qu'elle pourrait être complétée par...* Cette formule montre une position ferme mais ouverte à l'enrichissement.

## Nuancer sans se contredire

Nuancer signifie ajouter de la précision ou des exceptions à son propos, pas se contredire: *Mon argument principal reste valide dans la plupart des cas, bien qu'il existe des exceptions que je devrais préciser.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| je maintiens que, tout en reconnaissant que | I maintain that, while recognizing that |
| nuancer sans se contredire | to qualify without contradicting oneself |`,
    traps: `- **le jury teste la capacité à argumenter sous pression**, pas seulement la connaissance du sujet — rester calme et structuré est essentiel.
- **nuancer ne doit pas se transformer en contradiction** — ajouter une précision reste cohérent avec la position initiale, la contredire ne l'est pas.
- **une position trop rigide face à toute objection peut paraître moins convaincante** qu'une position ferme mais ouverte à l'enrichissement.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la différence: «Mon argument reste valide, avec quelques exceptions à préciser» vs «En fait, je pense maintenant le contraire.»",
        reference: "Nuance cohérente (première phrase) vs contradiction (seconde phrase).",
        points: ["distinction entre nuancer et se contredire"],
      },
      {
        kind: "transform",
        prompt: "Défendez cette position de façon ferme mais ouverte: «Le télétravail est positif.»",
        reference: "*Je maintiens que le télétravail est globalement positif, tout en reconnaissant qu'il nécessite un encadrement adapté.*",
        points: ["défense ferme mais ouverte de la position"],
      },
      {
        kind: "produce",
        prompt: "Répondez à une objection du jury en nuançant sans vous contredire.",
        reference: "Par exemple: *C'est un bon point. Mon argument principal reste valide dans la plupart des cas, bien qu'il existe effectivement des exceptions que je devrais préciser.*",
        points: ["réponse nuancée et cohérente à une objection"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Je maintiens ma position, tout en reconnaissant la validité de votre objection.»",
        reference: "*Je maintiens ma position, tout en reconnaissant la validité de votre objection.*",
        points: ["je maintiens que, tout en reconnaissant que"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et défendez une position face à une objection du jury, en la nuançant sans vous contredire.",
        reference: "Par exemple: *Je maintiens que cette politique est globalement bénéfique, tout en reconnaissant qu'elle doit être ajustée pour certains cas particuliers.*",
        points: ["défense cohérente et nuancée sous objection"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-40-jury-debate-goal",
        cardType: "grammar",
        prompt: "Quel est l'objectif du débat avec le jury après l'exposé?",
        shortAnswer: "Tester la capacité à défendre, nuancer et parfois concéder sa position de façon cohérente.",
        answer: "Pas seulement la connaissance du sujet, mais la capacité à argumenter sous pression.",
        say: "Le jury teste ma capacité à défendre et nuancer ma position.",
        tags: ["c1-debate"],
      },
      {
        slug: "fr-c1-40-firm-but-open",
        cardType: "grammar",
        prompt: "Comment défendre une position de façon ferme mais ouverte?",
        shortAnswer: "*Je maintiens que..., tout en reconnaissant que...* — fermeté et ouverture combinées.",
        answer: "Une position trop rigide peut paraître moins convaincante qu'une défense nuancée.",
        say: "Je maintiens que cette analyse reste pertinente, tout en reconnaissant...",
        tags: ["c1-debate"],
      },
      {
        slug: "fr-c1-40-qualify-not-contradict",
        cardType: "grammar",
        prompt: "Quelle est la différence entre nuancer et se contredire?",
        shortAnswer: "Nuancer ajoute de la précision ou des exceptions; se contredire revient sur sa position initiale.",
        answer: "Mon argument reste valide, avec quelques exceptions — nuance, pas contradiction.",
        say: "Mon argument reste valide dans la plupart des cas, avec quelques exceptions.",
        tags: ["c1-debate"],
      },
      {
        slug: "fr-c1-40-staying-calm",
        cardType: "grammar",
        prompt: "Pourquoi rester calme et structuré est-il essentiel face aux objections du jury?",
        shortAnswer: "Le jury évalue la capacité à argumenter sous pression, pas seulement le contenu de la réponse.",
        answer: "Une réponse paniquée ou désorganisée affaiblit la crédibilité de la position défendue.",
        say: "Je reste calme et structuré face aux objections du jury.",
        tags: ["c1-debate"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-140
  {
    moduleId: "FR-C1-140",
    videos: [
      { id: "hxAWLiAQGhA", title: "Professions, Métiers, Monde du Travail en Français", channel: "Français avec Pierre" },
      { id: "IthccNbBLC4", title: "French Culture: Meeting New People (French vs. American)", channel: "Comme une Française" },
      { id: "WQwOu3H0WIw", title: "Why French People Never Say \"Cependant\" (And other formal words)", channel: "Comme une Française" },
    ],
    goal: "Travailler en français: animer une réunion, négocier, écrire des emails et rapports formels.",
    body: `## Animer une réunion professionnelle

*Je propose que nous commencions par faire le point sur... Avant de passer au point suivant, y a-t-il des questions?* Ces formules structurent une réunion et donnent la parole de façon organisée.

## Négocier en français professionnel

*Nous pourrions envisager un compromis sur ce point. Qu'en pensez-vous? Si vous acceptez X, nous serions prêts à...* La négociation professionnelle en français privilégie souvent un ton diplomatique, même en cas de désaccord.

## Rapports et emails professionnels formels

Structure d'un rapport: objet, contexte, analyse, recommandations. *Suite à notre réunion du [date], je vous transmets le compte-rendu des décisions prises.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| faire le point, le compte-rendu | to take stock, the meeting minutes |
| envisager un compromis | to consider a compromise |`,
    traps: `- **le ton diplomatique reste de mise même en désaccord professionnel** — éviter un ton trop direct ou confrontationnel.
- **faire le point n'est pas synonyme de conclure** — cela signifie plutôt faire un état des lieux à un moment donné.
- **un rapport professionnel suit une structure attendue** (objet, contexte, analyse, recommandations) — ne pas improviser sans cette structure.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la fonction: «Je propose que nous commencions par faire le point sur le projet.»",
        reference: "Ouverture structurée d'une réunion professionnelle.",
        points: ["reconnaissance d'une formule d'animation de réunion"],
      },
      {
        kind: "transform",
        prompt: "Proposez un compromis de façon diplomatique: «Je ne suis pas d'accord avec votre proposition.»",
        reference: "*Nous pourrions envisager un compromis sur ce point. Qu'en pensez-vous?*",
        points: ["formulation diplomatique d'un désaccord en négociation"],
      },
      {
        kind: "produce",
        prompt: "Rédigez le début d'un email professionnel transmettant le compte-rendu d'une réunion.",
        reference: "Par exemple: *Suite à notre réunion du 5 mars, je vous transmets le compte-rendu des décisions prises et les actions à suivre.*",
        points: ["email professionnel correctement structuré"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Nous pourrions envisager un compromis si vous acceptez ces conditions.»",
        reference: "*Nous pourrions envisager un compromis si vous acceptez ces conditions.*",
        points: ["envisager un compromis"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et animez le début d'une réunion professionnelle.",
        reference: "Par exemple: *Je propose que nous commencions par faire le point sur l'avancement du projet avant de passer aux prochaines étapes.*",
        points: ["animation claire et professionnelle d'une réunion"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-140-meeting-formulas",
        cardType: "grammar",
        prompt: "Quelles formules structurent une réunion professionnelle en français?",
        shortAnswer: "*Je propose que nous commencions par faire le point sur... Avant de passer au point suivant, y a-t-il des questions?*",
        answer: "Ces formules organisent la prise de parole et la progression de la réunion.",
        say: "Je propose que nous commencions par faire le point.",
        tags: ["c1-professional"],
      },
      {
        slug: "fr-c1-140-diplomatic-negotiation",
        cardType: "grammar",
        prompt: "Quel ton privilégier dans une négociation professionnelle française, même en désaccord?",
        shortAnswer: "Un ton diplomatique: *Nous pourrions envisager un compromis sur ce point. Qu'en pensez-vous?*",
        answer: "Éviter un ton trop direct ou confrontationnel même en cas de désaccord réel.",
        say: "Nous pourrions envisager un compromis sur ce point.",
        tags: ["c1-professional"],
      },
      {
        slug: "fr-c1-140-report-structure",
        cardType: "grammar",
        prompt: "Quelle structure attendue pour un rapport professionnel?",
        shortAnswer: "Objet, contexte, analyse, recommandations.",
        answer: "Ne pas improviser un rapport sans suivre cette structure standard.",
        say: "Objet, contexte, analyse, recommandations.",
        tags: ["c1-professional"],
      },
      {
        slug: "fr-c1-140-faire-le-point",
        cardType: "false-friend",
        prompt: "Que signifie faire le point dans une réunion professionnelle?",
        shortAnswer: "Faire un état des lieux à un moment donné, pas conclure ou terminer.",
        answer: "Un piège de sens si on l'associe trop vite à «conclure».",
        say: "Faisons le point sur l'avancement du projet.",
        tags: ["c1-professional", "false-friend"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-C1-142
  {
    moduleId: "FR-C1-142",
    videos: [
      { id: "DH0B_MaqxkU", title: "DALF C1 - Mon cours pour réussir l'examen à tous les coups !", channel: "Français avec Pierre" },
      { id: "m2lOe_kU9-k", title: "DELF B2 Réussir l’examen à tous les coups !", channel: "Français avec Pierre" },
    ],
    goal: "Comprendre le format et le barème de chaque partie du DALF C1, et comment choisir son domaine.",
    body: `## Structure du DALF C1

| Partie | Ce qu'elle évalue | Temps/points |
|---|---|---|
| **Compréhension de l'oral** | compréhension d'une conférence/d'un document long | ~40 min, 25 points |
| **Compréhension des écrits** | compréhension d'un texte littéraire/argumentatif complexe | 50 min, 25 points |
| **Production écrite** | synthèse de documents (220-240 mots) + essai argumenté | 2h30 (les deux ensemble), 25 points |
| **Production orale** | exposé (dossier, 1h de préparation) + débat avec le jury | ~30 min, 25 points |

## Choisir son domaine: lettres et sciences humaines, ou sciences

Ce choix s'applique à l'épreuve orale (exposé) et influence le type de documents fournis. Choisir le domaine où l'on se sent le plus à l'aise avec le vocabulaire et les concepts, pas nécessairement celui qui semble «plus facile» en général.

## Différence avec le DALF B2

Le C1 exige une maîtrise de la langue littéraire/académique (passé simple, nominalisation systématique), une capacité de synthèse rigoureuse, et une argumentation sur des sujets abstraits avec un vocabulaire très précis.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| le domaine, le barème | the domain/track, the grading scale |
| la synthèse de documents | the document synthesis |`,
    traps: `- **le DALF C1 a quatre parties de poids égal**, comme les niveaux précédents, mais avec des exigences bien plus élevées.
- **le choix du domaine (lettres/sciences) ne doit pas se faire sur la «facilité apparente»** mais sur l'aisance réelle avec le vocabulaire concerné.
- **la production écrite combine synthèse ET essai dans le même temps imparti** (2h30) — une gestion du temps rigoureuse est essentielle entre les deux exercices.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la partie de l'examen: «Rédigez une synthèse de 220-240 mots, puis un essai argumenté.» «Présentez un exposé à partir d'un dossier.»",
        reference: "Production écrite; Production orale.",
        points: ["reconnaissance correcte des parties de l'examen C1"],
      },
      {
        kind: "transform",
        prompt: "Expliquez comment choisir son domaine entre lettres et sciences humaines, ou sciences.",
        reference: "*Il faut choisir le domaine où l'on se sent le plus à l'aise avec le vocabulaire et les concepts, pas celui qui semble a priori plus facile.*",
        points: ["explication correcte du critère de choix du domaine"],
      },
      {
        kind: "produce",
        prompt: "Décrivez en quoi le DALF C1 est plus exigeant que le DELF B2.",
        reference: "Par exemple: *Le C1 exige une maîtrise de la langue littéraire et académique, une synthèse rigoureuse, et une argumentation sur des sujets abstraits avec un vocabulaire précis.*",
        points: ["compréhension claire des différences entre B2 et C1"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il faut gérer son temps rigoureusement entre la synthèse et l'essai.»",
        reference: "*Il faut gérer son temps rigoureusement entre la synthèse et l'essai.*",
        points: ["la synthèse de documents"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez le barème du DALF C1.",
        reference: "Par exemple: *Chaque partie du DALF C1 vaut vingt-cinq points, pour un total de cent points, répartis sur quatre épreuves exigeantes.*",
        points: ["explication claire du barème"],
      },
    ],
    cards: [
      {
        slug: "fr-c1-142-four-parts",
        cardType: "grammar",
        prompt: "Quelles sont les quatre parties du DALF C1, avec leur poids?",
        shortAnswer: "Compréhension de l'oral, compréhension des écrits, production écrite, production orale — 25 points chacune.",
        answer: "Même structure globale que les niveaux précédents, mais avec des exigences bien plus élevées.",
        say: "Les quatre parties du DALF C1, vingt-cinq points chacune.",
        tags: ["dalf-c1"],
      },
      {
        slug: "fr-c1-142-domain-choice-criterion",
        cardType: "grammar",
        prompt: "Sur quel critère choisir son domaine (lettres/sciences) pour l'épreuve orale?",
        shortAnswer: "L'aisance réelle avec le vocabulaire et les concepts du domaine, pas la «facilité apparente».",
        answer: "Un mauvais choix de domaine peut compliquer la préparation de l'exposé malgré de bonnes compétences linguistiques générales.",
        say: "Je choisis le domaine où je me sens le plus à l'aise.",
        tags: ["dalf-c1"],
      },
      {
        slug: "fr-c1-142-written-production-combined",
        cardType: "grammar",
        prompt: "La production écrite du DALF C1 combine-t-elle plusieurs exercices?",
        shortAnswer: "Oui — synthèse de documents (220-240 mots) ET essai argumenté, dans le même temps imparti de 2h30.",
        answer: "Une gestion du temps rigoureuse est essentielle entre les deux exercices.",
        say: "La synthèse et l'essai partagent le même temps de 2h30.",
        tags: ["dalf-c1"],
      },
      {
        slug: "fr-c1-142-c1-vs-b2",
        cardType: "grammar",
        prompt: "En quoi le DALF C1 diffère-t-il fondamentalement du DELF B2?",
        shortAnswer: "Maîtrise de la langue littéraire/académique, synthèse rigoureuse, argumentation sur des sujets abstraits avec un vocabulaire précis.",
        answer: "Le B2 reste plus accessible dans ses exigences linguistiques et conceptuelles.",
        say: "Le C1 exige une maîtrise de la langue littéraire et académique.",
        tags: ["dalf-c1"],
      },
    ],
  },
];