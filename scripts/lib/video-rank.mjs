// Ranking for `npm run find:videos`: pure functions, no network, so the rules
// are tested (src/core/videoRank.test.ts) apart from the YouTube calls.

/** Lowercase, accents stripped, apostrophes and punctuation turned into spaces. */
export function fold(s) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// Words that say nothing about a module's topic, in the three bridge languages.
const STOP = new Set(
  (
    "a an the and or of to in on at for by with from as is are be my your his her its our their this that these those what how why when where who " +
    "i you he she it we they can do does not no yes vs than then into about one two some any all each every " +
    "le la les l un une des du de d et ou en au aux a ce cet cette ces je tu il elle on nous vous ils elles se s qu que qui ne pas est sont " +
    "french francais english anglais deutsch german allemand learn learning apprendre lesson lecon cours course video level niveau part partie " +
    "simple simply easy basic basics word words mot mots phrase phrases sentence sentences use using small short"
  ).split(" "),
);

// The module titles are English; most trusted-channel titles are in French.
// Only topic words that recur across the syllabus, never a full dictionary.
const GLOSSARY = {
  greetings: ["salutations", "saluer", "bonjour"],
  alphabet: ["alphabet"],
  spelling: ["epeler"],
  numbers: ["nombres", "chiffres"],
  prices: ["prix"],
  dates: ["date"],
  days: ["jours"],
  day: ["journee", "quotidien"],
  routine: ["routine", "quotidienne"],
  time: ["heure"],
  family: ["famille"],
  possessives: ["possessifs", "possessif"],
  demonstratives: ["demonstratifs", "demonstratif"],
  describing: ["decrire", "description"],
  people: ["personne", "physique"],
  adjective: ["adjectifs", "adjectif"],
  colours: ["couleurs"],
  clothes: ["vetements"],
  character: ["caractere"],
  pronominal: ["pronominaux", "reflexive", "reflexifs"],
  food: ["nourriture", "aliments", "manger"],
  meals: ["repas"],
  menu: ["menu", "restaurant"],
  market: ["marche"],
  quantities: ["quantite", "quantites"],
  home: ["maison", "logement", "appartement"],
  rooms: ["pieces"],
  furniture: ["meubles"],
  prepositions: ["prepositions"],
  place: ["lieu"],
  town: ["ville"],
  directions: ["chemin", "itineraire"],
  free: ["loisirs"],
  sport: ["sport", "sports"],
  often: ["frequence"],
  body: ["corps"],
  health: ["sante", "medecin"],
  pharmacy: ["pharmacie"],
  doctor: ["medecin", "docteur"],
  signs: ["panneaux", "pancartes"],
  notices: ["affiches"],
  ads: ["annonces", "petites"],
  announcements: ["annonces"],
  voicemail: ["repondeur", "telephonique"],
  phone: ["telephone"],
  station: ["gare"],
  airport: ["aeroport"],
  travel: ["voyage", "voyager"],
  hotel: ["hotel", "reservation"],
  booking: ["reserver", "reservation"],
  breakfast: ["petit", "dejeuner"],
  email: ["mail", "courriel"],
  shop: ["magasin", "boutique"],
  weather: ["meteo"],
  postcard: ["carte", "postale"],
  invitation: ["invitation", "inviter"],
  walkthrough: ["examen", "epreuves"],
  oral: ["oral", "orale"],
  listening: ["comprehension", "orale"],
  reading: ["comprehension", "ecrite"],
  negation: ["negation"],
  verbs: ["verbes"],
};

const LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2"];
const LEVEL_WORDS = {
  A1: ["debutant", "debutants", "beginner", "beginners", "a0"],
  A2: ["debutant", "beginner", "elementaire"],
  B1: ["intermediaire", "intermediate"],
  B2: ["intermediaire", "intermediate", "avance"],
  C1: ["avance", "advanced"],
};

/** The words a module's title is about, folded, with French equivalents added. */
export function queryTerms(title) {
  const words = fold(title)
    .split(" ")
    .filter((w) => w.length > 2 && !STOP.has(w) && !/^\d+$/.test(w) && !LEVELS.includes(w));
  const terms = new Set(words);
  for (const w of words) for (const t of GLOSSARY[w] ?? GLOSSARY[w.replace(/s$/, "")] ?? []) terms.add(t);
  return [...terms];
}

/**
 * Same word, allowing inflection: pronominal ~ pronominaux, verbe ~ verbes.
 * The shared prefix must cover all but two letters of the longer word, so
 * quantité doesn't match quand.
 */
function stemMatch(term, word) {
  if (term === word) return true;
  if (term.length < 5 || word.length < 5) return false;
  let common = 0;
  while (common < term.length && term[common] === word[common]) common++;
  return common >= Math.max(5, Math.max(term.length, word.length) - 2);
}

function hits(terms, text) {
  const words = fold(text).split(" ");
  return terms.filter((t) => words.some((w) => stemMatch(t, w))).length;
}

/** "PT1H2M3S" → seconds; null when YouTube sends something else (live, P0D). */
export function parseDuration(iso) {
  const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso ?? "");
  if (!m) return null;
  const [, h = "0", min = "0", s = "0"] = m;
  return Number(h) * 3600 + Number(min) * 60 + Number(s);
}

/**
 * A candidate's score for a module, or null when it can't be used at all
 * (too short to teach anything, too long for a lesson step, not embeddable,
 * or nothing in its title is about the module).
 */
export function scoreVideo(video, terms, level) {
  const { title, description = "", durationSec, embeddable = true } = video;
  if (!embeddable) return null;
  if (durationSec == null || durationSec < 120 || durationSec > 40 * 60) return null;
  const inTitle = hits(terms, title);
  if (inTitle === 0) return null;
  let score = inTitle * 3 + Math.min(hits(terms, description.slice(0, 600)), 4);

  // Roughly 3–20 minutes fits a lesson step; longer is a whole course.
  if (durationSec >= 180 && durationSec <= 20 * 60) score += 2;
  else if (durationSec > 30 * 60) score -= 2;

  const text = ` ${fold(`${title} ${description.slice(0, 300)}`)} `;
  const mentioned = LEVELS.filter((l) => text.includes(` ${l} `));
  const own = level.toLowerCase();
  if (mentioned.includes(own)) score += 3;
  else if (mentioned.length) score -= 3; // tagged for another level
  if ((LEVEL_WORDS[level] ?? []).some((w) => text.includes(` ${w} `))) score += 1;
  // DELF Prim / Junior are the children's papers: same level, different tasks.
  if (/ delf (prim|junior) /.test(text)) score -= 4;
  return score;
}

/**
 * Up to `max` best candidates, at most `perChannel` from one channel so a
 * "doesn't fit" moves to a different teacher, skipping ids used elsewhere.
 */
export function pickCandidates(videos, terms, level, { max = 3, perChannel = 2, minScore = 6, exclude = new Set() } = {}) {
  const ranked = videos
    .filter((v) => !exclude.has(v.id))
    .map((v) => ({ v, score: scoreVideo(v, terms, level) }))
    .filter((r) => r.score != null && r.score >= minScore)
    .sort((a, b) => b.score - a.score || a.v.id.localeCompare(b.v.id));
  const out = [];
  const perCh = new Map();
  for (const r of ranked) {
    const n = perCh.get(r.v.channel) ?? 0;
    if (n >= perChannel) continue;
    perCh.set(r.v.channel, n + 1);
    out.push(r);
    if (out.length === max) break;
  }
  return out;
}
