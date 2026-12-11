// Pre-written lessons for the ES track, one per module, reviewed in a PR like
// any card. Format and rules: CLAUDE.md, "Writing a lesson". Each lesson's
// cards join the dataset (validate → seed → Review) with the module's metadata.
//
// One file per level (es/a1.mjs, es/a2.mjs, …), so a level's lessons are
// reviewed together and no file grows past a few hundred KB. Explanations in
// Russian through B1, then in Spanish; examples always in Spanish.

import { a1 } from "./es/a1.mjs";

export const esLessons = [...a1];
