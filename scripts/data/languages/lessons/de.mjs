// Pre-written lessons for the DE track, one per module, reviewed in a PR like
// any card. Format and rules: CLAUDE.md, "Writing a lesson". Each lesson's
// cards join the dataset (validate → seed → Review) with the module's metadata.
//
// One file per level (de/<level>.mjs), imported here in syllabus order.

import { a1 } from "./de/a1.mjs";

export const deLessons = [...a1];
