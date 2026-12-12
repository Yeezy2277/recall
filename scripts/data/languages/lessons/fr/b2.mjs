// FR B2 lessons (DELF B2), in syllabus order. Format and rules: CLAUDE.md,
// "Writing a lesson". From B2, explanations and examples are in French (see
// lessons/fr.mjs's header comment): the learner is reviewing, not starting.

export const b2 = [
  // ------------------------------------------------------------------ FR-B2-25
  {
    moduleId: "FR-B2-25",
    videos: [
      { id: "K2sJsvuqLas", title: "QUOIQUE, QUOI QUE, BIEN QUE, MALGRÉ", channel: "Français avec Pierre" },
      { id: "50wuiuvRBcQ", title: "Subjonctif en Français : Conjugaison 🤔", channel: "Français avec Pierre" },
      { id: "DPPwvL_-u0Y", title: "‘Although’ in French: ‘Quoi que’ vs ‘Bien que’", channel: "Comme une Française" },
    ],
    goal: "Exprimer des relations logiques nuancées: concession, conséquence, opposition.",
    body: `## Concession: bien que, quoique + subjonctif

**bien que** et **quoique** introduisent une concession et exigent le **subjonctif**: *Bien qu'il soit fatigué, il continue à travailler.* («Même si/Bien qu'il soit fatigué...»)

## Conséquence: si bien que + indicatif

**si bien que** introduit une conséquence réelle, à l'**indicatif**: *Il a beaucoup travaillé, si bien qu'il a réussi.* (La conséquence est un fait, pas une hypothèse.)

## Opposition: tandis que + indicatif

**tandis que** marque une opposition entre deux faits, à l'indicatif: *Elle aime la ville, tandis que son frère préfère la campagne.*

## Tableau récapitulatif

| Connecteur | Fonction | Mode |
|---|---|---|
| bien que, quoique | concession | subjonctif |
| si bien que | conséquence | indicatif |
| tandis que | opposition | indicatif |

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| bien que, quoique | bien que (+ subjonctif) |
| si bien que, tandis que | si bien que, tandis que |`,
    traps: `- **bien que/quoique exigent le subjonctif**, contrairement à alors que et tandis que qui restent à l'indicatif.
- **si bien que introduit une conséquence réelle**, pas une hypothèse: ne le confondez pas avec *pour que* (but, subjonctif).
- **tandis que peut marquer une simple différence temporelle ou une opposition** — le contexte détermine le sens.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le mode requis: *Bien qu'il (être) fatigué, il continue. Il a travaillé, si bien qu'il (réussir).*",
        reference: "subjonctif (soit), indicatif (a réussi).",
        points: ["distinction subjonctif/indicatif selon le connecteur"],
      },
      {
        kind: "transform",
        prompt: "Complétez: *Bien qu'il (pleuvoir), nous sortons.*",
        reference: "*Bien qu'il pleuve, nous sortons.*",
        points: ["pleuve — subjonctif après bien que"],
      },
      {
        kind: "produce",
        prompt: "Écrivez trois phrases: une concession, une conséquence, une opposition.",
        reference: "Par exemple: *Bien qu'elle soit jeune, elle a beaucoup d'expérience. Il a étudié dur, si bien qu'il a obtenu son diplôme. Il aime le sport, tandis que sa sœur préfère la lecture.*",
        points: ["utilisation correcte des trois connecteurs"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Bien qu'il soit tard, je continue à travailler. Il a beaucoup étudié, si bien qu'il a réussi l'examen.»",
        reference: "*Bien qu'il soit tard, je continue à travailler. Il a beaucoup étudié, si bien qu'il a réussi l'examen.*",
        points: ["bien que + subjonctif", "si bien que + indicatif"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et exprimez une concession avec bien que.",
        reference: "Par exemple: *Bien que ce projet soit difficile, je suis confiant.*",
        points: ["usage correct du subjonctif après bien que"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-25-bien-que",
        cardType: "grammar",
        prompt: "Quel mode suit bien que et quoique?",
        shortAnswer: "Le subjonctif: *Bien qu'il soit fatigué, il continue.*",
        answer: "Ce sont les principaux connecteurs de concession exigeant le subjonctif.",
        say: "Bien qu'il soit fatigué, il continue à travailler.",
        tags: ["b2-connectors"],
      },
      {
        slug: "fr-b2-25-si-bien-que",
        cardType: "grammar",
        prompt: "Quel mode suit si bien que?",
        shortAnswer: "L'indicatif: *Il a travaillé, si bien qu'il a réussi* — conséquence réelle, pas hypothétique.",
        answer: "Ne le confondez pas avec pour que (but), qui exige le subjonctif.",
        say: "Il a beaucoup travaillé, si bien qu'il a réussi.",
        tags: ["b2-connectors"],
      },
      {
        slug: "fr-b2-25-tandis-que",
        cardType: "grammar",
        prompt: "Quelle fonction a tandis que?",
        shortAnswer: "Opposition entre deux faits, à l'indicatif: *Elle aime la ville, tandis que son frère préfère la campagne.*",
        answer: "Proche de alors que, mais légèrement plus littéraire.",
        say: "Elle aime la ville, tandis que son frère préfère la campagne.",
        tags: ["b2-connectors"],
      },
      {
        slug: "fr-b2-25-table",
        cardType: "grammar",
        prompt: "Résumez les trois connecteurs de cette leçon et leur mode.",
        shortAnswer: "bien que/quoique (concession, subjonctif); si bien que (conséquence, indicatif); tandis que (opposition, indicatif).",
        answer: "Ce tableau aide à choisir rapidement le bon mode selon le connecteur.",
        say: "Bien que, si bien que, tandis que.",
        tags: ["b2-connectors"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-92
  {
    moduleId: "FR-B2-92",
    videos: [
      { id: "1ZA-l3cihzY", title: "The French Verb SE PASSER (DE) | Essential B2 French Verb Worth Knowing 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "9aCor6k-QvY", title: "Le discours indirect au passé. Partie 2 - Niveau B1/B2 de FLE", channel: "La prof Elisabeth" },
      { id: "0X9h1Ql_nMY", title: "When to use the PASSÉ COMPOSÉ? // French conjugation course // Lesson 24", channel: "The perfect French with Dylane" },
    ],
    goal: "Utiliser le subjonctif passé et choisir entre indicatif et subjonctif dans toute subordonnée.",
    body: `## Formation du subjonctif passé

avoir/être au subjonctif présent + participe passé: *que j'aie fait, que je sois allé(e).* Exprime une action antérieure à l'action principale: *Je suis content qu'il ait réussi.* («Je suis content qu'il ait réussi» — sa réussite précède ma satisfaction.)

## La carte complète des déclencheurs

| Catégorie | Exemples | Mode |
|---|---|---|
| **doute, négation d'opinion** | douter que, ne pas penser que | subjonctif |
| **certitude, affirmation** | être sûr que, penser que (affirmatif) | indicatif |
| **émotion** | être content/triste/surpris que | subjonctif |
| **volonté, nécessité** | vouloir que, il faut que | subjonctif |
| **temps** | avant que, jusqu'à ce que | subjonctif |
| **temps (fait accompli)** | après que | indicatif (bien que souvent confondu) |

## Après que + indicatif (piège fréquent)

Contrairement à avant que, **après que** prend l'**indicatif**, car l'action est déjà accomplie: *Après qu'il est parti, nous avons fermé la porte.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| que j'aie fait, que je sois allé(e) | subjonctif passé |
| avant que, après que | avant que (subjonctif), après que (indicatif) |`,
    traps: `- **après que prend l'indicatif**, malgré la tentation de le traiter comme avant que — erreur très fréquente même chez les locuteurs natifs.
- **le subjonctif passé marque l'antériorité**, pas un temps du passé indépendant de la phrase principale.
- **la carte des déclencheurs dépend du sens du verbe**, pas seulement de sa forme: *penser que* est à l'indicatif à l'affirmatif, au subjonctif à la forme négative.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le mode correct: *Après qu'il (partir), nous avons fermé. Avant qu'il (partir), nous avons parlé.*",
        reference: "indicatif (est parti), subjonctif (parte).",
        points: ["distinction après que (indicatif) et avant que (subjonctif)"],
      },
      {
        kind: "transform",
        prompt: "Mettez au subjonctif passé: *Je suis content qu'il (réussir) son examen.*",
        reference: "*Je suis content qu'il ait réussi son examen.*",
        points: ["ait réussi — subjonctif passé"],
      },
      {
        kind: "produce",
        prompt: "Écrivez deux phrases: une avec avant que, une avec après que.",
        reference: "Par exemple: *Avant que tu partes, dis-moi au revoir. Après que tu es parti, j'ai rangé la maison.*",
        points: ["usage correct des deux modes"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Je suis content qu'il ait réussi. Après qu'il est parti, nous avons mangé.»",
        reference: "*Je suis content qu'il ait réussi. Après qu'il est parti, nous avons mangé.*",
        points: ["ait réussi", "après qu'il est parti"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et exprimez une émotion au sujet d'un événement passé, en utilisant le subjonctif passé.",
        reference: "Par exemple: *Je suis surpris qu'elle ait changé d'avis si vite.*",
        points: ["usage correct du subjonctif passé"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-92-subjonctif-passe",
        cardType: "grammar",
        prompt: "Comment se forme le subjonctif passé?",
        shortAnswer: "avoir/être au subjonctif présent + participe passé: *que j'aie fait, que je sois allé(e).*",
        answer: "Exprime une action antérieure à l'action de la principale.",
        say: "Je suis content qu'il ait réussi.",
        tags: ["b2-subjonctif"],
      },
      {
        slug: "fr-b2-92-apres-que-indicatif",
        cardType: "grammar",
        prompt: "Quel mode suit après que?",
        shortAnswer: "L'indicatif, car l'action est déjà accomplie: *Après qu'il est parti...*",
        answer: "Erreur très fréquente de le mettre au subjonctif par analogie avec avant que.",
        say: "Après qu'il est parti, nous avons fermé la porte.",
        tags: ["b2-subjonctif"],
      },
      {
        slug: "fr-b2-92-penser-que",
        cardType: "grammar",
        prompt: "Pourquoi penser que peut être à l'indicatif ou au subjonctif?",
        shortAnswer: "À l'affirmatif, indicatif (certitude); à la forme négative, subjonctif (doute introduit par la négation).",
        answer: "Le sens du verbe, pas sa forme seule, déterminé le mode qui suit.",
        say: "Je pense qu'il a raison. Je ne pense pas qu'il ait raison.",
        tags: ["b2-subjonctif"],
      },
      {
        slug: "fr-b2-92-trigger-map",
        cardType: "grammar",
        prompt: "Quelles catégories de déclencheurs exigent le subjonctif?",
        shortAnswer: "Doute, négation d'opinion, émotion, volonté/nécessité, et le temps avec avant que/jusqu'à ce que.",
        answer: "La certitude/affirmation reste à l'indicatif; après que aussi, malgré les apparences.",
        say: "Il faut que, avant que, jusqu'à ce que, douter que.",
        tags: ["b2-subjonctif"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-91
  {
    moduleId: "FR-B2-91",
    videos: [
      { id: "J1qiW6yK7C4", title: "How and When to use the FUTUR ANTÉRIEUR in French // French Conjugation Course // Lesson 43", channel: "The perfect French with Dylane" },
      { id: "YlARhnIFmqE", title: "FUTUR OU CONDITIONNEL (-RAI ou -RAIS) ? | Evite cette faute d’orthographe !🤔😨", channel: "Français avec Pierre" },
      { id: "XhF9TCjAJ78", title: "Le Conditionnel - Conjugaison française", channel: "Français avec Pierre" },
    ],
    goal: "Anticiper (futur antérieur) et reprocher (conditionnel passé).",
    body: `## Futur antérieur: ce qui aura été accompli

avoir/être au futur simple + participe passé: *Quand j'aurai fini, je t'appellerai.* («Quand j'aurai fini» précède «je t'appellerai», les deux dans le futur.)

## Conditionnel passé: le reproche

*Tu aurais pu me le dire!* («Tu aurais pu me le dire!» — reproche sur une action non faite dans le passé.) Revoit le conditionnel passé déjà vu (regret) sous un nouvel angle: le reproche à autrui.

## Comparaison des deux temps

| Temps | Fonction | Exemple |
|---|---|---|
| futur antérieur | anticiper ce qui sera accompli | *Quand j'aurai fini, je t'appellerai.* |
| conditionnel passé | reprocher une action non faite | *Tu aurais pu me prévenir!* |

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| quand j'aurai fini | quand j'aurai terminé |
| tu aurais pu | tu aurais pu (reproche) |`,
    traps: `- **le futur antérieur marque l'antériorité dans le futur**, pas une simple action future — les deux événements sont dans le futur, mais l'un précède l'autre.
- **tu aurais pu + infinitif est un reproche**, pas une simple possibilité passée — le ton est important.
- **quand + futur antérieur, pas quand + futur simple**, quand l'action précède une autre action future.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la fonction: *Quand j'aurai fini, je t'appellerai. Tu aurais pu me le dire!*",
        reference: "anticipation (futur antérieur), reproche (conditionnel passé).",
        points: ["distinction entre les deux fonctions"],
      },
      {
        kind: "transform",
        prompt: "Mettez au futur antérieur: *Quand je (finir), je (partir).*",
        reference: "*Quand j'aurai fini, je partirai.*",
        points: ["aurai fini — futur antérieur"],
      },
      {
        kind: "produce",
        prompt: "Écrivez un reproche avec tu aurais pu/dû.",
        reference: "Par exemple: *Tu aurais pu m'appeler avant de venir!*",
        points: ["usage correct du conditionnel passé comme reproche"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Quand j'aurai terminé ce projet, je prendrai des vacances. Tu aurais dû me prévenir.»",
        reference: "*Quand j'aurai terminé ce projet, je prendrai des vacances. Tu aurais dû me prévenir.*",
        points: ["futur antérieur", "conditionnel passé"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et exprimez un reproche en utilisant tu aurais pu.",
        reference: "Par exemple: *Tu aurais pu me demander avant de décider seul.*",
        points: ["usage correct du reproche"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-91-futur-anterieur",
        cardType: "grammar",
        prompt: "Comment se forme le futur antérieur et que marque-t-il?",
        shortAnswer: "avoir/être au futur simple + participe passé: *quand j'aurai fini.* Marque l'antériorité dans le futur.",
        answer: "Les deux actions sont dans le futur, mais l'une précède l'autre.",
        say: "Quand j'aurai fini, je t'appellerai.",
        tags: ["b2-tenses"],
      },
      {
        slug: "fr-b2-91-reproche",
        cardType: "grammar",
        prompt: "Comment exprimer un reproche sur une action passée?",
        shortAnswer: "Conditionnel passé: *Tu aurais pu/dû + infinitif.*",
        answer: "C'est le même temps que pour le regret, mais appliqué à autrui.",
        say: "Tu aurais pu me le dire!",
        tags: ["b2-tenses"],
      },
      {
        slug: "fr-b2-91-quand-futur-anterieur",
        cardType: "grammar",
        prompt: "Pourquoi utiliser quand + futur antérieur plutôt que quand + futur simple?",
        shortAnswer: "Quand une action doit précéder une autre action future, le futur antérieur marque cette antériorité.",
        answer: "Sans futur antérieur, la simultanéité ou la séquence serait ambiguë.",
        say: "Quand j'aurai fini, je partirai.",
        tags: ["b2-tenses"],
      },
      {
        slug: "fr-b2-91-tone",
        cardType: "grammar",
        prompt: "Quel ton porte tu aurais pu dans un reproche?",
        shortAnswer: "Un ton de reproche ou de critique sur une action que l'autre n'a pas faite.",
        answer: "Le contexte et l'intonation renforcent ce sens, pas seulement la forme grammaticale.",
        say: "Tu aurais pu m'appeler!",
        tags: ["b2-tenses"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-95
  {
    moduleId: "FR-B2-95",
    videos: [
      { id: "3VtyH_nr_ZU", title: "La Condition et l’Hypothèse en Français : 14 Exercices Pratiques avec Explications", channel: "Français avec Pierre" },
      { id: "7O_C2MO2Szc", title: "AIMER (TO LIKE/LOVE) — Conditional Tense (French verbs conjugated by Learn French With Alexa)", channel: "Learn French With Alexa" },
      { id: "95Ziluwivac", title: "The Real Meaning of Quand Même for English Speakers", channel: "Comme une Française" },
    ],
    goal: "Énoncer des conditions et des restrictions avec précision.",
    body: `## Conditions formelles

| Connecteur | Sens | Mode |
|---|---|---|
| **au cas où** | au cas où | conditionnel |
| **à condition que** | à condition que | subjonctif |
| **pourvu que** | à condition que (plus insistant) | subjonctif |
| **à moins que** | sauf si | subjonctif |
| **quand bien même** | même si (très formel) | conditionnel |

*Au cas où il pleuvrait, prends un parapluie.* *Je viendrai à condition que tu m'invites.* *Je ne viendrai pas à moins que tu insistes.*

## À moins que: souvent avec ne pléonastique

*À moins qu'il ne pleuve, nous sortirons.* Le **ne** ici n'est pas une négation réelle (ne pléonastique), fréquent dans un registre soutenu.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| au cas où, à condition que | au cas où, à condition que |
| pourvu que, à moins que | pourvu que, à moins que |`,
    traps: `- **au cas où et quand bien même prennent le conditionnel**, pas le subjonctif — ce sont des exceptions dans cette liste.
- **à moins que peut inclure un ne pléonastique** sans valeur négative réelle.
- **pourvu que est plus insistant que à condition que**, souvent utilisé pour une condition essentielle.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le mode: *Au cas où il (pleuvoir), prends un parapluie. Je viendrai à condition que tu m'(inviter).*",
        reference: "conditionnel (pleuvrait), subjonctif (invites).",
        points: ["distinction entre au cas où (conditionnel) et à condition que (subjonctif)"],
      },
      {
        kind: "transform",
        prompt: "Complétez: *Je ne viendrai pas à moins que tu (insister).*",
        reference: "*Je ne viendrai pas à moins que tu insistes.*",
        points: ["insistes — subjonctif après à moins que"],
      },
      {
        kind: "produce",
        prompt: "Écrivez deux conditions, une avec pourvu que, une avec au cas où.",
        reference: "Par exemple: *Pourvu que tu sois à l'heure, tout ira bien. Au cas où tu serais en retard, préviens-moi.*",
        points: ["usage correct des deux connecteurs"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Au cas où il pleuvrait, prends un parapluie. Je viendrai à condition que tu m'invites.»",
        reference: "*Au cas où il pleuvrait, prends un parapluie. Je viendrai à condition que tu m'invites.*",
        points: ["au cas où + conditionnel", "à condition que + subjonctif"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et énoncez une condition avec à moins que.",
        reference: "Par exemple: *Je resterai à la maison à moins que le temps ne s'améliore.*",
        points: ["usage correct de la condition"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-95-au-cas-ou",
        cardType: "grammar",
        prompt: "Quel mode suit au cas où?",
        shortAnswer: "Le conditionnel: *Au cas où il pleuvrait, prends un parapluie.*",
        answer: "C'est une exception parmi les connecteurs de condition de cette leçon.",
        say: "Au cas où il pleuvrait, prends un parapluie.",
        tags: ["b2-conditions"],
      },
      {
        slug: "fr-b2-95-a-condition-que",
        cardType: "grammar",
        prompt: "Quel mode suit à condition que et pourvu que?",
        shortAnswer: "Le subjonctif: *à condition que tu m'invites, pourvu que tu sois à l'heure.*",
        answer: "pourvu que est plus insistant, souvent pour une condition essentielle.",
        say: "Je viendrai à condition que tu m'invites.",
        tags: ["b2-conditions"],
      },
      {
        slug: "fr-b2-95-a-moins-que",
        cardType: "grammar",
        prompt: "Que signifie à moins que, et comporte-t-il souvent un ne pléonastique?",
        shortAnswer: "«Sauf si» — subjonctif; le ne qui l'accompagne souvent n'a pas de valeur négative réelle.",
        answer: "C'est un registre soutenu, fréquent à l'écrit formel.",
        say: "À moins qu'il ne pleuve, nous sortirons.",
        tags: ["b2-conditions"],
      },
      {
        slug: "fr-b2-95-quand-bien-meme",
        cardType: "grammar",
        prompt: "Quel registre a quand bien même, et quel mode suit?",
        shortAnswer: "Très formel («même si»), suivi du conditionnel.",
        answer: "Rarement utilisé à l'oral courant, plutôt dans un discours soutenu ou écrit.",
        say: "Quand bien même il pleuvrait, nous sortirions.",
        tags: ["b2-conditions"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-26
  {
    moduleId: "FR-B2-26",
    videos: [
      { id: "w0Rtq0ekNVw", title: "When to add an INFINITIVE VERB in French (Part 2) // French Conjugation Course // Lesson 38", channel: "The perfect French with Dylane" },
      { id: "218PkXa6Cz4", title: "6 Conseils pour faire un Résumé en Français 📋🙂", channel: "Français avec Pierre" },
      { id: "37Od2MVELPs", title: "10 Choses à NE PAS Faire en France", channel: "Français avec Pierre" },
    ],
    goal: "Choisir qui reste au centre de la phrase: passif, se faire + infinitif, faire faire causatif.",
    body: `## Rappel du passif et extension: se faire + infinitif

Le sujet subit l'action faite par quelqu'un d'autre, souvent avec une connotation personnelle: *Il s'est fait voler son portefeuille.* («On lui a volé son portefeuille» — mais se faire met l'accent sur le sujet affecté.)

## Faire faire: le causatif

**faire** + infinitif — le sujet fait faire l'action par quelqu'un d'autre, sans l'exécuter lui-même: *Je fais réparer ma voiture.* («Je fais réparer ma voiture» = quelqu'un d'autre la répare pour moi.)

## Comparaison des trois constructions

| Construction | Qui agit | Exemple |
|---|---|---|
| passif | sujet subit, agent optionnel | *La voiture a été réparée (par le mécanicien).* |
| se faire + infinitif | sujet subit, souvent affecté personnellement | *Il s'est fait voler son portefeuille.* |
| faire faire (causatif) | sujet fait agir un autre | *Je fais réparer ma voiture.* |

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| se faire voler, se faire couper les cheveux | se faire voler, se faire couper les cheveux |
| faire réparer, faire faire | faire réparer (causatif) |`,
    traps: `- **se faire + infinitif met l'accent sur le sujet affecté**, souvent avec une connotation négative (vol, accident) — différent du passif neutre.
- **faire faire ne signifie pas «faire» directement**: le sujet n'exécute pas l'action, il la délègue.
- **se faire couper les cheveux ≠ se couper les cheveux** — le premier implique qu'un tiers fait l'action.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la construction: *Il s'est fait voler son portefeuille. Je fais réparer ma voiture.*",
        reference: "se faire + infinitif (sujet affecté), faire faire (causatif, délégation).",
        points: ["distinction entre les deux constructions"],
      },
      {
        kind: "transform",
        prompt: "Transformez en causatif: «Un coiffeur me coupe les cheveux.»",
        reference: "*Je me fais couper les cheveux.*",
        points: ["se faire + infinitif pour une action reçue"],
      },
      {
        kind: "produce",
        prompt: "Écrivez deux phrases: une avec se faire + infinitif, une avec faire + infinitif causatif.",
        reference: "Par exemple: *Elle s'est fait opérer la semaine dernière. Nous faisons construire une nouvelle maison.*",
        points: ["usage correct des deux constructions"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il s'est fait voler son téléphone. Je fais réparer mon ordinateur.»",
        reference: "*Il s'est fait voler son téléphone. Je fais réparer mon ordinateur.*",
        points: ["se faire voler", "faire réparer"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et décrivez quelque chose que vous faites faire par quelqu'un d'autre.",
        reference: "Par exemple: *Je fais nettoyer mon appartement une fois par semaine.*",
        points: ["usage correct du causatif"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-26-se-faire-infinitif",
        cardType: "grammar",
        prompt: "Que marque se faire + infinitif?",
        shortAnswer: "Le sujet subit une action, souvent avec une connotation personnelle: *Il s'est fait voler son portefeuille.*",
        answer: "Différent du passif neutre, qui n'implique pas forcément cette connotation.",
        say: "Il s'est fait voler son portefeuille.",
        tags: ["b2-passive"],
      },
      {
        slug: "fr-b2-26-faire-faire",
        cardType: "grammar",
        prompt: "Que signifie le causatif faire + infinitif?",
        shortAnswer: "Le sujet délègue l'action à quelqu'un d'autre: *Je fais réparer ma voiture* (quelqu'un d'autre la répare).",
        answer: "Le sujet n'exécute pas l'action lui-même, il la fait exécuter.",
        say: "Je fais réparer ma voiture.",
        tags: ["b2-passive"],
      },
      {
        slug: "fr-b2-26-se-faire-couper",
        cardType: "false-friend",
        prompt: "Quelle est la différence entre se couper les cheveux et se faire couper les cheveux?",
        shortAnswer: "se couper (soi-même) vs se faire couper (par un tiers, un coiffeur).",
        answer: "Confondre les deux donnerait un sens très différent et peu probable.",
        say: "Je me fais couper les cheveux chez le coiffeur.",
        tags: ["b2-passive", "false-friend"],
      },
      {
        slug: "fr-b2-26-three-constructions",
        cardType: "grammar",
        prompt: "Quelles trois constructions permettent de choisir qui reste au centre de la phrase?",
        shortAnswer: "Le passif, se faire + infinitif, et le causatif faire + infinitif.",
        answer: "Chacune déplace le focus différemment entre l'agent et le sujet affecté.",
        say: "La voiture a été réparée. Il s'est fait voler. Je fais réparer ma voiture.",
        tags: ["b2-passive"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-93
  {
    moduleId: "FR-B2-93",
    videos: [
      { id: "lPDiYnYqQ2I", title: "Ce qui Ce que Ce dont - French Relative Pronouns With CE // French Grammar Course // Lesson 41 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "9UUtf0_ZR14", title: "Asking WHICH ONE? questions in French with LEQUEL (French Essentials Lesson 29)", channel: "Learn French With Alexa" },
      { id: "DZlrUNxG_ZA", title: "How To Use QUEL (what-which) And LEQUEL (which one) // French Grammar Course // Lesson 26 🇫🇷", channel: "The perfect French with Dylane" },
    ],
    goal: "Écrire des phrases complexes avec des pronoms relatifs prépositionnels.",
    body: `## Lequel, auquel, duquel: pour les choses après préposition

Quand une préposition autre que de précède une chose, on utilise **lequel/laquelle/lesquels/lesquelles** (parfois contractés avec à/de): *Le projet sur lequel je travaille est passionnant.* *L'école à laquelle je pense est excellente* (à + laquelle = auquel au masculin: *le projet auquel je pense*).

## Dont vs de qui

**dont** remplace **de** + chose ou personne dans la plupart des cas; **de qui** s'utilise surtout pour les personnes dans un registre plus formel ou après certaines prépositions complexes: *La personne dont je parle...* ou *La personne de qui je parle...* (moins courant, plus formel).

## Tableau de choix

| Antécédent | Préposition | Pronom |
|---|---|---|
| chose | de | dont |
| personne | de | dont (ou de qui, formel) |
| chose | autre préposition | lequel/laquelle (auquel/duquel) |
| personne | autre préposition | qui (préposition + qui) |

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| lequel, auquel, duquel | lequel, auquel, duquel |
| dont, de qui | dont, de qui |`,
    traps: `- **lequel s'utilise pour les choses après une préposition autre que de** — pas pour les personnes, où qui suffit généralement.
- **auquel/duquel sont des contractions obligatoires** (à + lequel, de + lequel), pas des formes optionnelles.
- **dont est bien plus fréquent que de qui** même pour les personnes — de qui reste plus formel/littéraire.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le pronom correct: *Le projet (lequel/sur lequel) je travaille. La personne (dont/de qui) je parle.*",
        reference: "sur lequel (préposition + chose), dont (le plus courant pour une personne).",
        points: ["choix correct du pronom relatif prépositionnel"],
      },
      {
        kind: "transform",
        prompt: "Combinez avec un pronom relatif: *Je pense à ce projet. Ce projet est passionnant.*",
        reference: "*Le projet auquel je pense est passionnant.*",
        points: ["auquel — à + lequel contracté"],
      },
      {
        kind: "produce",
        prompt: "Écrivez deux phrases avec des pronoms relatifs prépositionnels (lequel et dont).",
        reference: "Par exemple: *Voici l'outil avec lequel j'ai réparé la voiture. C'est un sujet dont on parle beaucoup.*",
        points: ["usage correct des pronoms relatifs prépositionnels"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Le projet sur lequel je travaille est passionnant. C'est quelque chose dont j'ai besoin.»",
        reference: "*Le projet sur lequel je travaille est passionnant. C'est quelque chose dont j'ai besoin.*",
        points: ["sur lequel", "dont"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et décrivez un projet, en utilisant auquel ou sur lequel.",
        reference: "Par exemple: *Le projet auquel je consacre le plus de temps est celui-ci.*",
        points: ["usage correct du pronom relatif prépositionnel"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-93-lequel",
        cardType: "grammar",
        prompt: "Quand utiliser lequel/laquelle comme pronom relatif?",
        shortAnswer: "Pour une chose après une préposition autre que de: *Le projet sur lequel je travaille.*",
        answer: "Se contracte avec à et de: auquel, duquel.",
        say: "Le projet sur lequel je travaille est passionnant.",
        tags: ["b2-relatives"],
      },
      {
        slug: "fr-b2-93-dont-vs-de-qui",
        cardType: "grammar",
        prompt: "Quelle est la différence entre dont et de qui?",
        shortAnswer: "dont est le plus courant pour choses et personnes; de qui reste pour les personnes, dans un registre plus formel.",
        answer: "Dans la plupart des contextes, dont suffit même pour les personnes.",
        say: "La personne dont je parle est très compétente.",
        tags: ["b2-relatives"],
      },
      {
        slug: "fr-b2-93-auquel-duquel",
        cardType: "grammar",
        prompt: "Comment se forment auquel et duquel?",
        shortAnswer: "Contraction obligatoire: à + lequel = auquel; de + lequel = duquel.",
        answer: "Ces contractions sont obligatoires, pas de forme non contractée disponible.",
        say: "L'école à laquelle je pense (auquel au masculin).",
        tags: ["b2-relatives"],
      },
      {
        slug: "fr-b2-93-choice-table",
        cardType: "grammar",
        prompt: "Comment choisir entre dont, qui et lequel selon l'antécédent et la préposition?",
        shortAnswer: "de + chose/personne → dont; autre préposition + chose → lequel (contracté); autre préposition + personne → qui.",
        answer: "Ce tableau de décision simplifie le choix dans des phrases complexes.",
        say: "Dont, lequel, auquel, duquel, qui.",
        tags: ["b2-relatives"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-94
  {
    moduleId: "FR-B2-94",
    videos: [
      { id: "mwGcgOIAr2g", title: "Le Participe Passé en Français | Grammaire française", channel: "Français avec Pierre" },
      { id: "lHivCFkdmZ0", title: "L’Accord du Participe Passé en 5 Minutes !", channel: "Français avec Pierre" },
      { id: "Mopf54qaoGE", title: "How to form the PAST PARTICIPLE in French | Le Participe Passé", channel: "Learn French With Alexa" },
    ],
    goal: "Lire et écrire des phrases formelles compactes avec des propositions participiales.",
    body: `## Participiales: ayant fait, étant parti

**ayant** + participe passé, **étant** + participe passé — forme compacte remplaçant une subordonnée causale ou temporelle: *Ayant fini son travail, elle est partie.* (= Comme/Après qu'elle avait fini son travail...)

## Participe présent vs adjectif verbal

Certains participes présents ont une forme d'adjectif verbal différente, surtout pour l'orthographe: **fatiguant** (participe présent, verbe) vs **fatigant** (adjectif verbal, qualité): *En fatiguant ses élèves avec trop d'exercices...* (participe présent) vs *Ce travail est fatigant.* (adjectif, qualité).

## Autres paires fréquentes

| Participe présent | Adjectif verbal |
|---|---|
| négligeant | négligent |
| différant | différent |
| précédant | précédent |

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| ayant fait, étant parti | ayant fait, étant parti |
| fatiguant/fatigant | participe présent / adjectif verbal |`,
    traps: `- **le participe passé composé (ayant/étant + participe) marque l'antériorité**, pas la simultanéité — différent du gérondif (en + participe présent).
- **l'orthographe du participe présent et de l'adjectif verbal diffère parfois** (fatiguant/fatigant), un piège orthographique classique.
- **ces constructions sont formelles/écrites**, rarement utilisées à l'oral courant.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la fonction: *Ayant fini son travail, elle est partie. Ce travail est fatigant.*",
        reference: "proposition participiale (antériorité), adjectif verbal (qualité).",
        points: ["distinction entre participiale et adjectif verbal"],
      },
      {
        kind: "transform",
        prompt: "Transformez en proposition participiale: «Comme elle avait fini son travail, elle est partie.»",
        reference: "*Ayant fini son travail, elle est partie.*",
        points: ["ayant fini — proposition participiale"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une phrase formelle avec une proposition participiale.",
        reference: "Par exemple: *Étant arrivé en retard, il a manqué le début de la réunion.*",
        points: ["usage correct de la proposition participiale"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Ayant terminé ses études, elle a commencé à chercher du travail.»",
        reference: "*Ayant terminé ses études, elle a commencé à chercher du travail.*",
        points: ["ayant terminé — proposition participiale"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et utilisez une proposition participiale pour décrire une séquence d'événements.",
        reference: "Par exemple: *Ayant fini mon travail, je suis allé me promener.*",
        points: ["usage correct de la construction formelle"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-94-participiale",
        cardType: "grammar",
        prompt: "Comment se forme une proposition participiale et que marque-t-elle?",
        shortAnswer: "ayant/étant + participe passé: *Ayant fini son travail, elle est partie.* Marque l'antériorité.",
        answer: "Remplace une subordonnée causale ou temporelle de façon compacte et formelle.",
        say: "Ayant fini son travail, elle est partie.",
        tags: ["b2-participles"],
      },
      {
        slug: "fr-b2-94-fatiguant-fatigant",
        cardType: "grammar",
        prompt: "Quelle est la différence entre fatiguant et fatigant?",
        shortAnswer: "fatiguant (participe présent, verbe) vs fatigant (adjectif verbal, qualité): *Ce travail est fatigant.*",
        answer: "Un piège orthographique classique entre participe présent et adjectif dérivé.",
        say: "Ce travail est fatigant. En fatiguant ses élèves...",
        tags: ["b2-participles"],
      },
      {
        slug: "fr-b2-94-participiale-vs-gerondif",
        cardType: "grammar",
        prompt: "En quoi la proposition participiale diffère-t-elle du gérondif?",
        shortAnswer: "La participiale (ayant/étant + participe) marque l'antériorité; le gérondif (en + participe présent) marque la simultanéité.",
        answer: "Deux constructions avec des participes, mais des fonctions temporelles différentes.",
        say: "Ayant fini (avant) vs en finissant (en même temps).",
        tags: ["b2-participles"],
      },
      {
        slug: "fr-b2-94-formal-register",
        cardType: "grammar",
        prompt: "Dans quel registre ces propositions participiales sont-elles utilisées?",
        shortAnswer: "Un registre formel/écrit, rarement utilisé à l'oral courant.",
        answer: "À l'oral, on préfère souvent une subordonnée complète (comme, après que).",
        say: "Ayant terminé ses études, elle a cherché du travail.",
        tags: ["b2-participles"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-28
  {
    moduleId: "FR-B2-28",
    videos: [
      { id: "0y_uNMo5sa4", title: "La Concordance des Temps en Français", channel: "Français avec Pierre" },
      { id: "-E_G2vpHm-Q", title: "Combien de temps les Français dorment-ils ? - 5 minutes de français", channel: "Français avec Pierre" },
      { id: "myNz8RSaTzw", title: "How to Talk About the Weather in French - Le temps 🇫🇷☀️", channel: "The perfect French with Dylane" },
    ],
    goal: "Rapporter les propos d'autrui et suivre la concordance des temps dans les nouvelles et interviews.",
    body: `## Révision et extension: la concordance des temps

Au-delà du discours rapporté simple (déjà vu en B1), les textes journalistiques combinent plusieurs niveaux de rapport: *Le ministre a déclaré que la situation s'améliorerait, alors qu'il avait affirmé le contraire la semaine précédente.* (plusieurs couches temporelles rapportées)

## Si-clauses type 3: révision du conditionnel passé

Rappel: si + plus-que-parfait → conditionnel passé pour une hypothèse sur le passé: *Si j'avais su, je ne serais pas venu.* Ce module l'intègre dans des contextes de discours rapporté plus complexes: *Il a dit que, s'il avait su, il ne serait pas venu.*

## Niveaux de rapport dans les nouvelles

Les articles combinent souvent le discours direct (citations) et indirect: *«La situation est grave», a déclaré le ministre, ajoutant qu'elle pourrait s'aggraver.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| il a déclaré que, ajoutant que | il a déclaré que, ajoutant que |
| si j'avais su, je ne serais pas venu | hypothèse sur le passé rapportée |`,
    traps: `- **le discours rapporté dans les nouvelles combine souvent plusieurs temps rapportés successivement** — il faut suivre chaque sous-proposition séparément.
- **les si-clauses type 3 intégrées au discours rapporté subissent aussi un changement de personne**, pas seulement de temps.
- **ajoutant que introduit souvent une information supplémentaire** dans un article, en combinaison avec une citation directe.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez les niveaux de rapport: *«La situation est grave», a déclaré le ministre, ajoutant qu'elle pourrait s'aggraver.*",
        reference: "citation directe + discours indirect avec ajoutant que.",
        points: ["distinction entre discours direct et indirect dans un même article"],
      },
      {
        kind: "transform",
        prompt: "Rapportez: *Il a dit: «Si j'avais su, je ne serais pas venu.»*",
        reference: "*Il a dit que, s'il avait su, il ne serait pas venu.*",
        points: ["changement de personne et maintien de la structure hypothétique"],
      },
      {
        kind: "produce",
        prompt: "Écrivez un court extrait de nouvelle combinant citation directe et discours rapporté.",
        reference: "Par exemple: *«Nous allons agir rapidement», a déclaré la présidente, précisant que de nouvelles mesures seraient annoncées la semaine suivante.*",
        points: ["combinaison correcte des deux styles de rapport"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Le ministre a déclaré que la situation s'améliorerait, ajoutant qu'il restait vigilant.»",
        reference: "*Le ministre a déclaré que la situation s'améliorerait, ajoutant qu'il restait vigilant.*",
        points: ["s'améliorerait (conditionnel pour futur rapporté)"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et rapportez une nouvelle fictive en combinant citation et discours indirect.",
        reference: "Par exemple: *«Tout va bien», a dit le porte-parole, ajoutant que la situation était sous contrôle.*",
        points: ["usage correct des deux styles de rapport"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-28-multilevel-report",
        cardType: "grammar",
        prompt: "Comment les articles de presse combinent-ils souvent discours direct et indirect?",
        shortAnswer: "Une citation directe entre guillemets, suivie d'un verbe introducteur et d'une suite au discours indirect (ajoutant que...).",
        answer: "Cela permet de varier le style tout en rapportant des informations complémentaires.",
        say: "«La situation est grave», a déclaré le ministre, ajoutant qu'elle pourrait s'aggraver.",
        tags: ["b2-reported-speech"],
      },
      {
        slug: "fr-b2-28-si-clause-reported",
        cardType: "grammar",
        prompt: "Comment rapporter une si-clause type 3 au discours indirect?",
        shortAnswer: "Changement de personne, structure hypothétique maintenue: *Il a dit que, s'il avait su, il ne serait pas venu.*",
        answer: "La structure si + plus-que-parfait → conditionnel passé reste intacte, seule la personne change.",
        say: "Il a dit que, s'il avait su, il ne serait pas venu.",
        tags: ["b2-reported-speech"],
      },
      {
        slug: "fr-b2-28-ajoutant-que",
        cardType: "grammar",
        prompt: "Quelle fonction remplit ajoutant que dans un article?",
        shortAnswer: "Introduit une information supplémentaire après une citation directe, au discours indirect.",
        answer: "Fréquent dans le style journalistique pour enchaîner les informations.",
        say: "Le ministre a déclaré..., ajoutant qu'il restait vigilant.",
        tags: ["b2-reported-speech"],
      },
      {
        slug: "fr-b2-28-tracking-levels",
        cardType: "grammar",
        prompt: "Pourquoi est-il important de suivre chaque sous-proposition séparément dans un article complexe?",
        shortAnswer: "Car chaque couche de discours rapporté peut avoir son propre changement de temps et de personne.",
        answer: "Mal suivre ces couches entraîne des erreurs de compréhension ou de rédaction.",
        say: "Il a déclaré que la situation s'améliorerait, alors qu'il avait affirmé le contraire.",
        tags: ["b2-reported-speech"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-96
  {
    moduleId: "FR-B2-96",
    videos: [
      { id: "8rWztpOdC3w", title: "Apprendre le français, l'anglais... aux enfants, sans effort, sans argent et 100% efficace!", channel: "Français avec Pierre" },
      { id: "8P95zg29exw", title: "DELF, DALF, TCF ou TEF : Quel Examen de français choisir selon votre Situation ?", channel: "Français avec Pierre" },
      { id: "lfvXXk6nU_0", title: "The CONDITIONNEL = would to in English // French conjugation course // Lesson 33", channel: "The perfect French with Dylane" },
    ],
    goal: "Exprimer le degré de certitude et nuancer ses propres affirmations.",
    body: `## Il semblerait que + subjonctif: l'incertitude prudente

*Il semblerait que la situation s'améliore.* («Il semblerait que...» — une affirmation prudente, souvent journalistique, qui n'engage pas totalement le locuteur.)

## Sans doute vs sans aucun doute

**sans doute** (malgré les apparences) signifie en réalité «probablement», une certitude modérée: *Il est sans doute en retard.* **sans aucun doute** signifie «certainement», une certitude forte: *C'est sans aucun doute la meilleure solution.*

## Le conditionnel des nouvelles rapportées

*Selon X, le gouvernement aurait pris de nouvelles mesures.* Le conditionnel ici marque une information non confirmée, rapportée avec distance par le journaliste (information non garantie).

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| il semblerait que, sans doute | il semblerait que, probablement |
| sans aucun doute, selon X | certainement, selon X |`,
    traps: `- **sans doute signifie «probablement», pas «sans aucun doute»** — faux ami fréquent malgré les apparences.
- **le conditionnel dans les nouvelles marque une information non confirmée**, pas une hypothèse classique.
- **il semblerait que exige le subjonctif**, contrairement à il semble que qui peut être suivi de l'indicatif dans certains contextes.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le degré de certitude: *Il est sans doute en retard. C'est sans aucun doute la meilleure solution.*",
        reference: "certitude modérée (probablement), certitude forte (certainement).",
        points: ["distinction entre sans doute et sans aucun doute"],
      },
      {
        kind: "transform",
        prompt: "Rapportez une information non confirmée: «Le gouvernement a pris de nouvelles mesures» (selon des sources).",
        reference: "*Selon certaines sources, le gouvernement aurait pris de nouvelles mesures.*",
        points: ["conditionnel pour une information non confirmée"],
      },
      {
        kind: "produce",
        prompt: "Écrivez deux phrases: une avec sans doute, une avec il semblerait que.",
        reference: "Par exemple: *Il est sans doute fatigué après ce voyage. Il semblerait que la situation s'améliore progressivement.*",
        points: ["usage correct des deux expressions"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il est probablement en retard. Selon certaines sources, la réunion aurait été annulée.»",
        reference: "*Il est sans doute en retard. Selon certaines sources, la réunion aurait été annulée.*",
        points: ["sans doute", "conditionnel pour information non confirmée"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et exprimez un degré d'incertitude avec il semblerait que.",
        reference: "Par exemple: *Il semblerait que le projet soit retardé de quelques semaines.*",
        points: ["usage correct du subjonctif après il semblerait que"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-96-sans-doute",
        cardType: "false-friend",
        prompt: "Que signifie réellement sans doute, malgré les apparences?",
        shortAnswer: "«Probablement» — une certitude modérée, pas l'absence totale de doute.",
        answer: "Confondre avec sans aucun doute («certainement») est une erreur fréquente.",
        say: "Il est sans doute en retard.",
        tags: ["b2-hedging", "false-friend"],
      },
      {
        slug: "fr-b2-96-sans-aucun-doute",
        cardType: "grammar",
        prompt: "Que signifie sans aucun doute?",
        shortAnswer: "«Certainement» — une certitude forte, contrairement à sans doute.",
        answer: "La présence de aucun renforce et change le sens vers une certitude totale.",
        say: "C'est sans aucun doute la meilleure solution.",
        tags: ["b2-hedging"],
      },
      {
        slug: "fr-b2-96-il-semblerait-que",
        cardType: "grammar",
        prompt: "Quel mode suit il semblerait que, et quelle fonction remplit cette expression?",
        shortAnswer: "Le subjonctif; exprime une affirmation prudente, souvent journalistique.",
        answer: "N'engage pas totalement le locuteur sur la véracité de l'information.",
        say: "Il semblerait que la situation s'améliore.",
        tags: ["b2-hedging"],
      },
      {
        slug: "fr-b2-96-reported-conditional",
        cardType: "grammar",
        prompt: "Que marque le conditionnel dans selon X, le gouvernement aurait pris de nouvelles mesures?",
        shortAnswer: "Une information non confirmée, rapportée avec distance par le journaliste.",
        answer: "Ce n'est pas une hypothèse classique, mais un marqueur de prudence journalistique.",
        say: "Selon X, le gouvernement aurait pris de nouvelles mesures.",
        tags: ["b2-hedging"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-97
  {
    moduleId: "FR-B2-97",
    videos: [
      { id: "WgsdeaAs_jk", title: "AILLEURS, D'AILLEURS, PAR AILLEURS, À PROPOS | Vocabulaire français grammatical", channel: "Français avec Pierre" },
      { id: "63AjdMB7ORI", title: "Pourquoi VOUS ME COMPRENEZ mais PAS LES AUTRES ? 🤔", channel: "Français avec Pierre" },
    ],
    goal: "Articuler un argument clairement avec les connecteurs de structuration avancés.",
    body: `## Connecteurs de structuration d'un argument

| Connecteur | Fonction |
|---|---|
| **d'une part... d'autre part** | présenter deux aspects |
| **en revanche** | opposition forte |
| **or** | introduire un fait qui contredit ce qui précède |
| **d'ailleurs** | ajouter un argument supplémentaire, souvent renforçant |
| **quant à** | introduire un nouveau sujet en le délimitant |

*D'une part, le télétravail offre de la flexibilité. D'autre part, il peut isoler les employés.* *Or, les études montrent le contraire.* *Quant à la question des salaires, elle reste débattue.*

## Or: un connecteur logique précis

**or** introduit une prémisse qui contredit ou nuance ce qui précède, souvent dans un raisonnement logique (syllogisme): *Tous les hommes sont mortels. Or, Socrate est un homme. Donc Socrate est mortel.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| d'une part, d'autre part | d'une part, d'autre part |
| or, d'ailleurs, quant à | or, d'ailleurs, quant à |`,
    traps: `- **or n'est pas une simple conjonction de coordination comme «ou»** — c'est un connecteur logique précis introduisant une prémisse contradictoire ou nuançante.
- **d'ailleurs ajoute un argument renforçant**, pas une simple digression.
- **quant à délimite un nouveau sujet** sans forcément l'opposer au précédent.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la fonction: *D'une part, c'est pratique. D'autre part, cela a des inconvénients. Or, les études montrent le contraire.*",
        reference: "présentation de deux aspects, contradiction logique (or).",
        points: ["distinction entre connecteurs de structuration"],
      },
      {
        kind: "transform",
        prompt: "Structurez avec d'une part/d'autre part: «Le télétravail offre de la flexibilité. Il peut isoler les employés.»",
        reference: "*D'une part, le télétravail offre de la flexibilité. D'autre part, il peut isoler les employés.*",
        points: ["structuration correcte en deux parties"],
      },
      {
        kind: "produce",
        prompt: "Écrivez un argument structuré avec or et quant à.",
        reference: "Par exemple: *On pense souvent que le télétravail réduit la productivité. Or, les études montrent le contraire. Quant aux coûts, ils diminuent pour l'entreprise.*",
        points: ["usage correct des deux connecteurs"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «D'une part, c'est économique. D'autre part, cela demande de la discipline. Quant à la flexibilité, elle est indéniable.»",
        reference: "*D'une part, c'est économique. D'autre part, cela demande de la discipline. Quant à la flexibilité, elle est indéniable.*",
        points: ["d'une part/d'autre part", "quant à"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et structurez un argument avec d'une part/d'autre part.",
        reference: "Par exemple: *D'une part, cette politique a des avantages. D'autre part, elle a aussi des coûts importants.*",
        points: ["usage correct de la structuration d'argument"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-97-dune-part",
        cardType: "grammar",
        prompt: "Comment structurer un argument en deux aspects?",
        shortAnswer: "d'une part... d'autre part: *D'une part, c'est pratique. D'autre part, cela a des inconvénients.*",
        answer: "Cette structure symétrique organise clairement un argument à deux volets.",
        say: "D'une part... d'autre part...",
        tags: ["b2-argumentation"],
      },
      {
        slug: "fr-b2-97-or-logical",
        cardType: "grammar",
        prompt: "Quelle fonction logique remplit or?",
        shortAnswer: "Introduit une prémisse qui contredit ou nuance ce qui précède, souvent dans un raisonnement logique.",
        answer: "Différent de «ou» (conjonction de choix) malgré la prononciation proche.",
        say: "Tous les hommes sont mortels. Or, Socrate est un homme.",
        tags: ["b2-argumentation"],
      },
      {
        slug: "fr-b2-97-dailleurs",
        cardType: "grammar",
        prompt: "Quelle fonction remplit d'ailleurs dans un argument?",
        shortAnswer: "Ajoute un argument supplémentaire, souvent renforçant, pas une simple digression.",
        answer: "Renforce la position déjà établie plutôt que de changer de sujet.",
        say: "D'ailleurs, les chiffres confirment cette tendance.",
        tags: ["b2-argumentation"],
      },
      {
        slug: "fr-b2-97-quant-a",
        cardType: "grammar",
        prompt: "Quelle fonction remplit quant à?",
        shortAnswer: "Introduit un nouveau sujet en le délimitant clairement, sans forcément l'opposer au précédent.",
        answer: "Utile pour passer d'un point à un autre dans une structure argumentative.",
        say: "Quant à la question des salaires, elle reste débattue.",
        tags: ["b2-argumentation"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-27
  {
    moduleId: "FR-B2-27",
    videos: [
      { id: "08w_zcv-QWI", title: "Improve Your French Listening Skills with This Unique Method  | Learn French Through Story", channel: "Learn French with Lexie" },
      { id: "GOVnM5Ps1CE", title: "How to turn a French noun into a verb & vice versa | Nominalisation in French", channel: "Learn French With Alexa" },
    ],
    goal: "Lire et écrire un français formel en le reliant à la couche latine de l'anglais.",
    body: `## Le registre formel français et l'anglais latinisé

Le français formel et l'anglais formel partagent souvent une même racine latine, ce qui rend le français soutenu étonnamment transparent pour un locuteur avancé de l'anglais: *améliorer* ↔ *to ameliorate* (plus formel que *to improve*), *mettre en œuvre* ↔ *to implement*.

## La nominalisation: transformer un verbe en nom

Le français formel préfère souvent un nom à un verbe pour un style plus abstrait et soutenu: *améliorer → l'amélioration*, *mettre en œuvre → la mise en œuvre*, *décider → la décision*. Cette préférence structure des phrases entières: *La mise en œuvre de cette politique nécessite...* plutôt que *Pour mettre en œuvre cette politique, il faut...*

## Exemples de correspondances français-anglais latin

| Français | Anglais formel/latin |
|---|---|
| améliorer, l'amélioration | ameliorate, amelioration |
| mettre en œuvre, la mise en œuvre | implement, implementation |
| faciliter | facilitate |

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| l'amélioration, la mise en œuvre | improvement, implementation |
| faciliter | to facilitate |`,
    traps: `- **le français formel se reconnaît souvent par sa proximité avec l'anglais latinisé**, pas avec l'anglais courant (germanique).
- **la nominalisation change la structure de la phrase entière**, pas seulement un mot — il faut souvent reformuler autour du nom.
- **certains mots français latins ont un sens plus restreint ou différent** de leur cousin anglais — vérifier le sens exact avant d'utiliser l'analogie.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la correspondance anglaise latine: *améliorer, mettre en œuvre, faciliter.*",
        reference: "ameliorate, implement, facilitate.",
        points: ["reconnaissance des correspondances français-anglais latin"],
      },
      {
        kind: "transform",
        prompt: "Nominalisez: «Nous devons améliorer ce processus.»",
        reference: "*L'amélioration de ce processus est nécessaire.*",
        points: ["transformation du verbe en nom pour un registre plus formel"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une phrase formelle utilisant une nominalisation.",
        reference: "Par exemple: *La mise en œuvre de cette réforme prendra plusieurs mois.*",
        points: ["usage correct de la nominalisation dans un registre formel"],
      },
      {
        kind: "translate",
        prompt: "Traduisez en registre formel: «Nous devons mettre en œuvre cette politique pour faciliter la transition.»",
        reference: "*Nous devons mettre en œuvre cette politique afin de faciliter la transition.*",
        points: ["mettre en œuvre", "faciliter"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et utilisez une nominalisation pour décrire une amélioration.",
        reference: "Par exemple: *L'amélioration de la communication interne est une priorité.*",
        points: ["usage correct de la nominalisation à l'oral formel"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-27-latin-bridge",
        cardType: "etymology",
        prompt: "Pourquoi le français formel ressemble-t-il souvent à l'anglais soutenu?",
        shortAnswer: "Les deux langues partagent une couche de vocabulaire d'origine latine, surtout dans le registre formel.",
        answer: "améliorer/ameliorate, mettre en œuvre/implement en sont des exemples directs.",
        say: "Améliorer — to ameliorate (plus formel que to improve).",
        tags: ["b2-register", "etymology"],
      },
      {
        slug: "fr-b2-27-nominalisation",
        cardType: "grammar",
        prompt: "Qu'est-ce que la nominalisation, et pourquoi est-elle fréquente en français formel?",
        shortAnswer: "Transformer un verbe en nom (améliorer → l'amélioration) pour un style plus abstrait et soutenu.",
        answer: "Cette préférence structure souvent des phrases entières autour du nom plutôt que du verbe.",
        say: "La mise en œuvre de cette politique nécessite du temps.",
        tags: ["b2-register"],
      },
      {
        slug: "fr-b2-27-mettre-en-oeuvre",
        cardType: "grammar",
        prompt: "Que signifie mettre en œuvre, et quel est son équivalent anglais formel?",
        shortAnswer: "«Mettre en pratique, exécuter» — équivalent de to implement en anglais.",
        answer: "Fréquent dans les textes administratifs, politiques et professionnels.",
        say: "Mettre en œuvre une nouvelle politique.",
        tags: ["b2-register"],
      },
      {
        slug: "fr-b2-27-false-sense",
        cardType: "false-friend",
        prompt: "Faut-il toujours faire confiance à l'analogie latine entre français et anglais formel?",
        shortAnswer: "Non — certains mots ont un sens plus restreint ou différent malgré la ressemblance.",
        answer: "Toujours vérifier le sens exact avant de s'appuyer uniquement sur l'analogie.",
        say: "Améliorer et ameliorate ne sont pas toujours interchangeables en contexte.",
        tags: ["b2-register", "false-friend"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-98
  {
    moduleId: "FR-B2-98",
    videos: [
      { id: "00axBy6TVaM", title: "Qu’est-ce qu’on dit en français dans ces situations? Naissance, mort, mariage…", channel: "Français avec Pierre" },
      { id: "8NXh1lcwXYo", title: "Arrête de Dire Tu me Manques en Français. Utilise plutôt...", channel: "Français avec Pierre" },
      { id: "0ENdGBooSBQ", title: "Dire (to say/tell) in 5 Main French Tenses", channel: "Learn French With Alexa" },
    ],
    goal: "Reformuler et résumer une idée avec ses propres mots, sans copier.",
    body: `## Reformuler: autrement dit, c'est-à-dire

**autrement dit** et **c'est-à-dire** introduisent une reformulation plus simple ou plus précise d'une idée déjà énoncée: *La croissance ralentit, autrement dit, l'économie va moins bien.* *Il est polyglotte, c'est-à-dire qu'il parle plusieurs langues.*

## Résumer: en somme

**en somme** introduit une synthèse brève après un développement: *En somme, cette politique a plus d'inconvénients que d'avantages.*

## La paraphrase sans copier

Pour résumer un texte sans en copier les mots: changer la structure de la phrase (actif ↔ passif, nom ↔ verbe), utiliser des synonymes, condenser les détails secondaires. *Le texte dit: «Le gouvernement a décidé d'augmenter les impôts pour financer de nouvelles infrastructures.»* → *Selon le texte, une hausse d'impôts financera de nouveaux projets.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| autrement dit, c'est-à-dire | en d'autres termes |
| en somme | en résumé |`,
    traps: `- **la paraphrase doit changer la structure, pas seulement remplacer quelques mots** — sinon ce n'est pas une vraie reformulation.
- **c'est-à-dire introduit souvent une précision**, pas juste une répétition de la même idée.
- **en somme ne s'utilise qu'après un développement**, pas en début de texte.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la fonction: *La croissance ralentit, autrement dit, l'économie va moins bien. En somme, cette politique est inefficace.*",
        reference: "reformulation (autrement dit), synthèse (en somme).",
        points: ["distinction entre reformulation et synthèse"],
      },
      {
        kind: "transform",
        prompt: "Paraphrasez sans copier: «Le gouvernement a décidé d'augmenter les impôts pour financer de nouvelles infrastructures.»",
        reference: "*Selon le texte, une hausse d'impôts financera de nouveaux projets.*",
        points: ["changement de structure, pas seulement de mots"],
      },
      {
        kind: "produce",
        prompt: "Résumez une idée complexe en une phrase avec en somme.",
        reference: "Par exemple: *En somme, malgré ses avantages, cette réforme reste controversée.*",
        points: ["synthèse claire et concise"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «En d'autres termes, la situation s'aggrave. En résumé, il faut agir vite.»",
        reference: "*Autrement dit, la situation s'aggrave. En somme, il faut agir vite.*",
        points: ["autrement dit", "en somme"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et résumez une idée en utilisant en somme.",
        reference: "Par exemple: *En somme, cette décision aura des conséquences importantes.*",
        points: ["usage correct de la synthèse"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-98-autrement-dit",
        cardType: "grammar",
        prompt: "Que signifient autrement dit et c'est-à-dire?",
        shortAnswer: "«En d'autres termes» — introduisent une reformulation plus simple ou plus précise.",
        answer: "Fréquents pour clarifier une idée déjà énoncée.",
        say: "La croissance ralentit, autrement dit, l'économie va moins bien.",
        tags: ["b2-paraphrase"],
      },
      {
        slug: "fr-b2-98-en-somme",
        cardType: "grammar",
        prompt: "Quand utiliser en somme?",
        shortAnswer: "Pour introduire une synthèse brève après un développement, pas en début de texte.",
        answer: "Marque la conclusion d'un raisonnement ou d'une description.",
        say: "En somme, cette politique a plus d'inconvénients que d'avantages.",
        tags: ["b2-paraphrase"],
      },
      {
        slug: "fr-b2-98-paraphrase-structure",
        cardType: "grammar",
        prompt: "Qu'est-ce qu'une vraie paraphrase, par opposition à un simple remplacement de mots?",
        shortAnswer: "Un changement de structure (actif/passif, nom/verbe), pas seulement des synonymes.",
        answer: "Sans ce changement structurel, on risque le plagiat même avec des synonymes.",
        say: "Le texte dit X → Selon le texte, Y (structure différente).",
        tags: ["b2-paraphrase"],
      },
      {
        slug: "fr-b2-98-cest-a-dire",
        cardType: "grammar",
        prompt: "Quelle nuance apporte c'est-à-dire par rapport à autrement dit?",
        shortAnswer: "c'est-à-dire introduit souvent une précision ou une explication plus détaillée.",
        answer: "autrement dit reformule plus simplement, c'est-à-dire précise davantage.",
        say: "Il est polyglotte, c'est-à-dire qu'il parle plusieurs langues.",
        tags: ["b2-paraphrase"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-99
  {
    moduleId: "FR-B2-99",
    videos: [
      { id: "4kAfhr-ZWfY", title: "Au-dessus, au-dessous, par-dessus, sur, sous… (différences et utilisations)", channel: "Français avec Pierre" },
      { id: "RYMrofsNQKk", title: "French Conversations About Brothers and Sisters (B1–B2 | for Intermediate Learners)", channel: "Easy French" },
      { id: "T17zerugsDI", title: "Practise your French Prepositions Part 2 - \"Dans, sous, sur, devant...\"", channel: "Learn French With Alexa" },
    ],
    goal: "Déduire et construire des mots nouveaux à partir de préfixes, suffixes et racines latines savantes.",
    body: `## Préfixes fréquents au B2

| Préfixe | Sens | Exemple |
|---|---|---|
| **dé-** | inverse l'action | faire → défaire |
| **in-/im-** | négation | possible → impossible |
| **re-** | répétition | faire → refaire |
| **sur-** | excès | charger → surcharger |
| **sous-** | insuffisance | estimer → sous-estimer |

## Suffixes fréquents

| Suffixe | Sens | Exemple |
|---|---|---|
| **-age** | action, résultat | laver → lavage |
| **-ité** | qualité (nom abstrait) | stable → stabilité |
| **-isme** | doctrine, mouvement | capital → capitalisme |

## Racines latines savantes

Beaucoup de mots français techniques/scientifiques viennent directement du latin savant (pas de l'évolution orale): **-logie** (étude de), **-graphie** (écriture/description), **-phile** (qui aime): *psychologie, démographie, francophile.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| dé-, in-/im-, re-, sur-, sous- | préfixes |
| -age, -ité, -isme | suffixes |`,
    traps: `- **in-/im- change selon la consonne suivante** (impossible mais inutile) — règle d'assimilation phonétique, pas arbitraire.
- **sur- et sous- sont opposés** (excès vs insuffisance), ne les confondez pas.
- **les racines savantes (-logie, -graphie) viennent directement du latin/grec savant**, distinctes de l'évolution orale normale du français.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sens du préfixe: *défaire, surcharger, sous-estimer.*",
        reference: "inverse l'action, excès, insuffisance.",
        points: ["compréhension des préfixes selon leur sens"],
      },
      {
        kind: "transform",
        prompt: "Formez le mot opposé avec un préfixe: *possible → ? stable → (nom abstrait avec -ité)*",
        reference: "*impossible, stabilité.*",
        points: ["formation correcte avec préfixe et suffixe"],
      },
      {
        kind: "produce",
        prompt: "Construisez deux mots nouveaux à partir de préfixes/suffixes appris, avec leur sens.",
        reference: "Par exemple: *la surproduction (excès de production), la sous-alimentation (insuffisance d'alimentation).*",
        points: ["construction correcte de mots nouveaux"],
      },
      {
        kind: "translate",
        prompt: "Traduisez en déduisant le sens: «La surconsommation d'énergie est un problème majeur.»",
        reference: "*Overconsumption of energy is a major problem.* (sur- = excès)",
        points: ["déduction correcte du sens par le préfixe"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et utilisez un mot avec le préfixe sous- ou sur-.",
        reference: "Par exemple: *Ce rapport sous-estime les risques réels.*",
        points: ["usage correct d'un mot formé avec préfixe"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-99-prefixes",
        cardType: "grammar",
        prompt: "Quels préfixes fréquents au B2 inversent ou modifient le sens d'un verbe/adjectif?",
        shortAnswer: "dé- (inverse), in-/im- (négation), re- (répétition), sur- (excès), sous- (insuffisance).",
        answer: "Connaître ces préfixes aide à deviner le sens de mots nouveaux.",
        say: "Défaire, impossible, refaire, surcharger, sous-estimer.",
        tags: ["b2-word-formation"],
      },
      {
        slug: "fr-b2-99-suffixes",
        cardType: "grammar",
        prompt: "Quels suffixes fréquents forment des noms abstraits ou des doctrines?",
        shortAnswer: "-ité (qualité: stabilité), -isme (doctrine: capitalisme), -age (action/résultat: lavage).",
        answer: "Ces suffixes transforment souvent un adjectif ou un verbe en nom.",
        say: "Stabilité, capitalisme, lavage.",
        tags: ["b2-word-formation"],
      },
      {
        slug: "fr-b2-99-learned-roots",
        cardType: "etymology",
        prompt: "D'où viennent les mots en -logie, -graphie, -phile?",
        shortAnswer: "Du latin/grec savant directement, pas de l'évolution orale normale du français.",
        answer: "Ces racines sont souvent partagées avec l'anglais et d'autres langues européennes savantes.",
        say: "Psychologie, démographie, francophile.",
        tags: ["b2-word-formation", "etymology"],
      },
      {
        slug: "fr-b2-99-sur-sous",
        cardType: "grammar",
        prompt: "Quelle est l'opposition entre sur- et sous- comme préfixes?",
        shortAnswer: "sur- marque l'excès (surcharger), sous- marque l'insuffisance (sous-estimer).",
        answer: "Ces deux préfixes sont opposés et faciles à confondre si on ne les mémorise pas ensemble.",
        say: "Surcharger vs sous-estimer.",
        tags: ["b2-word-formation"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-100
  {
    moduleId: "FR-B2-100",
    videos: [
      { id: "op9g1SZi81E", title: "Compréhension de l'oral - DELF B2 (Video 3) À chacun son opinion", channel: "Français Facile - Easy French" },
      { id: "xqGwqaRP4E0", title: "Compréhension de l'oral - DELF B2 (Video 6)", channel: "Français Facile - Easy French" },
      { id: "fMtKMC1csy8", title: "Finally Master French Comprehension with This Listening Challenge | 25-Day French Challenge", channel: "Learn French with Lexie" },
    ],
    goal: "Discuter du travail et de l'économie à partir d'un article de presse.",
    body: `## Vocabulaire du travail et de l'économie

| Mot | Sens |
|---|---|
| **le chômage, le taux de chômage** | le chômage, le taux de chômage |
| **le télétravail** | le travail à distance |
| **la semaine de quatre jours** | la semaine de quatre jours |
| **le pouvoir d'achat** | le pouvoir d'achat |

## Lire un article de fond (feature article)

Ces articles développent une thèse sur plusieurs paragraphes, avec des données chiffrées et des témoignages: repérer la thèse principale, les arguments et les contre-arguments, les chiffres clés.

## Discuter avec nuance

*Si le télétravail a des avantages indéniables, il pose aussi des questions sur l'équilibre vie professionnelle-vie privée.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| le taux de chômage, le pouvoir d'achat | unemployment rate, purchasing power |
| la semaine de quatre jours | four-day week |`,
    traps: `- **le pouvoir d'achat ne se traduit pas littéralement** — c'est un concept économique spécifique (ce que le salaire permet d'acheter compte tenu des prix).
- **un article de fond développe une thèse progressivement** — il faut lire l'ensemble, pas seulement le titre, pour comprendre la position.
- **nuancer son discours (si... il pose aussi...) montre une analyse plus mature** qu'une opinion tranchée.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sujet: *le taux de chômage, le télétravail, la semaine de quatre jours.*",
        reference: "unemployment rate, remote work, four-day week.",
        points: ["compréhension du vocabulaire économique"],
      },
      {
        kind: "transform",
        prompt: "Nuancez cette affirmation tranchée: «Le télétravail est excellent.»",
        reference: "*Si le télétravail a des avantages indéniables, il pose aussi des questions sur l'équilibre vie professionnelle-vie privée.*",
        points: ["nuance avec si... il pose aussi..."],
      },
      {
        kind: "produce",
        prompt: "Résumez en 2-3 phrases la thèse probable d'un article sur la semaine de quatre jours.",
        reference: "Par exemple: *L'article soutient que la semaine de quatre jours améliore la productivité et le bien-être, tout en reconnaissant des défis d'organisation.*",
        points: ["identification claire d'une thèse probable"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Le pouvoir d'achat des ménages diminue en raison de l'inflation.»",
        reference: "*Le pouvoir d'achat des ménages diminue en raison de l'inflation.*",
        points: ["le pouvoir d'achat"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et discutez du télétravail avec nuance.",
        reference: "Par exemple: *Le télétravail offre de la flexibilité, mais il peut aussi isoler certains employés.*",
        points: ["discussion nuancée du sujet"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-100-pouvoir-dachat",
        cardType: "grammar",
        prompt: "Que signifie le pouvoir d'achat?",
        shortAnswer: "Ce que le salaire permet d'acheter compte tenu des prix — concept économique précis.",
        answer: "Ne se traduit pas littéralement mot à mot dans toutes les langues.",
        say: "Le pouvoir d'achat des ménages diminue.",
        tags: ["b2-work-economy"],
      },
      {
        slug: "fr-b2-100-feature-article",
        cardType: "grammar",
        prompt: "Comment lire efficacement un article de fond sur l'économie?",
        shortAnswer: "Repérer la thèse principale, les arguments et contre-arguments, les chiffres clés sur plusieurs paragraphes.",
        answer: "La thèse se développe progressivement, pas seulement dans le titre.",
        say: "L'article soutient que... tout en reconnaissant que...",
        tags: ["b2-work-economy"],
      },
      {
        slug: "fr-b2-100-nuance",
        cardType: "grammar",
        prompt: "Comment nuancer une opinion tranchée sur le télétravail?",
        shortAnswer: "«Si... il pose aussi...» — reconnaître les avantages tout en soulevant des questions.",
        answer: "Montre une analyse plus mature qu'une opinion sans nuance.",
        say: "Si le télétravail a des avantages, il pose aussi des questions.",
        tags: ["b2-work-economy"],
      },
      {
        slug: "fr-b2-100-vocabulary",
        cardType: "grammar",
        prompt: "Quel vocabulaire de base faut-il pour discuter du travail et de l'économie?",
        shortAnswer: "le chômage, le télétravail, la semaine de quatre jours, le pouvoir d'achat.",
        answer: "Ce vocabulaire revient fréquemment dans les articles de presse économique.",
        say: "Le taux de chômage, le télétravail, le pouvoir d'achat.",
        tags: ["b2-work-economy"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-101
  {
    moduleId: "FR-B2-101",
    videos: [
      { id: "awfBFo37Ps0", title: "Everyday French conversations to improve your French listening skills! (At the police station 🚨)", channel: "Learn French With Alexa" },
      { id: "Rh7VaeWx_bM", title: "French Speaking Practice | Une coupure de courant – A Power Outage 🇫🇷 Beginners/Intermediates", channel: "The perfect French with Dylane" },
    ],
    goal: "Suivre et participer à un débat sur la politique environnementale.",
    body: `## Vocabulaire de l'environnement et de l'énergie

| Mot | Sens |
|---|---|
| **la politique climatique** | climate policy |
| **le nucléaire** | nuclear power |
| **la décroissance** | degrowth |
| **les énergies fossiles** | fossil fuels |

## Le débat sur la décroissance

La décroissance propose de réduire volontairement la production/consommation pour préserver l'environnement — un débat polarisé: partisans (préservation écologique) vs opposants (risque pour l'emploi et le niveau de vie).

## Participer à un débat: structurer sa position

*Je comprends l'argument selon lequel..., mais je pense que... Il ne faut pas négliger le fait que...*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la décroissance, le nucléaire | degrowth, nuclear power |
| les énergies fossiles | fossil fuels |`,
    traps: `- **la décroissance n'est pas simplement «moins de croissance économique»** — c'est une proposition de changement de modèle, débattue avec des arguments précis des deux côtés.
- **je comprends l'argument selon lequel..., mais... reconnaît l'autre position avant de la contester**, structure plus convaincante qu'une opposition frontale.
- **le nucléaire divise les écologistes eux-mêmes** — ne pas supposer une position unifiée.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sujet: *la politique climatique, le nucléaire, la décroissance.*",
        reference: "climate policy, nuclear power, degrowth.",
        points: ["compréhension du vocabulaire environnemental"],
      },
      {
        kind: "transform",
        prompt: "Structurez un argument avec je comprends l'argument selon lequel..., mais...",
        reference: "*Je comprends l'argument selon lequel le nucléaire est risqué, mais je pense qu'il reste nécessaire pour réduire les émissions.*",
        points: ["structure argumentative avec reconnaissance de l'autre position"],
      },
      {
        kind: "produce",
        prompt: "Présentez en 3-4 phrases les deux côtés du débat sur la décroissance.",
        reference: "Par exemple: *Les partisans de la décroissance estiment qu'il faut réduire la consommation pour préserver l'environnement. Les opposants craignent que cela nuise à l'emploi et au niveau de vie.*",
        points: ["présentation équilibrée des deux positions"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Le débat sur le nucléaire divise même les écologistes.»",
        reference: "*Le débat sur le nucléaire divise même les écologistes.*",
        points: ["le nucléaire, diviser"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et prenez position sur la politique climatique, en reconnaissant l'autre côté.",
        reference: "Par exemple: *Je comprends les préoccupations économiques, mais je pense que l'urgence climatique doit primer.*",
        points: ["position nuancée et structurée"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-101-decroissance",
        cardType: "grammar",
        prompt: "Qu'est-ce que la décroissance, et pourquoi est-ce un débat polarisé?",
        shortAnswer: "Réduire volontairement la production/consommation pour l'environnement — débat entre préservation écologique et risque économique.",
        answer: "Ce n'est pas simplement «moins de croissance», c'est une proposition de changement de modèle économique.",
        say: "Le débat sur la décroissance oppose écologistes et économistes.",
        tags: ["b2-environment"],
      },
      {
        slug: "fr-b2-101-nucleaire-divides",
        cardType: "grammar",
        prompt: "Le nucléaire divise-t-il uniquement écologistes contre non-écologistes?",
        shortAnswer: "Non — il divise même les écologistes entre eux (énergie bas carbone vs risques et déchets).",
        answer: "Ne pas supposer une position unifiée chez un groupe donné.",
        say: "Le débat sur le nucléaire divise même les écologistes.",
        tags: ["b2-environment"],
      },
      {
        slug: "fr-b2-101-je-comprends-mais",
        cardType: "grammar",
        prompt: "Comment structurer un argument qui reconnaît l'autre position avant de la contester?",
        shortAnswer: "*Je comprends l'argument selon lequel..., mais je pense que...*",
        answer: "Plus convaincant qu'une opposition frontale sans reconnaissance préalable.",
        say: "Je comprends l'argument selon lequel..., mais je pense que...",
        tags: ["b2-environment"],
      },
      {
        slug: "fr-b2-101-vocabulary",
        cardType: "grammar",
        prompt: "Quel vocabulaire de base pour discuter de politique environnementale?",
        shortAnswer: "la politique climatique, le nucléaire, la décroissance, les énergies fossiles.",
        answer: "Ce vocabulaire revient dans les débats médiatiques sur l'environnement.",
        say: "La politique climatique, le nucléaire, les énergies fossiles.",
        tags: ["b2-environment"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-102
  {
    moduleId: "FR-B2-102",
    goal: "Discuter des avantages et des risques des nouvelles technologies.",
    body: `## Vocabulaire des technologies et de l'éthique

| Mot | Sens |
|---|---|
| **l'intelligence artificielle (IA)** | artificial intelligence |
| **la vie privée, les données personnelles** | privacy, personal data |
| **la bioéthique** | bioethics |
| **les biais algorithmiques** | algorithmic bias |

## Peser avantages et risques

*L'IA peut améliorer l'efficacité, mais elle pose des questions éthiques sur l'emploi et la vie privée.* *Si les progrès de la bioéthique ouvrent de nouvelles possibilités médicales, ils soulèvent aussi des questions morales profondes.*

## Discuter de l'éthique avec nuance

*Il ne s'agit pas de rejeter la technologie, mais de l'encadrer.* («Il ne s'agit pas de X, mais de Y» — structure utile pour éviter une position extrême.)

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| l'intelligence artificielle, la bioéthique | AI, bioethics |
| les biais algorithmiques | algorithmic bias |`,
    traps: `- **il ne s'agit pas de X, mais de Y nuance une position sans la rejeter totalement** — structure utile pour un débat équilibré.
- **les biais algorithmiques ne sont pas un bug technique isolé**, mais souvent le reflet de biais humains dans les données d'entraînement.
- **la bioéthique couvre un champ plus large que la seule IA** — médecine, génétique, recherche.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sujet: *l'intelligence artificielle, la bioéthique, les biais algorithmiques.*",
        reference: "AI, bioethics, algorithmic bias.",
        points: ["compréhension du vocabulaire technologique et éthique"],
      },
      {
        kind: "transform",
        prompt: "Nuancez: «Il faut rejeter l'IA.» avec il ne s'agit pas de... mais de...",
        reference: "*Il ne s'agit pas de rejeter l'IA, mais de l'encadrer.*",
        points: ["nuance d'une position extrême"],
      },
      {
        kind: "produce",
        prompt: "Présentez en 2-3 phrases avantages et risques de l'intelligence artificielle.",
        reference: "Par exemple: *L'IA peut améliorer l'efficacité dans de nombreux domaines. Cependant, elle pose des questions sur l'emploi et les biais algorithmiques.*",
        points: ["présentation équilibrée avantages/risques"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Les biais algorithmiques reflètent souvent des biais humains préexistants.»",
        reference: "*Les biais algorithmiques reflètent souvent des biais humains préexistants.*",
        points: ["les biais algorithmiques"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et discutez d'un risque éthique lié à la technologie.",
        reference: "Par exemple: *La protection des données personnelles reste un défi majeur avec l'essor de l'IA.*",
        points: ["discussion claire d'un enjeu éthique"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-102-il-ne-sagit-pas-de",
        cardType: "grammar",
        prompt: "Comment nuancer une position sans la rejeter totalement?",
        shortAnswer: "*Il ne s'agit pas de X, mais de Y* — «Il ne s'agit pas de rejeter la technologie, mais de l'encadrer.»",
        answer: "Structure utile pour éviter une position extrême dans un débat.",
        say: "Il ne s'agit pas de rejeter la technologie, mais de l'encadrer.",
        tags: ["b2-technology-ethics"],
      },
      {
        slug: "fr-b2-102-biais-algorithmiques",
        cardType: "grammar",
        prompt: "D'où viennent souvent les biais algorithmiques?",
        shortAnswer: "Du reflet de biais humains préexistants dans les données d'entraînement, pas un simple bug technique.",
        answer: "Comprendre cette origine change la façon de discuter des solutions possibles.",
        say: "Les biais algorithmiques reflètent souvent des biais humains.",
        tags: ["b2-technology-ethics"],
      },
      {
        slug: "fr-b2-102-bioethique-scope",
        cardType: "grammar",
        prompt: "La bioéthique se limite-t-elle à l'intelligence artificielle?",
        shortAnswer: "Non — elle couvre aussi la médecine, la génétique et la recherche scientifique au sens large.",
        answer: "Un champ plus vaste que ce que le terme pourrait suggérer dans un contexte purement technologique.",
        say: "La bioéthique soulève des questions en médecine et en recherche.",
        tags: ["b2-technology-ethics"],
      },
      {
        slug: "fr-b2-102-vocabulary",
        cardType: "grammar",
        prompt: "Quel vocabulaire de base pour discuter d'éthique technologique?",
        shortAnswer: "l'intelligence artificielle, la vie privée, les données personnelles, la bioéthique, les biais algorithmiques.",
        answer: "Ce vocabulaire est fréquent dans les débats sur les nouvelles technologies.",
        say: "L'intelligence artificielle, la vie privée, la bioéthique.",
        tags: ["b2-technology-ethics"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-103
  {
    moduleId: "FR-B2-103",
    videos: [
      { id: "BjqM8WrY5uE", title: "10 French Expressions & Idioms About HEALTH - La Santé | French Expressions Course | Lesson 14", channel: "The perfect French with Dylane" },
      { id: "E1Cuy4a5Ee4", title: "GCSE French Speaking: What did you do last week to keep healthy/fit?", channel: "Learn French With Alexa" },
      { id: "RRmWoBPAC_k", title: "Expressions en français sur la santé, la maladie... | Vidéo spéciale coronavirus", channel: "Français avec Pierre" },
    ],
    goal: "Comprendre et discuter des enjeux de santé publique.",
    body: `## Vocabulaire de la santé et de la société

| Mot | Sens |
|---|---|
| **la santé publique** | public health |
| **le vieillissement de la population** | population ageing |
| **le système de santé** | healthcare system |
| **la couverture maladie** | health coverage |

## Comprendre un enjeu de santé publique

Les débats combinent souvent données démographiques, enjeux économiques (coût du système de santé) et questions éthiques (accès équitable aux soins): *Le vieillissement de la population pose un défi pour le financement du système de santé.*

## Discuter avec des données

*Selon les statistiques, le nombre de personnes âgées de plus de 65 ans devrait doubler d'ici 2050.* (intégrer des chiffres dans un argument renforce sa crédibilité)

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la santé publique, le vieillissement | public health, ageing |
| la couverture maladie | health coverage |`,
    traps: `- **le vieillissement de la population affecte à la fois les coûts de santé et le financement des retraites** — ne pas limiter la discussion à un seul aspect.
- **la couverture maladie varie fortement selon les pays** — ne pas supposer un système identique partout.
- **intégrer des statistiques précises renforce un argument**, mais attention à ne pas inventer de chiffres non vérifiés.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sujet: *la santé publique, le vieillissement de la population, la couverture maladie.*",
        reference: "public health, population ageing, health coverage.",
        points: ["compréhension du vocabulaire de santé publique"],
      },
      {
        kind: "transform",
        prompt: "Intégrez une statistique: «Le vieillissement pose un défi.»",
        reference: "*Selon les statistiques, le nombre de personnes âgées de plus de 65 ans devrait doubler d'ici 2050, ce qui pose un défi pour le système de santé.*",
        points: ["intégration d'une donnée chiffrée dans l'argument"],
      },
      {
        kind: "produce",
        prompt: "Présentez en 2-3 phrases un enjeu de santé publique et ses conséquences.",
        reference: "Par exemple: *Le vieillissement de la population augmente la demande de soins. Cela pose un défi majeur pour le financement du système de santé.*",
        points: ["présentation claire d'un enjeu et de ses conséquences"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Le système de santé doit s'adapter au vieillissement de la population.»",
        reference: "*Le système de santé doit s'adapter au vieillissement de la population.*",
        points: ["le système de santé", "le vieillissement de la population"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et discutez d'un enjeu de santé publique.",
        reference: "Par exemple: *L'accès équitable aux soins reste un défi majeur dans de nombreux pays.*",
        points: ["discussion claire d'un enjeu de santé"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-103-vieillissement",
        cardType: "grammar",
        prompt: "Pourquoi le vieillissement de la population affecte-t-il plus que les seuls coûts de santé?",
        shortAnswer: "Il affecte aussi le financement des retraites et la structure du marché du travail.",
        answer: "Un enjeu démographique aux conséquences économiques multiples, pas seulement sanitaires.",
        say: "Le vieillissement de la population pose un défi pour le financement.",
        tags: ["b2-health-society"],
      },
      {
        slug: "fr-b2-103-couverture-maladie",
        cardType: "grammar",
        prompt: "La couverture maladie est-elle identique dans tous les pays?",
        shortAnswer: "Non — elle varie fortement selon les systèmes nationaux de santé.",
        answer: "Ne pas supposer un modèle universel en discutant de ce sujet.",
        say: "La couverture maladie diffère selon les pays.",
        tags: ["b2-health-society"],
      },
      {
        slug: "fr-b2-103-statistics-argument",
        cardType: "grammar",
        prompt: "Pourquoi intégrer des statistiques renforce-t-il un argument de santé publique?",
        shortAnswer: "Cela donne de la crédibilité, mais il faut utiliser des chiffres vérifiés, pas inventés.",
        answer: "Selon les statistiques... est une formule utile pour introduire une donnée chiffrée.",
        say: "Selon les statistiques, le nombre de personnes âgées devrait doubler d'ici 2050.",
        tags: ["b2-health-society"],
      },
      {
        slug: "fr-b2-103-vocabulary",
        cardType: "grammar",
        prompt: "Quel vocabulaire de base pour discuter de santé publique?",
        shortAnswer: "la santé publique, le vieillissement, le système de santé, la couverture maladie.",
        answer: "Ce vocabulaire revient dans les discussions sur les politiques de santé.",
        say: "La santé publique, le système de santé, la couverture maladie.",
        tags: ["b2-health-society"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-104
  {
    moduleId: "FR-B2-104",
    goal: "Discuter du fonctionnement de l'éducation et de ses évolutions possibles.",
    body: `## Vocabulaire de l'éducation et de la jeunesse

| Mot | Sens |
|---|---|
| **le baccalauréat (le bac)** | l'examen de fin de lycée en France |
| **la sélection universitaire** | university selection |
| **le numérique à l'école** | digital schooling |
| **la réussite scolaire** | academic success |

## Le système français en bref

Le **bac** marque la fin du lycée et conditionne l'accès à l'enseignement supérieur; la **sélection universitaire** (via des plateformes comme Parcoursup) a transformé l'accès à certaines filières, créant un débat sur l'égalité des chances.

## Discuter de l'évolution de l'éducation

*Le numérique à l'école offre de nouvelles possibilités pédagogiques, mais il pose la question des inégalités d'accès.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| le baccalauréat, la sélection universitaire | le bac, university selection |
| le numérique à l'école | digital schooling |`,
    traps: `- **le bac et la sélection universitaire sont spécifiques au système français** — ne pas les assimiler automatiquement à d'autres systèmes (comme le système russe ou anglo-saxon).
- **le numérique à l'école pose à la fois des opportunités et des inégalités** — toujours présenter les deux faces.
- **la réussite scolaire est débattue comme concept**: certains la limitent aux résultats, d'autres l'élargissent au bien-être de l'élève.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sujet: *le baccalauréat, la sélection universitaire, le numérique à l'école.*",
        reference: "the baccalauréat exam, university selection, digital schooling.",
        points: ["compréhension du vocabulaire éducatif français"],
      },
      {
        kind: "transform",
        prompt: "Nuancez: «Le numérique à l'école est positif.»",
        reference: "*Le numérique à l'école offre de nouvelles possibilités pédagogiques, mais il pose la question des inégalités d'accès.*",
        points: ["nuance avantages/inconvénients"],
      },
      {
        kind: "produce",
        prompt: "Présentez en 2-3 phrases le débat sur la sélection universitaire en France.",
        reference: "Par exemple: *La sélection universitaire vise à mieux orienter les étudiants. Cependant, certains craignent qu'elle renforce les inégalités sociales.*",
        points: ["présentation équilibrée du débat"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Le baccalauréat conditionne l'accès à l'enseignement supérieur en France.»",
        reference: "*Le baccalauréat conditionne l'accès à l'enseignement supérieur en France.*",
        points: ["le baccalauréat"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et discutez du numérique à l'école.",
        reference: "Par exemple: *Le numérique ouvre de nouvelles possibilités, mais nécessite un accompagnement des enseignants.*",
        points: ["discussion claire du sujet"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-104-baccalaureat",
        cardType: "grammar",
        prompt: "Qu'est-ce que le baccalauréat en France?",
        shortAnswer: "L'examen de fin de lycée, qui conditionne l'accès à l'enseignement supérieur.",
        answer: "Spécifique au système français, à ne pas confondre avec d'autres systèmes d'examen.",
        say: "Le baccalauréat conditionne l'accès à l'enseignement supérieur.",
        tags: ["b2-education"],
      },
      {
        slug: "fr-b2-104-selection-universitaire",
        cardType: "grammar",
        prompt: "Qu'est-ce que la sélection universitaire et pourquoi est-elle débattue?",
        shortAnswer: "L'orientation/sélection des étudiants vers certaines filières (via des plateformes comme Parcoursup) — débat sur l'égalité des chances.",
        answer: "Certains la voient comme une meilleure orientation, d'autres comme un renforcement des inégalités.",
        say: "La sélection universitaire divise l'opinion publique.",
        tags: ["b2-education"],
      },
      {
        slug: "fr-b2-104-numerique-ecole",
        cardType: "grammar",
        prompt: "Quels sont les deux côtés du débat sur le numérique à l'école?",
        shortAnswer: "Opportunités pédagogiques nouvelles, mais aussi inégalités d'accès aux outils numériques.",
        answer: "Toujours présenter ces deux faces pour une discussion nuancée.",
        say: "Le numérique à l'école offre des possibilités, mais pose des questions d'inégalité.",
        tags: ["b2-education"],
      },
      {
        slug: "fr-b2-104-vocabulary",
        cardType: "grammar",
        prompt: "Quel vocabulaire de base pour discuter d'éducation en France?",
        shortAnswer: "le baccalauréat, la sélection universitaire, le numérique à l'école, la réussite scolaire.",
        answer: "Ce vocabulaire est spécifique au contexte éducatif français.",
        say: "Le baccalauréat, la sélection universitaire, la réussite scolaire.",
        tags: ["b2-education"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-105
  {
    moduleId: "FR-B2-105",
    videos: [
      { id: "C_d1yUgdMhA", title: "Les Podcasts de l'Été : Mensonges, Fake news et Fausses croyances", channel: "Français avec Pierre" },
      { id: "zdZXil0iES8", title: "Expressions dans les médias", channel: "Français avec Pierre" },
      { id: "BsUTTchvpEA", title: "6 médias pour apprendre le français", channel: "innerFrench" },
    ],
    goal: "Discuter de la production et de l'évaluation critique de l'information.",
    body: `## Vocabulaire des médias et de l'information

| Mot | Sens |
|---|---|
| **les fake news, la désinformation** | fake news, disinformation |
| **la liberté de la presse** | freedom of the press |
| **l'éducation aux médias** | media literacy |
| **vérifier ses sources** | to fact-check |

## Comment l'information est-elle produite?

Les médias traditionnels suivent des processus de vérification (sources multiples, recoupement des faits), contrairement à certains contenus sur les réseaux sociaux, non vérifiés avant publication.

## Évaluer la fiabilité d'une information

Questions clés: Qui a publié cette information? Quelles sont ses sources? L'information est-elle recoupée par d'autres médias fiables? *Avant de partager une information, il est essentiel de vérifier ses sources.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| les fake news, la désinformation | fake news, disinformation |
| l'éducation aux médias | media literacy |`,
    traps: `- **la désinformation implique une intention de tromper**, contrairement à une simple erreur d'information (mésinformation) — nuance importante.
- **la liberté de la presse n'est pas absolue dans tous les pays** — varie selon les contextes politiques.
- **vérifier ses sources est une compétence active**, pas un réflexe automatique — l'éducation aux médias vise à la développer.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sujet: *les fake news, la liberté de la presse, l'éducation aux médias.*",
        reference: "fake news, freedom of the press, media literacy.",
        points: ["compréhension du vocabulaire médiatique"],
      },
      {
        kind: "transform",
        prompt: "Formulez une question clé pour évaluer une information: «Cette information semble douteuse.»",
        reference: "*Qui a publié cette information, et quelles sont ses sources?*",
        points: ["formulation d'une question d'évaluation critique"],
      },
      {
        kind: "produce",
        prompt: "Écrivez en 2-3 phrases comment distinguer une information fiable d'une fake news.",
        reference: "Par exemple: *Une information fiable est recoupée par plusieurs sources vérifiées. Les fake news circulent souvent sans vérification préalable des faits.*",
        points: ["distinction claire entre information fiable et fake news"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Avant de partager une information, il faut vérifier ses sources.»",
        reference: "*Avant de partager une information, il faut vérifier ses sources.*",
        points: ["vérifier ses sources"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez pourquoi l'éducation aux médias est importante.",
        reference: "Par exemple: *L'éducation aux médias aide les citoyens à distinguer les informations fiables des fake news.*",
        points: ["explication claire de l'importance de l'éducation aux médias"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-105-desinformation",
        cardType: "grammar",
        prompt: "Quelle est la différence entre désinformation et simple erreur d'information?",
        shortAnswer: "La désinformation implique une intention de tromper, pas une simple erreur involontaire.",
        answer: "Cette nuance est importante dans les discussions sur les fake news.",
        say: "La désinformation se distingue de la simple erreur.",
        tags: ["b2-media"],
      },
      {
        slug: "fr-b2-105-source-verification",
        cardType: "grammar",
        prompt: "Quelles questions clés aident à évaluer la fiabilité d'une information?",
        shortAnswer: "Qui a publié? Quelles sources? Est-elle recoupée par d'autres médias fiables?",
        answer: "Ces questions structurent une démarche de vérification active.",
        say: "Avant de partager une information, il faut vérifier ses sources.",
        tags: ["b2-media"],
      },
      {
        slug: "fr-b2-105-liberte-presse",
        cardType: "grammar",
        prompt: "La liberté de la presse est-elle garantie partout de la même façon?",
        shortAnswer: "Non — elle varie fortement selon les contextes politiques nationaux.",
        answer: "Ne pas supposer un niveau uniforme de liberté de la presse dans le monde.",
        say: "La liberté de la presse varie selon les pays.",
        tags: ["b2-media"],
      },
      {
        slug: "fr-b2-105-vocabulary",
        cardType: "grammar",
        prompt: "Quel vocabulaire de base pour discuter des médias et de l'information?",
        shortAnswer: "les fake news, la désinformation, la liberté de la presse, l'éducation aux médias.",
        answer: "Ce vocabulaire revient dans les débats contemporains sur l'information.",
        say: "Les fake news, la désinformation, l'éducation aux médias.",
        tags: ["b2-media"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-106
  {
    moduleId: "FR-B2-106",
    videos: [
      { id: "neE_PWM75FQ", title: "Les élections présidentielles en France 2012 (beginner French lesson - Learn French With Alexa)", channel: "Learn French With Alexa" },
      { id: "QHBV9hFxA7c", title: "Les élections présidentielles en France 2012 (advanced French lesson - Learn French With Alexa)", channel: "Learn French With Alexa" },
    ],
    goal: "Suivre l'actualité politique et discuter de questions civiques avec les institutions françaises en repère.",
    body: `## Les institutions françaises en bref

| Institution | Rôle |
|---|---|
| **le président de la République** | chef de l'État, élu au suffrage universel direct |
| **le Premier ministre** | chef du gouvernement |
| **l'Assemblée nationale, le Sénat** | les deux chambres du Parlement |

## La laïcité: un principe spécifiquement français

La **laïcité** sépare l'État et les religions dans la sphère publique, un principe central et souvent débattu dans le contexte français (écoles, administration publique).

## L'engagement civique

*Voter, s'engager dans une association, participer à un débat public* — différentes formes d'engagement citoyen en France.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| le président, le Premier ministre | the president, the Prime Minister |
| la laïcité | secularism (specific French concept) |`,
    traps: `- **la laïcité française n'est pas identique à la séparation Église-État dans d'autres pays** — c'est un concept historique et juridique spécifique, souvent débattu.
- **le président et le Premier ministre ont des rôles différents**: chef de l'État vs chef du gouvernement — ne pas les confondre.
- **l'Assemblée nationale et le Sénat ont des pouvoirs différents** — l'Assemblée a le dernier mot dans la plupart des cas.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le rôle: *le président de la République, le Premier ministre, l'Assemblée nationale.*",
        reference: "chef de l'État, chef du gouvernement, chambre du Parlement.",
        points: ["compréhension des institutions françaises"],
      },
      {
        kind: "transform",
        prompt: "Expliquez la laïcité à quelqu'un qui ne connaît pas ce concept.",
        reference: "*La laïcité sépare l'État et les religions dans la sphère publique, un principe central en France.*",
        points: ["explication claire d'un concept spécifiquement français"],
      },
      {
        kind: "produce",
        prompt: "Présentez en 2-3 phrases une forme d'engagement civique en France.",
        reference: "Par exemple: *Voter aux élections est une forme essentielle d'engagement civique. S'engager dans une association locale en est une autre.*",
        points: ["présentation claire de formes d'engagement civique"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Le président de la République est élu au suffrage universel direct.»",
        reference: "*Le président de la République est élu au suffrage universel direct.*",
        points: ["le président de la République"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez le rôle du Premier ministre en France.",
        reference: "Par exemple: *Le Premier ministre dirige le gouvernement et met en œuvre la politique du président.*",
        points: ["explication claire du rôle institutionnel"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-106-president-vs-premier-ministre",
        cardType: "grammar",
        prompt: "Quelle est la différence entre le président et le Premier ministre en France?",
        shortAnswer: "Le président est chef de l'État (élu au suffrage universel), le Premier ministre est chef du gouvernement.",
        answer: "Deux rôles distincts dans le système politique français, à ne pas confondre.",
        say: "Le président de la République. Le Premier ministre.",
        tags: ["b2-citizenship"],
      },
      {
        slug: "fr-b2-106-laicite",
        cardType: "grammar",
        prompt: "Qu'est-ce que la laïcité en France?",
        shortAnswer: "La séparation de l'État et des religions dans la sphère publique — principe central et débattu.",
        answer: "Un concept historique et juridique spécifique au contexte français.",
        say: "La laïcité sépare l'État et les religions dans la sphère publique.",
        tags: ["b2-citizenship"],
      },
      {
        slug: "fr-b2-106-assemblee-senat",
        cardType: "grammar",
        prompt: "Quelles sont les deux chambres du Parlement français?",
        shortAnswer: "L'Assemblée nationale et le Sénat, avec des pouvoirs différents.",
        answer: "L'Assemblée nationale a généralement le dernier mot dans le processus législatif.",
        say: "L'Assemblée nationale et le Sénat.",
        tags: ["b2-citizenship"],
      },
      {
        slug: "fr-b2-106-engagement-civique",
        cardType: "grammar",
        prompt: "Quelles sont des formes d'engagement civique en France?",
        shortAnswer: "Voter, s'engager dans une association, participer à un débat public.",
        answer: "Différentes façons dont les citoyens participent à la vie démocratique.",
        say: "Voter, s'engager dans une association, participer à un débat public.",
        tags: ["b2-citizenship"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-107
  {
    moduleId: "FR-B2-107",
    videos: [
      { id: "2XdwBeOKGLM", title: "How French Netflix’s The Parisian Agency Captures French Culture Perfectly", channel: "Comme une Française" },
      { id: "2yRkWCqcoms", title: "5 Mistakes to Avoid with French Bread | French Food Culture", channel: "Comme une Française" },
      { id: "5UApwET3g5w", title: "Clichés sur les Français: VRAI ou FAUX ? | Culture française", channel: "Français avec Pierre" },
    ],
    goal: "Écrire une critique argumentée et discuter de la place de la culture dans la société.",
    body: `## Révision: la critique au niveau B2

Par rapport à la critique B1 (plus descriptive), la critique B2 approfondit l'analyse: contexte de l'œuvre, technique, portée sociale/culturelle, comparaison avec d'autres œuvres du même genre.

## Vocabulaire de la politique culturelle

| Mot | Sens |
|---|---|
| **le patrimoine** | heritage |
| **la politique culturelle** | cultural policy |
| **le financement public de la culture** | public funding of culture |

## Discuter de la place de la culture dans la société

*La culture ne se limite pas au divertissement; elle façonne aussi l'identité collective.* *Le financement public de la culture fait débat: certains le jugent essentiel, d'autres superflu.*

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| le patrimoine, la politique culturelle | heritage, cultural policy |`,
    traps: `- **la critique B2 va au-delà de l'avis personnel**: elle analyse technique, contexte et portée culturelle.
- **le patrimoine ne se limite pas aux monuments historiques** — inclut aussi le patrimoine immatériel (traditions, savoir-faire).
- **le débat sur le financement public de la culture oppose souvent arguments économiques et arguments identitaires/éducatifs.**`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez l'élément de critique B2: contexte, technique, portée sociale.",
        reference: "Ces trois éléments approfondissent l'analyse par rapport à une critique B1 plus descriptive.",
        points: ["compréhension des éléments d'une critique approfondie"],
      },
      {
        kind: "transform",
        prompt: "Approfondissez cette critique simple: «Ce film est bon.»",
        reference: "*Ce film s'inscrit dans la tradition du cinéma social français, avec une technique visuelle remarquable qui renforce son message.*",
        points: ["approfondissement d'une critique simple vers une analyse B2"],
      },
      {
        kind: "produce",
        prompt: "Écrivez une critique argumentée (4-5 phrases) sur une œuvre culturelle, incluant contexte et technique.",
        reference: "Par exemple: *Ce roman s'inscrit dans la tradition du réalisme social. L'auteur utilise une technique narrative fragmentée qui renforce le sentiment de confusion des personnages. Cette œuvre mérite d'être lue pour sa pertinence sociale actuelle.*",
        points: ["critique approfondie avec contexte et technique"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Le patrimoine culturel inclut aussi les traditions immatérielles.»",
        reference: "*Le patrimoine culturel inclut aussi les traditions immatérielles.*",
        points: ["le patrimoine"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et discutez de la place de la culture dans la société.",
        reference: "Par exemple: *La culture ne se limite pas au divertissement; elle façonne aussi l'identité collective.*",
        points: ["discussion claire de la place de la culture"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-107-review-depth",
        cardType: "grammar",
        prompt: "En quoi une critique B2 va-t-elle plus loin qu'une critique B1?",
        shortAnswer: "Elle analyse contexte, technique et portée sociale/culturelle, pas seulement l'avis personnel.",
        answer: "Une analyse plus approfondie et argumentée, typique du niveau B2.",
        say: "Ce film s'inscrit dans la tradition du cinéma social français.",
        tags: ["b2-culture"],
      },
      {
        slug: "fr-b2-107-patrimoine",
        cardType: "grammar",
        prompt: "Le patrimoine se limite-t-il aux monuments historiques?",
        shortAnswer: "Non — il inclut aussi le patrimoine immatériel (traditions, savoir-faire).",
        answer: "Un concept plus large que ce que le mot pourrait suggérer au premier abord.",
        say: "Le patrimoine culturel inclut aussi les traditions immatérielles.",
        tags: ["b2-culture"],
      },
      {
        slug: "fr-b2-107-financement-culture",
        cardType: "grammar",
        prompt: "Pourquoi le financement public de la culture fait-il débat?",
        shortAnswer: "Certains le jugent essentiel pour l'identité/l'éducation, d'autres superflu face à d'autres priorités économiques.",
        answer: "Un débat qui oppose souvent arguments économiques et arguments identitaires/éducatifs.",
        say: "Le financement public de la culture fait débat.",
        tags: ["b2-culture"],
      },
      {
        slug: "fr-b2-107-culture-identity",
        cardType: "grammar",
        prompt: "Quel rôle la culture joue-t-elle au-delà du divertissement?",
        shortAnswer: "Elle façonne l'identité collective d'une société.",
        answer: "Argument clé dans les discussions sur la place de la culture dans la société.",
        say: "La culture façonne aussi l'identité collective.",
        tags: ["b2-culture"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-108
  {
    moduleId: "FR-B2-108",
    videos: [
      { id: "Rm7ccubWdUQ", title: "Renting & Driving a Car in France: Guide for Tourists", channel: "Comme une Française" },
      { id: "VLeSRNugAag", title: "Learn French with dialogues | Dialogues en Français - À Paris | Discover the city of Paris", channel: "Français Facile - Easy French" },
    ],
    goal: "Discuter des effets de la mondialisation sur la vie quotidienne.",
    body: `## Vocabulaire de la mobilité et de la mondialisation

| Mot | Sens |
|---|---|
| **la migration, les migrants** | migration, migrants |
| **le tourisme de masse** | mass tourism |
| **la ville de demain, la ville intelligente** | the city of tomorrow, smart city |
| **la délocalisation** | offshoring |

## Les effets contradictoires de la mondialisation

*La mondialisation facilite les échanges culturels et économiques, mais elle accentue aussi les inégalités entre régions.* *Le tourisme de masse dynamise l'économie locale, tout en menaçant parfois les sites naturels et le patrimoine.*

## La ville de demain

Concepts débattus: mobilité durable, numérisation des services urbains, gestion des ressources (eau, énergie) à l'échelle de la ville.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la migration, le tourisme de masse | migration, mass tourism |
| la délocalisation | offshoring |`,
    traps: `- **la mondialisation a des effets contradictoires selon le domaine** (culture, économie, environnement) — éviter une évaluation uniforme (tout positif ou tout négatif).
- **la délocalisation concerne le déplacement de production**, pas simplement «aller à l'étranger» au sens général.
- **tourisme de masse ≠ tourisme en général** — le terme implique une échelle et des effets spécifiques (saturation, dégradation environnementale).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sujet: *la migration, le tourisme de masse, la délocalisation.*",
        reference: "migration, mass tourism, offshoring.",
        points: ["compréhension du vocabulaire de la mondialisation"],
      },
      {
        kind: "transform",
        prompt: "Présentez les deux effets contradictoires du tourisme de masse.",
        reference: "*Le tourisme de masse dynamise l'économie locale, tout en menaçant parfois les sites naturels et le patrimoine.*",
        points: ["présentation équilibrée des effets contradictoires"],
      },
      {
        kind: "produce",
        prompt: "Écrivez en 2-3 phrases un effet positif et un effet négatif de la mondialisation.",
        reference: "Par exemple: *La mondialisation facilite les échanges culturels. Cependant, elle accentue aussi les inégalités économiques entre régions.*",
        points: ["présentation équilibrée des effets de la mondialisation"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «La délocalisation a entraîné la fermeture de plusieurs usines locales.»",
        reference: "*La délocalisation a entraîné la fermeture de plusieurs usines locales.*",
        points: ["la délocalisation"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et discutez d'un enjeu lié à la ville de demain.",
        reference: "Par exemple: *La ville de demain devra concilier mobilité durable et gestion efficace des ressources.*",
        points: ["discussion claire d'un enjeu urbain"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-108-globalization-effects",
        cardType: "grammar",
        prompt: "Pourquoi faut-il éviter une évaluation uniforme de la mondialisation?",
        shortAnswer: "Ses effets sont contradictoires selon le domaine: positifs pour les échanges, négatifs pour les inégalités.",
        answer: "Une discussion nuancée reconnaît ces effets contrastés selon le contexte.",
        say: "La mondialisation facilite les échanges, mais accentue les inégalités.",
        tags: ["b2-mobility-globalization"],
      },
      {
        slug: "fr-b2-108-delocalisation",
        cardType: "grammar",
        prompt: "Que signifie précisément la délocalisation?",
        shortAnswer: "Le déplacement de la production vers un autre pays, pas simplement «aller à l'étranger».",
        answer: "Un terme économique précis, distinct du voyage ou de l'expatriation personnelle.",
        say: "La délocalisation a entraîné la fermeture de plusieurs usines.",
        tags: ["b2-mobility-globalization"],
      },
      {
        slug: "fr-b2-108-tourisme-masse",
        cardType: "grammar",
        prompt: "En quoi le tourisme de masse diffère-t-il du tourisme en général?",
        shortAnswer: "Il implique une échelle importante avec des effets spécifiques: saturation, dégradation environnementale.",
        answer: "Le terme n'est pas simplement synonyme de «tourisme» — il désigne un phénomène de grande ampleur.",
        say: "Le tourisme de masse menace parfois le patrimoine naturel.",
        tags: ["b2-mobility-globalization"],
      },
      {
        slug: "fr-b2-108-ville-de-demain",
        cardType: "grammar",
        prompt: "Quels enjeux la ville de demain doit-elle concilier?",
        shortAnswer: "Mobilité durable, numérisation des services, gestion des ressources (eau, énergie).",
        answer: "Ces concepts reviennent fréquemment dans les discussions sur l'urbanisme futur.",
        say: "La ville de demain devra concilier mobilité durable et gestion des ressources.",
        tags: ["b2-mobility-globalization"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-109
  {
    moduleId: "FR-B2-109",
    videos: [
      { id: "_uhFV3lD_wg", title: "French Gender of Nouns - Masculine and Feminine / French Grammar Course Lesson 3", channel: "The perfect French with Dylane" },
      { id: "-JPyB_vlH20", title: "Gender of French Nouns: Same Word Different Meaning I", channel: "Comme une Française" },
      { id: "9iUiei9YMCk", title: "Learn how to write French with me! French writing practice video", channel: "Learn French With Alexa" },
    ],
    goal: "Participer à une discussion nuancée sur les questions d'égalité et de diversité.",
    body: `## Vocabulaire de l'égalité et de la diversité

| Mot | Sens |
|---|---|
| **l'égalité des sexes, l'égalité hommes-femmes** | gender equality |
| **la discrimination** | discrimination |
| **l'écriture inclusive** | inclusive writing |
| **la parité** | parity (equal representation) |

## Le débat sur l'écriture inclusive

L'écriture inclusive (points médians, formes doubles) vise à rendre visibles les deux genres dans la langue française, mais fait débat: certains la jugent nécessaire pour l'égalité, d'autres la critiquent pour sa complexité ou son impact sur la lisibilité.

## Discuter avec nuance d'un sujet sensible

*Je reconnais la légitimité de cet objectif, mais je m'interroge sur son application pratique.* Cette structure permet de prendre position sans rejeter l'objectif sous-jacent.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| l'égalité des sexes, la discrimination | gender equality, discrimination |
| l'écriture inclusive, la parité | inclusive writing, parity |`,
    traps: `- **le débat sur l'écriture inclusive porte sur la méthode, pas nécessairement sur l'objectif** — distinguer les deux aide à mieux comprendre les positions.
- **la parité ne concerne pas que le genre** — peut s'appliquer à d'autres formes de représentation équitable.
- **je reconnais la légitimité de X, mais... permet de nuancer sans rejeter l'objectif de départ** — utile pour les sujets sensibles.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le sujet: *l'égalité des sexes, la discrimination, l'écriture inclusive.*",
        reference: "gender equality, discrimination, inclusive writing.",
        points: ["compréhension du vocabulaire de l'égalité et de la diversité"],
      },
      {
        kind: "transform",
        prompt: "Nuancez une position sur l'écriture inclusive avec je reconnais la légitimité de..., mais...",
        reference: "*Je reconnais la légitimité de cet objectif, mais je m'interroge sur son application pratique.*",
        points: ["nuance d'une position sur un sujet sensible"],
      },
      {
        kind: "produce",
        prompt: "Présentez en 2-3 phrases les deux côtés du débat sur l'écriture inclusive.",
        reference: "Par exemple: *Les partisans de l'écriture inclusive estiment qu'elle rend les femmes plus visibles dans la langue. Les opposants la trouvent complexe et nuisible à la lisibilité.*",
        points: ["présentation équilibrée du débat"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «La parité hommes-femmes reste un objectif important dans de nombreux secteurs.»",
        reference: "*La parité hommes-femmes reste un objectif important dans de nombreux secteurs.*",
        points: ["la parité"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et discutez d'un enjeu d'égalité avec nuance.",
        reference: "Par exemple: *Je reconnais les progrès réalisés, mais il reste encore beaucoup à faire pour l'égalité salariale.*",
        points: ["discussion nuancée d'un enjeu d'égalité"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-109-ecriture-inclusive",
        cardType: "grammar",
        prompt: "Pourquoi l'écriture inclusive fait-elle débat?",
        shortAnswer: "Le débat porte souvent sur la méthode (complexité, lisibilité), pas forcément sur l'objectif d'égalité lui-même.",
        answer: "Distinguer méthode et objectif aide à mieux comprendre les positions en présence.",
        say: "L'écriture inclusive vise à rendre visibles les deux genres dans la langue.",
        tags: ["b2-equality-diversity"],
      },
      {
        slug: "fr-b2-109-je-reconnais-mais",
        cardType: "grammar",
        prompt: "Comment nuancer une position sur un sujet sensible comme l'égalité?",
        shortAnswer: "*Je reconnais la légitimité de X, mais je m'interroge sur...*",
        answer: "Permet de prendre position sans rejeter l'objectif sous-jacent du débat.",
        say: "Je reconnais la légitimité de cet objectif, mais je m'interroge sur son application.",
        tags: ["b2-equality-diversity"],
      },
      {
        slug: "fr-b2-109-parite",
        cardType: "grammar",
        prompt: "La parité concerne-t-elle uniquement le genre?",
        shortAnswer: "Non — elle peut s'appliquer à d'autres formes de représentation équitable (origine, âge, etc.).",
        answer: "Un concept plus large que son usage le plus fréquent (parité hommes-femmes) pourrait suggérer.",
        say: "La parité hommes-femmes reste un objectif important.",
        tags: ["b2-equality-diversity"],
      },
      {
        slug: "fr-b2-109-vocabulary",
        cardType: "grammar",
        prompt: "Quel vocabulaire de base pour discuter d'égalité et de diversité?",
        shortAnswer: "l'égalité des sexes, la discrimination, l'écriture inclusive, la parité.",
        answer: "Ce vocabulaire revient fréquemment dans les débats sociaux contemporains.",
        say: "L'égalité des sexes, la discrimination, l'écriture inclusive.",
        tags: ["b2-equality-diversity"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-110
  {
    moduleId: "FR-B2-110",
    videos: [
      { id: "G-6LMxXTeZs", title: "DELF B2 Compréhension Orale — Nouveau format 🎧✍️", channel: "Français avec Pierre" },
      { id: "P8pfZuK6ino", title: "DELF B2 Compréhension Orale", channel: "Français avec Pierre" },
      { id: "zrzmGYQxOhE", title: "DELF B2 Compréhension de l'oral (Video 11) French Listening DELF B2 Exercises", channel: "Français Facile - Easy French" },
    ],
    goal: "Suivre une interview ou un exposé de 5 à 8 minutes et répondre à des questions détaillées à partir de notes (DELF B2 écoute, exercice 1).",
    body: `## Stratégie pour l'écoute longue au B2

1. **Première écoute**: identifier le sujet général, les intervenants, la structure (combien de parties).
2. **Prise de notes pendant l'écoute**: mots-clés, chiffres, noms propres — pas de phrases complètes.
3. **Deuxième écoute**: compléter les notes pour les détails précis demandés par les questions.

## Structurer ses notes efficacement

Utiliser des abréviations personnelles et organiser par thème ou par chronologie, selon la structure de l'interview/exposé.

## Questions détaillées typiques du DELF B2

Les questions demandent souvent une reformulation de ce qui a été dit (pas une copie exacte), une justification, ou une mise en relation entre deux parties de l'enregistrement.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| prendre des notes, les mots-clés | taking notes, keywords |
| reformuler | to rephrase |`,
    traps: `- **ne pas essayer d'écrire des phrases complètes en prenant des notes** — cela fait perdre l'information suivante.
- **les réponses doivent être reformulées**, pas copiées mot à mot du texte entendu, pour montrer la compréhension.
- **la deuxième écoute sert à compléter les détails précis**, pas à tout réécouter depuis le début sans objectif.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez l'étape de la stratégie: «Première écoute: sujet général. Deuxième écoute: détails précis.»",
        reference: "Stratégie en deux écoutes pour l'écoute longue au B2.",
        points: ["compréhension de la stratégie d'écoute en deux temps"],
      },
      {
        kind: "transform",
        prompt: "Transformez des notes brèves en réponse reformulée: notes «chômage ↓ 2% depuis 2023» → réponse complète.",
        reference: "*Selon l'invité, le taux de chômage a diminué de deux pour cent depuis 2023.*",
        points: ["reformulation complète à partir de notes brèves"],
      },
      {
        kind: "produce",
        prompt: "Décrivez votre propre méthode de prise de notes pour une écoute longue.",
        reference: "Par exemple: *Je note les mots-clés et les chiffres pendant la première écoute, puis je complète les détails lors de la deuxième écoute.*",
        points: ["description claire d'une méthode de prise de notes"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il faut prendre des notes avec des mots-clés, pas des phrases complètes.»",
        reference: "*Il faut prendre des notes avec des mots-clés, pas des phrases complètes.*",
        points: ["prendre des notes", "les mots-clés"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez pourquoi la reformulation est importante dans les réponses d'écoute.",
        reference: "Par exemple: *La reformulation montre que j'ai vraiment compris, pas seulement mémorisé des mots.*",
        points: ["explication claire de l'importance de la reformulation"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-110-two-listens-strategy",
        cardType: "grammar",
        prompt: "Quelle est la stratégie en deux écoutes pour l'écoute longue au DELF B2?",
        shortAnswer: "Première écoute: sujet général et structure. Deuxième écoute: détails précis pour les questions.",
        answer: "Cette méthode évite de se perdre dans les détails dès la première écoute.",
        say: "Première écoute pour le sujet général, deuxième pour les détails.",
        tags: ["delf-b2-listening"],
      },
      {
        slug: "fr-b2-110-note-taking",
        cardType: "grammar",
        prompt: "Comment prendre des notes efficacement pendant une écoute longue?",
        shortAnswer: "Mots-clés, chiffres, noms propres — pas de phrases complètes.",
        answer: "Écrire des phrases complètes fait perdre l'information qui suit.",
        say: "Je note les mots-clés et les chiffres pendant l'écoute.",
        tags: ["delf-b2-listening"],
      },
      {
        slug: "fr-b2-110-reformulation-required",
        cardType: "grammar",
        prompt: "Pourquoi les réponses doivent-elles être reformulées plutôt que copiées?",
        shortAnswer: "Pour montrer une vraie compréhension, pas une simple mémorisation de mots entendus.",
        answer: "Une réponse copiée mot à mot n'est pas toujours valorisée aux examens DELF.",
        say: "Selon l'invité, le taux de chômage a diminué.",
        tags: ["delf-b2-listening"],
      },
      {
        slug: "fr-b2-110-second-listen-purpose",
        cardType: "grammar",
        prompt: "À quoi sert la deuxième écoute?",
        shortAnswer: "À compléter les détails précis demandés par les questions, pas à tout réécouter sans objectif.",
        answer: "Une écoute ciblée est plus efficace qu'une écoute passive répétée.",
        say: "La deuxième écoute complète les détails précis.",
        tags: ["delf-b2-listening"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-111
  {
    moduleId: "FR-B2-111",
    videos: [
      { id: "UVhVfp8tZXc", title: "DELF A2 - Compréhension de l'oral (no 27) French Listening DELF A2 Exercises", channel: "Français Facile - Easy French" },
      { id: "_KWLRqM59Wk", title: "Production Orale DELF A2 Exemples - Video 3", channel: "Français Facile - Easy French" },
      { id: "DQPQrUIbpfk", title: "Master French Listening with This ONE Daily Exercise | French for Beginners", channel: "Learn French with Lexie" },
    ],
    goal: "Déterminer l'attitude et l'opinion implicite d'un locuteur dans un document radio court (DELF B2 écoute, exercices 2-3).",
    body: `## Repérer l'attitude implicite

Même sans mot d'opinion explicite, le ton, le choix des mots, et les hésitations révèlent l'attitude du locuteur: ironie, scepticisme, enthousiasme, réserve.

## Indices de l'opinion implicite

- **le ton de la voix** (sarcastique, enthousiaste, hésitant)
- **le choix des mots** (adjectifs connotés positivement/négativement)
- **les pauses et hésitations** (incertitude, réserve)

## Exemple d'analyse

Un journaliste qui dit «Le gouvernement a, semble-t-il, décidé d'agir» avec un ton hésitant suggère un doute sur la réalité ou l'efficacité de cette action, même sans le dire explicitement.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| le ton, l'ironie | tone, irony |
| le scepticisme, la réserve | skepticism, reserve |`,
    traps: `- **l'attitude implicite se détecte par plusieurs indices combinés**, pas un seul mot isolé — toujours croiser ton, mots et contexte.
- **l'ironie peut inverser le sens littéral des mots** — un ton ironique sur des mots positifs peut exprimer une critique.
- **ne pas confondre hésitation de langage (euh, enfin) avec hésitation d'opinion** — le contexte départage les deux.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez l'attitude implicite probable: un journaliste dit, avec un ton hésitant, «Le gouvernement a, semble-t-il, décidé d'agir.»",
        reference: "Doute ou scepticisme sur la réalité/l'efficacité de l'action, malgré l'absence de mot d'opinion explicite.",
        points: ["détection de l'attitude implicite par le ton"],
      },
      {
        kind: "transform",
        prompt: "Identifiez l'ironie possible dans: «Quelle brillante idée» dit avec un ton sarcastique.",
        reference: "Le ton sarcastique inverse le sens littéral positif: c'est en fait une critique.",
        points: ["reconnaissance de l'ironie inversant le sens"],
      },
      {
        kind: "produce",
        prompt: "Décrivez trois indices qui révèlent une attitude implicite à l'écoute.",
        reference: "Par exemple: *le ton de la voix, le choix des mots connotés, et les pauses ou hésitations.*",
        points: ["identification claire de trois indices pertinents"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Le ton hésitant du journaliste suggère un certain scepticisme.»",
        reference: "*Le ton hésitant du journaliste suggère un certain scepticisme.*",
        points: ["le ton", "le scepticisme"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez comment reconnaître l'ironie à l'oral.",
        reference: "Par exemple: *L'ironie se reconnaît souvent par un ton qui contredit le sens littéral des mots.*",
        points: ["explication claire de la reconnaissance de l'ironie"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-111-implicit-attitude",
        cardType: "grammar",
        prompt: "Comment détecter l'attitude implicite d'un locuteur sans mot d'opinion explicite?",
        shortAnswer: "Par le ton, le choix des mots connotés, et les pauses/hésitations, combinés.",
        answer: "Un seul indice isolé suffit rarement; il faut les croiser avec le contexte.",
        say: "Le ton hésitant suggère un certain scepticisme.",
        tags: ["delf-b2-listening"],
      },
      {
        slug: "fr-b2-111-irony",
        cardType: "grammar",
        prompt: "Comment l'ironie peut-elle inverser le sens d'un énoncé?",
        shortAnswer: "Un ton ironique sur des mots positifs peut en réalité exprimer une critique négative.",
        answer: "Le sens littéral des mots et le sens réel voulu par le locuteur peuvent diverger.",
        say: "Quelle brillante idée! (dit avec ironie)",
        tags: ["delf-b2-listening"],
      },
      {
        slug: "fr-b2-111-hesitation-types",
        cardType: "grammar",
        prompt: "Faut-il confondre hésitation de langage et hésitation d'opinion?",
        shortAnswer: "Non — «euh, enfin» peut être une simple hésitation de langage, pas forcément un doute sur le contenu.",
        answer: "Le contexte global permet de distinguer les deux types d'hésitation.",
        say: "Euh, enfin, je pense que... (hésitation de langage, pas forcément de doute)",
        tags: ["delf-b2-listening"],
      },
      {
        slug: "fr-b2-111-combining-indices",
        cardType: "grammar",
        prompt: "Pourquoi faut-il croiser plusieurs indices pour détecter l'attitude implicite?",
        shortAnswer: "Un seul indice isolé peut être ambigu; la combinaison ton + mots + contexte donne une interprétation fiable.",
        answer: "Cette approche réduit le risque de mauvaise interprétation d'un indice isolé.",
        say: "Le ton, le choix des mots, et les hésitations révèlent l'attitude.",
        tags: ["delf-b2-listening"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-112
  {
    moduleId: "FR-B2-112",
    videos: [
      { id: "nWHlMhOIwqY", title: "Compréhension de l'oral - DELF B2 (Video 7)", channel: "Français Facile - Easy French" },
      { id: "zbdNK5ssBzo", title: "DELF A2 - Compréhension des écrits - Writing  Comprehension Level A2 - Video 03", channel: "Français Facile - Easy French" },
      { id: "1JL33oe6Jd8", title: "DELF B1 : Annonce du prochain cours Obtenir le DELF B1", channel: "Français avec Pierre" },
    ],
    goal: "Identifier la thèse de l'auteur, les arguments et le ton dans un texte argumentatif (DELF B2 lecture).",
    body: `## Identifier la thèse

Chercher la position principale de l'auteur, souvent énoncée clairement dans l'introduction ou la conclusion, mais parfois construite progressivement à travers le texte.

## Distinguer les arguments de l'auteur et les contre-arguments présentés

Un bon texte argumentatif présente souvent les arguments adverses avant de les réfuter — ne pas confondre un argument présenté pour être réfuté avec la position réelle de l'auteur.

## Le ton: implicite dans le texte argumentatif

Comme à l'oral, le choix des mots (connotés positivement/négativement), les figures de style (ironie, hyperbole), et la structure des phrases révèlent le ton de l'auteur, même sans déclaration explicite.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la thèse, les contre-arguments | thesis, counter-arguments |
| le ton, implicite | tone, implicit |`,
    traps: `- **un argument présenté par l'auteur pour être réfuté n'est pas sa propre position** — toujours identifier qui «parle» dans chaque partie du texte.
- **la thèse n'est pas toujours dans la première phrase** — elle peut se construire progressivement, surtout dans un texte complexe.
- **le ton implicite se construit par plusieurs choix stylistiques combinés**, pas un seul mot isolé.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la thèse probable d'un texte qui commence par présenter un contre-argument avant de le réfuter longuement.",
        reference: "La thèse réelle de l'auteur est probablement l'opposé du contre-argument présenté en premier, qui sera réfuté.",
        points: ["distinction entre argument présenté pour être réfuté et thèse réelle"],
      },
      {
        kind: "transform",
        prompt: "Identifiez le ton probable d'un texte qui utilise des mots comme «prétendu succès» et «soi-disant progrès».",
        reference: "Ton critique/sceptique — les mots «prétendu» et «soi-disant» marquent une distance ironique de l'auteur.",
        points: ["détection du ton par le choix des mots connotés"],
      },
      {
        kind: "produce",
        prompt: "Décrivez comment identifier la thèse d'un texte argumentatif complexe.",
        reference: "Par exemple: *Je cherche la position principale dans l'introduction ou la conclusion, et je vérifie si elle se construit progressivement à travers les paragraphes.*",
        points: ["description claire d'une méthode d'identification de la thèse"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «L'auteur présente d'abord le contre-argument avant de le réfuter.»",
        reference: "*L'auteur présente d'abord le contre-argument avant de le réfuter.*",
        points: ["le contre-argument", "réfuter"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez comment reconnaître le ton d'un auteur dans un texte argumentatif.",
        reference: "Par exemple: *Le choix des mots connotés et les figures de style révèlent souvent le ton de l'auteur.*",
        points: ["explication claire de la reconnaissance du ton"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-112-these-location",
        cardType: "grammar",
        prompt: "Où se trouve généralement la thèse d'un texte argumentatif?",
        shortAnswer: "Souvent dans l'introduction ou la conclusion, mais parfois construite progressivement.",
        answer: "Il faut lire l'ensemble du texte pour confirmer la thèse, pas seulement la première phrase.",
        say: "La thèse peut se construire progressivement à travers le texte.",
        tags: ["delf-b2-reading"],
      },
      {
        slug: "fr-b2-112-counter-argument-distinction",
        cardType: "grammar",
        prompt: "Comment distinguer un contre-argument présenté pour être réfuté de la position réelle de l'auteur?",
        shortAnswer: "Vérifier si l'auteur le réfute ensuite — si oui, ce n'est pas sa position réelle.",
        answer: "Confondre les deux est une erreur fréquente de lecture rapide.",
        say: "L'auteur présente le contre-argument avant de le réfuter.",
        tags: ["delf-b2-reading"],
      },
      {
        slug: "fr-b2-112-implicit-tone-text",
        cardType: "grammar",
        prompt: "Comment le ton de l'auteur se révèle-t-il dans un texte argumentatif?",
        shortAnswer: "Par le choix des mots connotés, les figures de style (ironie, hyperbole) et la structure des phrases.",
        answer: "Ces indices combinés révèlent le ton sans déclaration explicite de l'auteur.",
        say: "Prétendu succès, soi-disant progrès (ton critique/sceptique).",
        tags: ["delf-b2-reading"],
      },
      {
        slug: "fr-b2-112-reading-strategy",
        cardType: "grammar",
        prompt: "Quelle stratégie de lecture permet d'identifier thèse, arguments et ton au B2?",
        shortAnswer: "Lire l'ensemble du texte, identifier qui «parle» dans chaque partie, et noter les choix stylistiques.",
        answer: "Une lecture attentive et structurée, pas seulement un survol du texte.",
        say: "Je cherche la position principale et je vérifie sa construction progressive.",
        tags: ["delf-b2-reading"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-31
  {
    moduleId: "FR-B2-31",
    videos: [
      { id: "3LngpVDcZ5M", title: "TCF | Compréhension orale | Structures de la langue |  Compréhension écrite | A2 - B2 Vidéo 11", channel: "Français Facile - Easy French" },
      { id: "oC99xt2S28k", title: "A1 to B2 | Build a Complicated French Sentence in 10 Different Tenses 🇫🇷", channel: "The perfect French with Dylane" },
      { id: "uVxcwc7MMPg", title: "A1 to B2 - Let's Build a Complicated French Sentence Together 🇫🇷", channel: "The perfect French with Dylane" },
    ],
    goal: "Extraire le problème d'un article stimulus et construire une position argumentée (DELF B2 écrit).",
    body: `## Lire l'article stimulus

L'épreuve d'expression écrite au B2 fournit souvent un court article ou extrait soulevant un problème de société. Il faut d'abord identifier précisément **le problème posé**, pas seulement le sujet général.

## Construire une position à partir du problème

1. Reformuler le problème en une question claire.
2. Prendre position (pour, contre, ou nuancée).
3. Préparer 2-3 arguments solides pour cette position.

## Exemple de démarche

Article sur le télétravail → problème: «Le télétravail doit-il devenir la norme?» → position: «Le télétravail devrait rester une option, pas une obligation» → arguments: flexibilité individuelle, risque d'isolement, inégalité d'accès à un espace de travail adapté.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| le problème posé, la position | the problem raised, the stance |
| reformuler en question | to rephrase as a question |`,
    traps: `- **le problème posé est plus précis que le sujet général** — «le télétravail» est un sujet, «doit-il devenir la norme» est le problème.
- **une position nuancée est souvent plus solide qu'une position extrême** pour l'épreuve B2.
- **les arguments doivent être préparés avant la rédaction**, pas improvisés phrase par phrase.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le problème posé (pas seulement le sujet) dans un article sur le télétravail.",
        reference: "Le sujet est «le télétravail»; le problème posé est «le télétravail doit-il devenir la norme?»",
        points: ["distinction entre sujet général et problème précis"],
      },
      {
        kind: "transform",
        prompt: "Reformulez ce sujet en question précise: «les réseaux sociaux et les jeunes».",
        reference: "*Les réseaux sociaux ont-ils un effet négatif sur le bien-être des jeunes?*",
        points: ["reformulation claire en question précise"],
      },
      {
        kind: "produce",
        prompt: "Construisez une position avec 2-3 arguments à partir du problème «le télétravail doit-il devenir la norme?»",
        reference: "Par exemple: *Le télétravail devrait rester une option, pas une obligation, car il offre de la flexibilité mais peut isoler certains employés et crée des inégalités d'accès à un espace de travail adapté.*",
        points: ["construction d'une position avec arguments solides"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il faut d'abord identifier précisément le problème posé par l'article.»",
        reference: "*Il faut d'abord identifier précisément le problème posé par l'article.*",
        points: ["le problème posé"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et reformulez un sujet de société en question précise.",
        reference: "Par exemple: *L'intelligence artificielle menace-t-elle réellement l'emploi?*",
        points: ["reformulation claire en question"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-31-problem-vs-topic",
        cardType: "grammar",
        prompt: "Quelle est la différence entre le sujet général et le problème posé par un article?",
        shortAnswer: "Le sujet est large («le télétravail»); le problème est précis et formulé comme une question («doit-il devenir la norme?»).",
        answer: "Identifier le problème précis est essentiel pour construire une position pertinente.",
        say: "Le télétravail doit-il devenir la norme?",
        tags: ["delf-b2-writing"],
      },
      {
        slug: "fr-b2-31-position-building",
        cardType: "grammar",
        prompt: "Quelles sont les trois étapes pour construire une position à partir d'un problème?",
        shortAnswer: "Reformuler en question, prendre position, préparer 2-3 arguments solides.",
        answer: "Cette démarche structurée facilite la rédaction de l'essai argumenté.",
        say: "Reformuler, prendre position, préparer des arguments.",
        tags: ["delf-b2-writing"],
      },
      {
        slug: "fr-b2-31-nuanced-position",
        cardType: "grammar",
        prompt: "Pourquoi une position nuancée est-elle souvent plus solide au B2?",
        shortAnswer: "Elle montre une réflexion plus mature qu'une position extrême et simpliste.",
        answer: "Les examinateurs du DELF B2 valorisent la nuance et l'argumentation équilibrée.",
        say: "Le télétravail devrait rester une option, pas une obligation.",
        tags: ["delf-b2-writing"],
      },
      {
        slug: "fr-b2-31-prepare-arguments",
        cardType: "grammar",
        prompt: "Pourquoi préparer les arguments avant de rédiger?",
        shortAnswer: "Pour structurer l'essai de façon cohérente, plutôt que d'improviser phrase par phrase.",
        answer: "Une préparation préalable évite les digressions et les contradictions dans l'essai.",
        say: "Je prépare mes arguments avant de commencer à écrire.",
        tags: ["delf-b2-writing"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-29
  {
    moduleId: "FR-B2-29",
    videos: [
      { id: "NLxFQCErZoI", title: "30 French Connectors for Intermediates (B2) 🇫🇷 Examples, PDF, and Quiz", channel: "The perfect French with Dylane" },
      { id: "zrggHJ_PMTI", title: "If you know ALL these words you're at least B2 level in French!", channel: "Learn French With Alexa" },
      { id: "8qI3rP4uHrU", title: "How to Make Introductions in French & Mistakes to Avoid!", channel: "Comme une Française" },
    ],
    goal: "Organiser l'essai argumenté selon le plan attendu par les examinateurs du DELF B2.",
    body: `## Le plan attendu de l'essai argumenté

1. **Introduction**: présenter le sujet et annoncer la problématique/la position.
2. **Thèses avec exemples**: 2-3 arguments principaux, chacun illustré par un exemple concret.
3. **Contre-argument**: reconnaître une objection possible, puis y répondre (ou la nuancer).
4. **Conclusion**: résumer la position et, éventuellement, ouvrir sur une perspective plus large.

## Pourquoi le contre-argument est essentiel

Un essai qui ignore les objections possibles paraît moins convaincant qu'un essai qui les anticipe et y répond — cela montre une réflexion plus complète.

## Structurer chaque paragraphe

Chaque paragraphe d'argument suit idéalement: idée principale → exemple/justification → lien avec la position globale.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| l'introduction, la conclusion | introduction, conclusion |
| le contre-argument | the counter-argument |`,
    traps: `- **un essai sans contre-argument paraît unilatéral** aux yeux des examinateurs du DELF B2 — toujours en inclure un.
- **chaque argument doit être illustré par un exemple concret**, pas rester abstrait.
- **la conclusion ne doit pas introduire un nouvel argument** — elle résume et peut ouvrir une perspective, sans ajouter de nouvelle thèse.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la partie du plan: «Certains pourraient objecter que... Cependant...»",
        reference: "Le contre-argument et sa réponse.",
        points: ["reconnaissance de la partie contre-argument dans un plan"],
      },
      {
        kind: "transform",
        prompt: "Ajoutez un contre-argument à cette thèse: «Le télétravail améliore la qualité de vie.»",
        reference: "*Certains pourraient objecter que le télétravail isole les employés. Cependant, des solutions comme les espaces de coworking permettent de limiter cet effet.*",
        points: ["ajout correct d'un contre-argument et d'une réponse"],
      },
      {
        kind: "produce",
        prompt: "Esquissez le plan complet d'un essai sur un sujet de votre choix (introduction, 2 thèses, contre-argument, conclusion).",
        reference: "Par exemple, sur l'IA: introduction (présenter le débat), thèse 1 (gain de productivité, exemple), thèse 2 (nouvelles opportunités, exemple), contre-argument (risque pour l'emploi) + réponse, conclusion (résumé + perspective).",
        points: ["plan complet respectant la structure attendue"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il est essentiel d'inclure un contre-argument pour paraître convaincant.»",
        reference: "*Il est essentiel d'inclure un contre-argument pour paraître convaincant.*",
        points: ["le contre-argument"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et présentez le plan d'un essai argumenté en quatre parties.",
        reference: "Par exemple: *Introduction, thèses avec exemples, contre-argument, conclusion.*",
        points: ["présentation claire du plan en quatre parties"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-29-essay-plan",
        cardType: "grammar",
        prompt: "Quel est le plan attendu de l'essai argumenté au DELF B2?",
        shortAnswer: "Introduction, thèses avec exemples, contre-argument (+ réponse), conclusion.",
        answer: "Ce plan structuré est ce qu'attendent les examinateurs du DELF B2.",
        say: "Introduction, thèses, contre-argument, conclusion.",
        tags: ["delf-b2-writing"],
      },
      {
        slug: "fr-b2-29-counter-argument-essential",
        cardType: "grammar",
        prompt: "Pourquoi le contre-argument est-il essentiel dans l'essai?",
        shortAnswer: "Un essai sans contre-argument paraît unilatéral et moins convaincant.",
        answer: "L'anticipation des objections montre une réflexion plus complète et nuancée.",
        say: "Certains pourraient objecter que... Cependant...",
        tags: ["delf-b2-writing"],
      },
      {
        slug: "fr-b2-29-paragraph-structure",
        cardType: "grammar",
        prompt: "Comment structurer chaque paragraphe d'argument?",
        shortAnswer: "Idée principale → exemple/justification → lien avec la position globale.",
        answer: "Cette structure rend chaque paragraphe cohérent et persuasif.",
        say: "Le télétravail améliore la qualité de vie, par exemple...",
        tags: ["delf-b2-writing"],
      },
      {
        slug: "fr-b2-29-conclusion-rule",
        cardType: "grammar",
        prompt: "Que ne doit pas faire la conclusion d'un essai argumenté?",
        shortAnswer: "Introduire un nouvel argument — elle résume et peut ouvrir une perspective, sans ajouter de nouvelle thèse.",
        answer: "Une conclusion qui introduit un nouvel argument déséquilibre la structure de l'essai.",
        say: "En résumé... et peut-être faudra-t-il reconsidérer...",
        tags: ["delf-b2-writing"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-113
  {
    moduleId: "FR-B2-113",
    videos: [
      { id: "CNU8STvc7ws", title: "French People Always Complain", channel: "Comme une Française" },
      { id: "l_uCUZzFbBs", title: "Mastering Silent Letters in French (Ultimate Guide for Beginners)", channel: "Learn French with Lexie" },
      { id: "oKLmuIebVzw", title: "Understand Fast Spoken French: Missing Letters", channel: "Comme une Française" },
    ],
    goal: "Écrire une lettre formelle: réclamation, lettre ouverte, ou lettre au courrier des lecteurs.",
    body: `## Trois types de correspondance formelle avancée

| Type | Objectif | Ton |
|---|---|---|
| **lettre de réclamation** | obtenir réparation d'un problème | ferme mais poli |
| **lettre ouverte** | interpeller publiquement une personne/institution | engagé, argumenté |
| **lettre au courrier des lecteurs** | réagir à un article, exprimer une opinion | argumenté, souvent concis |

## Les formules propres à chaque type

**Lettre ouverte**: *Madame la Ministre, Je m'adresse à vous publiquement au sujet de...* **Courrier des lecteurs**: *Suite à votre article du [date], je souhaite réagir à...*

## Le ton selon le type

La lettre de réclamation reste ferme mais poli (le but est d'obtenir satisfaction, pas de fâcher l'interlocuteur); la lettre ouverte peut être plus engagée et rhétorique, car elle vise à convaincre un public plus large.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| la lettre ouverte, le courrier des lecteurs | open letter, letter to the editor |
| suite à votre article | following your article |`,
    traps: `- **la lettre ouverte s'adresse à un destinataire officiel, mais vise un public plus large** — le ton doit en tenir compte.
- **le courrier des lecteurs doit réagir précisément à l'article cité**, pas dériver vers un sujet totalement différent.
- **rester ferme mais poli dans une réclamation**: la colère explicite nuit à la crédibilité de la demande.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez le type de lettre: *Madame la Ministre, Je m'adresse à vous publiquement au sujet de...*",
        reference: "Lettre ouverte.",
        points: ["reconnaissance du type de correspondance formelle"],
      },
      {
        kind: "transform",
        prompt: "Rédigez l'ouverture d'un courrier des lecteurs réagissant à un article sur le télétravail.",
        reference: "*Suite à votre article du 5 mars sur le télétravail, je souhaite apporter un point de vue différent.*",
        points: ["formule correcte d'ouverture du courrier des lecteurs"],
      },
      {
        kind: "produce",
        prompt: "Écrivez un court extrait (4-5 phrases) d'une lettre ouverte sur un sujet de société.",
        reference: "Par exemple: *Monsieur le Maire, Je m'adresse à vous publiquement au sujet de la pollution croissante dans notre ville. Les habitants sont de plus en plus inquiets. Il est temps d'agir avec des mesures concrètes.*",
        points: ["rédaction correcte d'une lettre ouverte"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Suite à votre article, je souhaite réagir à votre analyse de la situation.»",
        reference: "*Suite à votre article, je souhaite réagir à votre analyse de la situation.*",
        points: ["suite à votre article"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et présentez l'objectif d'une lettre ouverte.",
        reference: "Par exemple: *Une lettre ouverte vise à interpeller publiquement une personne ou une institution sur un sujet important.*",
        points: ["explication claire de l'objectif d'une lettre ouverte"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-113-three-types",
        cardType: "grammar",
        prompt: "Quels sont les trois types de correspondance formelle avancée de cette leçon?",
        shortAnswer: "Lettre de réclamation, lettre ouverte, courrier des lecteurs.",
        answer: "Chacun a un objectif et un ton spécifiques.",
        say: "Lettre de réclamation, lettre ouverte, courrier des lecteurs.",
        tags: ["b2-formal-letters"],
      },
      {
        slug: "fr-b2-113-lettre-ouverte-audience",
        cardType: "grammar",
        prompt: "Qui est le destinataire réel d'une lettre ouverte?",
        shortAnswer: "Officiellement une personne/institution précise, mais réellement un public plus large qui la lira.",
        answer: "Ce double destinataire influence le ton, souvent plus rhétorique.",
        say: "Madame la Ministre, je m'adresse à vous publiquement...",
        tags: ["b2-formal-letters"],
      },
      {
        slug: "fr-b2-113-courrier-lecteurs",
        cardType: "grammar",
        prompt: "À quoi doit réagir précisément un courrier des lecteurs?",
        shortAnswer: "À l'article cité précisément, pas à un sujet totalement différent.",
        answer: "Suite à votre article du [date] est la formule d'ouverture typique.",
        say: "Suite à votre article du 5 mars, je souhaite réagir.",
        tags: ["b2-formal-letters"],
      },
      {
        slug: "fr-b2-113-reclamation-tone",
        cardType: "grammar",
        prompt: "Quel ton convient à une lettre de réclamation?",
        shortAnswer: "Ferme mais poli — la colère explicite nuit à la crédibilité de la demande.",
        answer: "L'objectif est d'obtenir satisfaction, pas de provoquer un conflit.",
        say: "Je souhaiterais un remboursement complet. (ferme mais poli)",
        tags: ["b2-formal-letters"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-30
  {
    moduleId: "FR-B2-30",
    videos: [
      { id: "054MD3i3RDE", title: "French Definite Article / How to say THE in French (French Essentials Lesson 7)", channel: "Learn French With Alexa" },
      { id: "3XVsYOInmfA", title: "All the French Articles You Need to Know", channel: "The perfect French with Dylane" },
      { id: "6edld_vN7VA", title: "French Partitive Articles: du, de la, des, de l', de, d'", channel: "Learn French With Alexa" },
    ],
    goal: "Prendre et défendre une position dans un texte formel de 250 mots ou plus.",
    body: `## La prise de position (250+ mots)

Format type DELF B2: lettre formelle ou article, défendant une position claire sur un sujet de société, avec arguments, exemples et contre-argument.

## Tu/vous et les formules formelles

Le texte argumenté formel utilise toujours **vous**, même pour un sujet personnel ou passionné: *Je pense que vous devriez reconsidérer cette politique.* Les formules de politesse (ouverture/fermeture) restent formelles tout au long du texte.

## Gérer la longueur (250+ mots)

Pour atteindre et dépasser 250 mots sans répétition: développer chaque argument avec un exemple concret et une explication de son importance, plutôt que d'ajouter des arguments superficiels supplémentaires.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| prendre position, défendre une position | to take a stance, to defend a position |
| 250 mots ou plus | 250+ words |`,
    traps: `- **vous reste la norme dans un texte formel**, même si le sujet est personnel ou passionnant — ne pas basculer vers tu par enthousiasme.
- **développer les arguments existants plutôt que d'en ajouter superficiellement** pour atteindre la longueur requise.
- **les formules de politesse doivent rester cohérentes du début à la fin** du texte, pas seulement à l'ouverture.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez l'erreur: un texte formel qui commence par «vous» puis bascule vers «tu» au milieu.",
        reference: "Incohérence de registre — il faut rester au vous tout au long du texte formel.",
        points: ["reconnaissance de l'incohérence de registre"],
      },
      {
        kind: "transform",
        prompt: "Développez cet argument superficiel pour l'étoffer: «Le télétravail est bon.»",
        reference: "*Le télétravail offre une flexibilité précieuse, notamment pour les parents qui doivent concilier vie professionnelle et responsabilités familiales.*",
        points: ["développement d'un argument avec exemple et explication"],
      },
      {
        kind: "produce",
        prompt: "Rédigez le début (3-4 phrases) d'une prise de position formelle sur un sujet de société.",
        reference: "Par exemple: *Madame, Monsieur, Je souhaite vous faire part de ma position concernant l'usage des écrans chez les jeunes. À mon avis, une régulation plus stricte serait bénéfique pour leur développement.*",
        points: ["début correct d'une prise de position formelle"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Je pense que vous devriez reconsidérer cette politique.»",
        reference: "*Je pense que vous devriez reconsidérer cette politique.*",
        points: ["vous dans un registre formel"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et présentez une prise de position formelle sur un sujet qui vous tient à cœur.",
        reference: "Par exemple: *Je pense que les villes devraient investir davantage dans les transports publics.*",
        points: ["prise de position formelle claire"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-30-vous-consistency",
        cardType: "grammar",
        prompt: "Pourquoi faut-il garder vous tout au long d'un texte formel, même sur un sujet passionnant?",
        shortAnswer: "Pour maintenir la cohérence du registre — basculer vers tu romprait le ton formel attendu.",
        answer: "Une incohérence de registre est perçue négativement dans une évaluation formelle.",
        say: "Je pense que vous devriez reconsidérer cette politique.",
        tags: ["delf-b2-writing"],
      },
      {
        slug: "fr-b2-30-length-development",
        cardType: "grammar",
        prompt: "Comment atteindre 250+ mots sans ajouter d'arguments superficiels?",
        shortAnswer: "Développer chaque argument existant avec un exemple concret et une explication de son importance.",
        answer: "Plus efficace que d'ajouter de nombreux arguments faibles et peu développés.",
        say: "Le télétravail offre une flexibilité précieuse, notamment pour les parents.",
        tags: ["delf-b2-writing"],
      },
      {
        slug: "fr-b2-30-formal-format",
        cardType: "grammar",
        prompt: "Quels formats sont typiques pour la prise de position DELF B2?",
        shortAnswer: "Lettre formelle ou article défendant une position claire, avec arguments, exemples et contre-argument.",
        answer: "Le format exact dépend du sujet donné par l'épreuve.",
        say: "Madame, Monsieur, Je souhaite vous faire part de ma position...",
        tags: ["delf-b2-writing"],
      },
      {
        slug: "fr-b2-30-politeness-consistency",
        cardType: "grammar",
        prompt: "Les formules de politesse doivent-elles apparaître seulement au début du texte?",
        shortAnswer: "Non — elles doivent rester cohérentes du début à la fin, pas seulement à l'ouverture.",
        answer: "Un ton qui se relâche en cours de texte nuit à la cohérence formelle globale.",
        say: "Je vous prie d'agréer mes salutations distinguées.",
        tags: ["delf-b2-writing"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-32
  {
    moduleId: "FR-B2-32",
    videos: [
      { id: "NuHxcYWmNzE", title: "Production Orale DELF B1-2 -   monologue suivi  - EXPOSÉ: EXPRESSION D’UN POINT DE VUE - video 5", channel: "Français Facile - Easy French" },
      { id: "0bl6hjh0W7E", title: "Production Orale DELF A2 Exemples - Video 4", channel: "Français Facile - Easy French" },
      { id: "6sxKibZHcvM", title: "DELF B2 2026 : Exemple complet de Production orale", channel: "Français avec Pierre" },
    ],
    goal: "Défendre un point de vue dans un monologue de 5-7 minutes et un débat de 10-13 minutes avec l'examinateur.",
    body: `## Structure du monologue (5-7 minutes)

1. **Introduction du sujet**: présenter le document/la problématique.
2. **Développement**: 2-3 arguments avec exemples, structurés clairement.
3. **Conclusion**: résumer la position défendue.

## Le débat avec l'examinateur (10-13 minutes)

L'examinateur pose des objections, demande des clarifications, ou propose des contre-exemples. Il faut **rester cohérent avec sa position initiale** tout en reconnaissant la validité de certains points soulevés: *C'est un bon point, mais je maintiens que...*

## Rester calme et cohérent sous pression

Techniques: reformuler la question avant de répondre (donne du temps pour réfléchir), ne pas paniquer face à une objection forte, accepter de nuancer sans abandonner sa position centrale.

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| c'est un bon point, mais je maintiens que | that's a good point, but I maintain that |
| rester cohérent | to stay consistent |`,
    traps: `- **reconnaître un bon point de l'examinateur n'oblige pas à abandonner sa position** — on peut nuancer sans capituler.
- **reformuler la question avant de répondre donne du temps pour structurer sa pensée** — une technique utile sous pression.
- **la cohérence entre le monologue et le débat est évaluée** — une position qui change radicalement sans justification est pénalisée.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la technique utilisée: «C'est un bon point, mais je maintiens que le télétravail reste globalement positif.»",
        reference: "Reconnaissance d'une objection sans abandon de la position centrale.",
        points: ["reconnaissance de la technique de nuance sous objection"],
      },
      {
        kind: "transform",
        prompt: "Répondez à cette objection en maintenant votre position: «Mais le télétravail isole les gens!»",
        reference: "*C'est vrai dans certains cas, mais je pense que des mesures comme les points d'équipe réguliers peuvent limiter cet effet.*",
        points: ["réponse nuancée maintenant la position initiale"],
      },
      {
        kind: "produce",
        prompt: "Esquissez un monologue de 3-4 phrases défendant une position sur un sujet de société.",
        reference: "Par exemple: *Je pense que les réseaux sociaux ont un effet globalement négatif sur le bien-être des jeunes. D'abord, ils favorisent la comparaison sociale. De plus, ils réduisent le temps consacré aux interactions réelles. Pour ces raisons, je pense qu'une régulation serait bénéfique.*",
        points: ["monologue structuré défendant une position claire"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «C'est un bon point, mais je maintiens ma position initiale.»",
        reference: "*C'est un bon point, mais je maintiens ma position initiale.*",
        points: ["c'est un bon point, mais je maintiens que"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et défendez une position tout en reconnaissant une objection possible.",
        reference: "Par exemple: *Je comprends cette préoccupation, mais je pense que les avantages l'emportent sur les inconvénients.*",
        points: ["défense cohérente de la position sous objection"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-32-monologue-structure",
        cardType: "grammar",
        prompt: "Quelle est la structure du monologue B2 de 5-7 minutes?",
        shortAnswer: "Introduction du sujet, développement avec 2-3 arguments et exemples, conclusion résumant la position.",
        answer: "Cette structure claire aide à ne pas s'égarer pendant la durée de l'exposé.",
        say: "Introduction, développement, conclusion.",
        tags: ["delf-b2-speaking"],
      },
      {
        slug: "fr-b2-32-debat-technique",
        cardType: "grammar",
        prompt: "Comment répondre à une objection de l'examinateur sans abandonner sa position?",
        shortAnswer: "*C'est un bon point, mais je maintiens que...* — reconnaître la validité partielle sans capituler.",
        answer: "Cette formule permet de nuancer sa position tout en restant cohérent.",
        say: "C'est un bon point, mais je maintiens que...",
        tags: ["delf-b2-speaking"],
      },
      {
        slug: "fr-b2-32-reformulate-to-think",
        cardType: "grammar",
        prompt: "Pourquoi reformuler la question avant de répondre sous pression?",
        shortAnswer: "Cela donne du temps pour structurer sa réponse sans paraître hésitant.",
        answer: "Une technique utile pendant le débat de 10-13 minutes avec l'examinateur.",
        say: "Si je comprends bien votre question, vous demandez si...",
        tags: ["delf-b2-speaking"],
      },
      {
        slug: "fr-b2-32-consistency-evaluated",
        cardType: "grammar",
        prompt: "La cohérence entre le monologue et le débat est-elle évaluée?",
        shortAnswer: "Oui — changer radicalement de position sans justification est pénalisé.",
        answer: "Nuancer sa position est acceptable, l'abandonner sans raison ne l'est pas.",
        say: "Je maintiens ma position tout en reconnaissant certaines limites.",
        tags: ["delf-b2-speaking"],
      },
    ],
  },
  // ------------------------------------------------------------------ FR-B2-114
  {
    moduleId: "FR-B2-114",
    videos: [
      { id: "OPLdyvHhpvM", title: "Production Orale DELF B2 - Exemple - Point de vue", channel: "Français Facile - Easy French" },
      { id: "UbdK9zEoQ5w", title: "Production Orale DELF B2 - Exemple - Point de vue - Vidéo 3", channel: "Français Facile - Easy French" },
      { id: "i189dGIbjjQ", title: "DELF, DALF, TCF, TEF... Les Différents Examens de Français (FLE)", channel: "Français avec Pierre" },
    ],
    goal: "Comprendre le format et le barème de chaque partie du DELF B2, et comment préparer l'oral en 30 minutes.",
    body: `## Structure du DELF B2

| Partie | Ce qu'elle évalue | Temps/points |
|---|---|---|
| **Compréhension de l'oral** | compréhension d'interviews/exposés longs | 25 min, 25 points |
| **Compréhension des écrits** | compréhension d'un texte argumentatif | 1h, 25 points |
| **Production écrite** | prise de position formelle (250+ mots) | 1h, 25 points |
| **Production orale** | monologue + débat avec l'examinateur | ~20 min (30 min préparation), 25 points |

## Préparer l'oral en 30 minutes

1. Lire le document déclencheur attentivement (5 min).
2. Identifier le problème et prendre position (5 min).
3. Préparer 2-3 arguments avec exemples (10 min).
4. Structurer le monologue et anticiper des objections possibles (10 min).

## Différence avec le DELF B1

Le B2 exige une argumentation plus développée, une capacité à défendre sa position face à des objections (débat), et une compréhension de textes/documents plus abstraits et complexes (politique, société, technologie).

## Vocabulaire de la leçon

| Mot | Sens |
|---|---|
| le document déclencheur, le barème | the stimulus document, the grading scale |
| la préparation de 30 minutes | 30-minute preparation |`,
    traps: `- **le DELF B2 a quatre parties de poids égal**, comme le B1, mais avec des tâches plus exigeantes.
- **les 30 minutes de préparation de l'oral doivent être utilisées efficacement**, pas seulement pour relire passivement le document.
- **le débat avec l'examinateur distingue le B2 du B1** — il exige une défense active de sa position, pas seulement une interaction simple.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifiez la partie de l'examen: «Lisez un texte argumentatif et répondez aux questions.» «Défendez votre point de vue face à l'examinateur.»",
        reference: "Compréhension des écrits; Production orale (débat).",
        points: ["reconnaissance correcte des parties de l'examen B2"],
      },
      {
        kind: "transform",
        prompt: "Organisez les 30 minutes de préparation orale en étapes.",
        reference: "*Lire le document (5 min), identifier le problème et prendre position (5 min), préparer les arguments (10 min), structurer le monologue (10 min).*",
        points: ["organisation efficace du temps de préparation"],
      },
      {
        kind: "produce",
        prompt: "Décrivez en quoi le DELF B2 est plus exigeant que le DELF B1.",
        reference: "Par exemple: *Le B2 exige une argumentation plus développée, un débat actif avec l'examinateur, et la compréhension de documents plus abstraits.*",
        points: ["compréhension claire des différences entre B1 et B2"],
      },
      {
        kind: "translate",
        prompt: "Traduisez: «Il faut utiliser les trente minutes de préparation efficacement.»",
        reference: "*Il faut utiliser les trente minutes de préparation efficacement.*",
        points: ["la préparation de 30 minutes"],
      },
      {
        kind: "speak",
        prompt: "Cliquez sur « Dicter » et expliquez le barème du DELF B2.",
        reference: "Par exemple: *Chaque partie du DELF B2 vaut vingt-cinq points, pour un total de cent points.*",
        points: ["explication claire du barème"],
      },
    ],
    cards: [
      {
        slug: "fr-b2-114-four-parts",
        cardType: "grammar",
        prompt: "Quelles sont les quatre parties du DELF B2, avec leur poids?",
        shortAnswer: "Compréhension de l'oral, compréhension des écrits, production écrite, production orale — 25 points chacune.",
        answer: "Même structure globale que le B1, mais avec des tâches plus exigeantes.",
        say: "Les quatre parties du DELF B2, vingt-cinq points chacune.",
        tags: ["delf-b2"],
      },
      {
        slug: "fr-b2-114-30min-prep",
        cardType: "grammar",
        prompt: "Comment organiser les 30 minutes de préparation de l'oral B2?",
        shortAnswer: "Lire le document (5 min), identifier le problème (5 min), préparer les arguments (10 min), structurer le monologue (10 min).",
        answer: "Une préparation structurée maximise l'efficacité de ce temps limité.",
        say: "Trente minutes de préparation pour l'oral du DELF B2.",
        tags: ["delf-b2"],
      },
      {
        slug: "fr-b2-114-b2-vs-b1",
        cardType: "grammar",
        prompt: "En quoi le DELF B2 diffère-t-il du DELF B1?",
        shortAnswer: "Argumentation plus développée, débat actif avec l'examinateur, documents plus abstraits et complexes.",
        answer: "Le B1 reste plus simple dans ses interactions et ses sujets.",
        say: "Le B2 exige une défense active de sa position.",
        tags: ["delf-b2"],
      },
      {
        slug: "fr-b2-114-oral-structure",
        cardType: "grammar",
        prompt: "Quelle est la structure de la production orale au DELF B2?",
        shortAnswer: "Monologue (5-7 minutes) puis débat avec l'examinateur (10-13 minutes), après 30 minutes de préparation.",
        answer: "Le débat distingue clairement cette épreuve de l'oral du DELF B1.",
        say: "Monologue, puis débat avec l'examinateur.",
        tags: ["delf-b2"],
      },
    ],
  },
];