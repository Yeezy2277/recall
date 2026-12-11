import type { Paper, PaperItem, PaperSection } from "./assess";

/** Minimal valid papers for tests: an FR checkpoint and a DELF A1 mock. */
const base = { options: [], answer: null, minWords: null, maxWords: null, criteria: [] };
export const short = (n: number, points = 1): PaperItem => ({ ...base, kind: "short", prompt: `Question ${n}`, points, key: `Key ${n}` });
export const choice = (n: number, answer = 1, points = 1): PaperItem => ({
  ...base,
  kind: "choice",
  prompt: `Choose ${n}`,
  options: ["un", "deux", "trois"],
  answer,
  points,
  key: `Option ${answer + 1}`,
});
export const write = (min: number, max: number, points = 10): PaperItem => ({
  ...base,
  kind: "write",
  prompt: `Write ${min}-${max} words`,
  minWords: min,
  maxWords: max,
  points,
  key: "A model text.",
  criteria: ["Réalisation de la tâche", "Compétence lexicale"],
});
export const speakItem = (points = 10): PaperItem => ({
  ...base,
  kind: "speak",
  prompt: "Présentez-vous.",
  points,
  key: "Je m'appelle…",
  criteria: ["Réalisation de la tâche", "Compétence grammaticale"],
});

const section = (part: string, items: PaperItem[], extra: Partial<PaperSection> = {}): PaperSection => ({
  part,
  title: `Part ${part}`,
  minutes: 20,
  instructions: `Do part ${part}.`,
  texts: [],
  recordings: [],
  items,
  ...extra,
});

export const AUDIT_PAPER: Paper = {
  title: "Checkpoint 1",
  sections: [
    section("checkpoint", [short(1), short(2), short(3), short(4), short(5), short(6), choice(7), short(8), short(9), { ...speakItem(1), criteria: [] }], {
      recordings: [{ label: "Dictée", plays: 1, lines: [{ speaker: "Voix", text: "Je m'appelle Paul." }] }],
    }),
  ],
};

export const EXAM_PAPER: Paper = {
  title: "DELF A1 (mock)",
  sections: [
    section("CO", [choice(1, 0), choice(2, 2), short(3)], { recordings: [{ label: "Document 1", plays: 2, lines: [{ speaker: "Annonce", text: "Le train part à neuf heures." }] }] }),
    section("CE", [choice(1, 1), short(2)], { texts: [{ label: "Document 1", body: "Bonjour, rendez-vous à midi." }] }),
    section("PE", [write(40, 50)]),
    section("PO", [speakItem()]),
  ],
};
