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

/**
 * Returns an array of human-readable problems. Throws when `throwOnError` and
 * any exist, so the seed aborts before writing.
 */
export function validateContent({ topics, questions }, { throwOnError = true } = {}) {
  const errors = [];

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
  const errors = validateContent({ topics, questions }, { throwOnError: false });
  if (errors.length) {
    console.error(`✗ ${errors.length} content problem(s):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`✓ content OK — ${topics.length} topics, ${questions.length} questions, all links resolve.`);
}
