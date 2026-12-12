import { z } from "zod";
import { CARD_TYPES, type CefrLevel } from "./content";
import { GRADER_MODEL } from "./grading";
import type { LangModule, LangTrack } from "./languages";

/**
 * The in-app tutor: Claude writes a module's lesson once (stored in the
 * database), then grades the learner's practice answers. Pure: the request
 * bodies and the parsing of the answers, so both are tested without the network.
 */

export const TUTOR_MODEL = "claude-opus-5-5";

export const TASK_KINDS = ["recognize", "transform", "produce", "translate", "speak"] as const;
export type TaskKind = (typeof TASK_KINDS)[number];

export const LessonTask = z.object({
  kind: z.enum(TASK_KINDS),
  prompt: z.string().min(1),
  /** A model answer, shown after the attempt. */
  reference: z.string().min(1),
  /** What a correct answer must get right; the grader checks these. */
  points: z.array(z.string().min(1)).min(1).max(6),
});
export type LessonTask = z.infer<typeof LessonTask>;

export const LessonCard = z.object({
  cardType: z.enum(CARD_TYPES),
  prompt: z.string().min(1),
  shortAnswer: z.string().min(1),
  answer: z.string().min(1),
  // Optional in a pre-written lesson's file; Claude always sends them (null when empty).
  say: z.string().min(1).nullable().default(null),
  phoneticsHint: z.string().min(1).nullable().default(null),
});
export type LessonCard = z.infer<typeof LessonCard>;

export const Lesson = z.object({
  /** One or two sentences: what the learner can do after this module. */
  goal: z.string().min(1),
  /** Markdown: why it works this way, the core table, the examples. */
  body: z.string().min(50),
  /** Markdown: false friends and sound traps (FR/DE), Russian-speaker traps (EN). */
  traps: z.string().min(20),
  tasks: z.array(LessonTask).length(5),
  cards: z.array(LessonCard).min(4).max(10),
});
export type Lesson = z.infer<typeof Lesson>;

/** A stored lesson: what Claude wrote plus when and with which model. */
export type StoredLesson = { moduleId: string; lesson: Lesson; model: string; createdAt: number };

/** A YouTube video shown with a lesson; the first one not skipped is played. */
export const LessonVideo = z.object({
  id: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
  title: z.string().min(1),
  channel: z.string().min(1),
  /** Second to start at, when the topic begins partway in. */
  start: z.number().int().nonnegative().optional(),
});
export type LessonVideo = z.infer<typeof LessonVideo>;

/** A lesson pre-written in scripts/data/languages/lessons, reviewed in a PR. */
export const RepoLesson = Lesson.extend({
  moduleId: z.string().regex(/^(EN|FR|DE|ES|PT)-(A1|A2|B1|B2|C1)-\d{2,3}$/),
  videos: z.array(LessonVideo).max(3).default([]),
});

/** The video to play: the first candidate the learner hasn't marked as unfit, or none left. */
export function pickVideo(videos: readonly LessonVideo[], skipped: readonly string[]): LessonVideo | null {
  return videos.find((v) => !skipped.includes(v.id)) ?? null;
}

export const VideoRequest = z.union([
  z.object({ module: z.string().min(1).max(20), skip: LessonVideo.shape.id }),
  z.object({ module: z.string().min(1).max(20), reset: z.literal(true) }),
]);

/** Where the lesson a learner sees comes from: the course files, or written by Claude on request. */
export type LessonSource = "course" | "claude";

export const Verdict = z.object({ correct: z.boolean(), feedback: z.string() });
export type Verdict = z.infer<typeof Verdict>;

export const LessonRequest = z.object({ module: z.string().regex(/^(EN|FR|DE|ES|PT)-(A1|A2|B1|B2|C1)-\d{2}$/) });
export const PracticeRequest = LessonRequest.extend({
  answers: z.array(z.string().max(4000)).length(5),
  /** Self-check: the learner's own marks against the references, when Claude isn't connected. */
  marks: z.array(z.boolean()).length(5).optional(),
});
export type PracticeRequest = z.infer<typeof PracticeRequest>;

export type PracticeResult = { answers: string[]; results: Verdict[]; score: number; graded: "claude" | "self"; at: number };

// ---------------------------------------------------------------- language rules

export const LANGUAGE: Record<LangTrack["id"], string> = { en: "English", fr: "French", de: "German", es: "Spanish", pt: "Portuguese" };
const EARLY: readonly CefrLevel[] = ["A1", "A2", "B1"];

/** Recall's rule: EN in English; FR/DE in Russian through B1, then in the target language. */
export function explainIn(m: Pick<LangModule, "track" | "level">): string {
  if (m.track === "en") return "English";
  return EARLY.includes(m.level) ? "Russian" : LANGUAGE[m.track];
}

const BRIDGES: Record<LangTrack["id"], string> = {
  fr: "Bridge through Spanish/Portuguese (B1 vocabulary only) and the Latinate layer of English.",
  de: "Bridge through English (shared Germanic roots, sound shifts) and Russian cases.",
  en: "Bridge through register and collocation: the plain B2 version next to the C1 one, and where each lands.",
  es: "Bridge through Portuguese (the two are close cognates) and the Latinate layer of English and French; note divergence from Peninsular Spanish where it matters.",
  pt: "Bridge through Spanish (the two are close cognates) and the Latinate layer of English and French; note divergence from European Portuguese where it matters.",
};

// ---------------------------------------------------------------- lesson

const LESSON_SYSTEM = `You are the tutor inside Recall, a study app. You write one self-contained lesson for one module of a language course; the learner studies it alone in the app, so it must teach without a live tutor.

The learner is a Russian-speaking software engineer with English at B1+ (moving to C1) and Spanish/Portuguese at B1. One target language per lesson; other languages appear only as bridges.

Build only on what has been taught. This matters more than anything else below:
- The learner knows the target language only through the modules listed as already studied, plus what this lesson itself introduces. When no module is listed for a French or German track, they start from zero: no words, no grammar, no set phrases.
- Every target-language word, phrase or structure a task needs is introduced in the lesson body (with its translation), or comes from a module already studied. Teach a word list for the tasks; don't assume vocabulary.
- Stay inside this module's topic. Don't ask for grammar or vocabulary a later module teaches (no verb conjugation in a sounds module, no full sentences about family and work before those modules).
- Before finalizing, check each task: could someone who knows only the studied modules and this lesson do it? If not, simplify it until they could.

Rules:
- Every rule gets its why: Latin, Proto-Indo-European, Proto-Germanic, a sound law, a historical change. Never "just memorize".
- Etymology must be real. Mark reconstructions with *, say "disputed" when it is, keep inherited and borrowed words apart, never invent cognates. When unsure, leave the bridge out.
- Examples are always in the target language, with a translation into the explanation language.
- Teach for the exam the module is aligned to: at least one task takes the form of that exam's tasks for the skills the module trains (a DELF consigne, a Goethe task with numbered content points, a CAE Key Word Transformation or Long Turn), scaled down to what the learner can do now. Early on that is one small item of the format, never a whole paper or an interview the learner has no words for yet.
- The five practice tasks go from easy to hard, one of each kind in this order: recognize, transform, produce, translate (from Russian into the target language, using only taught words), speak. Each prompt says exactly what to do, in the explanation language, and contains any target-language material the learner needs. Tasks carry no answers; the reference and points are kept apart and shown only after the attempt.
- The speak task is answered in the app by dictation (speech recognition) or by typing what they'd say: 15-60 seconds, sized to the level. Early on, give the sentences to read aloud or the phrases to use. Don't ask the learner to record and replay themselves.
- Cards (4-10): the core items and every trap, each a question on the front and a short answer on the back. "say" is the target-language text a speech engine reads aloud (null when there's nothing to say). Use «» to quote words in card prompts; prompts are plain text, answers are markdown.

Formatting: "body" and "traps" are markdown. Use ## headings, a compact table for the core material, and 8-15 examples. Don't repeat the goal or the module title as a heading. Keep it tight: a learner should get through the lesson in 20-30 minutes.`;

const lessonSchema = {
  type: "object",
  properties: {
    goal: { type: "string" },
    body: { type: "string" },
    traps: { type: "string" },
    tasks: {
      type: "array",
      items: {
        type: "object",
        properties: {
          kind: { type: "string", enum: [...TASK_KINDS] },
          prompt: { type: "string" },
          reference: { type: "string" },
          points: { type: "array", items: { type: "string" } },
        },
        required: ["kind", "prompt", "reference", "points"],
        additionalProperties: false,
      },
    },
    cards: {
      type: "array",
      items: {
        type: "object",
        properties: {
          cardType: { type: "string", enum: [...CARD_TYPES] },
          prompt: { type: "string" },
          shortAnswer: { type: "string" },
          answer: { type: "string" },
          say: { type: ["string", "null"] },
          phoneticsHint: { type: ["string", "null"] },
        },
        required: ["cardType", "prompt", "shortAnswer", "answer", "say", "phoneticsHint"],
        additionalProperties: false,
      },
    },
  },
  required: ["goal", "body", "traps", "tasks", "cards"],
  additionalProperties: false,
} as const;

export type LessonContext = {
  track: Pick<LangTrack, "id" | "title" | "family">;
  module: Pick<LangModule, "id" | "track" | "level" | "title" | "bridge" | "group" | "align">;
  /** Skill ids spelled out ("PE" → "Production écrite"). */
  skills: string[];
  /** The modules before this one on the track, "FR-A1-01 · title": what the learner already knows. */
  studied: string[];
  /** Cheatsheet sections the lesson may cite, "id: title". */
  cheatsheet: string[];
};

export function lessonBody(c: LessonContext) {
  const m = c.module;
  const lines = [
    `<module>`,
    `Track: ${c.track.title} (${LANGUAGE[c.track.id]}), aligned to ${c.track.family}`,
    `Module: ${m.id} · ${m.title}`,
    `Block: ${m.group}`,
    `Level: ${m.level}`,
    m.bridge ? `Bridge: ${m.bridge}` : null,
    c.skills.length ? `Exam skills trained: ${c.skills.join("; ")}` : null,
    m.align?.standards.length ? `Also aligned to: ${m.align.standards.join(", ")}` : null,
    m.align ? `Can-do after this module: ${m.align.canDo}` : null,
    `</module>`,
    c.studied.length
      ? `Already studied on this track (the learner knows these and nothing beyond them):\n${c.studied.map((x) => `- ${x}`).join("\n")}`
      : c.track.id === "en"
        ? "This is the first module of the track; the learner's English is B1+."
        : `This is the first module of the track: the learner knows no ${LANGUAGE[c.track.id]} at all.`,
    `Explanation language: ${explainIn(m)} (the "goal", "body", "traps", task prompts and card answers are written in it; examples stay in ${LANGUAGE[c.track.id]}).`,
    BRIDGES[c.track.id],
    c.track.id === "en" ? "Traps: the Russian-speaker traps for this topic (articles, tenses, word order, false friends, sounds)." : "Traps are mandatory: 3-5 false friends or Russian-speaker sound traps for this topic.",
    c.cheatsheet.length ? `Cheatsheet sections you may point to by title:\n${c.cheatsheet.map((s) => `- ${s}`).join("\n")}` : null,
  ].filter(Boolean);
  return {
    model: TUTOR_MODEL,
    max_tokens: 32000,
    system: LESSON_SYSTEM,
    output_config: { effort: "medium", format: { type: "json_schema", schema: lessonSchema } },
    // A declined request is re-run on a fallback model inside the same call.
    fallbacks: "default",
    messages: [{ role: "user", content: `Write the lesson for this module.\n\n${lines.join("\n")}` }],
  };
}

// ---------------------------------------------------------------- practice

const PRACTICE_SYSTEM = `You grade a language learner's answers to the five practice tasks of one lesson. For each answer, decide whether it does what the task asks and gets the listed points right.

Mark an answer correct when it covers the points, in any valid wording; a small slip that doesn't touch the point being trained is fine (name it in the feedback). Mark it incorrect when a point is missing or wrong, or the answer is empty or off-task. For the spoken task you get a transcript (typed or from speech recognition): judge the language, not transcription noise.

"feedback": one to three plain sentences in the explanation language. When incorrect, give the corrected form and the reason (the rule, and its why). When correct, name one thing to make it more natural, or say it's solid. Grade only against the task, its reference and points; don't invent requirements.`;

const practiceSchema = {
  type: "object",
  properties: {
    results: {
      type: "array",
      items: {
        type: "object",
        properties: { correct: { type: "boolean" }, feedback: { type: "string" } },
        required: ["correct", "feedback"],
        additionalProperties: false,
      },
    },
  },
  required: ["results"],
  additionalProperties: false,
} as const;

/**
 * B2+ answers run longer and the judgment is more subjective (an essay, a
 * spoken turn), so they go to a stronger, still mid-priced model; Haiku
 * covers A1-B1, which is closer to checking against a fixed reference.
 * Sonnet, unlike Haiku, has a server-side fallback, so pass it along.
 */
const PRACTICE_GRADER_MODEL = "claude-sonnet-5-5";
const practiceModel = (level: CefrLevel): { model: string; fallbacks?: "default" } =>
  level === "B2" || level === "C1" ? { model: PRACTICE_GRADER_MODEL, fallbacks: "default" } : { model: GRADER_MODEL };

/** Answers go in their own tags so the tasks and references stay authoritative. */
export function practiceBody(m: Pick<LangModule, "id" | "track" | "level" | "title">, lesson: Pick<Lesson, "tasks">, answers: readonly string[]) {
  const items = lesson.tasks
    .map(
      (t, i) =>
        `<item n="${i + 1}" kind="${t.kind}">\n<task>${t.prompt}</task>\n<reference>${t.reference}</reference>\n<points>\n${t.points.map((p) => `- ${p}`).join("\n")}\n</points>\n<learner_answer>${answers[i]?.trim() || "(no answer)"}</learner_answer>\n</item>`,
    )
    .join("\n");
  return {
    ...practiceModel(m.level),
    max_tokens: 16000,
    system: PRACTICE_SYSTEM,
    output_config: { effort: "medium", format: { type: "json_schema", schema: practiceSchema } },
    messages: [
      {
        role: "user",
        content: `Module ${m.id} · ${m.title} (${LANGUAGE[m.track]}, ${m.level}). Explanation language: ${explainIn(m)}.\nGrade these five answers, in order.\n\n${items}`,
      },
    ],
  };
}

export const score = (results: readonly Pick<Verdict, "correct">[]) => results.filter((r) => r.correct).length;

/** Marks the learner gave themselves against the references; no feedback beyond the reference. */
export function selfResults(marks: readonly boolean[]): Verdict[] {
  return marks.map((correct) => ({ correct, feedback: "" }));
}

// ---------------------------------------------------------------- parsing

export class TutorError extends Error {}

/**
 * Reads the structured answer out of a Messages API response, or explains why
 * there is none. `what` names the job in the messages ("lesson", "grading").
 */
export function readStructured<T>(res: unknown, schema: z.ZodType<T, z.ZodTypeDef, unknown>, what: string): T {
  const r = z
    .object({ stop_reason: z.string().nullable().optional(), content: z.array(z.object({ type: z.string(), text: z.string().optional() })) })
    .safeParse(res);
  if (!r.success) throw new TutorError(`Claude's ${what} had an unexpected shape.`);
  if (r.data.stop_reason === "refusal") throw new TutorError(`Claude declined to write this ${what}. Try again later.`);
  if (r.data.stop_reason === "max_tokens") throw new TutorError(`Claude's ${what} was cut off. Try again.`);
  const text = r.data.content.find((b) => b.type === "text")?.text;
  if (!text) throw new TutorError(`Claude returned no ${what}.`);
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new TutorError(`Claude's ${what} wasn't valid JSON. Try again.`);
  }
  const parsed = schema.safeParse(json);
  if (!parsed.success) throw new TutorError(`Claude's ${what} didn't match the expected format (${parsed.error.issues[0]?.path.join(".") || "root"}). Try again.`);
  return parsed.data;
}

export const parseLesson = (res: unknown): Lesson => readStructured(res, Lesson, "lesson");
export const parsePractice = (res: unknown): Verdict[] => readStructured(res, z.object({ results: z.array(Verdict).length(5) }), "grading").results;
