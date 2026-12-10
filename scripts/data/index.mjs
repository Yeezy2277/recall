// The assembled Recall dataset: plain data, no Contentful dependency, so the
// seed, the validator and the app (offline fallback) all read the same thing.
import { topics, coreQuestions } from "./core.mjs";
import { javascript } from "./javascript.mjs";
import { typescript } from "./typescript.mjs";
import { react } from "./react.mjs";
import { cicd } from "./cicd.mjs";
import { systemDesign } from "./system-design.mjs";
import { experience } from "./experience.mjs";
import { behavioral } from "./behavioral.mjs";
import { meta } from "./meta.mjs";
import { reposExtra } from "./repos-extra.mjs";
import { wire } from "./wire.mjs";
import { podium } from "./podium.mjs";
import { girder } from "./girder.mjs";
import { standardsPass } from "./standards-pass.mjs";
import { performance } from "./performance.mjs";
import { accessibility } from "./accessibility.mjs";
import { security } from "./security.mjs";
import { vetting } from "./vetting.mjs";
import { market } from "./market.mjs";
import { contentful } from "./contentful.mjs";
import { porter } from "./porter.mjs";
import { ai } from "./ai.mjs";
import { languageTopics, languageCards } from "./languages/index.mjs";

// Interview topics first; the language topics follow (domain en / fr / de).
const allTopics = [...topics, ...languageTopics];
export { allTopics as topics };

export const questions = [
  ...coreQuestions,
  ...javascript,
  ...typescript,
  ...react,
  ...cicd,
  ...systemDesign,
  ...experience,
  ...behavioral,
  ...meta,
  ...reposExtra,
  ...wire,
  ...podium,
  ...girder,
  ...standardsPass,
  ...performance,
  ...accessibility,
  ...security,
  ...vetting,
  ...market,
  ...contentful,
  ...porter,
  ...ai,
  ...languageCards,
];
