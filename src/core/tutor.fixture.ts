import type { Lesson } from "./tutor";

/** A minimal valid lesson for tests. */
const task = (kind: Lesson["tasks"][number]["kind"]) => ({ kind, prompt: `p-${kind}`, reference: `r-${kind}`, points: [`pt-${kind}`] });
export const LESSON: Lesson = {
  goal: "Introduce yourself.",
  body: "## Pourquoi\n\nLatin *esse* → être. A long enough explanation of the core material.",
  traps: "- «librairie» is a bookshop, not a library",
  tasks: [task("recognize"), task("transform"), task("produce"), task("translate"), task("speak")],
  cards: Array.from({ length: 4 }, (_, i) => ({ cardType: "etymology" as const, prompt: `q${i}`, shortAnswer: `a${i}`, answer: `A${i}`, say: null, phoneticsHint: null })),
};
