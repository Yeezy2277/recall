// The languages module as Recall data: topics and cards go through the same
// validate → seed → Contentful path as interview cards; the syllabus, the
// cheatsheet and the media ladder are read by the app directly.
import { enCards } from "./cards/en.mjs";
import { frCards } from "./cards/fr.mjs";
import { deCards } from "./cards/de.mjs";
import { enLessons } from "./lessons/en.mjs";
import { frLessons } from "./lessons/fr.mjs";
import { deLessons } from "./lessons/de.mjs";
import { esLessons } from "./lessons/es.mjs";
import { ptLessons } from "./lessons/pt.mjs";

export { syllabus } from "./syllabus.mjs";
export { cheatsheet } from "./cheatsheet.mjs";
export { media, mediaProtocol } from "./media.mjs";

export const languageTopics = [
  { slug: "lang-en", title: "English C1+", order: 30, description: "Precise, senior English for interviews, contracts and async work." },
  { slug: "lang-fr", title: "Français", order: 31, description: "French from A1 to C1, through Latin, Spanish, Portuguese and English." },
  { slug: "lang-de", title: "Deutsch", order: 32, description: "German from A1 to C1, through Germanic sound laws and Russian cases." },
  { slug: "lang-es", title: "Español", order: 33, description: "Personal Spanish review: grammar and lexicon, Latin American Spanish." },
  { slug: "lang-pt", title: "Português", order: 34, description: "Personal Portuguese review: grammar and lexicon, Brazilian Portuguese." },
];

/** Pre-written lessons (the app falls back to a Claude-written one for a module without). */
export const lessons = [...enLessons, ...frLessons, ...deLessons, ...esLessons, ...ptLessons];

const DIFFICULTY = { A1: "easy", A2: "easy", B1: "medium", B2: "medium", C1: "hard" };

/** A lesson's cards as ordinary language cards: the module's track, level and topic filled in. */
export function lessonCards(list) {
  return list.flatMap((l) => {
    const [track, level] = l.moduleId.split("-");
    const domain = track.toLowerCase();
    return (l.cards ?? []).map((c) => ({
      topic: `lang-${domain}`,
      kind: "technical",
      difficulty: DIFFICULTY[level],
      domain,
      cefrLevel: level,
      moduleId: l.moduleId,
      tags: [],
      ...c,
    }));
  });
}

export const languageCards = [...enCards, ...frCards, ...deCards, ...lessonCards(lessons)];
