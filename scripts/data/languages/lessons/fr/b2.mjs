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
];