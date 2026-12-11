import { z } from "zod";
import type { NodeContent } from "./roadmap";

/**
 * Grading a roadmap skip test with Claude: the request body and the parsing
 * of its answer, kept pure so both are tested without the network.
 */

export const GradeRequest = z.object({
  node: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  answers: z.array(z.string().max(4000)).length(5),
});
export type GradeRequest = z.infer<typeof GradeRequest>;

export const Verdict = z.object({ correct: z.boolean(), feedback: z.string() });
export type Verdict = z.infer<typeof Verdict>;
const Graded = z.object({ results: z.array(Verdict).length(5) });

/** Marking against a given reference and key points is a narrow job, so it runs on the cheapest model. */
export const GRADER_MODEL = "claude-haiku-5-5";

const SYSTEM = `You grade a learner's answers to five interview-style questions about one topic. For each answer, decide whether it shows the learner could solve or explain this in a real interview.

Mark an answer correct when it covers the key points listed for that question, in any wording; minor slips are fine. Mark it incorrect when a key point is missing or wrong, or the answer is empty or vague.

"feedback": one or two plain sentences to the learner. When incorrect, name the missing or wrong point. When correct, name one thing to sharpen, or say it's solid. Grade only against the reference and key points given; don't invent requirements.`;

const schema = {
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

/** Messages API body. Answers go in their own tags so the questions and references stay authoritative. */
export function gradeBody(content: Pick<NodeContent, "quiz">, answers: readonly string[]) {
  const items = content.quiz
    .map(
      (q, i) =>
        `<item n="${i + 1}">\n<question>${q.q}</question>\n<reference>${q.reference}</reference>\n<key_points>\n${q.points.map((p) => `- ${p}`).join("\n")}\n</key_points>\n<learner_answer>${answers[i]?.trim() || "(no answer)"}</learner_answer>\n</item>`,
    )
    .join("\n");
  return {
    model: GRADER_MODEL,
    max_tokens: 16000,
    system: SYSTEM,
    output_config: { effort: "medium", format: { type: "json_schema", schema } },
    messages: [{ role: "user", content: `Grade these five answers, in order.\n\n${items}` }],
  };
}

export class GradingError extends Error {}

/** Reads the verdicts out of a Messages API response, or explains why there are none. */
export function parseGrade(res: unknown): Verdict[] {
  const r = z
    .object({ stop_reason: z.string().nullable().optional(), content: z.array(z.object({ type: z.string(), text: z.string().optional() })) })
    .safeParse(res);
  if (!r.success) throw new GradingError("Claude's answer had an unexpected shape.");
  if (r.data.stop_reason === "refusal") throw new GradingError("Claude declined to grade this test. Check your answers against the reference instead.");
  if (r.data.stop_reason === "max_tokens") throw new GradingError("Claude's grading was cut off. Try again.");
  const text = r.data.content.find((b) => b.type === "text")?.text;
  if (!text) throw new GradingError("Claude returned no grading.");
  try {
    return Graded.parse(JSON.parse(text)).results;
  } catch {
    throw new GradingError("Claude's grading didn't match the expected format. Try again.");
  }
}
