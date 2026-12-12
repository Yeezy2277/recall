import { z } from "zod";
import type { LangModule, LangTrack } from "./languages";
import { explainIn, LANGUAGE } from "./tutor";

/**
 * A short spoken-practice dialogue where Claude plays the other side: the
 * partner of a DELF/Goethe "exercice en interaction" or a Cambridge Speaking
 * Part 3/4 discussion. Stateless: the client holds the transcript and resends
 * it each turn, so nothing here is persisted (the attempt is the practice,
 * not progress worth keeping).
 */

export const ROLEPLAY_MODEL = "claude-opus-5-5";
/** Learner turns per conversation; Claude is asked to wrap up and debrief on the last one. */
export const MAX_TURNS = 6;

export const RoleplayTurn = z.object({ speaker: z.enum(["partner", "learner"]), text: z.string().min(1).max(2000) });
export type RoleplayTurn = z.infer<typeof RoleplayTurn>;

export const RoleplayRequest = z.discriminatedUnion("action", [
  z.object({ action: z.literal("start"), module: z.string().min(1) }),
  z.object({ action: z.literal("reply"), module: z.string().min(1), turns: z.array(RoleplayTurn).max(MAX_TURNS * 2), text: z.string().min(1).max(2000) }),
]);
export type RoleplayRequest = z.infer<typeof RoleplayRequest>;

const ROLEPLAY_SYSTEM = `You play one side of a short spoken-practice dialogue with a language learner, inside Recall's languages module. Stay in character as the partner the scenario names (an examiner, a stranger, a colleague); never break character to explain grammar mid-dialogue. Speak only in the target language, at the learner's level: short, natural turns (1-3 sentences), the vocabulary and structures of this level, never ahead of it. React to what the learner actually said and ask a natural follow-up, the way an examiner's follow-up works in a DELF/DALF "exercice en interaction" or a Cambridge Speaking Part 3/4 discussion.

When told this is the last turn: reply in character, end the conversation naturally within that reply (don't announce that it's ending), and fill "debrief" with two or three plain sentences in the explanation language: one thing that came across well, one concrete thing to fix next time (wording, a structure, a word choice — never pronunciation, which isn't assessed here). Otherwise leave "debrief" null.`;

const roleplaySchema = {
  type: "object",
  properties: { reply: { type: "string" }, debrief: { type: ["string", "null"] } },
  required: ["reply", "debrief"],
  additionalProperties: false,
} as const;

export type RoleplayContext = { track: Pick<LangTrack, "id">; module: Pick<LangModule, "track" | "level">; scenario: string };

/**
 * `text: null` opens the conversation (Claude speaks first, no debrief);
 * otherwise `text` is what the learner just said. `turnsLeft` counts the
 * current learner turn, so 1 means Claude must wrap up and debrief now.
 */
export function roleplayBody(c: RoleplayContext, history: readonly RoleplayTurn[], text: string | null, turnsLeft: number) {
  const last = text !== null && turnsLeft <= 1;
  const transcript = [...history, ...(text !== null ? [{ speaker: "learner" as const, text }] : [])].map((t) => `${t.speaker === "partner" ? "Partner" : "Learner"}: ${t.text}`).join("\n");
  const lines = [
    `Track: ${LANGUAGE[c.track.id]}, level ${c.module.level}. Explanation language for the debrief: ${explainIn(c.module)}.`,
    `Situation: ${c.scenario}`,
    text === null ? "Open the conversation in character with your first line only; debrief stays null." : last ? "This is the learner's last turn: reply, end the conversation naturally, and write the debrief now." : `Reply in character only; ${turnsLeft - 1} learner turn(s) left after this one, so debrief stays null.`,
  ];
  return {
    model: ROLEPLAY_MODEL,
    max_tokens: 1024,
    system: ROLEPLAY_SYSTEM,
    output_config: { effort: "low", format: { type: "json_schema", schema: roleplaySchema } },
    fallbacks: "default",
    messages: [{ role: "user", content: transcript ? `${lines.join("\n")}\n\n${transcript}` : lines.join("\n") }],
  };
}

export class RoleplayError extends Error {}

export function parseRoleplay(res: unknown): { reply: string; debrief: string | null } {
  const r = z
    .object({ stop_reason: z.string().nullable().optional(), content: z.array(z.object({ type: z.string(), text: z.string().optional() })) })
    .safeParse(res);
  if (!r.success) throw new RoleplayError("Claude's reply had an unexpected shape.");
  if (r.data.stop_reason === "refusal") throw new RoleplayError("Claude declined to continue this conversation. Try again.");
  if (r.data.stop_reason === "max_tokens") throw new RoleplayError("Claude's reply was cut off. Try again.");
  const text = r.data.content.find((b) => b.type === "text")?.text;
  if (!text) throw new RoleplayError("Claude returned no reply.");
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new RoleplayError("Claude's reply wasn't valid JSON. Try again.");
  }
  const parsed = z.object({ reply: z.string().min(1), debrief: z.string().min(1).nullable() }).safeParse(json);
  if (!parsed.success) throw new RoleplayError("Claude's reply didn't match the expected format. Try again.");
  return parsed.data;
}
