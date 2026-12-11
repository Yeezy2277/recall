// Pre-written lessons for the EN track, one per module, reviewed in a PR like
// any card. Format and rules: CLAUDE.md, "Writing a lesson". Each lesson's
// cards join the dataset (validate → seed → Review) with the module's metadata.
//
// One file per level (en/<level>.mjs), imported here in syllabus order.
import { a1 } from "./en/a1.mjs";
import { a2 } from "./en/a2.mjs";
import { b1 } from "./en/b1.mjs";
import { b2 } from "./en/b2.mjs";
import { c1 } from "./en/c1.mjs";

export const enLessons = [...a1, ...a2, ...b1, ...b2, ...c1];
