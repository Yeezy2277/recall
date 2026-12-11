// Pre-written lessons for the EN track, one per module, reviewed in a PR like
// any card. Format and rules: CLAUDE.md, "Writing a lesson". Each lesson's
// cards join the dataset (validate → seed → Review) with the module's metadata.
//
// One file per level (en/<level>.mjs), imported here in syllabus order.
import { b2 } from "./en/b2.mjs";
import { c1 } from "./en/c1.mjs";

export const enLessons = [...b2, ...c1];
