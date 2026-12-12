/**
 * Finds YouTube candidates for written lessons that have none, from trusted
 * channels only, and writes up to three into the lesson's `videos` array.
 *
 *   npm run find:videos -- --track fr --level A1            write
 *   npm run find:videos -- --track fr --level A1 --dry-run  show, write nothing
 *   npm run find:videos -- --resolve @handle …              print channel ids
 *
 * Needs YOUTUBE_API_KEY in .env (scripts/set-youtube-key.sh). Instead of a
 * search.list per lesson (100 quota units each, ~100 a day), it reads each
 * trusted channel's whole uploads playlist once (1 unit per 50 videos) and
 * ranks it locally, so every lesson of every level fits in one day's quota.
 * Responses are cached in .cache/youtube/ (git-ignored): a re-run, or a run
 * after the quota ran out, resumes from there. Afterwards: npm run check:videos,
 * then read the titles: a keyword match is not a human check.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { lessons } from "./data/languages/index.mjs";
import { syllabus } from "./data/languages/syllabus.mjs";
import { pickCandidates, queryTerms, parseDuration } from "./lib/video-rank.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = join(ROOT, ".cache", "youtube");
const LESSON_DIR = join(ROOT, "scripts", "data", "languages", "lessons");
const API = "https://www.googleapis.com/youtube/v3";
const CATALOG_TTL_DAYS = 30;
const DAILY_BUDGET = 9_000; // of the free 10,000 units, leaving room for manual calls

// Trusted channels (languages/COVERAGE_PLAN.md §4), looked up once with
// --resolve. `name` is the channel title oEmbed returns, which check:videos
// compares against.
const CHANNELS = {
  fr: [
    { name: "Français avec Pierre", handle: "@francaisavecpierre", id: "UCVgW9ZQaGBk6fsiPgE2mYDg" },
    { name: "Easy French", handle: "@EasyFrench", id: "UCoUWq2QawqdC3-nRXKk-JUw" },
    { name: "Learn French With Alexa", handle: "@learnfrenchwithalexa", id: "UCK6TzBHhEUCKa6dgjlsVHEw" },
    { name: "innerFrench", handle: "@innerFrench", id: "UCI4xp8qHD1MDErkqxb1dPbA" },
    { name: "Comme une Française", handle: "@CommeuneFrancaise", id: "UC-ZFVrf5NVlmgZ0hItLT0pg" },
    { name: "La prof Elisabeth", handle: "@laprofelisabeth", id: "UC4miwMgOO2q251lM1CNp3CQ" },
    { name: "Learn French with Lexie", handle: "@LearnFrenchwithLexie", id: "UCcNSfOcofBKnzv2VWu-YH8g" },
    { name: "The perfect French with Dylane", handle: "@TheperfectfrenchwithDylane", id: "UCBpW2RaZJ8sIRZIISpR7DIw" },
    { name: "French with Clémence", handle: "@frenchwithclemence", id: "UCowPxKyx7mqvpxR1tLkMXYQ" },
    { name: "Français Facile - Easy French", handle: "@frenchonline", id: "UCp0pX8s6K5bibFxIl-Dp4lw" },
  ],
  de: [],
  en: [
    { name: "BBC Learning English", handle: "@bbclearningenglish", id: "UCHaHD477h-FeBbVh9Sh7syA" },
    { name: "English with Cambridge", handle: "@cambridgeenglishtv", id: "UCnXqRankqlC47qzXcYMazKA" },
    { name: "E2 IELTS", handle: "@E2IELTS", id: "UCglDIsg_Z9mE2oT9hsrbzFA" },
    { name: "IELTS Liz", handle: "@ieltsliz", id: "UCKPpfQUSfHhesyjbskDKSEg" },
    { name: "English with Lucy", handle: "@EnglishwithLucy", id: "UCz4tgANd4yy8Oe0iXCdSWfA" },
  ],
};

const { values: args, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    track: { type: "string" },
    level: { type: "string" },
    module: { type: "string" },
    "dry-run": { type: "boolean", default: false },
    refresh: { type: "boolean", default: false },
    resolve: { type: "boolean", default: false },
  },
});

const KEY = process.env.YOUTUBE_API_KEY?.trim().replace(/^"|"$/g, "");

// ---------------------------------------------------------------- quota + API

const quotaFile = join(CACHE, "quota.json");
async function readJson(path, fallback) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch {
    return fallback;
  }
}
async function writeJson(path, value) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, JSON.stringify(value, null, 1));
}

// YouTube resets the quota at midnight Pacific time; a UTC day is close enough to stop early.
const today = new Date().toISOString().slice(0, 10);
const quota = await readJson(quotaFile, {});
quota[today] ??= 0;

class QuotaExhausted extends Error {}

async function api(endpoint, params, cost) {
  if (!KEY) throw new Error("YOUTUBE_API_KEY is not set: run scripts/set-youtube-key.sh first.");
  if (quota[today] + cost > DAILY_BUDGET) throw new QuotaExhausted(`daily budget of ${DAILY_BUDGET} units reached`);
  const url = new URL(`${API}/${endpoint}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  // The key goes in a header, so it never shows up in an error message that prints the URL.
  const res = await fetch(url, { headers: { "X-Goog-Api-Key": KEY }, signal: AbortSignal.timeout(20_000) });
  quota[today] += cost;
  await writeJson(quotaFile, quota);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const reason = body?.error?.errors?.[0]?.reason ?? "";
    if (res.status === 403 && /quota/i.test(reason)) throw new QuotaExhausted("YouTube says the daily quota is used up");
    throw new Error(`${endpoint}: HTTP ${res.status} ${reason} ${body?.error?.message ?? ""}`.trim());
  }
  return res.json();
}

// ----------------------------------------------------------------- --resolve

if (args.resolve) {
  for (const handle of positionals) {
    const data = await api("channels", { part: "snippet", forHandle: handle.replace(/^@?/, "@") }, 1);
    const ch = data.items?.[0];
    console.log(ch ? `{ name: ${JSON.stringify(ch.snippet.title)}, id: "${ch.id}" },  // ${handle}` : `${handle}: not found`);
  }
  process.exit(0);
}

// ------------------------------------------------------------ channel catalog

/** Every upload of a channel with title, description and duration, cached for a month. */
async function catalog(channel) {
  const file = join(CACHE, "channels", `${channel.id}.json`);
  const cached = await readJson(file, null);
  const fresh = cached?.complete && Date.now() - Date.parse(cached.fetchedAt) < CATALOG_TTL_DAYS * 864e5;
  if (fresh && !args.refresh) return cached.videos;

  // Resume a catalog cut short by the quota from its saved page token.
  const state = cached && !cached.complete && !args.refresh ? cached : { videos: [], pageToken: undefined };
  if (!state.uploads) {
    const ch = await api("channels", { part: "contentDetails,snippet", id: channel.id }, 1);
    const item = ch.items?.[0];
    if (!item) throw new Error(`channel ${channel.name} (${channel.id}) not found`);
    if (item.snippet.title !== channel.name) console.warn(`  ! ${channel.id} is now titled "${item.snippet.title}", not "${channel.name}"`);
    state.uploads = item.contentDetails.relatedPlaylists.uploads;
  }
  do {
    const page = await api(
      "playlistItems",
      { part: "snippet", playlistId: state.uploads, maxResults: 50, ...(state.pageToken ? { pageToken: state.pageToken } : {}) },
      1,
    );
    const items = (page.items ?? []).filter((i) => i.snippet?.resourceId?.videoId);
    const ids = items.map((i) => i.snippet.resourceId.videoId);
    const details = ids.length
      ? await api("videos", { part: "contentDetails,status", id: ids.join(","), maxResults: 50 }, 1)
      : { items: [] };
    const byId = new Map(details.items.map((d) => [d.id, d]));
    for (const i of items) {
      const d = byId.get(i.snippet.resourceId.videoId);
      if (!d || d.status?.privacyStatus !== "public") continue;
      state.videos.push({
        id: d.id,
        title: i.snippet.title,
        description: (i.snippet.description ?? "").slice(0, 600),
        channel: channel.name,
        durationSec: parseDuration(d.contentDetails?.duration),
        embeddable: d.status?.embeddable !== false,
      });
    }
    state.pageToken = page.nextPageToken;
    await writeJson(file, { ...state, complete: false, fetchedAt: new Date().toISOString() });
  } while (state.pageToken);
  await writeJson(file, { ...state, complete: true, fetchedAt: new Date().toISOString() });
  return state.videos;
}

// ------------------------------------------------------------ write a lesson

const lessonFiles = async () => {
  const { readdir } = await import("node:fs/promises");
  const out = [];
  for (const e of await readdir(LESSON_DIR, { withFileTypes: true, recursive: true })) {
    if (e.isFile() && e.name.endsWith(".mjs")) out.push(join(e.parentPath ?? e.path, e.name));
  }
  return out;
};

/** Inserts `videos: [...]` right after the lesson's moduleId line, in whichever level file holds it. */
async function writeVideos(moduleId, videos) {
  const line = `moduleId: "${moduleId}",`;
  for (const file of await lessonFiles()) {
    const src = await readFile(file, "utf8");
    const at = src.indexOf(line);
    if (at < 0) continue;
    const eol = src.indexOf("\n", at);
    const indent = src.slice(src.lastIndexOf("\n", at) + 1, at);
    const next = src.slice(eol + 1, src.indexOf("\n", eol + 1));
    if (next.trim().startsWith("videos:")) throw new Error(`${moduleId} already has videos in ${file}`);
    const block = [
      `${indent}videos: [`,
      ...videos.map((v) => `${indent}  { id: ${JSON.stringify(v.id)}, title: ${JSON.stringify(v.title)}, channel: ${JSON.stringify(v.channel)} },`),
      `${indent}],`,
    ].join("\n");
    await writeFile(file, `${src.slice(0, eol + 1)}${block}\n${src.slice(eol + 1)}`);
    return file;
  }
  throw new Error(`no lesson file has ${line}`);
}

// ---------------------------------------------------------------------- main

const track = args.track?.toLowerCase();
const level = args.level?.toUpperCase();
if (!track || !CHANNELS[track]) {
  console.error("Usage: npm run find:videos -- --track fr|de|en [--level A1] [--module FR-A1-41] [--dry-run] [--refresh]");
  process.exit(1);
}
const channels = CHANNELS[track].filter((c) => c.id);
const unresolved = CHANNELS[track].filter((c) => !c.id).map((c) => c.handle);
if (unresolved.length) console.warn(`  ! no id yet, skipped (fill in with --resolve ${unresolved.join(" ")})`);
if (!channels.length) process.exit(1);

// Module titles, wherever the syllabus nests them (stages, levels, blocks).
const titles = new Map();
(function walk(node) {
  if (Array.isArray(node)) return node.forEach(walk);
  if (!node || typeof node !== "object") return;
  if (typeof node.id === "string" && typeof node.title === "string") titles.set(node.id, node.title);
  Object.values(node).forEach(walk);
})(syllabus);
const prefix = `${track.toUpperCase()}-${level ? `${level}-` : ""}`;
const todo = lessons.filter(
  (l) => l.moduleId.startsWith(prefix) && !(l.videos ?? []).length && (!args.module || l.moduleId === args.module),
);
// A video already shown in another lesson is not offered again.
const used = new Set(lessons.flatMap((l) => (l.videos ?? []).map((v) => v.id)));

if (!todo.length) {
  console.log(`Every written ${prefix}* lesson already has videos.`);
  process.exit(0);
}

const pool = [];
try {
  for (const ch of channels) {
    const videos = await catalog(ch);
    console.log(`  ${ch.name}: ${videos.length} public uploads`);
    pool.push(...videos);
  }
} catch (e) {
  if (!(e instanceof QuotaExhausted)) throw e;
  console.error(`Stopped: ${e.message}. The catalog so far is cached; run again tomorrow to resume.`);
  process.exit(2);
}
console.log(`Quota used today (UTC): ${quota[today]} units.\n`);

let written = 0;
for (const lesson of todo) {
  const title = titles.get(lesson.moduleId);
  if (!title) {
    console.warn(`${lesson.moduleId}: not in the syllabus, skipped`);
    continue;
  }
  const lvl = lesson.moduleId.split("-")[1];
  const picks = pickCandidates(pool, queryTerms(title), lvl, { exclude: used });
  console.log(`${lesson.moduleId}  ${title}`);
  if (!picks.length) {
    console.log("   (nothing from the trusted channels; the lesson keeps the YouTube-search fallback)\n");
    continue;
  }
  for (const { v, score } of picks) {
    console.log(`   ${String(score).padStart(3)}  ${v.id}  ${Math.round(v.durationSec / 60)}m  ${v.channel}: ${v.title}`);
    used.add(v.id);
  }
  if (!args["dry-run"]) {
    const file = await writeVideos(lesson.moduleId, picks.map(({ v }) => ({ id: v.id, title: v.title, channel: v.channel })));
    console.log(`   → ${file.slice(ROOT.length + 1)}`);
    written++;
  }
  console.log();
}
console.log(args["dry-run"] ? "Dry run: nothing written." : `Wrote videos for ${written} lesson(s). Next: npm run check:videos, then read the titles.`);
