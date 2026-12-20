// PT B2 lessons, in syllabus order. Format and rules: CLAUDE.md, "Writing a
// lesson". From B2, explanations and examples are in Portuguese (see
// lessons/pt.mjs's header comment): the learner is reviewing, not starting.

export const b2 = [
  // ------------------------------------------------------------------ PT-B2-01
  {
    moduleId: "PT-B2-01",
    goal: "Usar o subjuntivo em orações temporais e de finalidade.",
    body: `## Orações temporais com quando

Quando a oração temporal se refere a um momento futuro (ainda não aconteceu), **quando** exige o **futuro do subjuntivo**, não o presente do indicativo:

*Quando eu puder, eu te ligo.* (ainda não posso — futuro)
*Quando eu posso, eu ligo para ela.* (isso soaria estranho para um evento futuro; correto apenas para hábito geral)

Outros conectores temporais com a mesma regra: **até que, enquanto, assim que, logo que**.

*Vou esperar até que você chegue.*
*Assim que ele terminar, nós saímos.*

## Orações de finalidade com para que

**para que** sempre exige o subjuntivo (presente, já que expressa um propósito ainda não realizado):

*Estou explicando isso para que você entenda.*

## Palavras da lição

| Palavra | Significado |
|---|---|
| quando, até que, enquanto | quando, até que, enquanto |
| assim que, logo que | logo que, tão logo |
| para que | para que |`,
    traps: `- **quando + futuro (futuro do subjuntivo) quando o evento ainda não aconteceu** — não presente do indicativo.
- **para que exige sempre o subjuntivo**, nunca o indicativo, porque expressa propósito.
- **quando + presente do indicativo só funciona para hábitos gerais**, não para um evento futuro específico.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique o tempo verbal e por quê: *Quando eu puder, eu te ligo. Estou explicando para que você entenda.*",
        reference: "1) futuro do subjuntivo (puder) — evento futuro. 2) subjuntivo (entenda) — finalidade.",
        points: ["futuro do subjuntivo para evento futuro", "subjuntivo após para que"],
      },
      {
        kind: "transform",
        prompt: "Complete corretamente: *Vou esperar até que você ___ (chegar). Assim que ele ___ (terminar), nós saímos.*",
        reference: "*Vou esperar até que você chegue. Assim que ele terminar, nós saímos.*",
        points: ["chegue, terminar — futuro do subjuntivo"],
      },
      {
        kind: "produce",
        prompt: "Escreva duas frases: uma com quando + futuro do subjuntivo, outra com para que.",
        reference: "Por exemplo: *Quando eu tiver tempo, vou te visitar. Estou te explicando isso para que você não cometa o mesmo erro.*",
        points: ["uso correto das duas estruturas"],
      },
      {
        kind: "translate",
        prompt: "Traduza: «Quando eu puder, vou te ajudar. Vou ficar aqui até que ele chegue.»",
        reference: "Isso já está em português — reescreva mantendo o sentido: *Vou te ajudar quando eu puder. Vou ficar aqui até que ele chegue.*",
        points: ["puder, chegue — futuro do subjuntivo"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e fale sobre um plano futuro usando quando + futuro do subjuntivo.",
        reference: "Por exemplo: *Quando eu terminar o projeto, vou tirar uma semana de férias.*",
        points: ["forma correta do futuro do subjuntivo"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-01-quando-futuro",
        cardType: "grammar",
        prompt: "Que tempo verbal usa quando depois de 'quando' para um evento futuro?",
        shortAnswer: "Futuro do subjuntivo: *Quando eu puder, eu te ligo.*",
        answer: "O presente do indicativo depois de quando só funciona para hábitos gerais, não para um evento futuro específico.",
        say: "Quando eu puder, eu te ligo.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b2-01-para-que",
        cardType: "grammar",
        prompt: "Que modo verbal exige para que?",
        shortAnswer: "Sempre o subjuntivo, porque expressa um propósito ainda não realizado.",
        answer: "Diferente de porque, que exige o indicativo (expressa causa, não finalidade).",
        say: "Estou explicando isso para que você entenda.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b2-01-ate-que",
        cardType: "grammar",
        prompt: "Que tempo verbal segue até que para um evento futuro?",
        shortAnswer: "Futuro do subjuntivo: *Vou esperar até que você chegue.*",
        answer: "O mesmo padrão de quando, enquanto, assim que e logo que.",
        say: "Vou esperar até que você chegue.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b2-01-other-connectors",
        cardType: "grammar",
        prompt: "Quais outros conectores temporais seguem a mesma regra de quando?",
        shortAnswer: "até que, enquanto, assim que, logo que — todos exigem futuro do subjuntivo para eventos futuros.",
        answer: "Vale a pena memorizar esse grupo junto, já que compartilham a mesma lógica.",
        say: "Assim que ele terminar, nós saímos.",
        tags: ["subjunctive"],
      },
      {
        slug: "pt-b2-01-enquanto-in-quantum",
        cardType: "etymology",
        prompt: "De onde vem 'enquanto', e por que tem essa cara tão latina?",
        shortAnswer: "Do lat. *in quantum* 'na medida em que' — uma fusão transparente que o português nunca chegou a esconder completamente.",
        answer: `*in* 'em' + *quantum* 'quanto, em que medida' deram *enquanto*, mantendo quase intacta a lógica original: 'na mesma medida/tempo em que'. É uma das fusões latinas mais fáceis de decompor a olho nu entre os conectores portugueses.

O inglês tem uma estrutura paralela, só que sobrevivendo apenas em registro formal: *inasmuch as* 'na medida em que' — a mesma ideia, construída com peças germânicas em vez de latinas.`,
        etymologyBridge: { root: "lat. in quantum 'na medida em que'", en: "inasmuch as (paralelo estrutural)", es_pt: "ES en cuanto ↔ PT enquanto" },
        say: "enquanto, em quanto.",
        tags: ["subjunctive", "etymology"],
      },
      {
        slug: "pt-b2-01-natural-whenever-dialogue",
        cardType: "dialogue",
        prompt: "Como soa mais natural do que 'assim que ele terminar' numa conversa informal?",
        shortAnswer: "*Assim que der, eu te aviso. / Na hora que puder, me chama.*",
        answer: `- *Assim que der, eu te aviso.* — Assim que for possível, aviso.
- *Na hora que puder, me chama.* — Quando puder, me chame.
- *Qualquer coisa, a gente se ajeita.* — Se precisar, a gente se adapta.
- O futuro do subjuntivo continua ali embaixo (*der, puder*), mas a frase soa espontânea, não como regra de livro.`,
        say: "Assim que der, eu te aviso. Na hora que puder, me chama.",
        tags: ["naturalness", "spoken-register"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-02
  {
    moduleId: "PT-B2-02",
    goal: "Formar e usar o futuro do subjuntivo, tempo que o espanhol perdeu.",
    body: `## Um tempo que o espanhol não tem

O português manteve o **futuro do subjuntivo**, que o espanhol perdeu (o espanhol usa o presente do subjuntivo no lugar). Isso significa que não há tradução direta palavra por palavra do espanhol — é preciso aprender a forma própria.

| | falar | comer | partir | ser | ter |
|---|---|---|---|---|---|
| eu | falar | comer | partir | for | tiver |
| ele/ela | falar | comer | partir | for | tiver |
| nós | falarmos | comermos | partirmos | formos | tivermos |
| eles | falarem | comerem | partirem | forem | tiverem |

Para verbos regulares, a forma coincide com o infinitivo pessoal. Verbos irregulares (ser → for, ter → tiver, ir → for, fazer → fizer) precisam ser memorizados separadamente.

## Uso

Sempre depois de **se, quando, enquanto, até que** referindo-se a um evento futuro: *Se ele vier, avise-me.* *Quando eu puder, ajudo você.*

## Palavras da lição

| Palavra | Significado |
|---|---|
| se eu for, se eu tiver | se eu for, se eu tiver |
| quando ele vier | quando ele vier |`,
    traps: `- **o espanhol não tem equivalente direto** — não tente traduzir palavra por palavra do espanhol.
- **ser/ir compartilham a mesma forma (for)** — ambíguo fora de contexto, mas o contexto sempre esclarece.
- **a forma regular coincide com o infinitivo pessoal**, o que ajuda a memorizar, mas os irregulares precisam de atenção extra.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique o futuro do subjuntivo e o infinitivo correspondente: *Se ele vier, Quando eu puder, Se formos.*",
        reference: "vier (vir), puder (poder), formos (ser/ir).",
        points: ["reconhecimento das formas irregulares"],
      },
      {
        kind: "transform",
        prompt: "Complete: *Se eu ___ (ter) tempo, eu ajudo. Quando ele ___ (chegar), me avise.*",
        reference: "*Se eu tiver tempo, eu ajudo. Quando ele chegar, me avise.*",
        points: ["tiver, chegar — futuro do subjuntivo"],
      },
      {
        kind: "produce",
        prompt: "Escreva duas condições reais usando se + futuro do subjuntivo.",
        reference: "Por exemplo: *Se eu puder, vou à festa. Se ele vier, vamos conversar.*",
        points: ["uso correto do futuro do subjuntivo após se"],
      },
      {
        kind: "translate",
        prompt: "Reescreva de forma mais natural: «Se eu posso, eu vou.» (condição futura real)",
        reference: "*Se eu puder, eu vou.*",
        points: ["puder em vez de posso"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e diga uma condição real sobre seus planos, usando se + futuro do subjuntivo.",
        reference: "Por exemplo: *Se eu tiver tempo neste fim de semana, vou visitar minha família.*",
        points: ["forma correta do futuro do subjuntivo"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-02-unique-tense",
        cardType: "grammar",
        prompt: "Por que o futuro do subjuntivo é especial em relação ao espanhol?",
        shortAnswer: "O espanhol perdeu esse tempo; o português o manteve. Não há tradução direta palavra por palavra.",
        answer: "Essa é uma das características gramaticais mais distintas do português em comparação com o espanhol.",
        say: "Se eu puder, eu te ajudo.",
        tags: ["future-subjunctive"],
      },
      {
        slug: "pt-b2-02-irregular-forms",
        cardType: "grammar",
        prompt: "Quais são as formas irregulares de ser/ir e ter no futuro do subjuntivo?",
        shortAnswer: "ser/ir → for; ter → tiver.",
        answer: "Essas formas precisam ser memorizadas separadamente, já que não seguem o padrão regular.",
        say: "Se eu for, se eu tiver.",
        tags: ["future-subjunctive"],
      },
      {
        slug: "pt-b2-02-regular-matches-infinitive",
        cardType: "grammar",
        prompt: "Como a forma regular do futuro do subjuntivo se relaciona com o infinitivo pessoal?",
        shortAnswer: "Elas coincidem: falar, comer, partir são iguais nas duas construções.",
        answer: "Isso ajuda a memorizar os verbos regulares, mas não os irregulares.",
        say: "Quando eu falar com ele, te conto.",
        tags: ["future-subjunctive"],
      },
      {
        slug: "pt-b2-02-se-quando",
        cardType: "grammar",
        prompt: "Depois de quais conectores o futuro do subjuntivo é obrigatório para um evento futuro?",
        shortAnswer: "se, quando, enquanto, até que — entre outros conectores temporais e condicionais.",
        answer: "Esse é o mesmo grupo de conectores que exige futuro do subjuntivo em geral.",
        say: "Quando ele vier, me avise.",
        tags: ["future-subjunctive"],
      },
      {
        slug: "pt-b2-02-spanish-lost-it",
        cardType: "etymology",
        prompt: "O espanhol tinha o futuro do subjuntivo — por que sumiu de lá e sobreviveu aqui?",
        shortAnswer: "Os dois herdaram do mesmo futuro perfeito latino, mas o espanhol abandonou a forma na língua falada (restando só em textos jurídicos arcaicos, tipo 'fuere'), enquanto o português a manteve produtiva.",
        answer: `O futuro do subjuntivo ibérico vem do futuro perfeito do indicativo latino (*cantāverō* 'eu terei cantado'), que colapsou com o futuro perfeito do subjuntivo numa única forma. O espanhol antigo usava isso normalmente (ainda aparece em *El Quijote*), mas na língua moderna só sobrevive em fórmulas jurídicas fossilizadas.

O português, por razões que os linguistas ainda discutem — talvez o contato menor com o castelhano normativo —, manteve a forma plenamente viva na fala cotidiana. É um raro caso de duas línguas tão próximas divergindo tanto numa estrutura gramatical inteira, não só em vocabulário.`,
        etymologyBridge: { root: "lat. cantāverō (futuro perfeito, fundido com o subjuntivo)", es_pt: "ES 'fuere' (arcaico/jurídico) ↔ PT 'for' (vivo na fala)" },
        say: "quando eu puder, se ele vier.",
        tags: ["future-subjunctive", "etymology"],
      },
      {
        slug: "pt-b2-02-der-certo-dialogue",
        cardType: "dialogue",
        prompt: "Como soa esse tempo verbal numa fala relaxada sobre planos incertos?",
        shortAnswer: "*Se der certo, a gente se vê lá. Se não der, sem crise.*",
        answer: `- *Se der certo, a gente se vê lá.* — Se funcionar, nos vemos lá.
- *Se não der, sem crise.* — Se não der certo, sem problema (*sem crise* = expressão informal de despreocupação).
- *Vamos ver no que vai dar.* — Vamos ver como vai ficar.
- O futuro do subjuntivo aparece o tempo todo em fala casual (*der*), sem soar formal nem gramaticalmente pesado.`,
        say: "Se der certo, a gente se vê lá. Vamos ver no que vai dar.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-03
  {
    moduleId: "PT-B2-03",
    goal: "Usar embora com subjuntivo e distinguir de apesar de.",
    body: `## Embora + subjuntivo

**Embora** sempre exige o subjuntivo: *Embora esteja cansado, vou trabalhar.*

## Apesar de + substantivo ou infinitivo

**Apesar de** não exige subjuntivo, porque é seguido de substantivo ou infinitivo, não de uma oração completa com sujeito próprio:

*Apesar do cansaço, vou trabalhar.* (substantivo)
*Apesar de estar cansado, vou trabalhar.* (infinitivo)

Se você quiser usar uma oração completa (com sujeito e verbo conjugado) depois dessa ideia, precisa de **embora** ou **apesar de que** (este último, com subjuntivo também).

## Diferença de registro

Ambos significam «apesar de/embora», mas **embora** é ligeiramente mais formal e literário; **apesar de** é mais neutro e versátil.

## Palavras da lição

| Palavra | Significado |
|---|---|
| embora, apesar de | embora, apesar de |
| apesar de que | apesar de que |`,
    traps: `- **embora + oração completa = subjuntivo sempre** — não existe exceção.
- **apesar de + substantivo/infinitivo, não oração completa** com sujeito próprio.
- **apesar de que também exige subjuntivo**, ao contrário de apesar de sozinho.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique a estrutura: *Embora esteja cansado, vou trabalhar. Apesar do cansaço, vou trabalhar.*",
        reference: "1) embora + subjuntivo (oração completa). 2) apesar de + substantivo.",
        points: ["reconhecimento das duas estruturas diferentes"],
      },
      {
        kind: "transform",
        prompt: "Reescreva usando embora: *Apesar de estar chovendo, vamos saír.*",
        reference: "*Embora esteja chovendo, vamos saír.*",
        points: ["embora + subjuntivo (esteja) em vez de apesar de + infinitivo"],
      },
      {
        kind: "produce",
        prompt: "Escreva duas frases: uma com embora + subjuntivo, outra com apesar de + substantivo.",
        reference: "Por exemplo: *Embora seja difícil, vou tentar. Apesar das dificuldades, vou tentar.*",
        points: ["uso correto de ambas as estruturas"],
      },
      {
        kind: "translate",
        prompt: "Reescreva de duas formas (embora e apesar de): «Apesar do problema, continuamos o projeto.»",
        reference: "*Apesar do problema, continuamos o projeto. / Embora haja um problema, continuamos o projeto.*",
        points: ["haja (subjuntivo) com embora"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e diga uma frase com embora + subjuntivo sobre uma dificuldade real.",
        reference: "Por exemplo: *Embora seja complicado, vou continuar estudando português.*",
        points: ["subjuntivo correto depois de embora"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-03-embora-subjuntivo",
        cardType: "grammar",
        prompt: "Que modo verbal exige embora, sem exceção?",
        shortAnswer: "O subjuntivo: *Embora esteja cansado, vou trabalhar.*",
        answer: "Esse é um dos poucos conectores que sempre exige subjuntivo, independentemente do contexto.",
        say: "Embora esteja cansado, vou trabalhar.",
        tags: ["concessive"],
      },
      {
        slug: "pt-b2-03-apesar-de",
        cardType: "grammar",
        prompt: "Por que apesar de não exige subjuntivo?",
        shortAnswer: "Porque é seguido de substantivo ou infinitivo, não de uma oração completa com sujeito próprio.",
        answer: "Apesar do cansaço (substantivo) ou apesar de estar cansado (infinitivo) — nunca uma forma conjugada no subjuntivo.",
        say: "Apesar do cansaço, vou trabalhar.",
        tags: ["concessive"],
      },
      {
        slug: "pt-b2-03-apesar-de-que",
        cardType: "grammar",
        prompt: "O que muda quando se usa apesar de que em vez de apesar de?",
        shortAnswer: "Apesar de que introduz uma oração completa e exige subjuntivo, como embora.",
        answer: "A adição de que transforma a estrutura, exigindo uma oração completa.",
        say: "Apesar de que haja dificuldades, vamos continuar.",
        tags: ["concessive"],
      },
      {
        slug: "pt-b2-03-register",
        cardType: "grammar",
        prompt: "Qual é a diferença de registro entre embora e apesar de?",
        shortAnswer: "Embora é ligeiramente mais formal/literário; apesar de é mais neutro e versátil.",
        answer: "Ambos são corretos e frequentes, mas a escolha pode sinalizar um registro um pouco diferente.",
        say: "Embora o projeto seja difícil, vamos terminar.",
        tags: ["concessive"],
      },
      {
        slug: "pt-b2-03-apesar-pesar",
        cardType: "etymology",
        prompt: "O que 'apesar de' tem a ver com peso?",
        shortAnswer: "Tudo: vem de *a* + *pesar* (← lat. *pēnsāre* 'pesar, avaliar'), literalmente 'ao peso de' — uma imagem de contrapeso que o português manteve, diferente do inglês *despite*.",
        answer: `*pēnsāre* 'pesar' (frequentativo de *pendere* 'pesar, pender') deu toda uma família: *peso, pesar, compensar, pensar* (sim, 'pensar' também vem daí — a ideia de 'pesar os pensamentos'). *apesar de* carrega literalmente a imagem de um peso que, mesmo assim, não impede a ação.

O inglês *despite* tem uma origem totalmente diferente: lat. *despectus* 'olhado de cima para baixo, desprezado' (de *de-* + *specere* 'olhar', raiz de *spectacle, inspect*). Duas línguas, duas metáforas completamente diferentes para o mesmo conceito gramatical de concessão: peso vs. desprezo.`,
        etymologyBridge: { root: "lat. pēnsāre 'pesar' (→ apesar); despectus 'desprezado' (→ despite, raiz diferente)", en: "despite (raiz não relacionada: de+specere 'olhar')", es_pt: "ES a pesar de ↔ PT apesar de (idêntico)" },
        say: "apesar de, pesar, compensar.",
        tags: ["concessive", "etymology"],
      },
      {
        slug: "pt-b2-03-casual-concession-dialogue",
        cardType: "dialogue",
        prompt: "Como fazer uma concessão de um jeito mais leve do que 'embora' numa conversa?",
        shortAnswer: "*Mesmo com a chuva, vamos sim — já tá tudo combinado.*",
        answer: `- *Mesmo com a chuva, vamos sim.* — Mesmo chovendo, vamos sim (*mesmo com* substitui facilmente 'embora' na fala).
- *Já tá tudo combinado.* — Já está tudo combinado.
- *Dane-se, vamos de qualquer jeito.* — Não importa, vamos de qualquer jeito (bem informal).
- Em registro falado, *mesmo com/mesmo que* soam muito mais naturais do que o 'embora' mais literário.`,
        say: "Mesmo com a chuva, vamos sim. Já tá tudo combinado.",
        tags: ["naturalness", "spoken-register"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-04
  {
    moduleId: "PT-B2-04",
    goal: "Expressar hipóteses irreais no passado com o condicional composto e o mais-que-perfeito do subjuntivo.",
    body: `## Hipótese irreal no passado

**se + mais-que-perfeito do subjuntivo (tivesse + participio), ... condicional composto (teria + participio)**:

*Se eu tivesse estudado mais, teria passado na prova.* («Se eu tivesse estudado mais — mas não estudei — teria passado — mas não passei.»)

Essa estrutura expressa algo que não aconteceu no passado e seu resultado hipotético, também no passado.

## Formação

| | mais-que-perfeito do subjuntivo | condicional composto |
|---|---|---|
| eu | tivesse falado | teria falado |
| ele/ela | tivesse falado | teria falado |
| nós | tivéssemos falado | teríamos falado |

## Comparação com o tipo 2 (presente)

Tipo 2 fala do presente: *Se eu tivesse tempo, viajaria* (agora). Esta estrutura fala do passado: *Se eu tivesse tido tempo, teria viajado* (naquela época).

## Palavras da lição

| Palavra | Significado |
|---|---|
| se eu tivesse feito | se eu tivesse feito |
| teria feito, teria passado | teria feito, teria passado |`,
    traps: `- **ambas as partes vão para o passado**: tivesse + participio na condição, teria + participio no resultado.
- **não confunda com o tipo 2 do presente** (se eu tivesse tempo, viajaria) — aqui ambos os verbos estão no presente/futuro hipotético.
- **essa construção implica que o evento não aconteceu** — é puramente hipotética e contrária ao fato.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique o tipo de hipótese: *Se eu tivesse estudado mais, teria passado na prova.*",
        reference: "Hipótese irreal no passado — ambas as condições são contrárias ao fato já ocorrido.",
        points: ["reconhecimento da hipótese passada irreal"],
      },
      {
        kind: "transform",
        prompt: "Complete: *Se ela ___ (saber), ela ___ (avisar) a gente.*",
        reference: "*Se ela tivesse sabido, ela teria avisado a gente.*",
        points: ["tivesse sabido, teria avisado"],
      },
      {
        kind: "produce",
        prompt: "Escreva uma hipótese sobre algo que você faria diferente no passado.",
        reference: "Por exemplo: *Se eu tivesse começado a estudar português antes, já estaria falando fluentemente.*",
        points: ["uso correto de tivesse + participio e teria + participio"],
      },
      {
        kind: "translate",
        prompt: "Traduza o sentido: «Se eu tivesse tido mais tempo, teria viajado mais.»",
        reference: "Já está correto em português — a estrutura é essa mesma.",
        points: ["confirmação da estrutura correta"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e diga uma hipótese sobre uma decisão passada que você faria diferente.",
        reference: "Por exemplo: *Se eu tivesse sabido disso antes, teria agido de outra forma.*",
        points: ["forma correta das duas partes da hipótese"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-04-past-hypothetical",
        cardType: "grammar",
        prompt: "Como se forma uma hipótese irreal sobre o passado?",
        shortAnswer: "se + mais-que-perfeito do subjuntivo (tivesse falado), resultado em condicional composto (teria falado).",
        answer: "Essa estrutura expressa algo que não aconteceu e seu resultado hipotético, ambos no passado.",
        say: "Se eu tivesse estudado mais, teria passado na prova.",
        tags: ["conditionals"],
      },
      {
        slug: "pt-b2-04-vs-present-hypothetical",
        cardType: "grammar",
        prompt: "Em que isso difere da hipótese do tipo 2 (se eu tivesse tempo, viajaria)?",
        shortAnswer: "O tipo 2 fala do presente; esta estrutura fala do passado, com ambas as partes compostas (tivesse feito / teria feito).",
        answer: "A diferença de tempo entre as duas estruturas é essencial para o significado correto.",
        say: "Se eu tivesse tempo, viajaria. / Se eu tivesse tido tempo, teria viajado.",
        tags: ["conditionals"],
      },
      {
        slug: "pt-b2-04-contrary-to-fact",
        cardType: "grammar",
        prompt: "O que essa construção implica sobre o evento mencionado?",
        shortAnswer: "Que ele não aconteceu — é puramente hipotética e contrária ao fato real.",
        answer: "Diferente das condições reais (tipo 1), essa estrutura sempre assume que a condição não se cumpriu.",
        say: "Se ela tivesse sabido, teria avisado a gente.",
        tags: ["conditionals"],
      },
      {
        slug: "pt-b2-04-formation",
        cardType: "grammar",
        prompt: "Como se forma o mais-que-perfeito do subjuntivo e o condicional composto?",
        shortAnswer: "tivesse + participio (mais-que-perfeito do subjuntivo); teria + participio (condicional composto).",
        answer: "Ambos usam o mesmo participio, mudando apenas o verbo auxiliar e seu tempo/modo.",
        say: "Tivesse falado, teria falado.",
        tags: ["conditionals"],
      },
      {
        slug: "pt-b2-04-hipotese-grego",
        cardType: "etymology",
        prompt: "'Hipotético' tem uma origem diferente da maioria das palavras gramaticais latinas que já vimos — qual?",
        shortAnswer: "É grego, não latino: *hypóthesis* 'posto por baixo' (*hypo-* 'sob' + *títhēmi* 'colocar') — a mesma lógica estrutural do 'subjuntivo' latino, só que vinda de outra língua clássica.",
        answer: `Enquanto quase todo o vocabulário gramatical que vimos até agora (subjuntivo, conjunção, importante) vem direto do latim, *hipótese* é um empréstimo grego, adotado pelo latim tardio e depois pelas línguas românicas: *hypo-* 'sob, embaixo' + *títhēmi* 'colocar, pôr' = 'o que se coloca como base, antes de ser provado'.

É curioso notar que *subjuntivo* (latim: 'colocado por baixo') e *hipótese* (grego: 'colocado por baixo') têm estruturas quase idênticas — 'sub' e 'hypo' significam a mesma coisa nas duas línguas-mãe do vocabulário europeu, e ambas descrevem a mesma ideia: algo subordinado, não afirmado como fato.`,
        etymologyBridge: { root: "grego hypo- 'sob' + tithenai 'colocar'", en: "hypothesis, hypothetical" },
        say: "hipótese, hipotético.",
        tags: ["conditionals", "etymology"],
      },
      {
        slug: "pt-b2-04-regret-dialogue",
        cardType: "dialogue",
        prompt: "Como expressar um arrependimento de um jeito mais natural do que a estrutura de livro?",
        shortAnswer: "*Se eu tivesse sabido, teria agido diferente, mas enfim, já foi.*",
        answer: `- *Se eu tivesse sabido, teria agido diferente.* — Estrutura completa, mas dita com naturalidade.
- *Mas enfim, já foi.* — Mas enfim, já passou (fecha o assunto sem dramatizar).
- *Não dá pra voltar atrás, né?* — Não dá para voltar atrás, né?
- *Da próxima, eu penso duas vezes.* — Da próxima vez, penso duas vezes.`,
        say: "Se eu tivesse sabido, teria agido diferente. Mas enfim, já foi.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-05
  {
    moduleId: "PT-B2-05",
    goal: "Usar conectores concessivos e causais mais avançados em textos formais.",
    body: `## Conectores concessivos avançados

| Conector | Exige subjuntivo? | Exemplo |
|---|---|---|
| **apesar de que** | sim | *Apesar de que seja difícil, vamos tentar.* |
| **mesmo que** | sim | *Mesmo que chova, vamos sair.* |
| **ainda que** | sim | *Ainda que ele discorde, vamos continuar.* |

## Conectores causais avançados

| Conector | Exige subjuntivo? | Exemplo |
|---|---|---|
| **já que** | não (indicativo) | *Já que você está aqui, vamos começar.* |
| **visto que** | não (indicativo) | *Visto que o prazo acabou, não podemos esperar.* |
| **uma vez que** | não (indicativo) | *Uma vez que já decidimos, vamos em frente.* |

## Diferença entre concessivo e causal

Concessivo (mesmo que, ainda que) apresenta um obstáculo que não impede a ação. Causal (já que, visto que) apresenta uma razão já estabelecida como fato — por isso usa indicativo, não subjuntivo.

## Palavras da lição

| Palavra | Significado |
|---|---|
| mesmo que, ainda que | mesmo que, ainda que |
| já que, visto que | já que, visto que |`,
    traps: `- **conectores concessivos (mesmo que, ainda que) exigem subjuntivo**, como embora.
- **conectores causais (já que, visto que, uma vez que) exigem indicativo**, porque apresentam um fato já estabelecido.
- **não confunda a função (concessivo vs. causal) pela aparência da palavra** — é preciso saber o grupo de cada conector.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique se é concessivo ou causal: *Mesmo que chova, vamos sair. Já que você está aqui, vamos começar.*",
        reference: "1) concessivo (mesmo que + subjuntivo). 2) causal (já que + indicativo).",
        points: ["distinção entre concessivo e causal"],
      },
      {
        kind: "transform",
        prompt: "Complete: *Ainda que ele ___ (discordar), vamos continuar. Visto que o prazo ___ (acabar), não podemos esperar.*",
        reference: "*Ainda que ele discorde, vamos continuar. Visto que o prazo acabou, não podemos esperar.*",
        points: ["discorde (subjuntivo)", "acabou (indicativo)"],
      },
      {
        kind: "produce",
        prompt: "Escreva uma frase concessiva e uma causal, usando conectores desta lição.",
        reference: "Por exemplo: *Mesmo que seja difícil, vamos tentar. Uma vez que já decidimos, vamos em frente.*",
        points: ["uso correto do modo verbal em cada caso"],
      },
      {
        kind: "translate",
        prompt: "Reescreva: «Já que decidimos continuar, vamos planejar os próximos passos.»",
        reference: "Já está correto — *Já que decidimos continuar, vamos planejar os próximos passos.*",
        points: ["confirmação do uso correto do indicativo após já que"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e use mesmo que e já que em duas frases diferentes.",
        reference: "Por exemplo: *Mesmo que seja cansativo, vou terminar o projeto. Já que começamos, vamos terminar.*",
        points: ["uso correto do modo verbal apropriado para cada conector"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-05-mesmo-que",
        cardType: "grammar",
        prompt: "Que modo verbal exige mesmo que?",
        shortAnswer: "O subjuntivo — é um conector concessivo, como embora.",
        answer: "mesmo que, ainda que e embora funcionam de forma parecida, todos exigindo subjuntivo.",
        say: "Mesmo que chova, vamos sair.",
        tags: ["connectors"],
      },
      {
        slug: "pt-b2-05-ja-que",
        cardType: "grammar",
        prompt: "Que modo verbal exige já que?",
        shortAnswer: "O indicativo — é um conector causal, apresentando um fato já estabelecido.",
        answer: "A diferença entre embora/mesmo que (subjuntivo) e já que/visto que (indicativo) é a chave desta lição.",
        say: "Já que você está aqui, vamos começar.",
        tags: ["connectors"],
      },
      {
        slug: "pt-b2-05-concessive-vs-causal",
        cardType: "grammar",
        prompt: "Qual é a diferença funcional entre um conector concessivo e um causal?",
        shortAnswer: "Concessivo apresenta um obstáculo que não impede a ação; causal apresenta uma razão já estabelecida.",
        answer: "Essa diferença funcional explica por que um grupo exige subjuntivo e o outro, indicativo.",
        say: "Ainda que seja difícil (concessivo), visto que já começamos (causal).",
        tags: ["connectors"],
      },
      {
        slug: "pt-b2-05-uma-vez-que",
        cardType: "grammar",
        prompt: "Que modo verbal exige uma vez que?",
        shortAnswer: "O indicativo — pertence ao grupo causal, como já que e visto que.",
        answer: "Esse conector é frequente em textos formais e relatórios, introduzindo uma justificativa.",
        say: "Uma vez que já decidimos, vamos em frente.",
        tags: ["connectors"],
      },
      {
        slug: "pt-b2-05-visto-que-seeing-that",
        cardType: "etymology",
        prompt: "'Visto que' tem um paralelo quase idêntico em inglês — qual?",
        shortAnswer: "*Seeing that* — ambos usam literalmente 'visto/vendo que' para introduzir uma causa já conhecida, uma construção que surgiu de forma independente em latim e em inglês.",
        answer: `*visto* é o particípio de *ver* (← lat. *vidēre*), e *visto que* significa literalmente 'tendo visto que', ou seja, 'já que é evidente que'. O inglês *seeing that* constrói exatamente a mesma imagem com material germânico: 'vendo que [isso é verdade]'.

Não há empréstimo entre as duas línguas aqui — é um caso de desenvolvimento semântico paralelo: tanto o latim quanto o inglês chegaram à mesma metáfora (percepção visual = conhecimento evidente) de forma independente, algo bem comum entre línguas não aparentadas nesse ponto.`,
        etymologyBridge: { root: "lat. vidēre 'ver' (→ visto)", en: "seeing that (paralelo semântico independente)" },
        say: "visto que, visto, ver.",
        tags: ["connectors", "etymology"],
      },
      {
        slug: "pt-b2-05-ja-que-dialogue",
        cardType: "dialogue",
        prompt: "Como usar uma conexão causal de forma leve, pedindo um favor de passagem?",
        shortAnswer: "*Já que você tá aqui, aproveita e me ajuda com isso?*",
        answer: `- *Já que você tá aqui, aproveita e me ajuda com isso?* — Aproveitando que você está aqui, pode me ajudar?
- *Aproveitando que a gente já parou, bora comer algo.* — Já que paramos, vamos comer algo.
- *Já que é assim, vamos resolver logo.* — Sendo assim, vamos resolver logo.
- *já que* é muito mais natural na fala do que *visto que/uma vez que*, que soam de texto escrito.`,
        say: "Já que você tá aqui, aproveita e me ajuda com isso?",
        tags: ["naturalness", "spoken-register"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-06
  {
    moduleId: "PT-B2-06",
    goal: "Transformar verbos em substantivos para escrever num registro mais formal.",
    body: `## Nominalização: de verbo para substantivo

Textos formais preferem substantivos abstratos a verbos diretos. Essa transformação é chamada nominalização:

| Verbo | Substantivo |
|---|---|
| decidir | **a decisão** |
| analisar | **a análise** |
| implementar | **a implementação** |
| reduzir | **a redução** |
| desenvolver | **o desenvolvimento** |

*Decidimos mudar o processo.* (direto, conversacional) → *A decisão de mudar o processo...* (formal, usado como sujeito de outra frase)

## Por que isso é útil em registro formal

A nominalização permite compactar informação e criar frases mais formais e impessoais, comuns em relatórios, e-mails corporativos e textos acadêmicos:

*A implementação da nova política resultou numa redução significativa de custos.*

## Palavras da lição

| Palavra | Significado |
|---|---|
| a decisão, a análise | decisão, análise |
| a implementação, a redução | implementação, redução |`,
    traps: `- **a nominalização é uma ferramenta de registro, não uma regra obrigatória** — usada quando o contexto pede formalidade.
- **usar substantivos em excesso torna o texto pesado** — equilibre com verbos diretos quando apropriado.
- **cada verbo tem sua própria forma nominal**, nem sempre previsível pela terminação (desenvolver → desenvolvimento, não desenvolvição).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique a nominalização: *A decisão foi tomada ontem. A implementação começou na semana passada.*",
        reference: "decisão (de decidir), implementação (de implementar).",
        points: ["reconhecimento da forma nominal e seu verbo de origem"],
      },
      {
        kind: "transform",
        prompt: "Reescreva de forma mais formal, usando nominalização: *Decidimos mudar o processo.*",
        reference: "*A decisão de mudar o processo foi tomada pela equipe.*",
        points: ["transformação do verbo em substantivo"],
      },
      {
        kind: "produce",
        prompt: "Escreva uma frase formal usando a nominalização de dois verbos: analisar e reduzir.",
        reference: "Por exemplo: *A análise dos dados levou a uma redução nos custos operacionais.*",
        points: ["uso correto de duas formas nominais em contexto formal"],
      },
      {
        kind: "translate",
        prompt: "Reescreva de forma mais formal: «Desenvolvemos um novo produto e isso aumentou as vendas.»",
        reference: "*O desenvolvimento de um novo produto resultou num aumento das vendas.*",
        points: ["desenvolvimento, aumento — nominalizações"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e descreva um projeto de trabalho usando pelo menos uma nominalização.",
        reference: "Por exemplo: *A implementação do novo sistema levou três meses.*",
        points: ["uso natural de uma forma nominalizada"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-06-nominalization",
        cardType: "grammar",
        prompt: "O que é nominalização, e por que é usada em textos formais?",
        shortAnswer: "Transformar um verbo em substantivo (decidir → a decisão) para criar frases mais formais e impessoais.",
        answer: "É comum em relatórios, e-mails corporativos e textos acadêmicos.",
        say: "A decisão foi tomada ontem.",
        tags: ["formal-register"],
      },
      {
        slug: "pt-b2-06-unpredictable-forms",
        cardType: "grammar",
        prompt: "As formas nominais são sempre previsíveis pela terminação do verbo?",
        shortAnswer: "Não — desenvolver se torna desenvolvimento, não desenvolvição; cada verbo precisa ser aprendido individualmente.",
        answer: "Essa imprevisibilidade é um motivo para memorizar as formas mais frequentes separadamente.",
        say: "O desenvolvimento do projeto.",
        tags: ["formal-register"],
      },
      {
        slug: "pt-b2-06-compacting-info",
        cardType: "grammar",
        prompt: "Que vantagem a nominalização traz num relatório ou e-mail formal?",
        shortAnswer: "Permite compactar informação numa única frase impessoal e formal.",
        answer: "*A implementação da nova política resultou numa redução de custos* é mais compacto que uma frase com dois verbos separados.",
        say: "A implementação resultou numa redução de custos.",
        tags: ["formal-register"],
      },
      {
        slug: "pt-b2-06-balance",
        cardType: "grammar",
        prompt: "É sempre melhor usar a forma nominalizada em vez do verbo direto?",
        shortAnswer: "Não — usar substantivos em excesso torna o texto pesado; é preciso equilibrar com verbos diretos.",
        answer: "A nominalização é uma ferramenta de registro, útil no contexto certo, não uma regra obrigatória.",
        say: "Decidimos mudar o processo. (direto) / A decisão de mudar o processo... (formal)",
        tags: ["formal-register"],
      },
      {
        slug: "pt-b2-06-decisao-caedere",
        cardType: "etymology",
        prompt: "O que 'decisão' tem a ver, literalmente, com tesoura?",
        shortAnswer: "Vem do lat. *dēcīsiō* (← *dē-* 'para fora' + *caedere* 'cortar') — tomar uma decisão é, etimologicamente, 'cortar fora' as outras opções.",
        answer: `*caedere* 'cortar, abater' é raiz de uma família enorme: *incisão, precisão, concisão, tesoura* (via *cīsōria*)... e *decisão* — 'o corte que se faz' entre alternativas. A imagem é muito vívida: decidir é cortar fora tudo o que não foi escolhido.

Em inglês, *decide, precise, concise, incision* vêm exatamente da mesma raiz — a metáfora do corte para 'resolver' algo é compartilhada por praticamente todas as línguas românicas e o inglês, via o mesmo latim.`,
        etymologyBridge: { root: "lat. dēcīsiō (← dē- + caedere 'cortar')", en: "decide, precise, concise, incision" },
        say: "decisão, decidir, preciso.",
        tags: ["formal-register", "etymology"],
      },
      {
        slug: "pt-b2-06-office-register-dialogue",
        cardType: "dialogue",
        prompt: "Como a mesma ideia muda de roupa entre uma reunião informal e um relatório?",
        shortAnswer: "Na reunião: *Ah, vamos mudar isso aí.* No relatório: *Foi tomada a decisão de alterar o processo.*",
        answer: `- *Ah, vamos mudar isso aí, bora.* — Falado, direto, sem nominalização.
- *Foi tomada a decisão de alterar o processo mencionado.* — Escrito, formal, nominalizado.
- Um brasileiro raramente fala a segunda frase em voz alta fora de um contexto muito formal — reconhecer esse registro ao ler/ouvir é mais importante do que usá-lo o tempo todo na fala.`,
        say: "Vamos mudar isso aí, bora. (fala) / Foi tomada a decisão de alterar o processo. (texto)",
        tags: ["naturalness", "spoken-register"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-07
  {
    moduleId: "PT-B2-07",
    goal: "Distinguir estar + participio (resultado de estado) da passiva com ser (processo).",
    body: `## Estar + participio: estado resultante

*A porta está aberta.* — descreve o **estado atual**, sem focar em quem ou quando abriu.

## Ser + participio: processo passivo

*A porta foi aberta (pelo porteiro).* — descreve a **ação de abrir** acontecendo, geralmente com foco em quem fez ou quando.

| | estar + participio | ser + participio |
|---|---|---|
| foco | estado resultante | ação/processo |
| exemplo | *A loja está fechada.* | *A loja foi fechada às 18h.* |

## Teste prático

Se você pode adicionar «neste momento» sem mudar o sentido, provavelmente é **estar**: *A porta está aberta (neste momento).* Se faz mais sentido adicionar «por alguém» ou um horário, é **ser**: *A porta foi aberta (pelo zelador, às 8h).*

## Palavras da lição

| Palavra | Significado |
|---|---|
| está aberta/fechada | está aberta/fechada (estado) |
| foi aberta/fechada | foi aberta/fechada (processo) |`,
    traps: `- **estar + participio = estado, não ação** — não implica quem fez ou quando.
- **ser + participio = ação/processo passivo**, geralmente com um agente (explícito ou implícito).
- **o mesmo participio pode aparecer com os dois verbos**, mudando apenas o foco (estado vs. processo).`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique estado ou processo: *A loja está fechada. A loja foi fechada às 18h.*",
        reference: "1) estar — estado resultante. 2) ser — processo, com horário específico.",
        points: ["distinção entre estar (estado) e ser (processo)"],
      },
      {
        kind: "transform",
        prompt: "Transforme em estado resultante: *O relatório foi escrito ontem.* (foco no estado atual, não em quando foi escrito)",
        reference: "*O relatório está escrito.* (já concluído, estado atual)",
        points: ["mudança de ser para estar para focar no estado"],
      },
      {
        kind: "produce",
        prompt: "Escreva duas frases sobre a mesma situação: uma com estar (estado), outra com ser (processo).",
        reference: "Por exemplo: *A reunião está cancelada. A reunião foi cancelada pelo gerente ontem.*",
        points: ["uso correto de ambas as construções"],
      },
      {
        kind: "translate",
        prompt: "Traduza o foco correto: «A porta está trancada (agora). A porta foi trancada pelo segurança (às 22h).»",
        reference: "Já está correto em português — confirme a diferença de foco entre as duas frases.",
        points: ["confirmação do uso correto"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e descreva o estado atual de algo, usando estar + participio.",
        reference: "Por exemplo: *A sala está organizada e as luzes estão apagadas.*",
        points: ["uso correto de estar + participio para estado"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-07-estar-vs-ser-participio",
        cardType: "grammar",
        prompt: "Qual é a diferença entre 'A porta está aberta' e 'A porta foi aberta'?",
        shortAnswer: "estar — descreve o estado atual. ser — descreve a ação/processo de abrir, geralmente com agente.",
        answer: "O mesmo participio, dois focos diferentes dependendo do verbo auxiliar.",
        say: "A porta está aberta. A porta foi aberta pelo porteiro.",
        tags: ["passive-voice"],
      },
      {
        slug: "pt-b2-07-neste-momento-test",
        cardType: "grammar",
        prompt: "Qual é um teste prático para escolher entre estar e ser + participio?",
        shortAnswer: "Se «neste momento» se encaixa sem mudar o sentido, use estar; se «por alguém/horário» se encaixa melhor, use ser.",
        answer: "Esse teste ajuda a decidir rapidamente entre as duas construções em contextos ambíguos.",
        say: "A loja está fechada (neste momento). A loja foi fechada (às 18h).",
        tags: ["passive-voice"],
      },
      {
        slug: "pt-b2-07-same-participle",
        cardType: "grammar",
        prompt: "O mesmo participio pode ser usado com estar e com ser?",
        shortAnswer: "Sim — a diferença está no verbo auxiliar e no foco (estado vs. processo), não no participio em si.",
        answer: "Isso é o que torna essa distinção sutil e importante de dominar.",
        say: "Está fechada. Foi fechada.",
        tags: ["passive-voice"],
      },
      {
        slug: "pt-b2-07-agent",
        cardType: "grammar",
        prompt: "Qual construção costuma incluir um agente (quem fez a ação)?",
        shortAnswer: "Ser + participio: *A loja foi fechada pelo gerente.*",
        answer: "Estar + participio raramente menciona um agente, já que o foco é o estado, não quem causou a mudança.",
        say: "A loja foi fechada pelo gerente.",
        tags: ["passive-voice"],
      },
      {
        slug: "pt-b2-07-participio-participium",
        cardType: "etymology",
        prompt: "Por que o particípio se chama assim — o que ele 'participa'?",
        shortAnswer: "Do lat. *participium* (← *pars* 'parte' + *capere* 'tomar') — 'o que toma parte' tanto na natureza do verbo quanto na do adjetivo, daí o nome.",
        answer: `*capere* 'tomar, pegar' é uma das raízes mais produtivas do latim: *capturar, receber, conceber, participar* — todas envolvem 'tomar' algo de alguma forma. *particípio* é 'aquilo que toma parte' (*pars* + *capere*) de duas categorias gramaticais ao mesmo tempo: comporta-se como verbo (tem voz, tempo) e como adjetivo (concorda em gênero/número).

É um nome tecnicamente muito preciso: *fechada* em *A loja foi fechada* participa da ação de fechar (sentido verbal) e também descreve o estado da loja (sentido adjetival) — exatamente a dupla natureza que o nome descreve.`,
        etymologyBridge: { root: "lat. participium (← pars + capere 'tomar')", en: "participate, participle, capture, receive" },
        say: "particípio, participar, capturar.",
        tags: ["passive-voice", "etymology"],
      },
      {
        slug: "pt-b2-07-casual-state-dialogue",
        cardType: "dialogue",
        prompt: "Como soa mais natural falar que a loja está fechada há um tempo, sem usar passiva formal?",
        shortAnswer: "*A loja tá fechada já faz tempo — acho que nem vai abrir de novo.*",
        answer: `- *A loja tá fechada já faz tempo.* — Estado atual, dito de forma simples (estar + particípio, sem mencionar quem fechou).
- *Acho que nem vai abrir de novo.* — Acho que não vai reabrir.
- Só numa notícia ou relatório alguém diria *A loja foi fechada após reclamações dos clientes* — na fala cotidiana, o estado basta.`,
        say: "A loja tá fechada já faz tempo. Acho que nem vai abrir de novo.",
        tags: ["naturalness", "spoken-register"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-08
  {
    moduleId: "PT-B2-08",
    goal: "Escolher entre ficar, tornar-se e virar para mudanças súbitas, graduais ou alcançadas.",
    body: `## Três verbos de mudança

| Verbo | Nuance | Exemplo |
|---|---|---|
| **ficar** | mudança de estado, muitas vezes emocional/súbita | *Fiquei surpreso.* |
| **tornar-se** | mudança gradual, mais formal, frequentemente permanente | *Ele se tornou um especialista.* |
| **virar** | mudança informal, às vezes radical/inesperada | *A empresa virou referência no setor.* |

## Quando usar cada um

- **ficar** é o mais neutro e frequente para reações e estados temporários: *Fiquei triste. Fiquei doente.*
- **tornar-se** é mais formal, usado para evoluções de identidade ou status ao longo do tempo: *Ela se tornou gerente depois de cinco anos.*
- **virar** é informal, usado tanto para mudanças radicais quanto em contextos coloquiais: *Ele virou vegetariano.*

## Palavras da lição

| Palavra | Significado |
|---|---|
| ficar, tornar-se, virar | ficar, tornar-se, virar |`,
    traps: `- **ficar é o padrão neutro** — use-o quando não tiver certeza de qual verbo escolher para uma reação ou estado.
- **tornar-se é mais formal e menos usado na fala cotidiana** do que virar.
- **virar não é apenas «virar-se» no sentido físico** — é um verbo de mudança frequentíssimo na fala informal.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique a nuance: *Fiquei surpreso. Ela se tornou gerente. Ele virou vegetariano.*",
        reference: "1) ficar — reação súbita. 2) tornar-se — mudança formal/gradual. 3) virar — mudança informal.",
        points: ["distinção das três nuances de mudança"],
      },
      {
        kind: "transform",
        prompt: "Escolha o verbo mais apropriado: *Depois de anos de estudo, ela ___ uma especialista. Quando ouvi a notícia, ___ muito feliz.*",
        reference: "*Depois de anos de estudo, ela se tornou uma especialista. Quando ouvi a notícia, fiquei muito feliz.*",
        points: ["tornou-se para mudança gradual/formal", "fiquei para reação súbita"],
      },
      {
        kind: "produce",
        prompt: "Escreva três frases, uma com cada verbo (ficar, tornar-se, virar).",
        reference: "Por exemplo: *Fiquei nervoso antes da prova. Ele se tornou diretor da empresa. A ideia virou um projeto real.*",
        points: ["uso correto de cada verbo conforme sua nuance"],
      },
      {
        kind: "translate",
        prompt: "Traduza: «Fiquei surpreso com a notícia. Ele se tornou famoso depois do filme.»",
        reference: "Já está correto em português — confirme o uso apropriado de ficar e tornar-se.",
        points: ["confirmação do uso correto"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e conte uma mudança na sua vida usando tornar-se ou virar.",
        reference: "Por exemplo: *Depois de estudar português por um ano, me tornei muito mais confiante para falar.*",
        points: ["uso natural de um dos verbos de mudança"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-08-ficar-neutral",
        cardType: "grammar",
        prompt: "Qual é o verbo mais neutro para expressar uma reação ou mudança de estado?",
        shortAnswer: "ficar — usado para reações emocionais e estados temporários: *Fiquei surpreso.*",
        answer: "É a escolha mais segura quando não se tem certeza entre os três verbos de mudança.",
        say: "Fiquei muito surpreso com a notícia.",
        tags: ["change-verbs"],
      },
      {
        slug: "pt-b2-08-tornar-se-formal",
        cardType: "grammar",
        prompt: "Quando usar tornar-se em vez de ficar ou virar?",
        shortAnswer: "Para mudanças graduais e mais formais, especialmente de identidade ou status: *Ele se tornou um especialista.*",
        answer: "É mais formal e menos frequente na fala cotidiana do que virar.",
        say: "Ela se tornou gerente depois de cinco anos.",
        tags: ["change-verbs"],
      },
      {
        slug: "pt-b2-08-virar-informal",
        cardType: "grammar",
        prompt: "Qual é o registro de virar como verbo de mudança?",
        shortAnswer: "Informal, usado tanto para mudanças radicais quanto em contextos coloquiais: *A empresa virou referência no setor.*",
        answer: "É muito frequente na fala cotidiana, mesmo para mudanças importantes.",
        say: "Ele virou vegetariano no ano passado.",
        tags: ["change-verbs"],
      },
      {
        slug: "pt-b2-08-choosing",
        cardType: "grammar",
        prompt: "Como decidir qual dos três verbos usar numa frase específica?",
        shortAnswer: "Pergunte: é uma reação súbita (ficar), uma evolução formal/gradual (tornar-se), ou uma mudança informal (virar)?",
        answer: "Essa pergunta rápida ajuda a escolher o verbo certo na maioria dos contextos.",
        say: "Fiquei feliz. Me tornei mais confiante. Virei fã do time.",
        tags: ["change-verbs"],
      },
      {
        slug: "pt-b2-08-virar-veer",
        cardType: "etymology",
        prompt: "'Virar' tem um parente surpreendente em inglês — qual, e por que a origem é incerta?",
        shortAnswer: "Provavelmente o mesmo radical do inglês *veer* 'mudar de direção', que o inglês pegou emprestado do francês *virer* — ambos de origem disputada, talvez ligada ao lat. *gȳrāre* 'girar em círculo'.",
        answer: `A etimologia de *virar* não é totalmente certa — os dicionários etimológicos marcam como *provável* uma origem no lat. vulgar *\\*vīrāre*, possivelmente relacionado a *gȳrāre* 'girar' (um empréstimo do grego *gûros* 'círculo' no próprio latim).

O curioso é que o francês *virer* 'virar, dar a volta' entrou no inglês náutico como *veer* — então 'virar' e *veer* quase certamente compartilham ancestral, só que chegaram ao inglês por um caminho diferente do latim direto. É um dos poucos casos deste curso em que a origem exata fica marcada como incerta, não inventada.`,
        etymologyBridge: { root: "lat. vulg. *vīrāre (possivelmente ← gȳrāre 'girar', origem disputada)", en: "veer (via francês virer)" },
        say: "virar, veer (en).",
        tags: ["change-verbs", "etymology"],
      },
      {
        slug: "pt-b2-08-becoming-dialogue",
        cardType: "dialogue",
        prompt: "Como contar casualmente que uma pessoa mudou com o tempo?",
        shortAnswer: "*Ele virou outra pessoa depois que mudou de cidade, viu?*",
        answer: `- *Ele virou outra pessoa depois que mudou de cidade.* — Mudança informal e notável.
- *Com o tempo, ela ficou mais tranquila.* — Mudança gradual e suave.
- *Acabou se tornando referência na área.* — Mudança formal, processo reconhecido.
- Escolher entre ficar/tornar-se/virar aqui é mais sobre o tom da história do que sobre regra gramatical fixa.`,
        say: "Ele virou outra pessoa. Com o tempo, ela ficou mais tranquila.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-09
  {
    moduleId: "PT-B2-09",
    goal: "Usar o gerúndio para causa e condição, sem exagerar seu uso.",
    body: `## Gerúndio causal

O gerúndio pode expressar a causa de outra ação, sem precisar de um conectivo explícito: *Trabalhando muito, ele conseguiu a promoção.* («Como/Porque trabalhou muito...»)

## Gerúndio condicional

Também pode expressar uma condição, similar a «se»: *Estudando todos os dias, você vai aprender rápido.* («Se você estudar todos os dias...»)

## O limite: não exagere

Usar o gerúndio em excesso, especialmente de forma repetitiva ou ambígua, pode tornar o texto confuso ou soar como tradução do inglês (onde o gerúndio é muito mais frequente). Em português, frases com conectivos explícitos (porque, se, quando) costumam ser mais claras:

*Estudando todos os dias, você aprende rápido.* (aceitável, mas) → *Se você estudar todos os dias, vai aprender rápido.* (mais claro)

## Palavras da lição

| Palavra | Significado |
|---|---|
| trabalhando, estudando | trabalhando, estudando (gerúndio) |`,
    traps: `- **o gerúndio causal/condicional é uma opção estilística, não obrigatória** — prefira conectivos explícitos quando a claridade importa mais.
- **o uso excessivo do gerúndio pode parecer tradução do inglês**, que usa essa forma com muito mais frequência.
- **o sujeito do gerúndio deve ser claro pelo contexto** — gerúndios ambíguos confundem o leitor/ouvinte.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique a função do gerúndio: *Trabalhando muito, ele conseguiu a promoção. Estudando todos os dias, você vai aprender.*",
        reference: "1) causal (porque trabalhou muito). 2) condicional (se você estudar).",
        points: ["distinção entre uso causal e condicional do gerúndio"],
      },
      {
        kind: "transform",
        prompt: "Reescreva de forma mais clara, usando um conectivo explícito: *Estudando todos os dias, você aprende rápido.*",
        reference: "*Se você estudar todos os dias, vai aprender rápido.*",
        points: ["substituição do gerúndio por se + verbo conjugado"],
      },
      {
        kind: "produce",
        prompt: "Escreva uma frase com gerúndio causal e reescreva-a com porque.",
        reference: "Por exemplo: *Trabalhando duro, ela conseguiu o cargo. / Porque trabalhou duro, ela conseguiu o cargo.*",
        points: ["equivalência entre gerúndio causal e porque"],
      },
      {
        kind: "translate",
        prompt: "Traduza de forma clara (evitando gerúndio excessivo): «Se você praticar todos os dias, vai melhorar rápido.»",
        reference: "*Se você praticar todos os dias, vai melhorar rápido.* (preferível a 'Praticando todos os dias...')",
        points: ["preferência por conectivo explícito quando a claridade importa"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e diga uma frase com gerúndio causal sobre uma conquista pessoal.",
        reference: "Por exemplo: *Estudando todos os dias, consegui melhorar muito meu português.*",
        points: ["uso correto e natural do gerúndio causal"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-09-gerund-causal",
        cardType: "grammar",
        prompt: "Como o gerúndio pode expressar causa?",
        shortAnswer: "Sem conectivo explícito: *Trabalhando muito, ele conseguiu a promoção* (= porque trabalhou muito).",
        answer: "É uma alternativa mais compacta a usar porque, mas pode ser menos clara em alguns contextos.",
        say: "Trabalhando muito, ele conseguiu a promoção.",
        tags: ["gerund"],
      },
      {
        slug: "pt-b2-09-gerund-conditional",
        cardType: "grammar",
        prompt: "Como o gerúndio pode expressar condição?",
        shortAnswer: "Similar a «se»: *Estudando todos os dias, você vai aprender rápido* (= se você estudar todos os dias).",
        answer: "Essa função condicional do gerúndio é menos comum, mas aparece em textos e discursos.",
        say: "Estudando todos os dias, você vai aprender rápido.",
        tags: ["gerund"],
      },
      {
        slug: "pt-b2-09-overuse",
        cardType: "grammar",
        prompt: "Por que o uso excessivo do gerúndio pode ser um problema em português?",
        shortAnswer: "Pode parecer tradução do inglês, que usa essa forma com muito mais frequência, e tornar o texto ambíguo.",
        answer: "Conectivos explícitos (porque, se, quando) costumam ser mais claros em português.",
        say: "Se você estudar todos os dias, vai aprender rápido. (mais claro)",
        tags: ["gerund"],
      },
      {
        slug: "pt-b2-09-clarity-preference",
        cardType: "grammar",
        prompt: "Quando é melhor preferir um conectivo explícito ao gerúndio?",
        shortAnswer: "Quando a claridade da frase importa mais do que a compactação estilística.",
        answer: "Em registros formais e técnicos, essa preferência por claridade é particularmente importante.",
        say: "Porque trabalhou duro, ela conseguiu o cargo.",
        tags: ["gerund"],
      },
      {
        slug: "pt-b2-09-compacto-pangere",
        cardType: "etymology",
        prompt: "O que 'compactação' tem a ver com a palavra 'pacto'?",
        shortAnswer: "A mesma raiz: lat. *pangere* 'fixar, cravar' deu *pactum* 'acordo fixado' (→ pacto) e *compactus* 'bem fixado junto' (→ compacto, compactação).",
        answer: `*pangere* 'fixar, cravar firmemente' é a raiz por trás de duas famílias que não parecem relacionadas à primeira vista: *pactum* 'o que foi fixado/acordado' (→ pacto, pactuar) e *compactus* 'fixado junto, apertado' (→ compacto, compactar).

Um pacto é, etimologicamente, algo 'cravado firmemente' entre as partes — a mesma imagem física de fixação que está por trás de 'comprimir informação' num texto compacto.`,
        etymologyBridge: { root: "lat. pangere 'fixar, cravar' (→ pactum, compactus)", en: "pact, compact, impact (via pangere)" },
        say: "compacto, pacto, impacto.",
        tags: ["gerund", "etymology"],
      },
      {
        slug: "pt-b2-09-short-sentences-dialogue",
        cardType: "dialogue",
        prompt: "Por que encadear vários gerúndios soa artificial na fala, mesmo sendo gramatical?",
        shortAnswer: "Porque a fala espontânea prefere frases curtas e encadeadas com 'e', 'aí', 'então' — não cadeias de gerúndio, que soam mais a texto escrito/traduzido.",
        answer: `- *Ela trabalhou duro. Por isso, conseguiu o cargo.* — Duas frases curtas, soam naturais faladas.
- *Trabalhando duro, conseguindo apoio da equipe, superando os obstáculos, ela conseguiu o cargo.* — Tecnicamente correto, mas ninguém fala assim — soa a tradução malfeita de inglês.
- Preferir frases curtas e conectivos simples (*aí, então, por isso*) é a marca de uma fala natural, não de pobreza gramatical.`,
        say: "Ela trabalhou duro. Por isso, conseguiu o cargo.",
        tags: ["naturalness", "spoken-register"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-10
  {
    moduleId: "PT-B2-10",
    goal: "Usar conectores formais de contraste e consequência em textos B2.",
    body: `## Contraste formal

| Conector | Exemplo |
|---|---|
| **no entanto** | *O projeto é promissor; no entanto, exige mais recursos.* |
| **contudo** | *Contudo, ainda há dúvidas sobre o prazo.* |
| **todavia** | *Todavia, o resultado final foi positivo.* |

## Consequência formal

| Conector | Exemplo |
|---|---|
| **de modo que** | *Reduzimos os custos, de modo que o lucro aumentou.* |
| **de forma que** | *Organizamos o processo, de forma que ficou mais eficiente.* |
| **por conseguinte** | *O prazo passou; por conseguinte, o contrato foi cancelado.* |

## Condição formal

| Conector | Exemplo |
|---|---|
| **contanto que** (+ subjuntivo) | *Aceito o acordo, contanto que o prazo seja respeitado.* |
| **desde que** (+ subjuntivo, condição) | *Pode usar o carro, desde que devolva até às 18h.* |

## Palavras da lição

| Palavra | Significado |
|---|---|
| no entanto, contudo, todavia | no entanto, contudo, todavia |
| de modo que, por conseguinte | de modo que, por conseguinte |
| contanto que, desde que | contanto que, desde que |`,
    traps: `- **contanto que e desde que (como condição) exigem subjuntivo**, diferente de desde que como marcador temporal («desde que chegou» = indicativo).
- **no entanto, contudo e todavia são praticamente intercambiáveis**, mas todavia é o mais literário dos três.
- **de modo que introduz consequência, não propósito** — não confundir com para que.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique a função: *No entanto, há um problema. Reduzimos os custos, de modo que o lucro aumentou. Aceito, contanto que o prazo seja respeitado.*",
        reference: "1) contraste. 2) consequência. 3) condição (+ subjuntivo).",
        points: ["distinção entre contraste, consequência e condição"],
      },
      {
        kind: "transform",
        prompt: "Complete: *Aceito o acordo, contanto que o prazo ___ (ser) respeitado.*",
        reference: "*Aceito o acordo, contanto que o prazo seja respeitado.*",
        points: ["seja — subjuntivo após contanto que"],
      },
      {
        kind: "produce",
        prompt: "Escreva três frases formais, uma de contraste, uma de consequência, uma de condição.",
        reference: "Por exemplo: *Contudo, o projeto exige mais tempo. Organizamos o processo, de modo que ficou mais eficiente. Aceito, desde que seja claro o prazo.*",
        points: ["uso correto dos três tipos de conector"],
      },
      {
        kind: "translate",
        prompt: "Reescreva de forma formal: «O projeto é bom, mas precisa de mais recursos. Por isso, vamos esperar.»",
        reference: "*O projeto é promissor; no entanto, exige mais recursos. Por conseguinte, vamos esperar.*",
        points: ["no entanto, por conseguinte — versões formais"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e use no entanto e de modo que em um relato curto sobre um projeto.",
        reference: "Por exemplo: *Terminamos a primeira fase; no entanto, ainda falta revisar os detalhes, de modo que vamos continuar na próxima semana.*",
        points: ["uso correto e natural dos conectores formais"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-10-no-entanto-contudo",
        cardType: "grammar",
        prompt: "No entanto, contudo e todavia são intercambiáveis?",
        shortAnswer: "Praticamente sim, com todavia sendo o mais literário dos três.",
        answer: "Todos expressam contraste num registro formal, adequados para relatórios e textos escritos.",
        say: "No entanto, há um problema. Contudo, vamos continuar.",
        tags: ["discourse-markers"],
      },
      {
        slug: "pt-b2-10-de-modo-que",
        cardType: "grammar",
        prompt: "O que introduz de modo que, e como isso difere de para que?",
        shortAnswer: "Consequência (resultado de uma ação), não propósito: *Reduzimos os custos, de modo que o lucro aumentou.*",
        answer: "para que introduz finalidade (o objetivo de uma ação); de modo que introduz o resultado que de fato aconteceu.",
        say: "Reduzimos os custos, de modo que o lucro aumentou.",
        tags: ["discourse-markers"],
      },
      {
        slug: "pt-b2-10-contanto-que",
        cardType: "grammar",
        prompt: "Que modo verbal exige contanto que?",
        shortAnswer: "O subjuntivo: *Aceito o acordo, contanto que o prazo seja respeitado.*",
        answer: "Como condição, é parecido com se, mas num registro mais formal e com subjuntivo obrigatório.",
        say: "Aceito o acordo, contanto que o prazo seja respeitado.",
        tags: ["discourse-markers"],
      },
      {
        slug: "pt-b2-10-desde-que-double",
        cardType: "false-friend",
        prompt: "Desde que sempre exige subjuntivo?",
        shortAnswer: "Não — como condição, sim (*desde que devolva*); como marcador temporal («desde que chegou»), exige indicativo.",
        answer: "A mesma palavra tem duas funções diferentes, cada uma com sua própria exigência gramatical.",
        say: "Pode usar, desde que devolva até às 18h. / Desde que chegou, está feliz.",
        tags: ["discourse-markers", "false-friend"],
      },
      {
        slug: "pt-b2-10-desde-de-ex-de",
        cardType: "etymology",
        prompt: "Por que 'desde' parece ter o prefixo 'de' duas vezes?",
        shortAnswer: "Porque tem mesmo: vem do lat. vulgar *de ex de*, uma reduplicação enfática de 'de' que reforçava a ideia de ponto de partida — daí os dois sentidos (temporal e condicional) partirem da mesma imagem de 'origem'.",
        answer: `*de* 'de, desde' sozinho já marcava origem em latim clássico, mas o latim vulgar tardio reforçou a expressão duplicando-a com *ex* no meio: *de ex de* → *desde*. É um padrão comum em preposições que precisam ficar mais 'pesadas' para continuar sendo sentidas como enfáticas (o mesmo aconteceu com *aquele*, do ensaio anterior sobre *eccu+ille*).

O duplo sentido do português moderno (temporal: 'desde que cheguei' / condicional: 'desde que você devolva') nasce da mesma ideia única de 'ponto de partida' — um marca o início no tempo, o outro marca a condição como 'ponto de partida' lógico para o resto da frase.`,
        etymologyBridge: { root: "lat. vulg. de ex de (reduplicação enfática de 'de')", es_pt: "ES desde ↔ PT desde (mesma origem)" },
        say: "desde, desde que.",
        tags: ["discourse-markers", "etymology"],
      },
      {
        slug: "pt-b2-10-clarify-which-sense-dialogue",
        cardType: "dialogue",
        prompt: "Como pedir esclarecimento se não ficou claro qual dos dois sentidos de 'desde que' foi usado?",
        shortAnswer: "*Desde que, tipo, a partir de quando, ou desde que, tipo, contanto que?*",
        answer: `- *Desde que, tipo, a partir de quando?* — Perguntando sobre o sentido temporal.
- *Ou desde que, tipo, contanto que?* — Perguntando sobre o sentido condicional.
- *Ah, entendi, é condição então.* — Confirmando o entendimento.
- Essa ambiguidade existe até para nativos em frases fora de contexto — pedir para repetir com outras palavras é normal, não falta de domínio do idioma.`,
        say: "Desde que, tipo, a partir de quando ou contanto que?",
        tags: ["naturalness", "survival"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-11
  {
    moduleId: "PT-B2-11",
    goal: "Usar e explicar algumas expressões idiomáticas frequentes.",
    body: `## Expressões idiomáticas frequentes

| Expressão | Significado | Origem/nota |
|---|---|---|
| **custar os olhos da cara** | ser muito caro | imagem exagerada de um preço alto |
| **pagar o pato** | ser culpado injustamente | origem incerta, mas muito usada |
| **chover no molhado** | repetir o óbvio | imagem de chover em algo já molhado |
| **cair a ficha** | finalmente entender algo | imagem de uma ficha de telefone caindo |
| **estar com a corda no pescoço** | estar sob grande pressão | imagem de uma situação sufocante |

## Como usar com naturalidade

Essas expressões são informais e frequentes na fala cotidiana — não use em textos muito formais, mas são excelentes para conversas e mensagens informais:

*Esse carro custou os olhos da cara!*
*Finalmente caiu a ficha de que eu precisava estudar mais.*

## Palavras da lição

| Palavra | Significado |
|---|---|
| custar os olhos da cara | ser muito caro |
| cair a ficha | finalmente entender |`,
    traps: `- **expressões idiomáticas não se traduzem literalmente** — memorize o significado completo, não palavra por palavra.
- **são informais** — evite em e-mails corporativos formais, mas naturais em conversas.
- **algumas têm variações regionais** — a forma dada aqui é a mais comum no Brasil.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique o significado: *Esse carro custou os olhos da cara. Caiu a ficha de que eu estava errado.*",
        reference: "1) foi muito caro. 2) finalmente entendi.",
        points: ["interpretação correta das expressões idiomáticas"],
      },
      {
        kind: "transform",
        prompt: "Substitua a expressão literal pela idiomática: «Ele foi culpado por algo que não fez.»",
        reference: "*Ele pagou o pato.*",
        points: ["pagar o pato para 'ser culpado injustamente'"],
      },
      {
        kind: "produce",
        prompt: "Escreva duas frases usando chover no molhado e estar com a corda no pescoço.",
        reference: "Por exemplo: *Falar isso de novo é chover no molhado. Com esse prazo, estou com a corda no pescoço.*",
        points: ["uso correto e natural das duas expressões"],
      },
      {
        kind: "translate",
        prompt: "Traduza o sentido (não literalmente): «Finalmente entendi por que ela estava chateada.»",
        reference: "*Finalmente caiu a ficha de por que ela estava chateada.*",
        points: ["cair a ficha para 'finalmente entender'"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e use uma dessas expressões idiomáticas numa frase natural.",
        reference: "Por exemplo: *Esse apartamento custou os olhos da cara, mas valeu a pena.*",
        points: ["uso natural de uma expressão idiomática"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-11-custar-olhos-da-cara",
        cardType: "grammar",
        prompt: "O que significa custar os olhos da cara?",
        shortAnswer: "Ser muito caro — imagem exagerada de um preço alto.",
        answer: "Uma das expressões idiomáticas mais frequentes para falar de preços exagerados.",
        say: "Esse carro custou os olhos da cara!",
        tags: ["idioms"],
      },
      {
        slug: "pt-b2-11-pagar-o-pato",
        cardType: "grammar",
        prompt: "O que significa pagar o pato?",
        shortAnswer: "Ser culpado injustamente por algo.",
        answer: "A origem exata é incerta, mas a expressão é muito usada no dia a dia.",
        say: "Ele pagou o pato por um erro que não cometeu.",
        tags: ["idioms"],
      },
      {
        slug: "pt-b2-11-cair-a-ficha",
        cardType: "grammar",
        prompt: "O que significa cair a ficha?",
        shortAnswer: "Finalmente entender algo — como a ficha de um telefone público caindo para completar a ligação.",
        answer: "Uma imagem antiga que sobreviveu na linguagem, mesmo com o fim dos telefones de ficha.",
        say: "Finalmente caiu a ficha de que eu precisava estudar mais.",
        tags: ["idioms"],
      },
      {
        slug: "pt-b2-11-corda-no-pescoco",
        cardType: "grammar",
        prompt: "O que significa estar com a corda no pescoço?",
        shortAnswer: "Estar sob grande pressão, numa situação sufocante.",
        answer: "A imagem evoca algo apertando, limitando as opções da pessoa.",
        say: "Com esse prazo, estou com a corda no pescoço.",
        tags: ["idioms"],
      },
      {
        slug: "pt-b2-11-olhos-da-cara-vs-arm-leg",
        cardType: "etymology",
        prompt: "'Custar os olhos da cara' e o inglês 'cost an arm and a leg' usam partes do corpo diferentes — são a mesma origem?",
        shortAnswer: "Não, são invenções independentes: cada língua escolheu sua própria parte do corpo 'insubstituível' para expressar o mesmo exagero sobre preço alto.",
        answer: `A lógica das duas expressões é idêntica — algo tão caro que custaria uma parte do corpo impossível de recuperar — mas não há empréstimo entre elas. O português escolheu os olhos (algo precioso e único), o inglês escolheu braço e perna.

Isso é typical de idiomas hiperbólicos: a metáfora-base ('preço absurdo = parte do corpo') é comum, quase universal entre línguas, mas os detalhes específicos (qual parte, quantas) nascem de forma independente em cada cultura. Vale lembrar isso antes de tentar traduzir qualquer idiom ao pé da letra entre português e inglês.`,
        etymologyBridge: { root: "metáfora hiperbólica independente (sem empréstimo direto)", en: "cost an arm and a leg (mesma lógica, partes diferentes)" },
        say: "custar os olhos da cara.",
        tags: ["idioms", "etymology"],
      },
      {
        slug: "pt-b2-11-chaining-idioms-dialogue",
        cardType: "dialogue",
        prompt: "Como soa uma reclamação cheia de expressões idiomáticas encadeadas, do jeito que um brasileiro realmente fala?",
        shortAnswer: "*Esse aluguel tá custando os olhos da cara, e ainda por cima eu tô com a corda no pescoço esse mês.*",
        answer: `- *Esse aluguel tá custando os olhos da cara.* — Esse aluguel está caríssimo.
- *E ainda por cima eu tô com a corda no pescoço esse mês.* — E além disso estou sob grande pressão financeira este mês.
- *Vou ter que pagar o pato de novo.* — Vou ter que arcar com as consequências de novo.
- Encadear duas ou três dessas expressões numa fala só é exatamente o que soa natural — não precisa escolher só uma por frase.`,
        say: "Esse aluguel tá custando os olhos da cara, e eu tô com a corda no pescoço.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-12
  {
    moduleId: "PT-B2-12",
    goal: "Alternar entre registro formal e informal no trabalho e em cartas formais.",
    body: `## Você no trabalho vs. o senhor/a senhora

No ambiente de trabalho brasileiro, **você** é geralmente apropriado entre colegas e até com a maioria dos superiores, especialmente em empresas modernas. **O senhor/a senhora** reserva-se para situações muito formais: um cliente importante, um executivo sênior numa primeira reunião, ou um contexto claramente hierárquico e tradicional.

## Estrutura de um e-mail formal

1. **Saudação**: *Caro(a) [Nome], / Prezado(a) [Nome],*
2. **Abertura**: *Espero que esteja bem. Escrevo para...*
3. **Corpo**: direto, organizado em parágrafos curtos
4. **Fechamento**: *Agradeço a atenção. / Fico à disposição para esclarecimentos.*
5. **Assinatura**: *Atenciosamente, [Nome]*

## Marcadores de formalidade

| Informal | Formal |
|---|---|
| Oi, tudo bem? | Caro(a) [Nome], |
| Valeu! | Agradeço desde já. |
| Dá pra fazer isso? | Seria possível realizar isso? |

## Palavras da lição

| Palavra | Significado |
|---|---|
| prezado(a), atenciosamente | caro(a)/estimado(a), atenciosamente |
| fico à disposição | estou disponível (fórmula de fechamento) |`,
    traps: `- **você é apropriado na maioria dos ambientes de trabalho brasileiros** — não assuma que precisa de o senhor/a senhora sempre.
- **cartas/e-mails formais seguem uma estrutura fixa** (saudação, abertura, corpo, fechamento, assinatura) — desviar dela pode parecer descuidado.
- **«seria possível» é muito mais formal que «dá pra»** — a escolha de palavras sinaliza o registro tanto quanto a gramática.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique o registro: *Oi, tudo bem? Caro Sr. Silva, espero que esteja bem.*",
        reference: "1) informal. 2) formal (saudação de e-mail corporativo).",
        points: ["distinção entre registro informal e formal"],
      },
      {
        kind: "transform",
        prompt: "Transforme em registro formal: «Valeu pela ajuda! Dá pra você me enviar o relatório?»",
        reference: "*Agradeço a ajuda. Seria possível me enviar o relatório?*",
        points: ["transformação de expressões informais em formais"],
      },
      {
        kind: "produce",
        prompt: "Escreva um e-mail formal curto (saudação, abertura, corpo, fechamento) pedindo informações sobre um projeto.",
        reference: "Por exemplo: *Prezado Sr. Costa, Espero que esteja bem. Escrevo para solicitar informações sobre o andamento do projeto X. Fico à disposição para esclarecimentos. Atenciosamente, [Nome]*",
        points: ["estrutura completa e registro formal apropriado"],
      },
      {
        kind: "translate",
        prompt: "Reescreva em registro formal: «Oi! Posso saber quando vai ficar pronto?»",
        reference: "*Prezado(a), poderia informar quando estará pronto?*",
        points: ["transformação para registro formal completo"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e pratique a abertura de uma reunião formal com um cliente.",
        reference: "Por exemplo: *Bom dia a todos. Agradeço a presença de todos nesta reunião.*",
        points: ["registro apropriado para contexto formal de trabalho"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-12-voce-at-work",
        cardType: "grammar",
        prompt: "É apropriado usar você no ambiente de trabalho brasileiro?",
        shortAnswer: "Sim, geralmente — você é a norma entre colegas e com a maioria dos superiores em empresas modernas.",
        answer: "O senhor/a senhora reserva-se para situações muito formais ou hierárquicas tradicionais.",
        say: "Você pode me ajudar com isso, por favor?",
        tags: ["formal-register"],
      },
      {
        slug: "pt-b2-12-email-structure",
        cardType: "grammar",
        prompt: "Qual é a estrutura típica de um e-mail formal em português?",
        shortAnswer: "Saudação, abertura, corpo, fechamento, assinatura — nessa ordem.",
        answer: "Seguir essa estrutura sinaliza profissionalismo em comunicações corporativas.",
        say: "Prezado(a) [Nome], ... Atenciosamente, [Nome]",
        tags: ["formal-register"],
      },
      {
        slug: "pt-b2-12-seria-possivel",
        cardType: "grammar",
        prompt: "Como pedir algo formalmente, em vez de 'dá pra'?",
        shortAnswer: "«Seria possível...?» — muito mais formal e educado.",
        answer: "O condicional (seria) suaviza o pedido, como visto em outras lições sobre cortesia.",
        say: "Seria possível me enviar o relatório?",
        tags: ["formal-register"],
      },
      {
        slug: "pt-b2-12-fico-a-disposicao",
        cardType: "grammar",
        prompt: "O que significa a fórmula de fechamento 'Fico à disposição'?",
        shortAnswer: "Uma forma educada de dizer «estou disponível para mais perguntas/esclarecimentos».",
        answer: "Muito comum no fechamento de e-mails formais antes da assinatura.",
        say: "Fico à disposição para esclarecimentos.",
        tags: ["formal-register"],
      },
      {
        slug: "pt-b2-12-disposicao-ponere",
        cardType: "etymology",
        prompt: "Qual é a raiz por trás de 'à disposição', e que outras palavras ela gerou?",
        shortAnswer: "Lat. *dispositio* (← *dis-* 'separadamente' + *ponere* 'colocar') — 'colocar as coisas em ordem/separadamente', daí também *dispor, disponível, dispositivo*.",
        answer: `*ponere* 'colocar, pôr' é uma das raízes mais produtivas do vocabulário europeu: *posição, compor, propor, exposição, oponente* — todas envolvem 'colocar' de algum jeito. *disposição* é 'o colocar separadamente/em ordem', que evoluiu para 'estado de estar pronto/disponível para algo'.

*fico à disposição* é, literalmente, 'fico no estado de estar colocado [pronto] para uso' — uma fórmula de cortesia que soa automática hoje, mas carrega uma imagem bem concreta por trás.`,
        etymologyBridge: { root: "lat. dispositio (← dis- + ponere 'colocar')", en: "disposition, dispose, disposable, position" },
        say: "disposição, dispor, propor.",
        tags: ["formal-register", "etymology"],
      },
      {
        slug: "pt-b2-12-spoken-availability-dialogue",
        cardType: "dialogue",
        prompt: "Como dizer 'estou disponível para ajudar' de forma casual, sem a fórmula de e-mail?",
        shortAnswer: "*Qualquer coisa, é só chamar que eu tô por aqui.*",
        answer: `- *Qualquer coisa, é só chamar que eu tô por aqui.* — Se precisar, é só chamar.
- *Pode contar comigo, viu?* — Pode contar comigo.
- *Tô de boa pra ajudar no que precisar.* — Estou tranquilo/disponível para ajudar no que for preciso.
- A fórmula escrita *fico à disposição* nunca soa assim em voz alta — cada registro tem sua própria forma de dizer a mesma coisa.`,
        say: "Qualquer coisa, é só chamar que eu tô por aqui.",
        tags: ["naturalness", "spoken-register"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-13
  {
    moduleId: "PT-B2-13",
    goal: "Evitar falsos amigos e empréstimos mal usados no português técnico.",
    body: `## Falsos amigos técnicos avançados

| Palavra PT | Significado real | Falso amigo (ES/EN) |
|---|---|---|
| **pretender** | ter a intenção de | não significa «pretender» no sentido de fingir |
| **realizar** | fazer acontecer, concretizar | não apenas «perceber/se dar conta» (= perceber) |
| **atender** | atender (telefone/cliente) | não «esperar» (= esperar) |
| **custar** | custar (preço) | não «levar tempo» nesse sentido técnico |

## Empréstimos do inglês mal adaptados

Alguns termos técnicos emprestados do inglês podem ser usados de forma diferente do original: *fazer um update* (atualizar) é comum em TI, mas em contextos mais formais prefere-se *atualizar*. *Deletar* é informal; o equivalente formal é *excluir* ou *remover*.

| Informal (emprestado) | Formal |
|---|---|
| deletar | excluir, remover |
| printar | imprimir |
| escanear | digitalizar |

## Palavras da lição

| Palavra | Significado |
|---|---|
| pretender, realizar | ter intenção de; concretizar |
| atender | atender (telefone/cliente) |`,
    traps: `- **realizar ≠ «perceber/se dar conta»** — esse é «perceber»; realizar significa concretizar algo.
- **pretender ≠ fingir** — significa ter a intenção de fazer algo.
- **empréstimos informais do inglês (deletar, printar) têm equivalentes formais** preferíveis em textos técnicos cuidadosos.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique o significado correto: *Pretendo viajar no próximo mês. Realizamos o projeto com sucesso.*",
        reference: "1) tenho a intenção de viajar. 2) concretizamos o projeto.",
        points: ["significado correto de pretender e realizar"],
      },
      {
        kind: "transform",
        prompt: "Substitua pela forma mais formal: «Vou deletar esse arquivo e printar o relatório.»",
        reference: "*Vou excluir esse arquivo e imprimir o relatório.*",
        points: ["excluir em vez de deletar", "imprimir em vez de printar"],
      },
      {
        kind: "produce",
        prompt: "Escreva duas frases técnicas formais, usando realizar e atender corretamente.",
        reference: "Por exemplo: *Realizamos uma análise completa do sistema. O suporte técnico atende os clientes 24 horas.*",
        points: ["uso correto e formal de realizar e atender"],
      },
      {
        kind: "translate",
        prompt: "Reescreva formalmente: «Vou escanear o documento e deletar o rascunho antigo.»",
        reference: "*Vou digitalizar o documento e excluir o rascunho antigo.*",
        points: ["digitalizar, excluir — formas formais"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e descreva uma tarefa técnica usando realizar e uma forma formal em vez de um empréstimo informal.",
        reference: "Por exemplo: *Vou realizar uma atualização do sistema e depois excluir os arquivos temporários.*",
        points: ["uso correto e formal do vocabulário técnico"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-13-realizar",
        cardType: "false-friend",
        prompt: "O que significa realizar, e qual é o falso amigo comum?",
        shortAnswer: "Concretizar/fazer acontecer — não «perceber/se dar conta», que é «perceber» em português.",
        answer: "Esse é um falso amigo frequente para falantes de inglês, por semelhança com 'realize'.",
        say: "Realizamos o projeto com sucesso.",
        tags: ["false-friends"],
      },
      {
        slug: "pt-b2-13-pretender",
        cardType: "false-friend",
        prompt: "O que significa pretender em português?",
        shortAnswer: "Ter a intenção de fazer algo — não «fingir».",
        answer: "Diferente de línguas onde a palavra semelhante sugere falsidade ou fingimento.",
        say: "Pretendo viajar no próximo mês.",
        tags: ["false-friends"],
      },
      {
        slug: "pt-b2-13-deletar-vs-excluir",
        cardType: "grammar",
        prompt: "Qual é a diferença de registro entre deletar e excluir?",
        shortAnswer: "deletar é informal (empréstimo do inglês); excluir é a forma formal preferida em textos técnicos.",
        answer: "O mesmo padrão se aplica a printar/imprimir e escanear/digitalizar.",
        say: "Vou excluir esse arquivo. (formal) / Vou deletar esse arquivo. (informal)",
        tags: ["false-friends"],
      },
      {
        slug: "pt-b2-13-atender",
        cardType: "false-friend",
        prompt: "O que significa atender, e com que se pode confundir?",
        shortAnswer: "Atender (telefone, cliente) — não «esperar», que é um verbo diferente.",
        answer: "A semelhança sonora com «attend» em inglês pode causar confusão de sentido.",
        say: "O suporte técnico atende os clientes 24 horas.",
        tags: ["false-friends"],
      },
      {
        slug: "pt-b2-13-atender-attend-split",
        cardType: "etymology",
        prompt: "Se 'atender' e 'attend' vêm da mesma palavra latina, por que significam coisas tão diferentes hoje?",
        shortAnswer: "Ambos de lat. *attendere* (← *ad-* 'em direção a' + *tendere* 'esticar, estender') 'dirigir a atenção para' — o português manteve o sentido de 'atender a um pedido/pessoa', o inglês foi para 'estar presente'.",
        answer: `*tendere* 'esticar' (EN *tend, tension, extend*) com o prefixo *ad-* deu *attendere* 'esticar [a mente] em direção a algo' = 'prestar atenção'. Dessa ideia-base, 'atender' seguiu o caminho de 'responder/servir a quem pede atenção' (atender o telefone, o cliente), enquanto *attend* seguiu para 'estar fisicamente presente, prestando atenção a um evento'.

Nenhum dos dois é mais 'correto' — são dois desenvolvimentos legítimos da mesma raiz de atenção, só que cada língua fixou um ângulo diferente do mesmo conceito original.`,
        etymologyBridge: { root: "lat. attendere (← ad- + tendere 'esticar')", en: "attend, attention, tendency (sentido divergente)" },
        say: "atender, attend (en), atenção.",
        tags: ["false-friends", "etymology"],
      },
      {
        slug: "pt-b2-13-deletar-excluir-dialogue",
        cardType: "dialogue",
        prompt: "Quando usar 'deletar' e quando usar 'excluir' numa conversa de trabalho sobre tecnologia?",
        shortAnswer: "*Deletar* é informal e falado; *excluir* é o termo neutro/formal que também aparece na interface dos próprios aplicativos.",
        answer: `- *Pera, deixa eu deletar esse arquivo aqui.* — Falado, informal, entre colegas.
- *O usuário solicitou a exclusão da conta.* — Escrito, formal, num relatório ou ticket.
- *Apertou o botão errado e excluiu tudo.* — Neutro, tanto falado quanto escrito.
- Os dois são aceitos e entendidos sem problema — a escolha é puramente sobre registro, não sobre estar certo ou errado.`,
        say: "Deixa eu deletar esse arquivo. / O usuário solicitou a exclusão da conta.",
        tags: ["naturalness", "spoken-register"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-14
  {
    moduleId: "PT-B2-14",
    goal: "Acompanhar a linha de argumentação num artigo de opinião.",
    body: `## Estrutura de um artigo de opinião

1. **Tese inicial**: a opinião principal, geralmente no primeiro parágrafo.
2. **Argumentos de apoio**: cada parágrafo traz uma razão ou evidência.
3. **Contra-argumentos** (opcional, em textos mais sofisticados): o autor reconhece um ponto de vista oposto antes de refutá-lo.
4. **Conclusão**: reafirma a tese, às vezes com uma chamada à ação.

## Como identificar a tese rapidamente

Procure frases com verbos de opinião (*acredito que, defendo que, é fundamental que*) ou conectores de conclusão no início/fim do texto (*por isso, portanto, em suma*).

## Vocabulário de argumentação

| Expressão | Função |
|---|---|
| **defendo que** | apresentar a tese |
| **por outro lado** | introduzir um contra-argumento |
| **em suma** | concluir |

## Palavras da lição

| Palavra | Significado |
|---|---|
| defendo que, por outro lado | defendo que, por outro lado |
| em suma | em resumo/conclusão |`,
    traps: `- **a tese nem sempre está na primeira frase** — pode aparecer depois de uma introdução contextual.
- **nem todo artigo de opinião tem contra-argumentos explícitos** — textos mais simples podem apresentar só a tese e os apoios.
- **procure os verbos de opinião e conectores de conclusão** para localizar rapidamente a ideia central.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Num texto com a frase inicial «Defendo que o trabalho remoto deveria ser mais incentivado», identifique a tese.",
        reference: "A tese é que o trabalho remoto deveria ser mais incentivado.",
        points: ["identificação correta da tese pelo verbo de opinião"],
      },
      {
        kind: "transform",
        prompt: "Reescreva como um contra-argumento reconhecido: «O trabalho remoto é bom.» → acrescente um «por outro lado».",
        reference: "*O trabalho remoto é bom. Por outro lado, pode dificultar a colaboração em equipe.*",
        points: ["uso de por outro lado para introduzir contra-argumento"],
      },
      {
        kind: "produce",
        prompt: "Escreva um parágrafo curto de opinião com tese, um argumento de apoio e uma conclusão.",
        reference: "Por exemplo: *Defendo que ler todos os dias melhora o vocabulário. Isso acontece porque a leitura expõe a novas estruturas. Em suma, a leitura diária é um hábito valioso.*",
        points: ["estrutura clara com tese, apoio e conclusão"],
      },
      {
        kind: "translate",
        prompt: "Identifique a função de cada parte: «Defendo que... Por outro lado... Em suma...»",
        reference: "Tese, contra-argumento, conclusão — respectivamente.",
        points: ["reconhecimento da função estrutural de cada expressão"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e apresente uma opinião curta, com tese e um argumento de apoio.",
        reference: "Por exemplo: *Defendo que aprender idiomas melhora a forma de pensar, porque exige comparar estruturas diferentes.*",
        points: ["estrutura clara de tese e argumento"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-14-thesis-structure",
        cardType: "grammar",
        prompt: "Qual é a estrutura típica de um artigo de opinião?",
        shortAnswer: "Tese inicial, argumentos de apoio, contra-argumentos (opcional), conclusão.",
        answer: "Reconhecer essa estrutura ajuda a acompanhar a linha de raciocínio mesmo em textos longos.",
        say: "Defendo que... Por outro lado... Em suma...",
        tags: ["reading"],
      },
      {
        slug: "pt-b2-14-opinion-verbs",
        cardType: "grammar",
        prompt: "Quais verbos ajudam a identificar a tese de um texto rapidamente?",
        shortAnswer: "acredito que, defendo que, é fundamental que — verbos/expressões de opinião.",
        answer: "Esses marcadores geralmente introduzem a ideia central do autor.",
        say: "Defendo que o trabalho remoto deveria ser mais incentivado.",
        tags: ["reading"],
      },
      {
        slug: "pt-b2-14-por-outro-lado",
        cardType: "grammar",
        prompt: "Qual é a função de por outro lado num artigo de opinião?",
        shortAnswer: "Introduzir um contra-argumento ou ponto de vista oposto.",
        answer: "Reconhecer essa transição ajuda a diferenciar a tese principal dos pontos que o autor concede.",
        say: "Por outro lado, pode dificultar a colaboração em equipe.",
        tags: ["reading"],
      },
      {
        slug: "pt-b2-14-em-suma",
        cardType: "grammar",
        prompt: "O que indica a expressão em suma?",
        shortAnswer: "Que o texto está chegando à conclusão, reafirmando a tese.",
        answer: "Procurar por essa expressão ajuda a confirmar a ideia central numa leitura rápida.",
        say: "Em suma, a leitura diária é um hábito valioso.",
        tags: ["reading"],
      },
      {
        slug: "pt-b2-14-suma-summa",
        cardType: "etymology",
        prompt: "'Em suma' e a palavra inglesa 'sum' têm a mesma raiz — o que ela originalmente significava?",
        shortAnswer: "Lat. *summa* 'o ponto mais alto, o total' (← *summus* 'mais alto'), de onde vêm tanto 'soma/resumo' quanto o inglês *sum, summary, consummate*.",
        answer: `*summus* 'o mais alto' (superlativo irregular de *superus*) deu *summa*, originalmente 'o topo de uma pilha' e depois, por extensão, 'o total de algo somado' (como quando se soma uma coluna de números de baixo para cima, terminando no topo).

*em suma* carrega essa imagem: não é apenas 'resumindo', mas 'chegando ao ponto mais alto/total do que foi dito' — a mesma lógica de *summary* em inglês, que também significa 'levar ao topo, condensar o essencial'.`,
        etymologyBridge: { root: "lat. summa (← summus 'o mais alto')", en: "sum, summary, consummate" },
        say: "em suma, soma, resumo.",
        tags: ["reading", "etymology"],
      },
      {
        slug: "pt-b2-14-spoken-summary-dialogue",
        cardType: "dialogue",
        prompt: "Como fechar uma ideia numa conversa sem soar como um texto de opinião escrito?",
        shortAnswer: "*Resumindo... / No fim das contas, acho que vale a pena.*",
        answer: `- *Resumindo...* — Equivalente falado de 'em suma'.
- *No fim das contas, acho que vale a pena.* — No final, acho que vale a pena.
- *Enfim, é isso.* — Enfim, é isso (fecha o raciocínio de forma leve).
- *em suma* é típico de texto escrito argumentativo; na fala, qualquer um desses soa muito mais natural.`,
        say: "Resumindo... no fim das contas, acho que vale a pena.",
        tags: ["naturalness", "spoken-register"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-15
  {
    moduleId: "PT-B2-15",
    goal: "Acompanhar um podcast ou entrevista em velocidade natural sobre um tema familiar.",
    body: `## Estratégia de escuta para conteúdo autêntico

Podcasts e entrevistas têm fala mais espontânea do que materiais didáticos: hesitações, repetições, risadas, interrupções. Não espere perfeição — concentre-se nas ideias principais.

## O que prestar atenção

1. **Introdução**: geralmente apresenta o tema e os participantes.
2. **Pontos-chave**: cada pergunta/resposta traz uma ideia nova; procure as palavras de transição (*então, mas, por exemplo*).
3. **Encerramento**: costuma resumir ou agradecer.

## Lidando com fala rápida e sotaques

Diferentes falantes brasileiros têm sotaques regionais distintos (carioca, paulista, nordestino, gaúcho, entre outros). Ouvir material variado ajuda a acostumar o ouvido a essas diferenças, em vez de depender de um único sotaque «padrão».

## Palavras da lição

| Palavra | Significado |
|---|---|
| então, por exemplo | então, por exemplo (marcadores de transição) |
| sotaque, entonação | sotaque, entonação |`,
    traps: `- **não espere um áudio perfeitamente claro** — hesitações e sobreposições de fala são normais em conteúdo autêntico.
- **sotaques regionais variam bastante no Brasil** — exposição a vários ajuda mais do que focar só em um.
- **concentre-se nas ideias principais, não em cada palavra** — especialmente em fala rápida e espontânea.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Ao ouvir um podcast, identifique as três partes: introdução, pontos-chave, encerramento.",
        reference: "Introdução apresenta o tema; pontos-chave desenvolvem a conversa; encerramento resume ou agradece.",
        points: ["reconhecimento da estrutura típica de um podcast/entrevista"],
      },
      {
        kind: "transform",
        prompt: "Reescreva uma ideia ouvida de forma mais curta, mantendo o essencial (sem repetir hesitações/repetições da fala original).",
        reference: "Por exemplo, de «então, é... bom, eu acho que, sabe, o importante é...» para «o importante é...».",
        points: ["extração da ideia principal, ignorando hesitações"],
      },
      {
        kind: "produce",
        prompt: "Escreva três perguntas que você faria num podcast sobre um tema de seu interesse.",
        reference: "Por exemplo: *Como você começou nessa área? Qual foi o maior desafio? O que você recomendaria para quem está começando?*",
        points: ["perguntas naturais e abertas, típicas de entrevistas"],
      },
      {
        kind: "translate",
        prompt: "Resuma a ideia principal (não traduza palavra por palavra): «Bom, eu acho que, assim, a questão principal é que as pessoas não se preparam o suficiente.»",
        reference: "Ideia principal: as pessoas não se preparam o suficiente.",
        points: ["extração da ideia central, ignorando marcadores de hesitação"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e responda como se estivesse sendo entrevistado sobre um hobby ou interesse seu.",
        reference: "Por exemplo: *Bom, eu comecei a tocar violão há cinco anos e hoje é uma das coisas que mais gosto de fazer.*",
        points: ["resposta natural, com transições apropriadas"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-15-authentic-speech",
        cardType: "grammar",
        prompt: "Por que podcasts/entrevistas são mais difíceis de entender do que materiais didáticos?",
        shortAnswer: "Têm fala mais espontânea: hesitações, repetições, interrupções — não é preciso entender cada palavra.",
        answer: "Focar nas ideias principais, não em cada palavra, é a estratégia mais eficaz.",
        say: "Então, é... eu acho que o importante é...",
        tags: ["listening"],
      },
      {
        slug: "pt-b2-15-structure",
        cardType: "grammar",
        prompt: "Qual é a estrutura típica de um podcast/entrevista?",
        shortAnswer: "Introdução (tema/participantes), pontos-chave (desenvolvimento), encerramento (resumo/agradecimento).",
        answer: "Reconhecer essa estrutura ajuda a se orientar mesmo quando alguns detalhes passam despercebidos.",
        say: "Hoje vamos falar sobre... Para encerrar, gostaria de agradecer...",
        tags: ["listening"],
      },
      {
        slug: "pt-b2-15-regional-accents",
        cardType: "pronunciation",
        prompt: "Por que é útil ouvir vários sotaques brasileiros diferentes?",
        shortAnswer: "O Brasil tem sotaques regionais bem distintos (carioca, paulista, nordestino, gaúcho); ouvir variedade acostuma o ouvido melhor do que depender de um único padrão.",
        answer: "Essa exposição ampla prepara melhor para conversas reais com brasileiros de diferentes regiões.",
        say: "Cada região do Brasil tem seu próprio jeito de falar.",
        tags: ["listening"],
      },
      {
        slug: "pt-b2-15-transition-words",
        cardType: "grammar",
        prompt: "Quais palavras ajudam a identificar uma nova ideia numa entrevista?",
        shortAnswer: "então, mas, por exemplo — marcadores de transição frequentes na fala espontânea.",
        answer: "Prestar atenção a esses marcadores ajuda a seguir o fio da conversa mesmo em fala rápida.",
        say: "Então, por exemplo, o que aconteceu foi...",
        tags: ["listening"],
      },
      {
        slug: "pt-b2-15-entrevista-interview-parallel",
        cardType: "etymology",
        prompt: "'Entrevista' e 'interview' têm a mesma estrutura em dois idiomas diferentes — por que são quase o mesmo?",
        shortAnswer: "Ambas de lat. *inter-* 'entre' + *vidēre* 'ver': 'ver-se mutuamente'. O inglês pegou essa mesma construção pronta emprestada do francês *entrevue*.",
        answer: `*inter* 'entre' + *vidēre* 'ver' formaram, já em francês antigo, *s'entrevoir* 'ver-se um ao outro' → substantivo *entrevue* 'encontro mútuo'. O português formou *entrevista* pela mesma lógica diretamente do latim/romance.

O inglês, em vez de traduzir a ideia com material germânico, simplesmente importou a palavra francesa inteira e a adaptou: *entrevue* → *interview*. Por isso as duas palavras, em línguas de famílias diferentes, têm uma estrutura interna idêntica — não é coincidência, é o mesmo conceito viajando por rotas diferentes até cada idioma.`,
        etymologyBridge: { root: "lat. inter- + vidēre 'ver' (via fr. entrevue)", en: "interview (empréstimo direto do francês)" },
        say: "entrevista, interview (en), entrever.",
        tags: ["listening", "etymology"],
      },
      {
        slug: "pt-b2-15-active-listening-dialogue",
        cardType: "dialogue",
        prompt: "Como mostrar que está acompanhando de perto o que alguém está contando?",
        shortAnswer: "*Nossa, sério? Conta mais! E aí, o que você fez?*",
        answer: `- *Nossa, sério?* — Marcador de surpresa/interesse, muito frequente.
- *Conta mais!* — Convite para continuar a história.
- *E aí, o que você fez?* — Pergunta de acompanhamento direta.
- *Imagina só.* — Expressão de empatia/imaginação do que foi descrito.
- Esses marcadores de escuta ativa são o que diferencia uma conversa viva de um monólogo — vale praticar reconhecê-los em podcasts e usá-los ao falar.`,
        say: "Nossa, sério? Conta mais! Imagina só.",
        tags: ["naturalness", "idioms"],
      },
    ],
  },
  // ------------------------------------------------------------------ PT-B2-16
  {
    moduleId: "PT-B2-16",
    goal: "Participar de uma reunião ou negociação e escrever um e-mail formal em português profissional.",
    body: `## Fórmulas para reuniões

| Situação | Fórmula |
|---|---|
| abrir a reunião | *Vamos começar? Obrigado(a) a todos pela presença.* |
| pedir a palavra | *Posso complementar?* |
| discordar educadamente | *Entendo seu ponto, mas vejo de outra forma...* |
| fechar um acordo | *Então, ficamos combinados assim?* |

## Fórmulas de negociação

*Qual seria a sua proposta? Podemos encontrar um meio-termo? Esse valor está um pouco acima do que esperávamos.*

## E-mail profissional: tom e clareza

Seja direto, mas cordial: comece com o objetivo do e-mail no primeiro ou segundo paragrafo, evite rodeios excessivos, termine com uma ação clara esperada (*Aguardo seu retorno até [data].*).

## Palavras da lição

| Palavra | Significado |
|---|---|
| posso complementar?, meio-termo | posso adicionar algo?, meio-termo |
| aguardo seu retorno | espero sua resposta |`,
    traps: `- **discordar educadamente é essencial no ambiente profissional** — use fórmulas suaves em vez de negações diretas.
- **e-mails profissionais devem ser diretos, mas não bruscos** — equilibre clareza e cordialidade.
- **«ficamos combinados assim?» confirma um acordo de forma colaborativa**, não impositiva.`,
    tasks: [
      {
        kind: "recognize",
        prompt: "Identifique a função da fórmula: *Posso complementar? Entendo seu ponto, mas vejo de outra forma.*",
        reference: "1) pedir a palavra. 2) discordar educadamente.",
        points: ["reconhecimento da função de cada fórmula profissional"],
      },
      {
        kind: "transform",
        prompt: "Transforme numa discordância educada: «Isso está errado.»",
        reference: "*Entendo seu ponto, mas acho que há outra forma de ver isso.*",
        points: ["suavização da discordância direta"],
      },
      {
        kind: "produce",
        prompt: "Escreva um e-mail curto propondo uma reunião para discutir um projeto.",
        reference: "Por exemplo: *Prezado(a) [Nome], gostaria de propor uma reunião para discutirmos o andamento do projeto X. Teria disponibilidade na próxima semana? Aguardo seu retorno. Atenciosamente, [Nome]*",
        points: ["estrutura clara, tom profissional e pedido de ação específico"],
      },
      {
        kind: "translate",
        prompt: "Reescreva profissionalmente: «Esse preço está muito alto, não dá pra aceitar.»",
        reference: "*Esse valor está um pouco acima do que esperávamos. Podemos encontrar um meio-termo?*",
        points: ["tom profissional e proposta de negociação"],
      },
      {
        kind: "speak",
        prompt: "Clique em «Ditar» e abra uma reunião de trabalho e peça a palavra uma vez durante a simulação.",
        reference: "Por exemplo: *Vamos começar? Obrigado a todos pela presença. ... Posso complementar esse ponto?*",
        points: ["uso natural das fórmulas de abertura e participação"],
      },
    ],
    cards: [
      {
        slug: "pt-b2-16-disagree-politely",
        cardType: "grammar",
        prompt: "Como discordar educadamente numa reunião de trabalho?",
        shortAnswer: "«Entendo seu ponto, mas vejo de outra forma...» — suaviza a discordância sem evitá-la.",
        answer: "Essa fórmula é essencial para manter um clima profissional colaborativo.",
        say: "Entendo seu ponto, mas vejo de outra forma.",
        tags: ["business-portuguese"],
      },
      {
        slug: "pt-b2-16-meio-termo",
        cardType: "grammar",
        prompt: "O que significa meio-termo numa negociação?",
        shortAnswer: "Um acordo intermediário entre duas posições diferentes.",
        answer: "«Podemos encontrar um meio-termo?» é uma fórmula frequente para propor negociação.",
        say: "Podemos encontrar um meio-termo?",
        tags: ["business-portuguese"],
      },
      {
        slug: "pt-b2-16-aguardo-retorno",
        cardType: "grammar",
        prompt: "O que significa a fórmula de fechamento 'Aguardo seu retorno'?",
        shortAnswer: "Espero sua resposta — uma forma educada e profissional de pedir uma ação.",
        answer: "Frequentemente combinada com um prazo: *Aguardo seu retorno até sexta-feira.*",
        say: "Aguardo seu retorno até sexta-feira.",
        tags: ["business-portuguese"],
      },
      {
        slug: "pt-b2-16-email-directness",
        cardType: "grammar",
        prompt: "Qual é o equilíbrio ideal de tom num e-mail profissional?",
        shortAnswer: "Direto, mas cordial — objetivo claro no início, sem rodeios excessivos, mas sem ser brusco.",
        answer: "Esse equilíbrio é o que diferencia um e-mail profissional eficaz de um texto confuso ou rude.",
        say: "Gostaria de propor uma reunião para discutirmos o projeto.",
        tags: ["business-portuguese"],
      },
      {
        slug: "pt-b2-16-negocio-nec-otium",
        cardType: "etymology",
        prompt: "Por que 'negócio' significa literalmente o oposto de descanso?",
        shortAnswer: "Lat. *negōtium* = *nec* 'não' + *ōtium* 'lazer, descanso' — 'negócio' é, etimologicamente, 'a não-folga', exatamente como o inglês *business* vem de 'busy-ness' (estado de estar ocupado).",
        answer: `*ōtium* 'lazer, tempo livre contemplativo' era muito valorizado na cultura romana culta — e *negōtium* 'não-lazer' designava tudo que tirava a pessoa desse estado ideal: trabalho, assuntos práticos, negócios.

É uma coincidência estrutural bonita: o latim definiu 'negócio' pela negação do descanso, e o inglês, séculos depois e de forma totalmente independente, fez exatamente a mesma coisa com *business* (← *busy* + *-ness*, 'estado de ocupação'). Duas línguas, duas épocas, a mesma lógica de definir trabalho como 'ausência de descanso'.`,
        etymologyBridge: { root: "lat. negōtium (← nec + ōtium 'lazer')", en: "business (← busy + -ness, mesma lógica independente)" },
        say: "negócio, negociar, ócio.",
        tags: ["business-portuguese", "etymology"],
      },
      {
        slug: "pt-b2-16-pushback-dialogue",
        cardType: "dialogue",
        prompt: "Como discordar educadamente numa negociação, sem soar nem passivo nem agressivo?",
        shortAnswer: "*Entendo seu ponto, mas será que dá pra gente rever esse prazo?*",
        answer: `- *Entendo seu ponto, mas será que dá pra gente rever esse prazo?* — Reconhece o outro lado antes de pedir ajuste.
- *Faz sentido, só que na prática fica meio apertado pra nós.* — Valida e explica a limitação de forma concreta.
- *Será que não dá pra encontrar um meio-termo aqui?* — Propõe negociação sem confronto direto.
- *Vamos pensar juntos numa saída.* — Convida colaboração em vez de impor uma posição.`,
        say: "Entendo seu ponto, mas será que dá pra gente rever esse prazo?",
        tags: ["naturalness", "business-portuguese"],
      },
    ],
  },
];
