// Types for the tests; the ranking itself is plain JS run by the find:videos script.
export type RankedVideo = { id: string; title: string; channel: string; description?: string; durationSec: number | null; embeddable?: boolean };
export function fold(s: string): string;
export function queryTerms(title: string): string[];
export function parseDuration(iso: string | undefined): number | null;
export function scoreVideo(video: RankedVideo, terms: string[], level: string): number | null;
export function pickCandidates<V extends RankedVideo>(
  videos: V[],
  terms: string[],
  level: string,
  opts?: { max?: number; perChannel?: number; minScore?: number; exclude?: Set<string> },
): { v: V; score: number }[];
