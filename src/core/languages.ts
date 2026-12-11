import { z } from "zod";
import { CEFR_LEVELS, LANG_DOMAINS, type CefrLevel, type LangDomain } from "./content";

/**
 * The languages module: the syllabus (scripts/data/languages), the media
 * ladder, and the progress rules. Pure: data in, decisions out; the store and
 * the database only hold ModuleState rows.
 */

// ---------------------------------------------------------------- syllabus

/**
 * Each track is aligned to an exam family: DELF/DALF for French, Goethe /
 * TestDaF for German, Cambridge C1 Advanced (+ IELTS 8.0 and interview work)
 * for English. A track names its skill vocabulary once; every module says
 * which of those skills it trains and what the learner can do after it.
 */
const Skill = z.object({ id: z.string().min(2), label: z.string().min(2) });

const ExamSpec = z.object({
  /** "DELF / DALF", "Goethe-Zertifikat / TestDaF", "Cambridge C1 Advanced". */
  family: z.string().min(2),
  skills: z.array(Skill).min(2),
  /** Labels a module may carry besides the family, e.g. IELTS 8.0 on English. */
  standards: z.array(z.string().min(2)).optional(),
});

const ModuleItem = z.object({
  // Numbers run on per track and are never reused; a module added later takes
  // the next free number and gets its place from where it sits in the list.
  id: z.string().regex(/^(EN|FR|DE|ES|PT)-(A1|A2|B1|B2|C1)-\d{2,3}$/),
  title: z.string().min(3),
  bridge: z.string().min(2).optional(),
  skills: z.array(z.string()).min(1),
  canDo: z.string().min(10),
  standards: z.array(z.string()).optional(),
});
const AuditItem = z.object({ id: z.string().regex(/^(EN|FR|DE|ES|PT)-AUDIT-\d{1,2}$/), audit: z.literal(true) });
const ExamItem = z.object({
  id: z.string().regex(/^(EN|FR|DE|ES|PT)-EXAM-(A1|A2|B1|B2|C1|\d)$/),
  exam: z.object({
    title: z.string().min(3),
    /** The papers scored, each out of 100 / parts.length; the total is out of 100. */
    parts: z.array(z.string()).min(1),
    pass: z.number().int().min(1).max(100),
    /** The least a single part may score, in its own points; 0 when only the total counts. */
    partMin: z.number().int().min(0).default(0),
    /** The CEFR level a pass certifies; absent for block mocks inside a level. */
    certifies: z.enum(CEFR_LEVELS).optional(),
    /** Covers the whole track instead of the modules since the previous exam. */
    final: z.literal(true).optional(),
  }),
});

const RawSyllabus = z.object({
  started: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  tracks: z.array(
    z.object({
      id: z.enum(LANG_DOMAINS),
      title: z.string().min(1),
      subtitle: z.string().min(1),
      span: z.string().min(1),
      exam: ExamSpec,
      groups: z.array(z.object({ title: z.string().min(1), items: z.array(z.union([AuditItem, ExamItem, ModuleItem])).min(1) })).min(1),
    }),
  ),
});

/** Where a module sits against its exam: the "DELF Alignment" block on its page. */
export type Alignment = { level: CefrLevel; skills: string[]; standards: string[]; canDo: string };

export type Exam = { title: string; parts: string[]; partMax: number; pass: number; partMin: number; certifies: CefrLevel | null; final: boolean };

export type LangModule = {
  /** FR-A1-03, DE-AUDIT-4, FR-EXAM-B1; never changes once published. */
  id: string;
  track: LangDomain;
  kind: "module" | "audit" | "exam";
  /** Checkpoints and exams take the level of the last module they cover. */
  level: CefrLevel;
  title: string;
  /**
   * Where it sits, for display: a module's number within its level (5 for the
   * fifth A1 module, whatever its id), a checkpoint's number within the track,
   * 0 for an exam. Ids keep their original numbers, so they can't show order.
   */
  place: number;
  bridge: string | null;
  group: string;
  /** Checkpoints: the modules since the previous checkpoint or exam. Exams: since the previous exam (final: the whole track). */
  covers: string[];
  align: Alignment | null;
  exam: Exam | null;
};

export type LangTrack = {
  id: LangDomain;
  title: string;
  subtitle: string;
  span: string;
  family: string;
  skills: { id: string; label: string }[];
  groups: string[];
  modules: LangModule[];
};
export type Syllabus = { started: string; tracks: LangTrack[] };

/**
 * Validates the syllabus. A duplicate id, a module on the wrong track, a skill
 * the track doesn't define, an empty checkpoint or an exam whose points don't
 * add up to 100 fails the build.
 */
export function buildSyllabus(raw: unknown): Syllabus {
  const data = RawSyllabus.parse(raw);
  const problems: string[] = [];
  const seen = new Set<string>();
  const tracks: LangTrack[] = data.tracks.map((t) => {
    const modules: LangModule[] = [];
    const skillIds = new Set(t.exam.skills.map((s) => s.id));
    const standards = new Set(t.exam.standards ?? []);
    let sinceAudit: LangModule[] = [];
    let sinceExam: LangModule[] = [];
    let lastModule: LangModule | undefined;
    const perLevel = new Map<CefrLevel, number>();
    let checkpoints = 0;
    for (const g of t.groups) {
      for (const item of g.items) {
        if (seen.has(item.id)) problems.push(`${item.id} is listed twice`);
        seen.add(item.id);
        if (!item.id.startsWith(`${t.id.toUpperCase()}-`)) problems.push(`${item.id} sits on the ${t.id} track`);
        const last = lastModule;
        if ("audit" in item) {
          if (!sinceAudit.length) {
            problems.push(`${item.id} has no modules before it`);
            continue;
          }
          checkpoints += 1;
          modules.push({ id: item.id, track: t.id, kind: "audit", level: last!.level, title: `Checkpoint ${checkpoints}`, place: checkpoints, bridge: null, group: g.title, covers: sinceAudit.map((m) => m.id), align: null, exam: null });
          sinceAudit = [];
        } else if ("exam" in item) {
          const e = item.exam;
          const covers = e.final ? modules.filter((m) => m.kind === "module") : sinceExam;
          if (!covers.length || !last) {
            problems.push(`${item.id} has no modules before it`);
            continue;
          }
          if (100 % e.parts.length) problems.push(`${item.id}: ${e.parts.length} parts don't split 100 points evenly`);
          for (const p of e.parts) if (!skillIds.has(p)) problems.push(`${item.id}: part "${p}" isn't a ${t.id} skill`);
          const partMax = 100 / e.parts.length;
          if (e.partMin > partMax) problems.push(`${item.id}: partMin ${e.partMin} is above a part's ${partMax} points`);
          if (e.certifies && !item.id.endsWith(e.certifies)) problems.push(`${item.id} certifies ${e.certifies}; its id should end with it`);
          modules.push({
            id: item.id,
            track: t.id,
            kind: "exam",
            level: e.certifies ?? last.level,
            title: e.title,
            place: 0,
            bridge: null,
            group: g.title,
            covers: covers.map((m) => m.id),
            align: null,
            exam: { title: e.title, parts: e.parts, partMax, pass: e.pass, partMin: e.partMin, certifies: e.certifies ?? null, final: e.final ?? false },
          });
          sinceExam = [];
          sinceAudit = [];
        } else {
          for (const sk of item.skills) if (!skillIds.has(sk)) problems.push(`${item.id}: skill "${sk}" isn't a ${t.id} skill`);
          for (const st of item.standards ?? []) if (!standards.has(st)) problems.push(`${item.id}: standard "${st}" isn't listed for ${t.id}`);
          const level = item.id.split("-")[1] as CefrLevel;
          if (last && CEFR_LEVELS.indexOf(level) < CEFR_LEVELS.indexOf(last.level)) problems.push(`${item.id} (${level}) comes after ${last.id} (${last.level})`);
          perLevel.set(level, (perLevel.get(level) ?? 0) + 1);
          const m: LangModule = {
            id: item.id,
            track: t.id,
            kind: "module",
            level,
            title: item.title,
            place: perLevel.get(level)!,
            bridge: item.bridge ?? null,
            group: g.title,
            covers: [],
            align: { level, skills: item.skills, standards: item.standards ?? [], canDo: item.canDo },
            exam: null,
          };
          modules.push(m);
          lastModule = m;
          sinceAudit.push(m);
          sinceExam.push(m);
        }
      }
    }
    return { id: t.id, title: t.title, subtitle: t.subtitle, span: t.span, family: t.exam.family, skills: t.exam.skills, groups: t.groups.map((g) => g.title), modules };
  });
  for (const id of LANG_DOMAINS) if (!tracks.some((t) => t.id === id)) problems.push(`no ${id} track`);
  if (problems.length) throw new Error(`Invalid languages syllabus:\n  - ${problems.join("\n  - ")}`);
  return { started: data.started, tracks };
}

const CAE_MODE: Record<string, string> = { "Use of English": "UseOfEnglish", Reading: "UseOfEnglish", Writing: "Writing", Listening: "Listening", Speaking: "Speaking" };

/** The Claude Code command that runs this item: the lesson, the checkpoint, or the track's own mock. */
export function commandFor(m: LangModule): string {
  const T = m.track.toUpperCase();
  if (m.kind === "module") return `/next ${T}`;
  if (m.kind === "audit" || !m.exam) return `/audit ${T}`;
  if (m.track === "fr") return `/delf-mock ${m.level} FULL`;
  if (m.track === "de") return `/goethe-mock ${m.level} FULL`;
  if (m.id === "EN-EXAM-5") return "/ielts-mock FULL";
  if (m.id === "EN-EXAM-6") return "Take it here — a personal diagnostic, not a Claude Code skill.";
  if (m.exam.certifies === "B2") return "/cae-mock B2 FULL";
  const full = m.exam.parts.length === Object.keys(CAE_MODE).length;
  return `/cae-mock ${full ? "FULL" : [...new Set(m.exam.parts.map((p) => CAE_MODE[p] ?? p))].join("+")}`;
}

/** The short code shown for an item: "A1·05" for a module, "✓3" for a checkpoint, the exam's id otherwise. */
export function moduleCode(m: Pick<LangModule, "kind" | "level" | "place" | "id">): string {
  if (m.kind === "module") return `${m.level}·${String(m.place).padStart(2, "0")}`;
  if (m.kind === "audit") return `✓${m.place}`;
  return m.id.replace(/^(EN|FR|DE|ES|PT)-/, "");
}

/** A skill id spelled out for the page ("CO" → "Compréhension de l'oral"). */
export function skillLabel(track: LangTrack, id: string): string {
  return track.skills.find((s) => s.id === id)?.label ?? id;
}

export function findModule(s: Syllabus, id: string): LangModule | undefined {
  for (const t of s.tracks) for (const m of t.modules) if (m.id === id) return m;
  return undefined;
}

/** Previous and next item on the same track. */
export function siblings(track: LangTrack, id: string): { prev: LangModule | null; next: LangModule | null } {
  const i = track.modules.findIndex((m) => m.id === id);
  return { prev: track.modules[i - 1] ?? null, next: i >= 0 ? (track.modules[i + 1] ?? null) : null };
}

/** URL segments are lowercase: /lang/fr/fr-a1-03. */
export const toSlug = (id: string) => id.toLowerCase();
export const fromSlug = (slug: string) => slug.toUpperCase();

// ---------------------------------------------------------------- media

export const MediaItem = z.object({
  track: z.enum(LANG_DOMAINS),
  levels: z.array(z.enum(CEFR_LEVELS)).min(1),
  name: z.string().min(2),
  format: z.string().min(2),
  use: z.string().min(5),
});
export type MediaItem = z.infer<typeof MediaItem>;

export function buildMedia(raw: readonly unknown[]): MediaItem[] {
  return z.array(MediaItem).parse(raw);
}

/**
 * Up to `n` rungs for a module: the ones on its track that fit its level,
 * the most specific (fewest levels) first. English modules are all C1 on the
 * syllabus, so its first two blocks also take the B2 rungs.
 */
export function mediaFor(m: LangModule, media: readonly MediaItem[], n = 2): MediaItem[] {
  return media
    .filter((x) => x.track === m.track && x.levels.includes(m.level))
    .sort((a, b) => a.levels.length - b.levels.length)
    .slice(0, n);
}

// ---------------------------------------------------------------- progress

/** The steps of a regular module, in the order they're done. */
export const STEPS = [
  { id: "lesson", label: "Lesson", hint: "Read the module's lesson on this page" },
  { id: "practice", label: "Practice", hint: "The five tasks, solved before looking at the key" },
  { id: "ears", label: "Ears", hint: "One media item through the six-step protocol" },
  { id: "mouth", label: "Mouth", hint: "A one-minute recording or a /pronunciation check" },
  { id: "cards", label: "Cards", hint: "The module's cards studied once in Review" },
] as const;
export type StepId = (typeof STEPS)[number]["id"];
export const ALL_STEPS = (1 << STEPS.length) - 1;

/** A mid-level checkpoint below this isn't passed; at STRONG or better it needs no repair week. Levels close on their exam. */
export const AUDIT_PASS = 60;
export const AUDIT_STRONG = 80;

const ms = z.number().int().nonnegative().max(8.64e15);
export const ModuleId = z
  .string()
  .regex(/^(EN|FR|DE|ES|PT)-((A1|A2|B1|B2|C1)-\d{2,3}|AUDIT-\d{1,2}|EXAM-(A1|A2|B1|B2|C1|\d))$/, "Module ids look like FR-A1-03, FR-AUDIT-2 or FR-EXAM-B1");

export const ModuleState = z.object({
  steps: z.number().int().min(0).max(ALL_STEPS),
  doneAt: ms.nullable(),
  score: z.number().int().min(0).max(100).nullable(),
  /** When this row last changed; the later change wins a sync. */
  at: ms,
});
export type ModuleState = z.infer<typeof ModuleState>;
export type LanguageProgress = Record<string, ModuleState>;

export const LanguagesBody = z.object({
  modules: z.record(ModuleId, ModuleState).refine((m) => Object.keys(m).length <= 500, "Too many modules in one sync"),
});
export type LanguagesBody = z.infer<typeof LanguagesBody>;
export type LanguagesResponse = ({ enabled: true } & LanguagesBody) | { enabled: false; reason: string };

/**
 * The later change to a module wins. Roadmap lessons keep the first time
 * instead, but a module can be reopened or a step unticked, and "first wins"
 * would quietly undo that on the next sync.
 */
export function mergeLanguages(a: LanguageProgress, b: LanguageProgress): LanguageProgress {
  const out = { ...a };
  for (const [id, st] of Object.entries(b)) {
    const cur = out[id];
    if (!cur || st.at > cur.at) out[id] = st;
  }
  return out;
}

const BLANK: ModuleState = { steps: 0, doneAt: null, score: null, at: 0 };
const bit = (step: StepId) => 1 << STEPS.findIndex((s) => s.id === step);

export function hasStep(st: ModuleState | undefined, step: StepId): boolean {
  return Boolean(st && st.steps & bit(step));
}

export function toggleStep(st: ModuleState | undefined, step: StepId, now: number): ModuleState {
  const cur = st ?? BLANK;
  return { ...cur, steps: cur.steps ^ bit(step), at: now };
}

/** Ticks a step the app saw done (a graded practice); unchanged when it already is, so a sync isn't wasted. */
export function markStep(st: ModuleState | undefined, step: StepId, now: number): ModuleState | undefined {
  return hasStep(st, step) ? st : toggleStep(st, step, now);
}

/** Completing ticks every step; reopening keeps the ticks, so a misclick loses nothing. */
export function setDone(st: ModuleState | undefined, done: boolean, now: number): ModuleState {
  const cur = st ?? BLANK;
  return done ? { ...cur, steps: ALL_STEPS, doneAt: cur.doneAt ?? now, at: now } : { ...cur, doneAt: null, at: now };
}

/** A checkpoint counts from AUDIT_PASS; a lower score is kept so the retake shows. */
export function recordAudit(st: ModuleState | undefined, score: number, now: number): ModuleState {
  const cur = st ?? BLANK;
  const s = Math.max(0, Math.min(100, Math.round(score)));
  return { ...cur, score: s, doneAt: s >= AUDIT_PASS ? (cur.doneAt ?? now) : null, at: now };
}

export type ExamVerdict = { score: number; passed: boolean; weak: string[] };

/**
 * Scores a mock the way the real exam does: the total against the pass mark,
 * and every part against its own floor (DELF/DALF 5/25; Goethe B1-C1 each
 * module at 60%). `parts` is in the exam's order, each out of exam.partMax.
 */
export function scoreExam(exam: Exam, parts: readonly number[]): ExamVerdict {
  if (parts.length !== exam.parts.length) throw new Error(`Expected ${exam.parts.length} part scores, got ${parts.length}`);
  const clamped = parts.map((p) => Math.max(0, Math.min(exam.partMax, Math.round(p))));
  const score = clamped.reduce((a, b) => a + b, 0);
  const weak = exam.parts.filter((_, i) => clamped[i]! < exam.partMin);
  return { score, passed: score >= exam.pass && weak.length === 0, weak };
}

/** Like recordAudit, but done follows the exam's own rule rather than a flat 60%. */
export function recordExam(st: ModuleState | undefined, verdict: ExamVerdict, now: number): ModuleState {
  const cur = st ?? BLANK;
  return { ...cur, score: verdict.score, doneAt: verdict.passed ? (cur.doneAt ?? now) : null, at: now };
}

export type ModuleStatus = "locked" | "available" | "in-progress" | "completed";

const isDone = (st: ModuleState | undefined) => st?.doneAt != null;

/**
 * Sequential by design: everything after the first unfinished item is locked,
 * so there is never a choice of what to do next. Items completed out of order
 * (from the CLI, say) still show as completed.
 */
export function trackStatuses(track: LangTrack, progress: LanguageProgress): Map<string, ModuleStatus> {
  const out = new Map<string, ModuleStatus>();
  let frontier = false;
  for (const m of track.modules) {
    const st = progress[m.id];
    const started = Boolean(st && (st.steps > 0 || st.score != null));
    if (isDone(st)) out.set(m.id, "completed");
    // A module added to the syllabus before one already started becomes the
    // frontier; the started one stays open instead of locking mid-way.
    else if (frontier) out.set(m.id, started ? "in-progress" : "locked");
    else {
      frontier = true;
      out.set(m.id, st && (st.steps > 0 || st.score != null) ? "in-progress" : "available");
    }
  }
  return out;
}

export type Bar = { label: string; done: number; total: number };

export type TrackSummary = {
  done: number;
  total: number;
  /** The first unfinished module or checkpoint. */
  current: LangModule | null;
  /** The highest level whose exam is passed. */
  reached: CefrLevel | null;
  /** Per CEFR band; per group on a track whose modules share one level. */
  bars: Bar[];
  /** The latest checkpoint or exam scored. */
  lastScore: { id: string; score: number; passed: boolean } | null;
};

export function trackSummary(track: LangTrack, progress: LanguageProgress): TrackSummary {
  const modules = track.modules.filter((m) => m.kind === "module");
  const done = modules.filter((m) => isDone(progress[m.id])).length;
  const current = track.modules.find((m) => !isDone(progress[m.id])) ?? null;

  // A level is reached when its exam is passed; the path is sequential, so
  // everything before it is done too.
  let reached: CefrLevel | null = null;
  for (const m of track.modules) if (m.exam?.certifies && isDone(progress[m.id])) reached = m.exam.certifies;

  const levels = [...new Set(modules.map((m) => m.level))];
  const bars: Bar[] =
    levels.length > 1
      ? levels.map((l) => barOf(l, modules.filter((m) => m.level === l), progress))
      : track.groups.map((g) => barOf(g.split(" · ")[0] ?? g, modules.filter((m) => m.group === g), progress));

  let last: { id: string; score: number; passed: boolean; at: number } | null = null;
  for (const m of track.modules) {
    const st = progress[m.id];
    if (m.kind !== "module" && st?.score != null && (!last || st.at >= last.at)) last = { id: m.id, score: st.score, passed: st.doneAt != null, at: st.at };
  }
  return { done, total: modules.length, current, reached, bars, lastScore: last && { id: last.id, score: last.score, passed: last.passed } };
}

function barOf(label: string, modules: LangModule[], progress: LanguageProgress): Bar {
  return { label, done: modules.filter((m) => isDone(progress[m.id])).length, total: modules.length };
}

// ---------------------------------------------------------------- schedule

/** Week 1 starts on the syllabus start date (a UTC calendar day); 0 before it. */
export function weekOf(started: string, now: number): number {
  const start = Date.parse(`${started}T00:00:00Z`);
  if (!(now >= start)) return 0;
  return Math.floor((now - start) / (7 * 86_400_000)) + 1;
}

/** Every eighth week is a deload: half the time, review and conversation only. */
export const DELOAD_EVERY = 8;
export const isDeload = (week: number) => week > 0 && week % DELOAD_EVERY === 0;
/** The deload week on or after `week` (so during a deload week, that week). */
export function nextDeload(week: number): number {
  return Math.ceil(Math.max(week, 1) / DELOAD_EVERY) * DELOAD_EVERY;
}

export type Slot = { id: string; when: string; track: LangDomain | "all"; minutes: string; what: string };

/** The fixed week: 10 h for French, 10 h for German, English folded into the workday. */
export const WEEK_TEMPLATE: Slot[] = [
  { id: "morning", when: "Morning, Mon–Sat", track: "de", minutes: "90 min", what: "German module: lesson → drills → media" },
  { id: "workday", when: "Workday, Mon–Fri", track: "en", minutes: "20–30 min", what: "One English upgrade on real material: a Slack message, a PR, a STAR story" },
  { id: "evening", when: "Evening, Mon–Sat", track: "fr", minutes: "90 min", what: "French module: lesson → drills → media" },
  { id: "sunday", when: "Sunday", track: "all", minutes: "2–3 h", what: "The week's hardest topic, a checkpoint if one is due, one live conversation" },
];
