// FR B2 lessons (DELF B2), in syllabus order. Format and rules: CLAUDE.md,
// "Writing a lesson". From B2, explanations and examples are in French (see
// lessons/fr.mjs's header comment): the learner is reviewing, not starting.

export const b2 = [
  // ------------------------------------------------------------------ FR-B2-25
  {
    moduleId: "FR-B2-25",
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
];