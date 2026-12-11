// Pre-written lessons for the FR track, one per module, reviewed in a PR like
// any card. Format and rules: CLAUDE.md, "Writing a lesson". Each lesson's
// cards join the dataset (validate → seed → Review) with the module's metadata.
//
// One file per level (fr/a1.mjs, fr/a2.mjs, …), so a level's lessons are
// reviewed together and no file grows past a few hundred KB. Explanations in
// Russian through B1, then in French; examples always in French.

import { a1 } from "./fr/a1.mjs";
import { a2 } from "./fr/a2.mjs";
import { b1 } from "./fr/b1.mjs";
import { b2 } from "./fr/b2.mjs";
import { c1 } from "./fr/c1.mjs";

export const frLessons = [...a1, ...a2, ...b1, ...b2, ...c1];
