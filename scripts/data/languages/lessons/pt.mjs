// Pre-written lessons for the PT track, one per module, reviewed in a PR like
// any card. Format and rules: CLAUDE.md, "Writing a lesson". Each lesson's
// cards join the dataset (validate → seed → Review) with the module's metadata.
//
// One file per level (pt/a1.mjs, pt/a2.mjs, …), so a level's lessons are
// reviewed together and no file grows past a few hundred KB. Explanations in
// Russian through B1, then in Portuguese; examples always in Portuguese.

import { a1 } from "./pt/a1.mjs";
import { a2 } from "./pt/a2.mjs";
import { b1 } from "./pt/b1.mjs";
import { b2 } from "./pt/b2.mjs";

export const ptLessons = [...a1, ...a2, ...b1, ...b2];
