// FR C1 lessons (DALF C1), in syllabus order. Format and rules: CLAUDE.md,
// "Writing a lesson". Explanations and examples are in French throughout,
// per lessons/fr.mjs's header comment (B2 onward).

export const c1 = [
  // ------------------------------------------------------------------ FR-C1-33
  {
    moduleId: "FR-C1-33",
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
];