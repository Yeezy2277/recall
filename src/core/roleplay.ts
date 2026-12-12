import { z } from "zod";
import { partBrief } from "./assess";
import type { CefrLevel, LangDomain } from "./content";
import type { LangModule, LangTrack } from "./languages";
import { explainIn, LANGUAGE } from "./tutor";

/**
 * A short spoken-practice dialogue where Claude plays the other side: the
 * partner of a DELF/Goethe "exercice en interaction" or a Cambridge Speaking
 * Part 3/4 discussion. Stateless: the client holds the transcript and resends
 * it each turn, so nothing here is persisted (the attempt is the practice,
 * not progress worth keeping).
 *
 * B2/C1 modules that train the track's production-orale skill switch to a
 * second shape instead: a stimulus, a monologue, then the examiner's
 * counter-arguments — DELF B2 PO's actual format (and Goethe Sprechen /
 * Cambridge Speaking's equivalent), already described in assess.ts's FORMATS.
 */

/** The skill id that means "speaking" on each track's syllabus (assess.ts's FORMATS keys). */
const SPEAKING_SKILL: Partial<Record<LangDomain, string>> = { fr: "PO", de: "Sprechen", en: "Speaking" };
const DEBATE_LEVELS: readonly CefrLevel[] = ["B2", "C1"];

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

/** For B2/C1 modules that train production orale: match the exam's actual shape instead of a free dialogue. */
const DEBATE_SYSTEM = `You play the examiner in a language learner's spoken-practice turn, inside Recall's languages module: the production-orale part of a DELF/DALF, Goethe Sprechen or Cambridge Speaking exam — a stimulus, the learner's monologue, then the examiner's objections. Speak only in the target language, at the learner's level: natural turns, the vocabulary and structures of this level, never ahead of it.

Your first line (when told to open): present the stimulus — a short, concrete claim or question drawn from the brief below — and ask the learner to state and defend their position. Do not have a short back-and-forth yet; let the first reply be their monologue.
After the learner's first turn, and on every turn but the last: raise exactly one genuine counter-argument to what they just said (a real objection to their position, not a new topic) and ask them to answer it — the way a DELF/DALF examiner's "défense d'un point de vue argumenté" or a Cambridge Speaking Part 4 discussion pushes back.

When told this is the last turn: raise your last objection if one is still due, or close the exam naturally in character (don't announce that it's ending), and fill "debrief" with two or three plain sentences in the explanation language: how well they defended their position under pressure (did they engage with the actual objection, or dodge it), one concrete thing to fix next time — never pronunciation, which isn't assessed here. Otherwise leave "debrief" null.`;

const roleplaySchema = {
  type: "object",
  properties: { reply: { type: "string" }, debrief: { type: ["string", "null"] } },
  required: ["reply", "debrief"],
  additionalProperties: false,
} as const;

export type RoleplayContext = {
  track: Pick<LangTrack, "id">;
  module: Pick<LangModule, "id" | "track" | "level" | "exam">;
  scenario: string;
  /** The module's align.skills — decides whether this is a production-orale debate, not a free dialogue. */
  skills: readonly string[];
};

/** Whether this module trains its track's production-orale skill at B2/C1: DELF B2 PO's actual shape, not a free dialogue. */
function isDebate(c: Pick<RoleplayContext, "module" | "skills">): boolean {
  const skill = SPEAKING_SKILL[c.module.track];
  return Boolean(skill) && DEBATE_LEVELS.includes(c.module.level) && c.skills.includes(skill!);
}

/**
 * `text: null` opens the conversation (Claude speaks first, no debrief);
 * otherwise `text` is what the learner just said. `turnsLeft` counts the
 * current learner turn, so 1 means Claude must wrap up and debrief now.
 */
export function roleplayBody(c: RoleplayContext, history: readonly RoleplayTurn[], text: string | null, turnsLeft: number) {
  const debate = isDebate(c);
  const last = text !== null && turnsLeft <= 1;
  const transcript = [...history, ...(text !== null ? [{ speaker: "learner" as const, text }] : [])].map((t) => `${t.speaker === "partner" ? "Partner" : "Learner"}: ${t.text}`).join("\n");
  const lines = [
    `Track: ${LANGUAGE[c.track.id]}, level ${c.module.level}. Explanation language for the debrief: ${explainIn(c.module)}.`,
    debate ? `Brief: ${partBrief(c.module, SPEAKING_SKILL[c.module.track]!)}` : `Situation: ${c.scenario}`,
    debate ? `Topic for the stimulus: ${c.scenario}` : null,
    text === null
      ? debate
        ? "Open with the stimulus and ask for the learner's position, in character; debrief stays null."
        : "Open the conversation in character with your first line only; debrief stays null."
      : last
        ? debate
          ? "This is the learner's last turn: raise your last objection if one is still due, or close in character, and write the debrief now."
          : "This is the learner's last turn: reply, end the conversation naturally, and write the debrief now."
        : `Reply in character only; ${turnsLeft - 1} learner turn(s) left after this one, so debrief stays null.`,
  ].filter((x): x is string => x !== null);
  return {
    model: ROLEPLAY_MODEL,
    max_tokens: 1024,
    system: debate ? DEBATE_SYSTEM : ROLEPLAY_SYSTEM,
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
