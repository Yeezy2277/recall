import { sql } from "drizzle-orm";
import { bigint, index, integer, jsonb, pgTable, serial, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

/**
 * Review progress, one row per card the user has studied. Times are epoch
 * milliseconds as in the scheduling core (src/core/schedule), so the same
 * CardState shape moves between the browser cache and the server untouched.
 */
const ms = (name: string) => bigint(name, { mode: "number" });

export const cardProgress = pgTable("card_progress", {
  slug: text("slug").primaryKey(),
  box: integer("box").notNull(),
  due: ms("due").notNull(),
  last: ms("last").notNull(),
  added: ms("added").notNull(),
  reps: integer("reps").notNull(),
  lapses: integer("lapses").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

/** Every rating, append-only: the basis for readiness per goal later. */
export const reviewLog = pgTable(
  "review_log",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull(),
    /** again | hard | good | easy, or studied | knew for the first look at a card. */
    action: text("action").notNull(),
    at: ms("at").notNull(),
  },
  (t) => [index("review_log_slug_at").on(t.slug, t.at)],
);

/** Lessons marked learned on the roadmap ("node/lesson" ids from scripts/data/roadmap). */
export const lessonProgress = pgTable("lesson_progress", {
  lessonId: text("lesson_id").primaryKey(),
  at: ms("at").notNull(),
});

/** Roadmap nodes skipped by passing their test. */
export const nodeTests = pgTable("node_tests", {
  nodeId: text("node_id").primaryKey(),
  at: ms("at").notNull(),
  score: integer("score").notNull(),
});

/**
 * Languages module progress, one row per syllabus module or checkpoint
 * ("FR-A1-03", "DE-AUDIT-2"). `steps` is a bitmask of the module's steps;
 * `at` is the last change, and the later change wins a sync.
 */
export const languageModules = pgTable("language_modules", {
  moduleId: text("module_id").primaryKey(),
  steps: integer("steps").notNull(),
  doneAt: ms("done_at"),
  score: integer("score"),
  at: ms("at").notNull(),
});

/** A module's lesson as Claude wrote it, generated once and reused. JSON matches core/tutor Lesson. */
export const languageLessons = pgTable("language_lessons", {
  moduleId: text("module_id").primaryKey(),
  lesson: jsonb("lesson").notNull(),
  model: text("model").notNull(),
  createdAt: ms("created_at").notNull(),
});

/** A module's listening check as Claude wrote it (core/assess PaperSection), generated once and reused; the grade isn't kept — retaking it is the practice. */
export const languageListening = pgTable("language_listening", {
  moduleId: text("module_id").primaryKey(),
  section: jsonb("section").notNull(),
  model: text("model").notNull(),
  createdAt: ms("created_at").notNull(),
});

/** Lesson videos the learner marked as unfit, per module (YouTube ids); the next candidate plays instead. */
export const languageVideos = pgTable("language_videos", {
  moduleId: text("module_id").primaryKey(),
  skipped: jsonb("skipped").notNull(),
  at: ms("at").notNull(),
});

/** The latest practice attempt per module: answers and verdicts (core/tutor PracticeResult). */
export const languagePractice = pgTable("language_practice", {
  moduleId: text("module_id").primaryKey(),
  answers: jsonb("answers").notNull(),
  results: jsonb("results").notNull(),
  score: integer("score").notNull(),
  graded: text("graded").notNull(),
  at: ms("at").notNull(),
});

/**
 * Checkpoint and mock-exam attempts taken in the app (core/assess Attempt):
 * the paper Claude set, the answers as they are typed, and each part's marks.
 * At most one open attempt per module, so a paper is set once per attempt.
 */
export const languageAttempts = pgTable(
  "language_attempts",
  {
    id: serial("id").primaryKey(),
    moduleId: text("module_id").notNull(),
    paper: jsonb("paper").notNull(),
    answers: jsonb("answers").notNull(),
    plays: jsonb("plays").notNull(),
    revealed: jsonb("revealed").notNull(),
    results: jsonb("results").notNull(),
    /** open | done | abandoned */
    status: text("status").notNull(),
    score: integer("score"),
    model: text("model").notNull(),
    createdAt: ms("created_at").notNull(),
    updatedAt: ms("updated_at").notNull(),
    finishedAt: ms("finished_at"),
  },
  (t) => [index("language_attempts_module").on(t.moduleId, t.createdAt), uniqueIndex("language_attempts_open").on(t.moduleId).where(sql`status = 'open'`)],
);
