import { cheatsheet as rawCheatsheet, lessons as rawLessons, media as rawMedia, mediaProtocol, syllabus as rawSyllabus } from "../../scripts/data/languages/index.mjs";
import { z } from "zod";
import { LANG_DOMAINS } from "@/core/content";
import { buildMedia, buildSyllabus } from "@/core/languages";
import { RepoLesson, type Lesson, type LessonVideo } from "@/core/tutor";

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

const parsedLessons = rawLessons.map((raw) => RepoLesson.parse(raw));

/** Pre-written lessons by module id; a malformed file fails the build. */
export const courseLessons: ReadonlyMap<string, Lesson> = new Map(
  parsedLessons.map(({ moduleId, videos: _videos, ...lesson }) => [moduleId, lesson]),
);

/** Each course lesson's video candidates, best first. */
export const courseVideos: ReadonlyMap<string, readonly LessonVideo[]> = new Map(parsedLessons.map((l) => [l.moduleId, l.videos]));
