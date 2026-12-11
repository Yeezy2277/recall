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
  // ------------------------------------------------------------------ FR-C1-139
  {
    moduleId: "FR-C1-139",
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
];