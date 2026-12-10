/**
 * Seed Recall with a starter knowledge base — real deep-dives on the portfolio
 * repos, behavioral STAR skeletons, and technical banks. Idempotent by slug.
 *
 *   npm run seed              # create/update, skipping anything unchanged
 *   npm run seed -- --prune   # also delete entries whose slug was removed
 *   npm run seed -- --dry-run # report what would change, write nothing
 *
 * Change-detected: entries that already match are left untouched (no republish),
 * which keeps re-runs fast and well under the CMA rate limit. `--prune` removes
 * orphans left behind by a rename/removal (see the exp-medellin → exp-sao-paulo
 * rename, which this now handles automatically).
 */
import {
  getConfig,
  parseFlags,
  getEnvironment,
  loadBySlug,
  upsertBySlug,
  prune,
  reportStats,
} from "./lib/cma.mjs";

import { topics, questions } from "./data/index.mjs";

/**
 * Language metadata, sent only for language cards: interview cards keep the
 * exact field set they were written with, so re-seeding leaves them unchanged
 * (and works before `npm run migrate:languages` has added the fields).
 */
function langFields(q, f) {
  if (!q.domain || q.domain === "interview") return {};
  const out = { domain: q.domain, cefrLevel: q.cefrLevel, moduleId: q.moduleId, cardType: q.cardType };
  for (const k of ["etymologyBridge", "phoneticsHint", "upgrade", "say"]) if (q[k] != null) out[k] = q[k];
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, f(v)]));
}

async function run() {
  const cfg = getConfig();
  const flags = parseFlags();
  const { LOCALE } = cfg;
  const f = (v) => ({ [LOCALE]: v });
  const link = (id) => ({ sys: { type: "Link", linkType: "Entry", id } });

  // Fail fast on bad data (broken `related`/`topic` refs, duplicate slugs)
  // before touching Contentful — the same check CI runs. Dynamic import keeps
  // the seed ⇄ validator module graph acyclic.
  const { validateContent } = await import("./validate-content.mjs");
  const { syllabus, lessons } = await import("./data/languages/index.mjs");
  validateContent({ topics, questions, syllabus, lessons });

  const env = await getEnvironment(cfg);
  const topicCache = await loadBySlug(env, "prepTopic", LOCALE);
  const questionCache = await loadBySlug(env, "prepQuestion", LOCALE);

  const stats = { created: 0, updated: 0, unchanged: 0, deleted: 0 };
  let linked = 0;

  // Pass 1: topics.
  const topicId = {};
  for (const t of topics) {
    const e = await upsertBySlug(env, topicCache, "prepTopic", t.slug, {
      title: f(t.title), slug: f(t.slug), emoji: f(t.emoji ?? ""),
      description: f(t.description ?? ""), order: f(t.order ?? 100),
    }, { locale: LOCALE, stats, dryRun: flags.dryRun });
    topicId[t.slug] = (e ?? topicCache.get(t.slug))?.sys.id;
  }

  // Pass 2: questions without relations. Creates any new entries so their ids
  // exist before Pass 3 wires `related` (which points at other questions).
  const qId = {};
  for (const q of questions) {
    const e = await upsertBySlug(env, questionCache, "prepQuestion", q.slug, {
      prompt: f(q.prompt), slug: f(q.slug),
      topic: f(link(topicId[q.topic])),
      kind: f(q.kind), difficulty: f(q.difficulty ?? "medium"),
      shortAnswer: f(q.shortAnswer ?? ""), answer: f(q.answer ?? ""),
      tags: f(q.tags ?? []),
      ...langFields(q, f),
    }, { locale: LOCALE, stats, dryRun: flags.dryRun });
    qId[q.slug] = (e ?? questionCache.get(q.slug))?.sys.id;
  }

  // Pass 3: link `related` — writes only when the resolved link set changed.
  for (const q of questions) {
    const entry = questionCache.get(q.slug);
    if (!entry) continue; // dry-run: entry not created yet
    const desired = (q.related ?? []).filter((s) => qId[s]).map((s) => link(qId[s]));
    const current = entry.fields.related?.[LOCALE] ?? [];
    const same =
      JSON.stringify(current.map((l) => l.sys?.id)) ===
      JSON.stringify(desired.map((l) => l.sys.id));
    if (same && entry.isPublished() && !entry.isUpdated()) continue;
    linked++;
    if (flags.dryRun) continue;
    entry.fields.related = f(desired);
    const updated = await (await entry.update()).publish();
    questionCache.set(q.slug, updated);
  }

  // Pass 4: prune orphans left by renamed/removed slugs.
  if (flags.prune) {
    stats.deleted += await prune(topicCache, topics.map((t) => t.slug), {
      dryRun: flags.dryRun, label: "topic",
    });
    stats.deleted += await prune(questionCache, questions.map((q) => q.slug), {
      dryRun: flags.dryRun, label: "question",
    });
  } else {
    const orphans = questions.length && [...questionCache.keys()].filter(
      (s) => !questions.some((q) => q.slug === s),
    );
    if (orphans && orphans.length) {
      console.log(
        `note: ${orphans.length} orphan question(s) in Contentful not in the ` +
          `dataset — run \`npm run seed -- --prune\` to remove them.`,
      );
    }
  }

  console.log(
    `${flags.dryRun ? "[dry-run] " : ""}topics ${topics.length}, ` +
      `questions ${questions.length}, relation writes ${linked}`,
  );
  reportStats(stats, { dryRun: flags.dryRun });
}

// Export the assembled dataset so `validate-content.mjs` can check it without
// Contentful credentials (used by CI). Only run the seed when executed directly.
export { topics, questions };

if (import.meta.url === `file://${process.argv[1]}`) {
  run().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
