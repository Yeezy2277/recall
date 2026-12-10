/**
 * Checks every lesson video against YouTube's oEmbed endpoint (no key):
 * the video still exists, can be embedded, and its channel is the one the
 * lesson names. Network-bound, so it runs on demand and in a weekly CI job,
 * not in `npm run validate`.
 *
 *   npm run check:videos
 */
import { lessons } from "./data/languages/index.mjs";

const norm = (s) => s.toLowerCase().replace(/\s+/g, " ").trim();

async function check(v) {
  const url = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${v.id}`)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
  // 401: embedding disabled by the owner; 404 / 400: removed or private.
  if (res.status === 401) return "can't be embedded";
  if (!res.ok) return `unavailable (HTTP ${res.status})`;
  const data = await res.json();
  if (norm(data.author_name ?? "") !== norm(v.channel)) return `channel is "${data.author_name}", not "${v.channel}"`;
  return null;
}

const all = lessons.flatMap((l) => (l.videos ?? []).map((v) => ({ moduleId: l.moduleId, ...v })));
const problems = [];
for (const v of all) {
  const problem = await check(v).catch((e) => `check failed: ${e.message}`);
  if (problem) problems.push(`${v.moduleId} ${v.id} (${v.title}): ${problem}`);
}
if (problems.length) {
  console.error(`✗ ${problems.length} of ${all.length} lesson video(s) need attention:`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`✓ ${all.length} lesson videos exist, embed and come from the named channel.`);
