import { cheatsheet as rawCheatsheet, media as rawMedia, mediaProtocol, syllabus as rawSyllabus } from "../../scripts/data/languages/index.mjs";
import { z } from "zod";
import { LANG_DOMAINS } from "@/core/content";
import { buildMedia, buildSyllabus } from "@/core/languages";

/** Validated once per server process: a broken data file fails the build, not a page. */
export const syllabus = buildSyllabus(rawSyllabus);
export const media = buildMedia(rawMedia);
export { mediaProtocol };

export const CheatsheetSection = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  group: z.string().min(1),
  title: z.string().min(1),
  tracks: z.array(z.enum(LANG_DOMAINS)).min(1),
  body: z.string().min(20),
});
export const cheatsheet = z.array(CheatsheetSection).parse(rawCheatsheet);

export function trackById(id: string) {
  return syllabus.tracks.find((t) => t.id === id);
}
