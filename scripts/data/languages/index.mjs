// The languages module as Recall data: topics and cards go through the same
// validate → seed → Contentful path as interview cards; the syllabus, the
// cheatsheet and the media ladder are read by the app directly.
import { enCards } from "./cards/en.mjs";
import { frCards } from "./cards/fr.mjs";
import { deCards } from "./cards/de.mjs";

export { syllabus } from "./syllabus.mjs";
export { cheatsheet } from "./cheatsheet.mjs";
export { media, mediaProtocol } from "./media.mjs";

export const languageTopics = [
  { slug: "lang-en", title: "English C1+", order: 30, description: "Precise, senior English for interviews, contracts and async work." },
  { slug: "lang-fr", title: "Français", order: 31, description: "French from A1 to C1, through Latin, Spanish, Portuguese and English." },
  { slug: "lang-de", title: "Deutsch", order: 32, description: "German from A1 to C1, through Germanic sound laws and Russian cases." },
];

export const languageCards = [...enCards, ...frCards, ...deCards];
