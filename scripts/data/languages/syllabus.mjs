// The languages syllabus: three tracks, each aligned to an exam family.
//
// - French follows DELF A1–B2 and DALF C1 (France Éducation International):
//   eight modules a level, a checkpoint halfway, and a mock exam that closes
//   the level (50/100 overall and at least 5/25 in each of CO, CE, PE, PO).
// - German follows Goethe-Zertifikat A1–B2 and Goethe C1 / TestDaF: the same
//   rhythm, a mock that closes each level at 60/100. A1 and A2 count the total;
//   B1–C1 are modular, so every module has to reach 60% on its own.
// - English follows Cambridge C1 Advanced, with IELTS 8.0 and the engineer's
//   interview and async work alongside: four blocks, a part mock after each,
//   and a full mock (all five papers, 60% ≈ Grade C / 180) to close the track.
//
// Every module names the skills it trains (the exam's own vocabulary) and a
// can-do statement. The etymology method stays: bridges through ES/PT (B1
// vocabulary) and EN's Latinate layer for French, through English and Russian
// cases for German.
//
// Plain data validated by src/core/languages.ts; progress lives in the
// database, never here. Ids are TRACK-LEVEL-NN (FR-A1-02), TRACK-AUDIT-N and
// TRACK-EXAM-<level or block>; cards and progress point at them.

const FR_EXAM = { parts: ["CO", "CE", "PE", "PO"], pass: 50, partMin: 5 };
const DE_TOTAL = { parts: ["Lesen", "Hören", "Schreiben", "Sprechen"], pass: 60, partMin: 0 };
// Modular from B1: 60% of each module's 25 points.
const DE_MODULAR = { ...DE_TOTAL, partMin: 15 };

export const syllabus = {
  started: "2026-12-07",
  tracks: [
    {
      id: "en",
      title: "English C1+",
      subtitle: "Cambridge B2 First, then C1 Advanced, IELTS 8.0 and the Staff-level interview",
      span: "B1+ → C1+",
      exam: {
        family: "Cambridge English (B2 First → C1 Advanced)",
        skills: [
          { id: "Use of English", label: "Use of English" },
          { id: "Reading", label: "Reading" },
          { id: "Writing", label: "Writing" },
          { id: "Listening", label: "Listening" },
          { id: "Speaking", label: "Speaking" },
        ],
        standards: ["B2 First", "IELTS 6.5", "CAE C1", "IELTS 8.0", "Executive Tech"],
      },
      groups: [
        // The start is B1+ (academic grammar and writing), so the path opens with
        // a B2 stage that closes on a B2 First mock before the C1 blocks.
        {
          title: "B2 First · Grammar control & Use of English",
          items: [
            { id: "EN-B2-01", title: "Articles: a / the / zero article, the error Russian never prepares you for", skills: ["Use of English", "Writing"], standards: ["B2 First"], canDo: "I can choose a, the or no article in my own sentences, and say why." },
            { id: "EN-B2-02", title: "Tenses for a work story: past simple vs present perfect vs past perfect, and the dates that decide", skills: ["Use of English", "Speaking"], standards: ["B2 First", "Executive Tech"], canDo: "I can tell what I did, what I have done and what had happened before, without mixing them." },
            { id: "EN-B2-03", title: "Future and plans: will, going to, present continuous, future perfect for roadmaps and deadlines", skills: ["Use of English", "Speaking"], standards: ["B2 First"], canDo: "I can talk about plans, predictions and deadlines with the right future form." },
            { id: "EN-B2-04", title: "Conditionals 0–3 and mixed, for trade-offs and what-ifs", skills: ["Use of English", "Speaking"], standards: ["B2 First", "Executive Tech"], canDo: "I can explain a trade-off and a past decision with real and unreal conditionals." },
            { id: "EN-B2-05", title: "Questions: word order, indirect questions, tags, asking to clarify", skills: ["Speaking", "Listening"], standards: ["B2 First", "Executive Tech"], canDo: "I can ask a clear, polite question in a meeting or an interview, and check I understood." },
            { id: "EN-B2-06", title: "Modals: obligation, advice, possibility and deduction (must, have to, should, might, can't have)", skills: ["Use of English", "Writing"], standards: ["B2 First"], canDo: "I can say how necessary, likely or advisable something is." },
            { id: "EN-AUDIT-1", audit: true },
            { id: "EN-B2-07", title: "Passive and causative for systems: the job is retried, we had the certificate renewed", skills: ["Use of English", "Writing"], standards: ["B2 First"], canDo: "I can describe what a system does and what was done, without a person as subject." },
            { id: "EN-B2-08", title: "Relative clauses and linking: which / that / whose, although, whereas, despite, however", skills: ["Writing", "Reading"], standards: ["B2 First", "IELTS 6.5"], canDo: "I can join ideas into longer sentences that stay clear." },
            { id: "EN-B2-09", title: "Gerund or infinitive, and dependent prepositions: responsible for, depend on, used to doing", skills: ["Use of English", "Writing"], standards: ["B2 First"], canDo: "I can pick the verb pattern and the preposition that follow a word." },
            { id: "EN-B2-10", title: "B2 First Use of English Parts 1–4: multiple-choice cloze, open cloze, word formation, key word transformations", skills: ["Use of English", "Reading"], standards: ["B2 First"], canDo: "I can do each Use of English task type in the exam's time." },
            { id: "EN-B2-11", title: "B2 First Writing: an essay and an email or report in 140–190 words", skills: ["Writing"], standards: ["B2 First", "IELTS 6.5"], canDo: "I can write a clear, organised essay and email for a given reader." },
            { id: "EN-B2-12", title: "B2 listening and speaking: following a call, describing my job and projects, B2 First Speaking Parts 1–4", skills: ["Listening", "Speaking"], standards: ["B2 First", "IELTS 6.5", "Executive Tech"], canDo: "I can follow a work call and talk about my projects for two minutes with few long pauses." },
            { id: "EN-EXAM-B2", exam: { title: "Cambridge B2 First mock", parts: ["Use of English", "Reading", "Writing", "Listening", "Speaking"], pass: 60, certifies: "B2" } },
          ],
        },
        {
          title: "Block 1 · Lexical precision & Use of English",
          items: [
            { id: "EN-C1-01", title: "De-clichéing verbs: make/do/get/tell → streamline, walk through, elaborate on, surface", skills: ["Use of English", "Speaking"], standards: ["CAE C1", "Executive Tech"], canDo: "I can replace vague verbs with precise ones without sounding rehearsed." },
            { id: "EN-C1-02", title: "Collocations, academic and engineering: tight coupling, sustained load, pose a risk, draw a conclusion (CAE Part 1)", skills: ["Use of English", "Writing"], standards: ["CAE C1", "IELTS 8.0"], canDo: "I can choose the word that collocates, not just the one that means the right thing." },
            { id: "EN-C1-03", title: "High-register phrasal verbs: roll out, phase out, iron out, account for, bear out (CAE Part 2 open cloze)", skills: ["Use of English", "Speaking"], standards: ["CAE C1", "Executive Tech"], canDo: "I can use phrasal verbs that suit a design review as well as a chat." },
            { id: "EN-C1-04", title: "Word formation: Latinate prefixes and suffixes, nominalisations (CAE Part 3)", skills: ["Use of English", "Reading"], standards: ["CAE C1"], canDo: "I can build the right form of a word from its root in context." },
            { id: "EN-C1-05", title: "Key word transformations: saying it another way without losing the meaning (CAE Part 4)", skills: ["Use of English", "Speaking"], standards: ["CAE C1", "Executive Tech"], canDo: "I can rephrase a sentence on the spot, which is how I recover mid-answer in an interview." },
            { id: "EN-C1-06", title: "Idioms that land in a tech room, and the dated ones to drop", skills: ["Use of English", "Reading"], standards: ["CAE C1", "Executive Tech"], canDo: "I can recognise idiomatic meaning in a text and use a few idioms naturally." },
            { id: "EN-EXAM-1", exam: { title: "CAE Reading & Use of English mock", parts: ["Use of English", "Reading"], pass: 60 } },
          ],
        },
        {
          title: "Block 2 · Structured argumentation & essay",
          items: [
            { id: "EN-C1-07", title: "Essay architecture: thesis, two points, a balanced evaluation in 220–260 words (CAE Writing Part 1)", skills: ["Writing"], standards: ["CAE C1"], canDo: "I can plan and write an essay that weighs two points and reaches a justified view." },
            { id: "EN-C1-08", title: "Concession and counter-argument: admittedly, while it is true that, granted … yet", skills: ["Writing", "Speaking"], standards: ["CAE C1", "IELTS 8.0", "Executive Tech"], canDo: "I can concede a point without giving up my position." },
            { id: "EN-C1-09", title: "Emphasis: inversion (Not only did we cut latency…), cleft sentences, fronting", skills: ["Writing", "Speaking"], standards: ["CAE C1", "Executive Tech"], canDo: "I can put the weight of a sentence where I want it." },
            { id: "EN-C1-10", title: "Hedging and modality: certainty scales, softening without sounding unsure", skills: ["Writing", "Speaking"], standards: ["CAE C1", "IELTS 8.0", "Executive Tech"], canDo: "I can say exactly how sure I am." },
            { id: "EN-C1-11", title: "Cohesion: discourse markers, reference, signposting across paragraphs", skills: ["Writing", "Reading"], standards: ["CAE C1", "IELTS 8.0"], canDo: "I can make a long text easy to follow, and follow the logic of one." },
            { id: "EN-C1-12", title: "IELTS Writing Task 2 at band 8: 250+ words in 40 minutes against the band descriptors", skills: ["Writing"], standards: ["IELTS 8.0"], canDo: "I can write a full argued essay under time and check it against the band 8 descriptors." },
            { id: "EN-EXAM-2", exam: { title: "CAE Writing Part 1 essay mock", parts: ["Writing"], pass: 60 } },
          ],
        },
        {
          title: "Block 3 · Reports, proposals & async",
          items: [
            { id: "EN-C1-13", title: "Proposals: an RFC or ADR written as a CAE proposal (context, options, recommendation)", skills: ["Writing"], standards: ["CAE C1", "Executive Tech"], canDo: "I can propose an architecture change and recommend one option with reasons." },
            { id: "EN-C1-14", title: "Reports: incident postmortems with blameless language, timeline and remediation", skills: ["Writing"], standards: ["CAE C1", "Executive Tech"], canDo: "I can report what happened, why, and what changes, without blame." },
            { id: "EN-C1-15", title: "Slack and PR descriptions: bottom line first, async-friendly, no filler", skills: ["Writing"], standards: ["Executive Tech"], canDo: "I can write a message that a busy reader acts on without a follow-up question." },
            { id: "EN-C1-16", title: "Code review and feedback tone: nits, blocking concerns, praise that isn't empty", skills: ["Writing"], standards: ["Executive Tech"], canDo: "I can give critical feedback in writing that keeps the relationship." },
            { id: "EN-C1-17", title: "Executive summaries and reviews: BLUF, three-sentence updates, numbers that carry the point", skills: ["Writing", "Reading"], standards: ["CAE C1", "Executive Tech"], canDo: "I can summarise a long document in three sentences for an executive." },
            { id: "EN-C1-18", title: "Negotiation letters: rates, ranges, SOW, net 30, IP assignment, termination notice", skills: ["Writing", "Use of English"], standards: ["CAE C1", "Executive Tech"], canDo: "I can negotiate terms in writing, firmly and politely." },
            { id: "EN-EXAM-3", exam: { title: "CAE Writing Part 2 mock (proposal, report, letter or review)", parts: ["Writing"], pass: 60 } },
          ],
        },
        {
          title: "Block 4 · Spontaneous speaking & interviews",
          items: [
            { id: "EN-C1-19", title: "Long turn: compare and evaluate trade-offs for one minute without pausing (CAE Speaking Part 2)", skills: ["Speaking"], standards: ["CAE C1", "Executive Tech"], canDo: "I can compare two options and judge them for a full minute, fluently." },
            { id: "EN-C1-20", title: "Thinking aloud in system design: framing, assumptions, back-of-envelope, trade-offs", skills: ["Speaking", "Listening"], standards: ["Executive Tech"], canDo: "I can reason out loud so the interviewer follows every step." },
            { id: "EN-C1-21", title: "Collaborative task and discussion: defending a position, disagreeing politely (CAE Parts 3–4)", skills: ["Speaking", "Listening"], standards: ["CAE C1", "IELTS 8.0", "Executive Tech"], canDo: "I can build on what the other person said, disagree, and move the discussion to a decision." },
            { id: "EN-C1-22", title: "Behavioral STAR → Staff-level STAR: scope, trade-off, measurable result, what I'd change", skills: ["Speaking"], standards: ["Executive Tech"], canDo: "I can tell a project story that shows Staff-level scope in two minutes." },
            { id: "EN-C1-23", title: "Connected speech: linking, weak forms, stress, fillers → strategic pauses", skills: ["Listening", "Speaking"], standards: ["CAE C1", "IELTS 8.0"], canDo: "I can follow fast natural speech and sound natural myself." },
            { id: "EN-C1-24", title: "The 60-second pitch and rate talk without Russian syntax", skills: ["Speaking"], standards: ["Executive Tech"], canDo: "I can open an interview and close a rate conversation with confidence." },
            { id: "EN-EXAM-4", exam: { title: "CAE Listening & Speaking mock + one interview round", parts: ["Listening", "Speaking"], pass: 60 } },
            { id: "EN-EXAM-C1", exam: { title: "Cambridge C1 Advanced (CAE) & Executive Mock", parts: ["Use of English", "Reading", "Writing", "Listening", "Speaking"], pass: 60, certifies: "C1", final: true } },
          ],
        },
      ],
    },
    {
      id: "fr",
      title: "Français",
      subtitle: "DELF / DALF, through Latin, ES/PT and English",
      span: "A1 → C1",
      exam: {
        family: "DELF / DALF",
        skills: [
          { id: "CO", label: "Compréhension de l'oral" },
          { id: "CE", label: "Compréhension des écrits" },
          { id: "PE", label: "Production écrite" },
          { id: "PO", label: "Production orale" },
        ],
      },
      groups: [
        {
          title: "DELF A1",
          items: [
            { id: "FR-A1-01", title: "Reading rules and sounds: nasal vowels, silent finals, liaison, the French [y] and [ʁ]", bridge: "PT nasals", skills: ["CO", "PO"], canDo: "I can read a word aloud from its spelling and hear where words link." },
            { id: "FR-A1-02", title: "Cognate engine I: -ción/-ção → -tion, -dad/-dade → -té, -mente → -ment", bridge: "ES/PT/EN", skills: ["CE"], canDo: "I can understand familiar words in short texts by their Latin family." },
            { id: "FR-A1-03", title: "Numbers, prices, dates, days and times; opening hours; soixante-dix and quatre-vingts as vigesimal relics", skills: ["CO", "CE"], canDo: "I can catch a number, a price, a day, a date or a time in a short announcement or on a sign." },
            { id: "FR-A1-04", title: "Se présenter: être / avoir, pronouns, gender and articles, nationality and profession", bridge: "ES ser/estar collapse into être", skills: ["PO", "PE"], canDo: "I can introduce myself: name, age, nationality, job, where I live." },
            { id: "FR-AUDIT-1", audit: true },
            { id: "FR-A1-05", title: "Family, where I live, what I like: présent of -er verbs, ne … pas, à / en / au with places, aimer + infinitive", bridge: "ES -ar", skills: ["PO", "CE"], canDo: "I can describe my family, where I live and what I like in simple sentences." },
            { id: "FR-A1-06", title: "Café, shop, transport, asking about someone: du / de la, quantities, je voudrais, est-ce que, question words and quel", skills: ["PO", "CO"], canDo: "I can order, buy a quantity, buy a ticket and ask someone simple questions about themselves." },
            { id: "FR-A1-07", title: "Forms, messages, a day's plan and directions: the DELF A1 form; aller / faire / venir, futur proche, the imperative", bridge: "ES ir a + inf.", skills: ["PE", "CE", "CO"], canDo: "I can fill in a form, understand a short message about a meeting or a day's plan, and follow simple directions." },
            { id: "FR-A1-08", title: "A postcard or an invitation (40+ words) + a simulated dialogue: buying, colour, size, paying; pouvoir / vouloir, on, weather", skills: ["PE", "PO"], canDo: "I can write a short postcard or invitation and buy something in a shop: ask the price, colour and size, and pay." },
            { id: "FR-EXAM-A1", exam: { title: "DELF A1 Mock Exam", ...FR_EXAM, certifies: "A1" } },
          ],
        },
        {
          title: "DELF A2",
          items: [
            { id: "FR-A2-09", title: "Passé composé with avoir and être; past participles and agreement", bridge: "PT/ES compound past", skills: ["PE", "PO"], canDo: "I can say what I did last weekend or on a trip." },
            { id: "FR-A2-10", title: "Imparfait vs passé composé: telling a past experience", bridge: "ES imperfecto / pretérito", skills: ["PE", "CO"], canDo: "I can tell a short story with background and events." },
            { id: "FR-A2-11", title: "Plans: futur proche and futur simple = infinitive + avoir (Latin cantare habeo)", bridge: "ES/PT future", skills: ["PO", "PE"], canDo: "I can talk about my plans and projects." },
            { id: "FR-A2-12", title: "Comparing and describing people and towns; adverbs in -ment (Latin mente)", skills: ["PO", "CE"], canDo: "I can describe and compare people, places and things." },
            { id: "FR-AUDIT-2", audit: true },
            { id: "FR-A2-13", title: "Object pronouns COD / COI: le / la / lui / leur and their order", skills: ["CE", "PE"], canDo: "I can avoid repeating nouns by using pronouns correctly." },
            { id: "FR-A2-14", title: "Inviting, accepting, refusing, apologising: pouvoir / vouloir / devoir, je voudrais", skills: ["PE", "PO"], canDo: "I can invite someone, accept or decline, and apologise." },
            { id: "FR-A2-15", title: "A letter to a friend or colleague (60–80 words): an event and how it felt", skills: ["PE"], canDo: "I can write a short personal letter about an event and my impressions." },
            { id: "FR-A2-16", title: "A 1.5–2 minute monologue + a dialogue that solves an everyday problem", skills: ["PO", "CO"], canDo: "I can talk about myself for two minutes and sort out a practical problem in a conversation." },
            { id: "FR-EXAM-A2", exam: { title: "DELF A2 Mock Exam", ...FR_EXAM, certifies: "A2" } },
          ],
        },
        {
          title: "DELF B1",
          items: [
            { id: "FR-B1-17", title: "Conditionnel présent: hypotheses, advice, politeness", skills: ["PO", "PE"], canDo: "I can give advice and talk about what I would do." },
            { id: "FR-B1-18", title: "Subjonctif présent I: il faut que, vouloir que, emotions", bridge: "ES subjuntivo", skills: ["PE", "PO"], canDo: "I can express necessity, wishes and feelings about what others do." },
            { id: "FR-B1-19", title: "y and en (Latin ibi / inde): the pronouns ES/PT lost", skills: ["CE", "PO"], canDo: "I can use y and en naturally instead of repeating places and quantities." },
            { id: "FR-B1-20", title: "Connecteurs logiques: cependant, pourtant, donc, alors que, puisque; qui / que / dont / où", skills: ["CE", "PE"], canDo: "I can link ideas logically in a text and follow the logic of one." },
            { id: "FR-AUDIT-3", audit: true },
            { id: "FR-B1-21", title: "Giving an opinion, agreeing and disagreeing; subjonctif after negated opinion verbs", skills: ["PO", "CO"], canDo: "I can give and defend my point of view in a discussion." },
            { id: "FR-B1-22", title: "Vulgar Latin sound laws for decoding: ca → cha, lost intervocalic consonants, s + cons. → é- / ^", skills: ["CE", "CO"], canDo: "I can work out unknown words in a text from their Latin shape." },
            { id: "FR-B1-23", title: "Essay, letter or forum post (160–180 words): a personal experience + an argued opinion", skills: ["PE"], canDo: "I can write a structured text that tells an experience and argues a view." },
            { id: "FR-B1-24", title: "Interaction without preparation (an awkward situation) + a 3–4 minute monologue from a short text", skills: ["PO", "CO"], canDo: "I can handle an unexpected situation and present a point of view from a document." },
            { id: "FR-EXAM-B1", exam: { title: "DELF B1 Mock Exam", ...FR_EXAM, certifies: "B1" } },
          ],
        },
        {
          title: "DELF B2",
          items: [
            { id: "FR-B2-25", title: "Concession, consequence, opposition: bien que, quoique, si bien que, tandis que; subjonctif II", skills: ["PE", "CE"], canDo: "I can express nuanced logical relations in complex sentences." },
            { id: "FR-B2-26", title: "Passive, se faire + infinitive, the causative faire faire", skills: ["CE", "PE"], canDo: "I can choose who stays in focus in a sentence." },
            { id: "FR-B2-27", title: "High register through EN's Latinate layer; nominalisation (amélioration, mise en œuvre)", bridge: "EN B2–C1", skills: ["CE", "PE"], canDo: "I can write and read formal French by mapping it onto formal English." },
            { id: "FR-B2-28", title: "Reported speech and concordance des temps; si-clauses type 3", skills: ["CO", "CE"], canDo: "I can report what others said and follow it in news and interviews." },
            { id: "FR-AUDIT-4", audit: true },
            { id: "FR-B2-29", title: "The argued essay plan: introduction → theses with examples → counter-argument → conclusion", skills: ["PE"], canDo: "I can organise an argument the way DELF B2 examiners expect." },
            { id: "FR-B2-30", title: "Prise de position (250+ words): formal letter or article; tu / vous and formal formulas", skills: ["PE"], canDo: "I can take and defend a position in a formal text of 250 words or more." },
            { id: "FR-B2-31", title: "Reading a stimulus article: extract the problem and build a position", skills: ["CE", "PO"], canDo: "I can identify the issue in an article and prepare a reasoned response." },
            { id: "FR-B2-32", title: "Oral defence: a 5–7 minute monologue + a 10–13 minute debate with the examiner", skills: ["PO", "CO"], canDo: "I can defend a view, answer objections and stay coherent under pressure." },
            { id: "FR-EXAM-B2", exam: { title: "DELF B2 Mock Exam", ...FR_EXAM, certifies: "B2" } },
          ],
        },
        {
          title: "DALF C1",
          items: [
            { id: "FR-C1-33", title: "Academic syntax: nominalisation, impersonal constructions, mise en relief", skills: ["PE", "CE"], canDo: "I can write in an impersonal, academic register." },
            { id: "FR-C1-34", title: "Idioms, expressions imagées and registers; learned vs popular doublets (hôtel / hôpital, frêle / fragile)", skills: ["CE", "CO"], canDo: "I can recognise and use idiomatic and stylistic variation." },
            { id: "FR-C1-35", title: "Long listening: lectures and radio (France Culture), note-taking", skills: ["CO"], canDo: "I can follow a long lecture or broadcast and take usable notes." },
            { id: "FR-C1-36", title: "Synthèse de documents I: reformulating without copying, staying objective", skills: ["PE", "CE"], canDo: "I can restate ideas from texts in my own words without adding my opinion." },
            { id: "FR-AUDIT-5", audit: true },
            { id: "FR-C1-37", title: "Synthèse de documents II: 220–240 words from 2–3 texts, organised by theme", skills: ["PE"], canDo: "I can write a thematic synthesis of several documents within the word limit." },
            { id: "FR-C1-38", title: "Essai argumenté (250+ words) on a social or scientific question", skills: ["PE"], canDo: "I can write a well-built argued essay on an abstract topic." },
            { id: "FR-C1-39", title: "Academic exposé (10 minutes) from a dossier: plan, transitions, timing", skills: ["PO"], canDo: "I can present a structured exposé from several documents." },
            { id: "FR-C1-40", title: "Debate with the jury: defend, nuance, concede", skills: ["PO", "CO"], canDo: "I can defend and nuance my position in a demanding discussion." },
            { id: "FR-EXAM-C1", exam: { title: "DALF C1 Mock Exam", ...FR_EXAM, certifies: "C1" } },
          ],
        },
      ],
    },
    {
      id: "de",
      title: "Deutsch",
      subtitle: "Goethe-Zertifikat / TestDaF, through Germanic sound laws and Russian cases",
      span: "A1 → C1",
      exam: {
        family: "Goethe-Zertifikat / TestDaF",
        skills: [
          { id: "Lesen", label: "Lesen (reading)" },
          { id: "Hören", label: "Hören (listening)" },
          { id: "Schreiben", label: "Schreiben (writing)" },
          { id: "Sprechen", label: "Sprechen (speaking)" },
        ],
      },
      groups: [
        {
          title: "Goethe A1 · Start Deutsch 1",
          items: [
            { id: "DE-A1-01", title: "Sound system: umlauts, long vs short vowels, ich-/ach-Laut, final devoicing (like RU)", skills: ["Hören", "Sprechen"], canDo: "I can read a German word aloud and hear the difference between long and short vowels." },
            { id: "DE-A1-02", title: "Cognate engine I: Grimm's law + the second consonant shift (water → Wasser, apple → Apfel)", skills: ["Lesen"], canDo: "I can recognise many German words through English." },
            { id: "DE-A1-03", title: "Numbers, times and prices by ear (einundzwanzig order)", skills: ["Hören"], canDo: "I can catch numbers, prices and times in short announcements." },
            { id: "DE-A1-04", title: "Sich vorstellen: sein / haben, pronouns, der / die / das", bridge: "RU three genders", skills: ["Sprechen", "Schreiben"], canDo: "I can introduce myself and spell my name." },
            { id: "DE-AUDIT-1", audit: true },
            { id: "DE-A1-05", title: "Family and work: present tense, verb second (V2)", skills: ["Sprechen", "Lesen"], canDo: "I can talk about my family and my job in simple sentences." },
            { id: "DE-A1-06", title: "W-questions, yes/no questions, articles and nicht vs kein", skills: ["Sprechen", "Hören"], canDo: "I can ask and answer simple questions and say no correctly." },
            { id: "DE-A1-07", title: "Forms and bookings (Formular) + a 30-word message with three points", skills: ["Schreiben", "Lesen"], canDo: "I can fill in a form and write a short message that covers every point asked." },
            { id: "DE-A1-08", title: "Speaking from keyword cards: asking, answering, making requests (möchte, können, imperative)", skills: ["Sprechen"], canDo: "I can ask for things politely and respond to requests." },
            { id: "DE-EXAM-A1", exam: { title: "Goethe A1 Mock Exam", ...DE_TOTAL, certifies: "A1" } },
          ],
        },
        {
          title: "Goethe A2",
          items: [
            { id: "DE-A2-09", title: "Perfekt with haben and sein; Ablaut ↔ English (singen–sang–gesungen, sing–sang–sung)", skills: ["Sprechen", "Schreiben"], canDo: "I can talk about what I did." },
            { id: "DE-A2-10", title: "Präteritum of sein, haben and the modals", skills: ["Lesen", "Schreiben"], canDo: "I can say what I had to, wanted to or was able to do." },
            { id: "DE-A2-11", title: "Akkusativ and Dativ; dative prepositions", bridge: "RU винительный / дательный", skills: ["Lesen", "Schreiben"], canDo: "I can choose the right case after verbs and prepositions I use daily." },
            { id: "DE-A2-12", title: "Prepositions of place and time; two-way prepositions wo? (Dat.) vs wohin? (Akk.)", bridge: "RU в чём / во что", skills: ["Hören", "Sprechen"], canDo: "I can say where things are and where they go, and when things happen." },
            { id: "DE-AUDIT-2", audit: true },
            { id: "DE-A2-13", title: "Separable verbs ↔ English phrasal verbs (aufstehen / get up); hobbies and travel", skills: ["Hören", "Lesen"], canDo: "I can talk about my routine, hobbies and trips." },
            { id: "DE-A2-14", title: "An SMS: inviting, apologising, rescheduling (three content points, du)", skills: ["Schreiben"], canDo: "I can write a short informal message that covers all three points." },
            { id: "DE-A2-15", title: "A semi-formal email (Sie); reflexive verbs and polite formulas", skills: ["Schreiben"], canDo: "I can write a short polite email to someone I don't know well." },
            { id: "DE-A2-16", title: "Asking a partner about a topic, talking about my life, planning an event together", skills: ["Sprechen", "Hören"], canDo: "I can ask and answer about everyday topics and agree on a plan." },
            { id: "DE-EXAM-A2", exam: { title: "Goethe A2 Mock Exam", ...DE_TOTAL, certifies: "A2" } },
          ],
        },
        {
          title: "Goethe B1",
          items: [
            { id: "DE-B1-17", title: "Subordinate clauses: weil, dass, wenn, obwohl, damit (verb at the end)", skills: ["Schreiben", "Sprechen"], canDo: "I can give reasons, conditions and purposes in complex sentences." },
            { id: "DE-B1-18", title: "Konjunktiv II: politeness and hypotheses (würde, wäre, hätte)", skills: ["Sprechen", "Schreiben"], canDo: "I can make polite requests and talk about what would happen." },
            { id: "DE-B1-19", title: "Verbs with prepositions (warten auf, sich freuen über) and da-/wo- compounds", bridge: "RU управление глаголов", skills: ["Lesen", "Schreiben"], canDo: "I can use common verbs with the right preposition and case." },
            { id: "DE-B1-20", title: "Passive with werden (Vorgangspassiv)", skills: ["Lesen", "Hören"], canDo: "I can understand and describe processes in the passive." },
            { id: "DE-AUDIT-3", audit: true },
            { id: "DE-B1-21", title: "Adjective endings and relative clauses", skills: ["Lesen", "Schreiben"], canDo: "I can describe things precisely in longer noun phrases." },
            { id: "DE-B1-22", title: "Three texts: a friend (~80 words), a forum opinion post (~80 words), a formal apology or refusal (~40 words)", skills: ["Schreiben"], canDo: "I can write informal, opinion and formal texts that cover every content point." },
            { id: "DE-B1-23", title: "Planning something together (gemeinsam etwas planen)", skills: ["Sprechen", "Hören"], canDo: "I can make suggestions, react to my partner's and agree on a plan." },
            { id: "DE-B1-24", title: "Presenting a topic from slides (3–4 min): my experience → my home country → pros and cons → conclusion, then questions", skills: ["Sprechen"], canDo: "I can present a topic in a clear structure and answer questions on it." },
            { id: "DE-EXAM-B1", exam: { title: "Goethe B1 Mock Exam", ...DE_MODULAR, certifies: "B1" } },
          ],
        },
        {
          title: "Goethe B2",
          items: [
            { id: "DE-B2-25", title: "Word formation: prefixes, suffixes, compounds (-ung, -heit, -schaft ↔ -ing, -hood, -ship)", skills: ["Lesen"], canDo: "I can understand new words by taking them apart." },
            { id: "DE-B2-26", title: "Subjective modal verbs: er soll reich sein, sie muss krank sein", skills: ["Lesen", "Hören"], canDo: "I can understand and express rumour, assumption and certainty." },
            { id: "DE-B2-27", title: "Extended participle attributes with Partizip I and II", skills: ["Lesen", "Schreiben"], canDo: "I can read and build long attributes as German news and reports use them." },
            { id: "DE-B2-28", title: "Two-part connectors: sowohl … als auch, je … desto, zwar … aber, weder … noch", skills: ["Schreiben", "Sprechen"], canDo: "I can link ideas with paired connectors in speech and writing." },
            { id: "DE-AUDIT-4", audit: true },
            { id: "DE-B2-29", title: "An argued forum post (150+ words): position, reasons, examples, alternatives", skills: ["Schreiben"], canDo: "I can argue a clear position in writing with reasons and examples." },
            { id: "DE-B2-30", title: "A formal message or complaint (100+ words); Sie / du and Amtsdeutsch", skills: ["Schreiben"], canDo: "I can write a formal complaint or request in the right register." },
            { id: "DE-B2-31", title: "A short talk (4 minutes, one of two topics)", skills: ["Sprechen"], canDo: "I can give a structured four-minute talk on a topic I chose." },
            { id: "DE-B2-32", title: "Debating a claim with a partner (5 minutes): persuade, counter, reach a compromise", skills: ["Sprechen", "Hören"], canDo: "I can argue, respond to counter-arguments and reach a compromise." },
            { id: "DE-EXAM-B2", exam: { title: "Goethe B2 Mock Exam", ...DE_MODULAR, certifies: "B2" } },
          ],
        },
        {
          title: "Goethe C1 / TestDaF",
          items: [
            { id: "DE-C1-33", title: "Nominalstil vs Verbalstil", skills: ["Schreiben", "Lesen"], canDo: "I can switch between nominal and verbal style as the text needs." },
            { id: "DE-C1-34", title: "Funktionsverbgefüge: zur Verfügung stellen, in Frage kommen, Kritik üben", skills: ["Schreiben"], canDo: "I can use the fixed verb-noun phrases of formal German." },
            { id: "DE-C1-35", title: "Konjunktiv I: reported speech in the news and in papers", skills: ["Lesen", "Hören"], canDo: "I can report other people's statements neutrally." },
            { id: "DE-C1-36", title: "Academic connectors and hedging; Latin and French loans, doublets (Pfalz / palace, Pforte / port)", skills: ["Lesen", "Schreiben"], canDo: "I can follow and write academic argument with its connectors and loanwords." },
            { id: "DE-AUDIT-5", audit: true },
            { id: "DE-C1-37", title: "Describing graphs and charts (TestDaF / C1)", skills: ["Schreiben", "Sprechen"], canDo: "I can describe and interpret the data in a chart." },
            { id: "DE-C1-38", title: "An argued essay (250+ words) on a scientific or social topic", skills: ["Schreiben"], canDo: "I can write a well-structured argued text on an abstract topic." },
            { id: "DE-C1-39", title: "University lectures and interviews: note-taking", skills: ["Hören"], canDo: "I can follow a lecture and take notes I can use." },
            { id: "DE-C1-40", title: "An academic talk (5–7 minutes) and the discussion after it", skills: ["Sprechen", "Hören"], canDo: "I can present an academic topic and defend it in discussion." },
            { id: "DE-EXAM-C1", exam: { title: "Goethe C1 / TestDaF Mock Exam", ...DE_MODULAR, certifies: "C1" } },
          ],
        },
      ],
    },
  ],
};
