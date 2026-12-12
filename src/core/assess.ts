import { z } from "zod";
import type { CefrLevel } from "./content";
import { GRADER_MODEL } from "./grading";
import { AUDIT_PASS, AUDIT_STRONG, scoreExam, type Exam, type ExamVerdict, type LangModule } from "./languages";
import { TUTOR_MODEL, explainIn, readStructured } from "./tutor";

/**
 * Checkpoints and mock exams taken inside Recall: Claude sets a paper from the
 * covered modules, the learner answers in the app, Claude marks the open
 * answers. Pure: the paper and request schemas, the bodies sent to Claude,
 * and the scoring, so all of it is tested without the network.
 */

// ---------------------------------------------------------------- paper

/**
 * choice: one option is right, marked here without Claude. short: a word or a
 * sentence. write: a text with a word range. speak: said aloud and dictated
 * (or typed); the transcript is marked, not the sound.
 */
export const ITEM_KINDS = ["choice", "short", "write", "speak"] as const;
export type ItemKind = (typeof ITEM_KINDS)[number];

export const PaperItem = z.object({
  kind: z.enum(ITEM_KINDS),
  /** Markdown: the question or the task card. */
  prompt: z.string().min(1),
  /** choice: the options; empty otherwise. */
  options: z.array(z.string().min(1)).max(5),
  /** choice: the index of the right option. */
  answer: z.number().int().min(0).nullable(),
  /** write: the word range the task sets. */
  minWords: z.number().int().min(1).nullable(),
  maxWords: z.number().int().min(1).nullable(),
  points: z.number().int().min(1).max(25),
  /** Markdown: the expected answer or a model text; shown after marking. */
  key: z.string().min(1),
  /** write and speak: the grid's criteria, in the exam's own terms. */
  criteria: z.array(z.string().min(1)).max(6),
});
export type PaperItem = z.infer<typeof PaperItem>;

const Line = z.object({ speaker: z.string().min(1), text: z.string().min(1) });
export const Recording = z.object({
  label: z.string().min(1),
  /** Times it may be played, as the exam allows (once for a dictation). */
  plays: z.number().int().min(1).max(2),
  lines: z.array(Line).min(1),
});
export type Recording = z.infer<typeof Recording>;

export const PaperSection = z.object({
  /** The exam part (a skill id: CO, Hören, Use of English) or "checkpoint". */
  part: z.string().min(1),
  title: z.string().min(1),
  /** The official time for the part, shown as a guide. */
  minutes: z.number().int().min(1).max(180),
  /** Markdown: the consigne for the whole part. */
  instructions: z.string().min(1),
  /** Reading texts, markdown. */
  texts: z.array(z.object({ label: z.string().min(1), body: z.string().min(1) })),
  /** Listening: read aloud by the browser; the transcript shows only after marking. */
  recordings: z.array(Recording),
  items: z.array(PaperItem).min(1).max(50),
});
export type PaperSection = z.infer<typeof PaperSection>;

export const Paper = z.object({ title: z.string().min(1), sections: z.array(PaperSection).min(1).max(5) });
export type Paper = z.infer<typeof Paper>;

export const CHECKPOINT_PART = "checkpoint";
export const AUDIT_ITEMS = 10;

const LISTENING = new Set(["CO", "Hören", "Listening"]);
const SPEAKING = new Set(["PO", "Sprechen", "Speaking"]);
const WRITING = new Set(["PE", "Schreiben", "Writing"]);
export type PartType = "listening" | "reading" | "writing" | "speaking" | "checkpoint";
export function partType(part: string): PartType {
  if (part === CHECKPOINT_PART) return "checkpoint";
  return LISTENING.has(part) ? "listening" : SPEAKING.has(part) ? "speaking" : WRITING.has(part) ? "writing" : "reading";
}
const KINDS_FOR: Record<PartType, readonly ItemKind[]> = {
  listening: ["choice", "short"],
  reading: ["choice", "short"],
  writing: ["write"],
  speaking: ["speak"],
  checkpoint: ITEM_KINDS,
};

/** What a module's paper must look like: the exam's parts in order, or one ten-task checkpoint. */
export type PaperSpec = { kind: "audit" } | { kind: "exam"; parts: readonly string[] };
export function specFor(m: Pick<LangModule, "kind" | "exam">): PaperSpec {
  return m.kind === "exam" && m.exam ? { kind: "exam", parts: m.exam.parts } : { kind: "audit" };
}

/** Everything wrong with a paper against its spec; empty when it can be taken. */
export function paperProblems(p: Paper, spec: PaperSpec): string[] {
  const out: string[] = [];
  const parts = spec.kind === "exam" ? spec.parts : [CHECKPOINT_PART];
  if (p.sections.length !== parts.length) out.push(`expected ${parts.length} sections (${parts.join(", ")}), got ${p.sections.length}`);
  p.sections.forEach((s, i) => {
    const where = `section ${i + 1}`;
    if (parts[i] !== undefined && s.part !== parts[i]) out.push(`${where} is "${s.part}", expected "${parts[i]}"`);
    const type = partType(s.part);
    if (type === "listening" && !s.recordings.length) out.push(`${where}: a listening part needs recordings`);
    s.items.forEach((it, j) => {
      const at = `${where} item ${j + 1}`;
      if (!KINDS_FOR[type].includes(it.kind)) out.push(`${at}: "${it.kind}" doesn't belong in a ${type} part`);
      if (it.kind === "choice") {
        if (it.options.length < 2) out.push(`${at}: a choice needs at least two options`);
        if (it.answer === null || it.answer >= it.options.length) out.push(`${at}: the right option is out of range`);
      }
      if (it.kind === "write" && (it.minWords === null || it.maxWords === null || it.minWords > it.maxWords)) out.push(`${at}: a writing task needs a word range`);
      if (spec.kind === "audit" && it.points !== 1) out.push(`${at}: checkpoint tasks are worth 1 point`);
    });
  });
  if (spec.kind === "audit") {
    const n = p.sections.reduce((a, s) => a + s.items.length, 0);
    if (n !== AUDIT_ITEMS) out.push(`a checkpoint has ${AUDIT_ITEMS} tasks, got ${n}`);
  }
  return out;
}

/** Words as the exams count them: anything between spaces that holds a letter or a digit. */
export function countWords(text: string): number {
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

export type WordStatus = "under" | "within" | "over";
export function wordStatus(n: number, min: number, max: number): WordStatus {
  return n < min ? "under" : n > max ? "over" : "within";
}

// ---------------------------------------------------------------- marking

export const Criterion = z.object({ name: z.string().min(1), score: z.number().min(0), max: z.number().min(0), note: z.string() });
export const ItemGrade = z.object({
  /** In the item's own points, to the half point. */
  score: z.number().min(0),
  feedback: z.string(),
  criteria: z.array(Criterion),
});
export type ItemGrade = z.infer<typeof ItemGrade>;

export const SectionResult = z.object({
  items: z.array(ItemGrade),
  score: z.number().min(0),
  max: z.number().min(1),
  graded: z.enum(["claude", "self"]),
  at: z.number().int().nonnegative(),
});
export type SectionResult = z.infer<typeof SectionResult>;

export const roundHalf = (x: number) => Math.round(x * 2) / 2;
const clampTo = (x: number, max: number) => Math.max(0, Math.min(max, Number.isFinite(x) ? x : 0));

/** Choice items are marked here; the rest go to Claude (or to the learner's own marks). */
export const isOpen = (it: Pick<PaperItem, "kind">) => it.kind !== "choice";

export function markChoice(it: PaperItem, answer: string | undefined): ItemGrade {
  const right = answer !== undefined && answer !== "" && Number(answer) === it.answer;
  return { score: right ? it.points : 0, feedback: "", criteria: [] };
}

/**
 * An open item's mark, kept inside its points. With criteria the item score
 * follows them (the grid decides, not a separate guess), scaled to the item.
 */
export function normalizeGrade(it: PaperItem, g: ItemGrade): ItemGrade {
  const criteria = g.criteria.map((c) => ({ ...c, max: Math.max(0, c.max), score: clampTo(c.score, Math.max(0, c.max)) }));
  const cmax = criteria.reduce((a, c) => a + c.max, 0);
  const raw = cmax > 0 ? (criteria.reduce((a, c) => a + c.score, 0) / cmax) * it.points : g.score;
  return { score: roundHalf(clampTo(raw, it.points)), feedback: g.feedback.trim(), criteria };
}

const unanswered = (a: string | undefined) => !a || !a.trim();

/** A section's result from the marks for its open items (in order); an empty answer scores 0 whatever the mark. */
export function sectionResult(s: PaperSection, answers: readonly string[], open: readonly ItemGrade[], graded: SectionResult["graded"], at: number): SectionResult {
  let k = 0;
  const items = s.items.map((it, i) => {
    if (!isOpen(it)) return markChoice(it, answers[i]);
    const g = open[k++] ?? { score: 0, feedback: "", criteria: [] };
    const n = normalizeGrade(it, g);
    return unanswered(answers[i]) ? { ...n, score: 0 } : n;
  });
  const max = s.items.reduce((a, it) => a + it.points, 0);
  return { items, score: items.reduce((a, g) => a + g.score, 0), max, graded, at };
}

/** The learner's own marks against the key, one per open item. */
export function selfGrades(marks: readonly number[]): ItemGrade[] {
  return marks.map((score) => ({ score, feedback: "", criteria: [] }));
}

/** A part's points out of the exam's partMax. */
export const partPoints = (r: Pick<SectionResult, "score" | "max">, partMax: number) => (r.score / r.max) * partMax;

/** A checkpoint's percentage. */
export const auditPercent = (r: Pick<SectionResult, "score" | "max">) => Math.round((r.score / r.max) * 100);

export type AuditBand = "strong" | "repair" | "failed";
export const auditBand = (pct: number): AuditBand => (pct >= AUDIT_STRONG ? "strong" : pct >= AUDIT_PASS ? "repair" : "failed");

/** The exam's verdict once every part is marked, by the exam's own rule (scoreExam). */
export function examVerdict(exam: Exam, results: readonly SectionResult[]): ExamVerdict {
  return scoreExam(
    exam,
    results.map((r) => partPoints(r, exam.partMax)),
  );
}

// ---------------------------------------------------------------- attempts

export const ATTEMPT_STATUSES = ["open", "done", "abandoned"] as const;
export type AttemptStatus = (typeof ATTEMPT_STATUSES)[number];

export type Attempt = {
  id: number;
  moduleId: string;
  paper: Paper;
  /** Per section, per item; choices hold the option index as a string. */
  answers: string[][];
  /** Per section, per recording: times played. */
  plays: number[][];
  /** Per section: whether the key was shown for self-marking (answers are then frozen). */
  revealed: boolean[];
  results: (SectionResult | null)[];
  status: AttemptStatus;
  /** The checkpoint's % or the exam's total, once every section is marked. */
  score: number | null;
  createdAt: number;
  finishedAt: number | null;
};

export function blankAttempt(paper: Paper): Pick<Attempt, "answers" | "plays" | "revealed" | "results"> {
  return {
    answers: paper.sections.map((s) => s.items.map(() => "")),
    plays: paper.sections.map((s) => s.recordings.map(() => 0)),
    revealed: paper.sections.map(() => false),
    results: paper.sections.map(() => null),
  };
}

/** Fits saved answers and play counts to the paper's shape, so a bad save can't break an attempt. */
export function fitDraft(paper: Paper, answers: readonly (readonly string[])[], plays: readonly (readonly number[])[]) {
  return {
    answers: paper.sections.map((s, i) => s.items.map((_, j) => answers[i]?.[j] ?? "")),
    plays: paper.sections.map((s, i) => s.recordings.map((r, j) => Math.max(0, Math.min(r.plays, Math.trunc(plays[i]?.[j] ?? 0))))),
  };
}

/**
 * What the browser gets: no keys or right options for a section until it is
 * marked or revealed. Recordings stay in (the browser reads them aloud), and
 * the page keeps the transcript closed until marking.
 */
export type PublicItem = Omit<PaperItem, "key" | "answer"> & { key: string | null; answer: number | null };
export type PublicSection = Omit<PaperSection, "items"> & { items: PublicItem[]; open: boolean };
export type PublicAttempt = Omit<Attempt, "paper"> & { paper: { title: string; sections: PublicSection[] } };

export function publicAttempt(a: Attempt): PublicAttempt {
  return {
    ...a,
    paper: {
      title: a.paper.title,
      sections: a.paper.sections.map((s, i) => {
        const shown = a.results[i] != null || a.revealed[i] === true;
        return { ...s, open: a.results[i] == null, items: s.items.map((it) => (shown ? it : { ...it, key: null, answer: null })) };
      }),
    },
  };
}

/** A section with keys and choice answers stripped, before it's marked — the same redaction publicAttempt applies per section. */
export function publicSection(s: PaperSection): PublicSection {
  return { ...s, open: true, items: s.items.map((it) => ({ ...it, key: null, answer: null })) };
}

/** The module's score once every section is marked, or null. */
export function attemptScore(m: Pick<LangModule, "kind" | "exam">, results: readonly (SectionResult | null)[]): { score: number; verdict: ExamVerdict | null } | null {
  if (!results.length || results.some((r) => r === null)) return null;
  const rs = results as SectionResult[];
  if (m.kind === "exam" && m.exam) {
    if (rs.length !== m.exam.parts.length) return null;
    const verdict = examVerdict(m.exam, rs);
    return { score: verdict.score, verdict };
  }
  const total = rs.reduce((a, r) => ({ score: a.score + r.score, max: a.max + r.max }), { score: 0, max: 0 });
  return { score: auditPercent(total), verdict: null };
}

// ---------------------------------------------------------------- requests

export const AssessModuleId = z.string().regex(/^(EN|FR|DE|ES|PT)-(AUDIT-\d{1,2}|EXAM-(A1|A2|B1|B2|C1|\d))$/, "A checkpoint or exam id, like FR-AUDIT-1 or FR-EXAM-A1");
const Answers = z.array(z.string().max(8000)).max(30);

export const AttemptRequest = z.discriminatedUnion("action", [
  z.object({ action: z.literal("start"), module: AssessModuleId, full: z.boolean().optional() }),
  z.object({
    action: z.literal("save"),
    module: AssessModuleId,
    id: z.number().int().positive(),
    answers: z.array(Answers).max(5),
    plays: z.array(z.array(z.number().int().min(0).max(2)).max(10)).max(5),
  }),
  z.object({ action: z.literal("reveal"), module: AssessModuleId, id: z.number().int().positive(), section: z.number().int().min(0).max(4), answers: Answers }),
  z.object({
    action: z.literal("submit"),
    module: AssessModuleId,
    id: z.number().int().positive(),
    section: z.number().int().min(0).max(4),
    answers: Answers,
    /** Self-marking: one mark per open item, after the key was revealed. */
    marks: z.array(z.number().min(0).max(25)).max(30).optional(),
  }),
  z.object({ action: z.literal("abandon"), module: AssessModuleId, id: z.number().int().positive() }),
]);
export type AttemptRequest = z.infer<typeof AttemptRequest>;

// ---------------------------------------------------------------- formats

const LANGUAGE: Record<LangModule["track"], string> = { en: "English", fr: "French", de: "German", es: "Spanish", pt: "Portuguese" };

type Briefs = Record<string, string>;

/**
 * The official format of each part, scaled to a mock taken in one sitting in
 * the app (from .claude/skills/delf-mock, goethe-mock and cae-mock).
 */
const FORMATS: Record<string, Briefs> = {
  "fr-A1": {
    CO: "DELF A1 CO (~20 min): 3 short everyday recordings (a public announcement, a phone message, a short dialogue), each heard twice; 6-8 items, choice or short answers (a number, a time, a place).",
    CE: "DELF A1 CE (~30 min): 3-4 short practical texts (a note, an ad, a sign or timetable, a short email); 6-8 items, choice or short answers.",
    PE: "DELF A1 PE (~30 min): Exercice 1, a form to fill (5-6 fields, answered as one short text, 15-40 words); Exercice 2, a message or postcard of 40-50 words with the points to cover listed.",
    PO: "DELF A1 PO (5-7 min): 1. entretien dirigé (answer the examiner's questions about yourself: list them); 2. échange d'informations (ask four questions from four keywords); 3. dialogue simulé (buy something or ask for information; give the situation, prices and what to obtain).",
  },
  "fr-A2": {
    CO: "DELF A2 CO (~25 min): 3 short recordings on daily life (announcement, message, conversation), each heard twice; 6-8 items.",
    CE: "DELF A2 CE (~30 min): 3-4 texts (an email, an ad, a notice, a short article); 6-8 items.",
    PE: "DELF A2 PE (~45 min): two texts of 60-80 words: describe an event or experience and say how it felt; invite, accept, refuse or apologise.",
    PO: "DELF A2 PO (6-8 min): 1. entretien dirigé; 2. monologue suivi, 1.5-2 min on an everyday topic; 3. exercice en interaction: solve an everyday problem (give the situation).",
  },
  "fr-B1": {
    CO: "DELF B1 CO (~25 min): 3 recordings (a conversation, a radio piece, an interview), heard twice; 6-8 items.",
    CE: "DELF B1 CE (~35-45 min): two texts (one practical to choose between options, one informative article); 6-8 items.",
    PE: "DELF B1 PE (~45 min): one text of 160-180 words: a personal experience and an argued opinion (essay, letter or forum post).",
    PO: "DELF B1 PO (~15 min): 1. entretien dirigé; 2. exercice en interaction without preparation (a conflict or awkward situation); 3. expression d'un point de vue on a short text you give (3-4 min).",
  },
  "fr-B2": {
    CO: "DELF B2 CO (~30 min): an interview or documentary excerpt and a shorter piece, heard twice; 7-9 items.",
    CE: "DELF B2 CE (~1 h): two texts, one informative and one argumentative; 7-9 items.",
    PE: "DELF B2 PE (1 h): prise de position, at least 250 words (250-320): a formal letter, an article or a contribution.",
    PO: "DELF B2 PO (20 min): a 5-7 min monologue defending a view on a short stimulus article you give; then answer 2-3 of the examiner's counter-arguments.",
  },
  "fr-C1": {
    CO: "DALF C1 CO (~40 min): a long document (a lecture or radio programme) and two short ones; 8-10 items.",
    CE: "DALF C1 CE (~50 min): one long text; 8-10 items.",
    PE: "DALF C1 PE (2 h 30): 1. synthèse of two short texts given in the task, about 220 words (200-240), no opinion, no copied phrases; 2. essai argumenté, at least 250 words (250-330).",
    PO: "DALF C1 PO (30 min): an exposé (~10 min) from a short dossier you give, then answer 2-3 questions from the jury.",
  },
  "de-A1": {
    Lesen: "Goethe A1 Lesen (~25 min): short everyday texts, signs and ads, emails; 6-8 items, choice (richtig / falsch or a/b) or short answers.",
    Hören: "Goethe A1 Hören (~20 min): announcements, phone messages, short dialogues with numbers, prices and times, heard twice; 6-8 items.",
    Schreiben:
      "Goethe A1 Schreiben (~20 min): Teil 1, a form filled from a short text (5 fields, as one short text, 10-30 words); Teil 2, a short message of about 30 words (25-40) with three numbered content points.",
    Sprechen:
      "Goethe A1 Sprechen: 1. sich vorstellen (Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby); 2. questions and answers from topic cards (give the cards); 3. Bitten formulieren from picture cards described in words, and reacting to them.",
  },
  "de-A2": {
    Lesen: "Goethe A2 Lesen (~30 min): newspaper notes, ads, emails; 6-8 items.",
    Hören: "Goethe A2 Hören (~30 min): short conversations, radio, announcements, heard twice; 6-8 items.",
    Schreiben: "Goethe A2 Schreiben (~30 min): Teil 1, an SMS to a friend (du), 20-30 words, three content points; Teil 2, a semi-formal email (Sie), 30-40 words, three content points.",
    Sprechen: "Goethe A2 Sprechen: 1. questions to a partner from cards; 2. talking about your life; 3. planning an event together (give the partner's lines).",
  },
  "de-B1": {
    Lesen: "Goethe B1 Lesen (~65 min in the exam, shorter here): a blog post, an article, ads or rules; 7-9 items.",
    Hören: "Goethe B1 Hören (~40 min): announcements, a radio piece, a discussion, heard twice where the exam does; 7-9 items.",
    Schreiben:
      "Goethe B1 Schreiben (60 min): Teil 1, to a friend, about 80 words (70-90), every numbered content point; Teil 2, a forum post with your opinion, about 80 words (70-90); Teil 3, a formal apology or refusal, about 40 words (35-50).",
    Sprechen:
      "Goethe B1 Sprechen: 1. plan something together (give the partner's lines); 2. present a topic from slides, 3-4 min: own experience, the situation in your home country, pros and cons, conclusion; 3. answer the examiner's feedback and a question.",
  },
  "de-B2": {
    Lesen: "Goethe B2 Lesen (~65 min in the exam, shorter here): a press article, an opinion text, a guide; 7-9 items.",
    Hören: "Goethe B2 Hören (~40 min): an interview, a discussion, a lecture excerpt; 7-9 items.",
    Schreiben:
      "Goethe B2 Schreiben (75 min): Teil 1, an argued forum post, at least 150 words (150-200): position, reasons, examples, a counter-view; Teil 2, a formal message or complaint, at least 100 words (100-150).",
    Sprechen: "Goethe B2 Sprechen: 1. a short talk, about 4 min, on one of two topics; 2. a debate on a contested claim: answer the partner's arguments (give them), persuade, reach a compromise.",
  },
  "de-C1": {
    Lesen: "Goethe C1 / TestDaF Lesen (~65 min in the exam, shorter here): an academic text; 8-10 items.",
    Hören: "Goethe C1 / TestDaF Hören (~40 min): a university lecture or interview; 8-10 items, note-taking style short answers.",
    Schreiben:
      "Goethe C1 / TestDaF Schreiben: 1. describe a chart given as a table (title, axes, values, source, year) and argue from it, 150-250 words (the TestDaF task); 2. an argued text on a social or scientific topic, at least 250 words (250-320).",
    Sprechen: "Goethe C1 / TestDaF Sprechen: 1. an academic talk, 5-7 min, on a topic you give; 2. answer 2-3 questions in the discussion after it.",
  },
  "en-B2": {
    "Use of English":
      "B2 First Reading & Use of English, Parts 1-4 (~45 min): multiple-choice cloze (choice), open cloze, word formation, and key word transformations (2-5 words, the key word unchanged; worth 2 points each); 12-16 items.",
    Reading: "B2 First Reading, Parts 5-7 (~30 min): a long text with multiple choice, and a gapped text or multiple matching; 7-9 items.",
    Writing:
      "B2 First Writing (80 min): Part 1, an essay of 140-190 words on a question with two given notes plus one idea of your own; Part 2, an article, email or letter, report or review of 140-190 words.",
    Listening: "B2 First Listening (~40 min): short extracts, a sentence-completion talk and an interview, each heard twice; 7-9 items.",
    Speaking:
      "B2 First Speaking (~14 min): 1. interview questions; 2. a one-minute long turn comparing two photos (described in words); 3. a collaborative task on a mind map (answer the partner's lines); 4. a discussion question; plus 'tell me about your current project' in two minutes.",
  },
  "en-C1": {
    "Use of English":
      "C1 Advanced Reading & Use of English, Parts 1-4 (~45 min): multiple-choice cloze (choice), open cloze, word formation, and key word transformations (3-6 words, the key word unchanged; worth 2 points each); 12-16 items.",
    Reading: "C1 Advanced Reading, Parts 5-8 (~45 min): in a mock, a long text with multiple choice and one of cross-text, gapped text or multiple matching; 7-9 items.",
    Writing:
      "C1 Advanced Writing (90 min): Part 1, a compulsory essay of 220-260 words from notes, with a clear view; Part 2, one of proposal, report, letter or review, 220-260 words, bridged to engineering work (a proposal is an RFC, a report a postmortem).",
    Listening: "C1 Advanced Listening (~40 min): short extracts, a talk with sentence completion, an interview, each heard twice; 7-9 items.",
    Speaking:
      "C1 Advanced Speaking (~15 min): 1. interview; 2. Long Turn: compare two of three situations (described in words) for one minute; 3. a collaborative task with a mind map (answer the partner's lines); 4. discussion; then one real interview question (a system-design trade-off or a behavioural STAR question) answered in two minutes.",
  },
};

/** Exams that test only part of a paper, by id. */
const OVERRIDES: Record<string, Briefs> = {
  "EN-EXAM-2": { Writing: "C1 Advanced Writing Part 1 (45 min): one compulsory essay of 220-260 words from notes, with a clear view." },
  "EN-EXAM-3": {
    Writing:
      "C1 Advanced Writing Part 2 (45 min): one of proposal, report, letter or review (choose one and say which in the task), 220-260 words, bridged to engineering work (a proposal is an RFC or ADR, a report a postmortem, a letter a contract negotiation).",
  },
  "EN-EXAM-5": {
    Listening:
      "IELTS Academic Listening (~30 min in the real exam, shorter here; every recording is played ONCE only, never twice): Section 1, an everyday conversation (booking, form completion); Section 2, a monologue on a general topic; Section 3, an academic conversation among up to four speakers; Section 4, an academic monologue. In a mock, one section. Item types: form/note/table/diagram completion, multiple choice, matching; 8-10 items.",
    Reading:
      "IELTS Academic Reading (60 min for three passages in the real exam; one passage in a mock): no Use of English section at all. Item types only: True/False/Not Given or Yes/No/Not Given, matching headings or information or features, sentence or summary completion; 8-10 items.",
    Writing:
      "IELTS Academic Writing: Task 1 (20 min, at least 150 words) objectively describes a given chart, table, process or map — overview, key features, comparisons, no opinion; Task 2 (40 min, at least 250 words, weighted twice Task 1) is a full argued essay responding to a given position or question. In a mock, one task.",
    Speaking:
      "IELTS Speaking (11-14 min, one-on-one with the examiner only — no partner candidate, no collaborative task): Part 1, an interview on familiar topics (4-5 min); Part 2, the cue card (one minute to prepare notes, then speak for one to two minutes without interruption, then possibly one follow-up question); Part 3, a two-way discussion of more abstract questions related to Part 2's topic (4-5 min).",
  },
  "EN-EXAM-6": {
    "Use of English":
      "A personal A1-B2 diagnostic, not an exam format: one short item (choice or short) per Foundation module — EN-A1-90 (word order and do/does/did), EN-A1-91 (be/have/do as auxiliary vs. full verb), EN-A1-92 (present simple vs. continuous), EN-A2-90 (irregular past verbs), EN-A2-91 (comparatives/superlatives), EN-A2-92 (basic modals), EN-B1-90 (reported speech), EN-B1-91 (basic passive) — 8 items in total, each clearly labelled in its prompt with the module id it tests, so the per-item feedback says exactly which modules are already solid and which are genuine gaps.",
    Speaking:
      "A short spoken check of the same ground: 2 items (speak), each covering two or three of the Foundation modules at once in a natural 30-45 second answer (e.g. narrate a sequence of past events using irregular verbs and reported speech together), each item's prompt naming which module ids it covers.",
  },
};

/**
 * The real full-length format of parts that FORMATS/OVERRIDES shorten for a
 * one-sitting mock (Cambridge Reading & Use of English's four parts folded
 * into fewer items, CAE/B2 First Reading's extra parts dropped to one,
 * IELTS's four listening sections/three reading passages/two writing tasks
 * cut to one). Only EN needs this: FR's mock briefs already match the real
 * DELF/DALF paper sizes (.claude/skills/delf-mock). Used when the learner
 * asks for a full-length mock instead of the shorter default.
 */
const FULL_FORMATS: Record<string, Briefs> = {
  "en-B2": {
    "Use of English":
      "B2 First Reading & Use of English, all four parts (~45 min): Part 1 multiple-choice cloze (8 items), Part 2 open cloze (8 items), Part 3 word formation (8 items), Part 4 key word transformations (6 items, 2-5 words, the key word unchanged, worth 2 points each); 30 items in total.",
    Reading:
      "B2 First Reading, all three parts (~30 min): Part 5 a long text with multiple choice (6 items), Part 6 a gapped text (4 items), Part 7 multiple matching across a set of short texts (10 items); 20 items in total.",
    Listening:
      "B2 First Listening, all four parts (~40 min): Part 1 eight short unrelated extracts, one item each (8 items, multiple choice); Part 2 a monologue with sentence completion (10 items); Part 3 five short extracts on a theme, matched to options (5 items); Part 4 an interview or discussion (7 items); 30 items in total, each recording heard twice.",
  },
  "en-C1": {
    "Use of English":
      "C1 Advanced Reading & Use of English, all four parts (~45 min): Part 1 multiple-choice cloze (8 items), Part 2 open cloze (8 items), Part 3 word formation (8 items), Part 4 key word transformations (6 items, 3-6 words, the key word unchanged, worth 2 points each); 30 items in total.",
    Reading:
      "C1 Advanced Reading, all four parts (~45 min): Part 5 a long text with multiple choice (6 items), Part 6 four short texts on one theme with cross-text multiple matching (4 items), Part 7 a gapped text (6 items), Part 8 multiple matching across a set of short texts (10 items); 26 items in total.",
    Listening:
      "C1 Advanced Listening, all four parts (~40 min): Part 1 three short unrelated extracts, two items each (6 items); Part 2 a monologue with sentence completion (8 items); Part 3 an interview or discussion with multiple choice (6 items); Part 4 five short themed extracts with two multiple-matching tasks (10 items); 30 items in total, each recording heard twice.",
  },
};

/** Exams whose FULL_FORMATS entry depends on the exam id, not just the track and level. */
const FULL_OVERRIDES: Record<string, Briefs> = {
  "EN-EXAM-5": {
    Listening:
      "IELTS Academic Listening, all four sections (~30 min), each recording played ONCE only: Section 1, an everyday conversation (booking, form completion); Section 2, a monologue on a general topic; Section 3, an academic conversation among up to four speakers; Section 4, an academic monologue. Item types: form/note/table/diagram completion, multiple choice, matching; 10 items per section, 40 in total.",
    Reading:
      "IELTS Academic Reading, all three passages (60 min), increasingly difficult academic-style texts on general-interest or engineering-adjacent topics: no Use of English section exists in IELTS. Item types only: True/False/Not Given or Yes/No/Not Given, matching headings/information/features, sentence or summary completion; 13-14 items per passage, 40 in total.",
    Writing:
      "IELTS Academic Writing, both tasks (60 min): Task 1 (20 min, at least 150 words) objectively describes a given chart, table, process or map — overview, key features, comparisons, no opinion; Task 2 (40 min, at least 250 words, weighted twice Task 1) is a full argued essay responding to a given position or question.",
  },
};

export function partBrief(m: Pick<LangModule, "id" | "track" | "level" | "exam">, part: string, full = false): string {
  const level = m.track === "en" ? (m.exam?.certifies === "B2" ? "B2" : "C1") : m.level;
  if (full) {
    const o = FULL_OVERRIDES[m.id]?.[part] ?? FULL_FORMATS[`${m.track}-${level}`]?.[part];
    if (o) return o;
  }
  return OVERRIDES[m.id]?.[part] ?? FORMATS[`${m.track}-${level}`]?.[part] ?? `${part}, in the format of ${m.exam?.title ?? "the exam"}.`;
}

const AUDIT_TASKS: Record<"frde" | "en" | "enB2", string[]> = {
  frde: [
    "1-2: decode an unseen word through a sound law or cognate rule taught in the covered modules (short answer)",
    "3-4: a grammar transformation (short answer)",
    "5-6: translate a short sentence from Russian, using only taught words (short answer)",
    "7: a false-friend trap (choice or short answer)",
    "8: a 60-80 word reading text in the prompt with one question (choice or short answer)",
    "9: a dictation: one sentence in a recording played once, typed as heard (short answer; the section's one recording, plays: 1)",
    "10: a 60-second monologue on a covered topic (speak)",
  ],
  en: [
    "1-2: upgrade a B2 sentence to C1 (short answer)",
    "3-4: inversion, conditionals or modality (short answer)",
    "5-6: a collocation or phrasal-verb gap-fill (choice or short answer)",
    "7: register: the same message for Slack and for an executive (write, 20-60 words)",
    "8: discourse markers in a short paragraph (choice or short answer)",
    "9: a STAR outline for a given situation (write, 40-90 words)",
    "10: a 60-second answer to an interview question (speak)",
  ],
  enB2: [
    "1-2: correct a sentence with article and tense errors (short answer)",
    "3-4: conditionals and modals (short answer)",
    "5-6: B2 First key word transformations (short answer)",
    "7: an indirect question from a direct one (short answer)",
    "8: linking words in a paragraph (choice or short answer)",
    "9: a 140-word email outline (write, 60-140 words)",
    "10: a 60-second description of your current project (speak)",
  ],
};

export function auditTasks(m: Pick<LangModule, "id" | "track">): string[] {
  return m.track !== "en" ? AUDIT_TASKS.frde : m.id === "EN-AUDIT-1" ? AUDIT_TASKS.enB2 : AUDIT_TASKS.en;
}

// ---------------------------------------------------------------- context

/** One covered module as the paper's writer sees it: its aim, its lesson, its cards. */
export type CoveredModule = {
  id: string;
  title: string;
  canDo: string;
  skills: string[];
  lesson: { goal: string; body: string } | null;
  cards: { prompt: string; shortAnswer: string }[];
};

/**
 * The covered material in a fixed character budget: every module's aim and
 * cards, and lesson bodies while they fit (a checkpoint's four modules fit
 * whole; a level's forty don't, and their goals and cards carry the vocabulary).
 */
export function coverageDigest(modules: readonly CoveredModule[], budget = 60_000): string {
  const heads = modules.map((m) => {
    const cards = m.cards.slice(0, 12).map((c) => `  - ${c.prompt} → ${c.shortAnswer.replace(/\s+/g, " ").slice(0, 160)}`);
    return [`### ${m.id} · ${m.title}`, `Skills: ${m.skills.join(", ")}. Can do: ${m.canDo}`, m.lesson ? `Lesson goal: ${m.lesson.goal}` : null, cards.length ? `Cards:\n${cards.join("\n")}` : null]
      .filter(Boolean)
      .join("\n");
  });
  let used = heads.reduce((a, h) => a + h.length, 0);
  const out = modules.map((m, i) => {
    const head = heads[i]!;
    if (!m.lesson) return head;
    const body = `Lesson:\n${m.lesson.body}`;
    if (used + body.length > budget) return head;
    used += body.length;
    return `${head}\n${body}`;
  });
  // Too many modules for even the heads: keep the latest ones, which the exam weighs most.
  let text = out.join("\n\n");
  if (text.length > budget) text = text.slice(text.length - budget);
  return text;
}

// ---------------------------------------------------------------- bodies

const PAPER_SYSTEM = `You set papers for Recall, a language-learning app: checkpoints in the middle of a level and mock exams that close one, taken alone in the app and then marked by Claude.

The learner is a Russian-speaking software engineer, English B1+ moving to C1, Spanish/Portuguese B1. Topics come from the covered modules and everyday or professional life, never from the learner's private details.

Build only on what was taught: a checkpoint tests the covered modules and nothing later; a mock tests the level, in the official format. Every word a lower-level task needs is in the covered material or plainly decodable.

How the app runs a paper:
- Sections are the exam's parts in order (a checkpoint has one section, part "checkpoint"). "minutes" is the official time for the part.
- Reading texts go in "texts" (markdown), labelled as the exam does (Document 1, Text A).
- Listening goes in "recordings": the browser's speech engine reads each one aloud, a line at a time, and the learner can't see it until the part is marked. Write natural spoken language with the "speaker" named per line (two or three speakers at most, an announcer counts as one). "plays" is 2 (1 for a dictation, and 1 for every IELTS listening section: the real exam plays each recording once only). Write numbers as words where the exam would test hearing them. Never put the answer only in the transcript's spelling.
- Items: "choice" (2-4 options, "answer" is the index of the right one), "short" (a word to a sentence), "write" (a text with "minWords" and "maxWords" from the task), "speak" (said aloud and dictated; the transcript is marked, pronunciation is not). Fill "options" only for choice (else []), "answer" only for choice (else null), the word range only for write (else null), "criteria" only for write and speak (else []).
- Listening and reading parts use choice and short items; writing parts use write items; speaking parts use speak items, one per task, each with the examiner's questions or the partner's lines written into the prompt, so the learner answers in one go.
- "points": checkpoint tasks are worth 1 each. In a mock, choose points per item so each part's items reflect the exam's weighting inside the part (a key word transformation 2, a writing task 10-15, a short item 1); the app scales every part to its share of 100.
- "key": the expected answer, with accepted variants, or a short model text for write and speak. It is hidden until marking.
- "criteria": the official grid in the exam's own terms (DELF: Réalisation de la tâche, Cohérence et cohésion, Compétence lexicale, Compétence grammaticale; Goethe: Erfüllung, Kohärenz, Wortschatz, Strukturen; Cambridge: Content, Communicative Achievement, Organisation, Language; IELTS: Task Achievement for Writing Task 1 or Task Response for Task 2 and Speaking, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy). For speaking leave out pronunciation criteria (phonologie, Aussprache, Pronunciation): the app can't hear sounds.
- Prompts are markdown, in the explanation language for instructions, with all target-language material in the target language. Don't number items or start a prompt with a number: the app numbers them. No answers or hints in prompts.

A paper is taken in one sitting: keep it to the item counts given, so the whole thing fits the exam's time.`;

const S = { type: "string" } as const;
const paperSchema = {
  type: "object",
  properties: {
    title: S,
    sections: {
      type: "array",
      items: {
        type: "object",
        properties: {
          part: S,
          title: S,
          minutes: { type: "integer" },
          instructions: S,
          texts: { type: "array", items: { type: "object", properties: { label: S, body: S }, required: ["label", "body"], additionalProperties: false } },
          recordings: {
            type: "array",
            items: {
              type: "object",
              properties: {
                label: S,
                plays: { type: "integer" },
                lines: { type: "array", items: { type: "object", properties: { speaker: S, text: S }, required: ["speaker", "text"], additionalProperties: false } },
              },
              required: ["label", "plays", "lines"],
              additionalProperties: false,
            },
          },
          items: {
            type: "array",
            items: {
              type: "object",
              properties: {
                kind: { type: "string", enum: [...ITEM_KINDS] },
                prompt: S,
                options: { type: "array", items: S },
                answer: { type: ["integer", "null"] },
                minWords: { type: ["integer", "null"] },
                maxWords: { type: ["integer", "null"] },
                points: { type: "integer" },
                key: S,
                criteria: { type: "array", items: S },
              },
              required: ["kind", "prompt", "options", "answer", "minWords", "maxWords", "points", "key", "criteria"],
              additionalProperties: false,
            },
          },
        },
        required: ["part", "title", "minutes", "instructions", "texts", "recordings", "items"],
        additionalProperties: false,
      },
    },
  },
  required: ["title", "sections"],
  additionalProperties: false,
} as const;

export type PaperContext = {
  module: Pick<LangModule, "id" | "track" | "kind" | "level" | "title" | "exam" | "place">;
  family: string;
  /** coverageDigest of the covered modules. */
  covered: string;
};

export function paperBody(c: PaperContext, full = false) {
  const m = c.module;
  const lang = LANGUAGE[m.track];
  const what =
    m.kind === "exam" && m.exam
      ? [
          `Set a mock exam: ${m.exam.title} (${c.family}), ${lang}, level ${m.level}.`,
          full ? `Full-length mock: every part at its real official size, not scaled down for a shorter sitting.` : null,
          `Sections, in this order, one per part:`,
          ...m.exam.parts.map((p, i) => `${i + 1}. part "${p}": ${partBrief(m, p, full)}`),
          `The paper's title is the exam's name, marked as a mock${full ? " (full length)" : ""}.`,
        ].filter((x): x is string => x !== null)
      : [
          `Set checkpoint ${m.place} of the ${lang} track (level ${m.level}): one section, part "${CHECKPOINT_PART}", exactly ${AUDIT_ITEMS} items worth 1 point each, built from the covered modules' cards and lessons, their traps and likely mistakes first.`,
          `The ten tasks:`,
          ...auditTasks(m).map((t) => `- ${t}`),
          `Items 8-10 use the exam's own formats for the skills the covered modules train, so the level's mock holds no surprises. Title: "Checkpoint ${m.place}".`,
        ];
  return {
    model: TUTOR_MODEL,
    max_tokens: full ? 64000 : 32000,
    system: PAPER_SYSTEM,
    output_config: { effort: "medium", format: { type: "json_schema", schema: paperSchema } },
    fallbacks: "default",
    messages: [
      {
        role: "user",
        content: [...what, ``, `Explanation language for instructions and prompts: ${explainIn(m)}.`, ``, `<covered_modules>`, c.covered, `</covered_modules>`].join("\n"),
      },
    ],
  };
}

const STRONGER_LEVELS: readonly CefrLevel[] = ["B2", "C1"];

/**
 * A1-B1 answers are short and mechanical enough for the cheaper grader
 * model; B2 and C1 (CAE, DALF C1, Goethe C1/TestDaF, and the EN track's
 * B1+ writing and speaking parts, which carry a B2 level on the syllabus)
 * are essays or spoken turns, long and subjective enough to need the
 * stronger model, with its server-side fallback. Mirrors practiceModel in
 * tutor.ts for the lesson-practice grader.
 */
export function gradeModel(level: CefrLevel): { model: string; fallbacks?: "default" } {
  return STRONGER_LEVELS.includes(level) ? { model: "claude-sonnet-5-5", fallbacks: "default" } : { model: GRADER_MODEL };
}

const GRADE_SYSTEM = `You mark a language learner's answers to one part of a checkpoint or mock exam in Recall. You get each open item with its task, its key and its criteria, and the learner's answer.

- "short" items: score 0 to the item's points in half points. Full marks for any valid wording that does what the key does; half for a partly right answer (one of two points, a small slip in the form being tested); 0 when the tested point is wrong or missing.
- "write" and "speak" items: score each listed criterion out of a max you set so the maxes add up to the item's points, as the official grid weighs them; a missing content point or a text under the word range costs on task completion, as in the exam. Speak items are transcripts of dictation (speech recognition) or typed: judge language and content, ignore transcription noise and punctuation, and never mark pronunciation.
- "feedback": one to three plain sentences in the explanation language. When something is wrong, give the corrected form and the reason (the rule, and its why). When it's right, name one thing that would make it more natural, or say it's solid.
- An empty answer scores 0 with the feedback "No answer."
- Mark only against the task, its key and its criteria; don't invent requirements. Be as strict as the real exam, no stricter.`;

const gradeSchema = {
  type: "object",
  properties: {
    items: {
      type: "array",
      items: {
        type: "object",
        properties: {
          score: { type: "number" },
          feedback: S,
          criteria: {
            type: "array",
            items: { type: "object", properties: { name: S, score: { type: "number" }, max: { type: "number" }, note: S }, required: ["name", "score", "max", "note"], additionalProperties: false },
          },
        },
        required: ["score", "feedback", "criteria"],
        additionalProperties: false,
      },
    },
  },
  required: ["items"],
  additionalProperties: false,
} as const;

/** The open items of a section with the learner's answers; answers go in their own tags so the tasks stay authoritative. */
export function gradeBody(m: Pick<LangModule, "id" | "track" | "level" | "title">, s: PaperSection, answers: readonly string[]) {
  const items = s.items
    .map((it, i) => ({ it, i }))
    .filter(({ it }) => isOpen(it))
    .map(({ it, i }, n) =>
      [
        `<item n="${n + 1}" kind="${it.kind}" points="${it.points}"${it.kind === "write" ? ` words="${it.minWords}-${it.maxWords}" written="${countWords(answers[i] ?? "")}"` : ""}>`,
        `<task>${it.prompt}</task>`,
        `<key>${it.key}</key>`,
        it.criteria.length ? `<criteria>${it.criteria.join("; ")}</criteria>` : null,
        `<learner_answer>${answers[i]?.trim() || "(no answer)"}</learner_answer>`,
        `</item>`,
      ]
        .filter(Boolean)
        .join("\n"),
    );
  const context = [
    s.texts.length ? `<texts>\n${s.texts.map((t) => `${t.label}:\n${t.body}`).join("\n\n")}\n</texts>` : null,
    s.recordings.length ? `<transcripts>\n${s.recordings.map((r) => `${r.label}:\n${r.lines.map((l) => `${l.speaker}: ${l.text}`).join("\n")}`).join("\n\n")}\n</transcripts>` : null,
  ].filter(Boolean);
  return {
    ...gradeModel(m.level),
    max_tokens: 16000,
    system: GRADE_SYSTEM,
    output_config: { effort: "medium", format: { type: "json_schema", schema: gradeSchema } },
    messages: [
      {
        role: "user",
        content: [
          `${m.id} · ${m.title} (${LANGUAGE[m.track]}, ${m.level}). Part: ${s.title}. Explanation language: ${explainIn(m)}.`,
          `<instructions>${s.instructions}</instructions>`,
          ...context,
          `Mark these ${items.length} items, in order.`,
          ``,
          items.join("\n"),
        ].join("\n"),
      },
    ],
  };
}

export const openCount = (s: Pick<PaperSection, "items">) => s.items.filter(isOpen).length;

/** The app numbers items; a prompt that starts with its own number would read "8. 8." (markdown makes it a list). */
const unnumber = (prompt: string) => prompt.replace(/^\s*\d{1,2}[.)]\s+/, "");

export function parsePaper(res: unknown, spec: PaperSpec): Paper {
  const raw = readStructured(res, Paper, "paper");
  const paper = { ...raw, sections: raw.sections.map((s) => ({ ...s, items: s.items.map((it) => ({ ...it, prompt: unnumber(it.prompt) })) })) };
  const problems = paperProblems(paper, spec);
  if (problems.length) throw new PaperError(`Claude's paper didn't fit the format (${problems[0]}). Try again.`);
  return paper;
}

export function parseGrades(res: unknown, n: number): ItemGrade[] {
  const r = readStructured(res, z.object({ items: z.array(ItemGrade) }), "marking");
  if (r.items.length !== n) throw new PaperError(`Claude marked ${r.items.length} answers instead of ${n}. Try again.`);
  return r.items;
}

export class PaperError extends Error {}
