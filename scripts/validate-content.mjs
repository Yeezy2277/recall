/**
 * Content-integrity checks for the Recall knowledge base.
 *
 * The `related` and `topic` fields are string slugs with nothing at the type
 * level guaranteeing they resolve — a typo or a rename (e.g. exp-medellin →
 * exp-sao-paulo) silently ships a broken link. This asserts the graph is sound
 * before it ever reaches Contentful.
 *
 *   npm run validate        # CLI, no credentials needed (used in CI)
 *   import { validateContent } from "./validate-content.mjs"  // used by seed
 */

const VALID_KINDS = new Set(["repo", "behavioral", "technical"]);
const VALID_DIFFICULTY = new Set(["easy", "medium", "hard"]);
const VALID_DOMAINS = new Set(["interview", "en", "fr", "de", "es", "pt"]);
const VALID_LEVELS = new Set(["A1", "A2", "B1", "B2", "C1"]);
const VALID_CARD_TYPES = new Set(["etymology", "grammar", "false-friend", "en-upgrade", "dialogue", "pronunciation"]);

/**
 * Returns an array of human-readable problems. Throws when `throwOnError` and
 * any exist, so the seed aborts before writing.
 */
export function validateContent({ topics, questions, syllabus, lessons = [] }, { throwOnError = true } = {}) {
  const errors = [];
  const moduleIds = new Set(
    (syllabus?.tracks ?? []).flatMap((t) => t.groups.flatMap((g) => g.items.filter((i) => !i.audit && !i.exam).map((i) => i.id))),
  );

  // Topics: unique slugs, required fields.
  const topicSlugs = new Set();
  for (const t of topics) {
    if (!t.slug) errors.push(`topic missing slug: ${JSON.stringify(t)}`);
    else if (topicSlugs.has(t.slug)) errors.push(`duplicate topic slug: ${t.slug}`);
    else topicSlugs.add(t.slug);
    if (!t.title) errors.push(`topic ${t.slug} missing title`);
  }

  // Questions: unique slugs, resolvable topic, valid enums, required text.
  const questionSlugs = new Set();
  for (const q of questions) {
    if (!q.slug) {
      errors.push(`question missing slug: ${q.prompt ?? JSON.stringify(q)}`);
      continue;
    }
    if (questionSlugs.has(q.slug)) errors.push(`duplicate question slug: ${q.slug}`);
    else questionSlugs.add(q.slug);

    if (!q.prompt) errors.push(`question ${q.slug} missing prompt`);
    if (!q.topic) errors.push(`question ${q.slug} missing topic`);
    else if (!topicSlugs.has(q.topic)) {
      errors.push(`question ${q.slug} → unknown topic "${q.topic}"`);
    }
    if (q.kind && !VALID_KINDS.has(q.kind)) {
      errors.push(`question ${q.slug} → invalid kind "${q.kind}"`);
    }
    if (q.difficulty && !VALID_DIFFICULTY.has(q.difficulty)) {
      errors.push(`question ${q.slug} → invalid difficulty "${q.difficulty}"`);
    }
  }

  // Language cards: their metadata, and a module that exists on their own track.
  for (const q of questions) {
    if (!q.domain || q.domain === "interview") continue;
    if (!VALID_DOMAINS.has(q.domain)) {
      errors.push(`question ${q.slug} → invalid domain "${q.domain}"`);
      continue;
    }
    if (q.topic !== `lang-${q.domain}`) errors.push(`question ${q.slug} → a ${q.domain} card belongs to topic lang-${q.domain}`);
    if (!VALID_LEVELS.has(q.cefrLevel)) errors.push(`question ${q.slug} → invalid cefrLevel "${q.cefrLevel}"`);
    if (!VALID_CARD_TYPES.has(q.cardType)) errors.push(`question ${q.slug} → invalid cardType "${q.cardType}"`);
    if (!moduleIds.has(q.moduleId)) errors.push(`question ${q.slug} → unknown moduleId "${q.moduleId}"`);
    else if (!q.moduleId.startsWith(`${q.domain.toUpperCase()}-`)) errors.push(`question ${q.slug} → module ${q.moduleId} is not on the ${q.domain} track`);
    if (q.cardType === "en-upgrade" && !q.upgrade) errors.push(`question ${q.slug} → an en-upgrade card needs upgrade { b2, c1, context }`);
  }

  // Pre-written lessons: a real module, once; five tasks in the fixed order; 4-10 cards named after the module.
  const TASK_ORDER = ["recognize", "transform", "produce", "translate", "speak"];
  const lessonIds = new Set();
  for (const l of lessons) {
    const id = l.moduleId;
    if (!moduleIds.has(id)) {
      errors.push(`lesson ${id} → unknown module`);
      continue;
    }
    if (lessonIds.has(id)) errors.push(`lesson ${id} → written twice`);
    lessonIds.add(id);
    for (const f of ["goal", "body", "traps"]) if (typeof l[f] !== "string" || l[f].trim().length < 20) errors.push(`lesson ${id} → "${f}" is missing or too short`);
    const kinds = (l.tasks ?? []).map((t) => t.kind).join(",");
    if (kinds !== TASK_ORDER.join(",")) errors.push(`lesson ${id} → tasks must be ${TASK_ORDER.join(", ")} (got ${kinds || "none"})`);
    for (const [i, t] of (l.tasks ?? []).entries()) {
      if (!t.prompt || !t.reference || !Array.isArray(t.points) || t.points.length === 0 || t.points.length > 6) errors.push(`lesson ${id} → task ${i + 1} needs prompt, reference and 1-6 points`);
    }
    const vids = l.videos ?? [];
    if (vids.length > 3) errors.push(`lesson ${id} → at most 3 videos (has ${vids.length})`);
    for (const v of vids) {
      if (!/^[A-Za-z0-9_-]{11}$/.test(v.id ?? "")) errors.push(`lesson ${id} → video id "${v.id}" isn't a YouTube id`);
      if (!v.title || !v.channel) errors.push(`lesson ${id} → video ${v.id} needs title and channel`);
    }
    if (new Set(vids.map((v) => v.id)).size !== vids.length) errors.push(`lesson ${id} → a video is listed twice`);
    const n = l.cards?.length ?? 0;
    if (n < 4 || n > 10) errors.push(`lesson ${id} → needs 4-10 cards (has ${n})`);
    for (const c of l.cards ?? []) {
      if (!c.slug?.startsWith(`${id.toLowerCase()}-`)) errors.push(`lesson ${id} → card slug "${c.slug}" must start with ${id.toLowerCase()}-`);
      if (!c.shortAnswer || !c.answer) errors.push(`lesson ${id} → card ${c.slug} needs shortAnswer and answer`);
    }
  }

  // `related` links must resolve to a real question, and shouldn't self-link.
  for (const q of questions) {
    for (const rel of q.related ?? []) {
      if (rel === q.slug) errors.push(`question ${q.slug} lists itself in related`);
      else if (!questionSlugs.has(rel)) {
        errors.push(`question ${q.slug} → broken related link "${rel}"`);
      }
    }
  }

  if (errors.length && throwOnError) {
    throw new Error(
      `Content validation failed (${errors.length}):\n  - ${errors.join("\n  - ")}`,
    );
  }
  return errors;
}

// CLI: validate the full dataset with no Contentful credentials.
if (import.meta.url === `file://${process.argv[1]}`) {
  const { topics, questions } = await import("./seed.mjs");
  const { syllabus, lessons } = await import("./data/languages/index.mjs");
  const errors = validateContent({ topics, questions, syllabus, lessons }, { throwOnError: false });
  if (errors.length) {
    console.error(`✗ ${errors.length} content problem(s):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`✓ content OK — ${topics.length} topics, ${questions.length} questions, ${lessons.length} lessons, all links resolve.`);
}
