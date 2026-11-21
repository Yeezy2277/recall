import { z } from "zod";
import type { Progress } from "./schedule";

/**
 * The wire format between the browser cache and /api/progress. Validated on
 * the server: the body comes from the browser, and slugs end up as keys.
 */
const ms = z.number().int().nonnegative().max(8.64e15);

export const CardStateWire = z.object({
  box: z.number().int().min(0).max(6),
  due: ms,
  last: ms,
  added: ms,
  reps: z.number().int().nonnegative().max(100_000),
  lapses: z.number().int().nonnegative().max(100_000),
});

export const Slug = z.string().regex(/^[a-z0-9][a-z0-9-]{0,119}$/, "Card slugs are lowercase words joined by hyphens");

export const LOG_ACTIONS = ["again", "hard", "good", "easy", "studied", "knew"] as const;
export type LogAction = (typeof LOG_ACTIONS)[number];
export type LogEntry = { slug: string; action: LogAction; at: number };

export const SyncBody = z.object({
  cards: z.record(Slug, CardStateWire).refine((c) => Object.keys(c).length <= 5000, "Too many cards in one sync"),
  log: z.array(z.object({ slug: Slug, action: z.enum(LOG_ACTIONS), at: ms })).max(500).default([]),
});
export type SyncBody = z.infer<typeof SyncBody>;

export type SyncResponse = { enabled: true; cards: Progress } | { enabled: false; reason: string };
