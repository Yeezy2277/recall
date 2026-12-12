import { z } from "zod";
import type { PaperSection } from "./assess";
import type { LangModule } from "./languages";
import { explainIn, LANGUAGE, readStructured, TUTOR_MODEL } from "./tutor";

/**
 * A short listening check for one module, taken right after its lesson:
 * Claude writes it once (stored, like a lesson) from this module's own
 * covered material only — never a wider level's vocabulary. Fits the result
 * into assess.ts's PaperSection shape, so marking it reuses gradeBody,
 * markChoice and sectionResult unchanged: the same machinery a checkpoint's
 * listening part already uses, scoped small and run after every module
 * instead of only every several. Stateless like role-play: the grade isn't
 * kept, retaking it is the practice.
 */

const LISTENING_SYSTEM = `You write a short listening check for one module of a language course in Recall, taken by the learner right after the module's lesson.

One recording (3-6 lines, one or two speakers, natural spoken language, numbers written as words), built only from this module's own material below — never vocabulary or grammar from a later module. 2-3 items: "choice" (2-4 options, "answer" the index of the right one) or "short" (a word or short phrase), checking whether the learner followed the recording's content and the point this module teaches, not general knowledge or trivia not in the recording. "plays" is 2.

The learner is a Russian-speaking software engineer. "instructions" and "title" are in the explanation language given below; the recording's lines stay in the target language. "key" is a short model answer or the accepted variants, hidden until marking. Don't put the answer only in the transcript's spelling, and don't number items or start a prompt with a number (the app numbers them).

This check is generated and answered entirely in the browser, with no server-side markdown rendering available: write "title", "instructions", every item's "prompt" and "key", and the recording's "label" and lines as plain text, no markdown formatting (no **bold**, no backticks, no lists).`;

const S = { type: "string" } as const;
const listeningSchema = {
  type: "object",
  properties: {
    title: S,
    instructions: S,
    recording: {
      type: "object",
      properties: {
        label: S,
        plays: { type: "integer" },
        lines: { type: "array", items: { type: "object", properties: { speaker: S, text: S }, required: ["speaker", "text"], additionalProperties: false } },
      },
      required: ["label", "plays", "lines"],
      additionalProperties: false,
    },
    items: {
      type: "array",
      items: {
        type: "object",
        properties: {
          kind: { type: "string", enum: ["choice", "short"] },
          prompt: S,
          options: { type: "array", items: S },
          answer: { type: ["integer", "null"] },
          key: S,
        },
        required: ["kind", "prompt", "options", "answer", "key"],
        additionalProperties: false,
      },
    },
  },
  required: ["title", "instructions", "recording", "items"],
  additionalProperties: false,
} as const;

export type ListeningContext = {
  module: Pick<LangModule, "id" | "track" | "level" | "title">;
  family: string;
  /** coverageDigest([thisModule]) — the check never needs more than this one module taught. */
  covered: string;
};

export function listeningBody(c: ListeningContext) {
  const m = c.module;
  return {
    model: TUTOR_MODEL,
    max_tokens: 8000,
    system: LISTENING_SYSTEM,
    output_config: { effort: "medium", format: { type: "json_schema", schema: listeningSchema } },
    fallbacks: "default",
    messages: [
      {
        role: "user",
        content: [`Module ${m.id} · ${m.title} (${LANGUAGE[m.track]}, ${m.level}, ${c.family}).`, `Explanation language: ${explainIn(m)}.`, ``, `<covered_module>`, c.covered, `</covered_module>`].join("\n"),
      },
    ],
  };
}

const RawListening = z.object({
  title: z.string().min(1),
  instructions: z.string().min(1),
  recording: z.object({
    label: z.string().min(1),
    plays: z.number().int().min(1).max(2),
    lines: z.array(z.object({ speaker: z.string().min(1), text: z.string().min(1) })).min(1),
  }),
  items: z
    .array(
      z.object({
        kind: z.enum(["choice", "short"]),
        prompt: z.string().min(1),
        options: z.array(z.string().min(1)).max(4),
        answer: z.number().int().min(0).nullable(),
        key: z.string().min(1),
      }),
    )
    .min(2)
    .max(3),
});

/** Reads Claude's listening check, fitted into assess.ts's PaperSection so grading reuses its machinery unchanged. */
export function parseListening(res: unknown): PaperSection {
  const raw = readStructured(res, RawListening, "listening check");
  return {
    part: "listening",
    title: raw.title,
    minutes: 10,
    instructions: raw.instructions,
    texts: [],
    recordings: [raw.recording],
    items: raw.items.map((it) => ({
      kind: it.kind,
      prompt: it.prompt,
      options: it.kind === "choice" ? it.options : [],
      answer: it.kind === "choice" ? it.answer : null,
      minWords: null,
      maxWords: null,
      points: 1,
      key: it.key,
      criteria: [],
    })),
  };
}
