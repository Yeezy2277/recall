import { z } from "zod";
import { CEFR_LEVELS, LANG_DOMAINS, type CefrLevel, type LangDomain } from "./content";

/**
 * The languages module: the syllabus (scripts/data/languages), the media
 * ladder, and the progress rules. Pure: data in, decisions out; the store and
 * the database only hold ModuleState rows.
 */

// ---------------------------------------------------------------- syllabus

const ModuleItem = z.object({ id: z.string().regex(/^(EN|FR|DE)-(A1|A2|B1|B2|C1)-\d{2}$/), title: z.string().min(3), bridge: z.string().min(2).optional() });
const AuditItem = z.object({ id: z.string().regex(/^(EN|FR|DE)-AUDIT-\d{1,2}$/), audit: z.literal(true) });

const RawSyllabus = z.object({
  started: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  tracks: z.array(
    z.object({
      id: z.enum(LANG_DOMAINS),
      title: z.string().min(1),
      subtitle: z.string().min(1),
      span: z.string().min(1),
      groups: z.array(z.object({ title: z.string().min(1), items: z.array(z.union([AuditItem, ModuleItem])).min(1) })).min(1),
    }),
  ),
});

export type LangModule = {
  /** FR-A1-03, EN-C1-12, DE-AUDIT-4; never changes once published. */
  id: string;
  track: LangDomain;
  kind: "module" | "audit";
  /** An audit takes the level of the last module it covers. */
  level: CefrLevel;
  title: string;
  bridge: string | null;
  group: string;
  /** Audits: the modules since the previous audit. */
  covers: string[];
};

export type LangTrack = { id: LangDomain; title: string; subtitle: string; span: string; groups: string[]; modules: LangModule[] };
export type Syllabus = { started: string; tracks: LangTrack[] };

/** Validates the syllabus; a duplicate id, a module on the wrong track or an empty checkpoint fails the build. */
export function buildSyllabus(raw: unknown): Syllabus {
  const data = RawSyllabus.parse(raw);
  const problems: string[] = [];
  const seen = new Set<string>();
  const tracks: LangTrack[] = data.tracks.map((t) => {
    const modules: LangModule[] = [];
    let since: LangModule[] = [];
    for (const g of t.groups) {
      for (const item of g.items) {
        if (seen.has(item.id)) problems.push(`${item.id} is listed twice`);
        seen.add(item.id);
        if (!item.id.startsWith(`${t.id.toUpperCase()}-`)) problems.push(`${item.id} sits on the ${t.id} track`);
        if ("audit" in item) {
          const last = since[since.length - 1];
          if (!last) {
            problems.push(`${item.id} has no modules before it`);
            continue;
          }
          modules.push({ id: item.id, track: t.id, kind: "audit", level: last.level, title: `Checkpoint ${item.id.split("-").pop()}`, bridge: null, group: g.title, covers: since.map((m) => m.id) });
          since = [];
        } else {
          const m: LangModule = { id: item.id, track: t.id, kind: "module", level: item.id.split("-")[1] as CefrLevel, title: item.title, bridge: item.bridge ?? null, group: g.title, covers: [] };
          modules.push(m);
          since.push(m);
        }
      }
    }
    return { id: t.id, title: t.title, subtitle: t.subtitle, span: t.span, groups: t.groups.map((g) => g.title), modules };
  });
  for (const id of LANG_DOMAINS) if (!tracks.some((t) => t.id === id)) problems.push(`no ${id} track`);
  if (problems.length) throw new Error(`Invalid languages syllabus:\n  - ${problems.join("\n  - ")}`);
  return { started: data.started, tracks };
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
export function mediaFor(m: LangModule, media: readonly MediaItem[], track: LangTrack, n = 2): MediaItem[] {
  const levels = new Set<CefrLevel>([m.level]);
  if (m.track === "en" && track.groups.indexOf(m.group) < 2) levels.add("B2");
  return media
    .filter((x) => x.track === m.track && x.levels.some((l) => levels.has(l)))
    .sort((a, b) => a.levels.length - b.levels.length)
    .slice(0, n);
}

// ---------------------------------------------------------------- progress

/** The steps of a regular module, in the order they're done. */
export const STEPS = [
  { id: "lesson", label: "Lesson", hint: "Work through the module with /next in Claude Code" },
  { id: "practice", label: "Practice", hint: "The five tasks, solved before looking at the key" },
  { id: "ears", label: "Ears", hint: "One media item through the six-step protocol" },
  { id: "mouth", label: "Mouth", hint: "A one-minute recording or a /pronunciation check" },
  { id: "cards", label: "Cards", hint: "The module's cards studied once in Review" },
] as const;
export type StepId = (typeof STEPS)[number]["id"];
export const ALL_STEPS = (1 << STEPS.length) - 1;

/** A checkpoint below this isn't passed; at LEVEL_UP or better it can close a band. */
export const AUDIT_PASS = 60;
export const AUDIT_LEVEL_UP = 80;

const ms = z.number().int().nonnegative().max(8.64e15);
export const ModuleId = z.string().regex(/^(EN|FR|DE)-(A1|A2|B1|B2|C1|AUDIT)-\d{1,2}$/, "Module ids look like FR-A1-03");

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

export type ModuleStatus = "locked" | "available" | "in-progress" | "completed";

export const MODULE_STATUS_LABEL: Record<ModuleStatus, string> = {
  locked: "Locked",
  available: "Up next",
  "in-progress": "In progress",
  completed: "Completed",
};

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
    if (isDone(st)) out.set(m.id, "completed");
    else if (frontier) out.set(m.id, "locked");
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
  /** The highest band fully completed, its checkpoints at AUDIT_LEVEL_UP or better. */
  reached: CefrLevel | null;
  /** Per CEFR band for FR/DE; per block for English, whose modules are all C1. */
  bars: Bar[];
  lastAudit: { id: string; score: number } | null;
};

export function trackSummary(track: LangTrack, progress: LanguageProgress): TrackSummary {
  const modules = track.modules.filter((m) => m.kind === "module");
  const done = modules.filter((m) => isDone(progress[m.id])).length;
  const current = track.modules.find((m) => !isDone(progress[m.id])) ?? null;

  let reached: CefrLevel | null = null;
  for (const l of CEFR_LEVELS) {
    const band = track.modules.filter((m) => m.level === l);
    if (band.length === 0) continue;
    const ok = band.every((m) => isDone(progress[m.id]) && (m.kind === "module" || (progress[m.id]?.score ?? 0) >= AUDIT_LEVEL_UP));
    if (!ok) break;
    reached = l;
  }

  const levels = [...new Set(modules.map((m) => m.level))];
  const bars: Bar[] =
    levels.length > 1
      ? levels.map((l) => barOf(l, modules.filter((m) => m.level === l), progress))
      : track.groups.map((g) => barOf(g.split(" · ")[0] ?? g, modules.filter((m) => m.group === g), progress));

  let last: { id: string; score: number; at: number } | null = null;
  for (const m of track.modules) {
    const st = progress[m.id];
    if (m.kind === "audit" && st?.score != null && (!last || st.at >= last.at)) last = { id: m.id, score: st.score, at: st.at };
  }
  return { done, total: modules.length, current, reached, bars, lastAudit: last && { id: last.id, score: last.score } };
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
