import { apiError } from "./api";
import { serverEnv } from "./env";
import type { NextResponse } from "next/server";

/**
 * One Messages API call with fetch (no SDK). Either the parsed JSON body or a
 * ready error response that says what happened and what to do.
 */
export async function askClaude(body: unknown, timeoutMs: number, what: string): Promise<{ ok: true; json: unknown } | { ok: false; response: NextResponse }> {
  const key = serverEnv().anthropicKey;
  if (!key) return { ok: false, response: apiError(503, "claude_off", "Claude isn't connected: set ANTHROPIC_API_KEY on the server.") };
  let res: Response;
  try {
    res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2026-10-21",
        "anthropic-beta": "server-side-fallback-2026-07-01",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch {
    return { ok: false, response: apiError(504, "claude_unreachable", `Couldn't reach Claude for the ${what}, or it took too long. Try again.`) };
  }
  if (res.status === 429) return { ok: false, response: apiError(429, "claude_busy", "Claude is rate-limiting right now. Try again in a minute.") };
  if (!res.ok) return { ok: false, response: apiError(502, "claude_failed", `Claude answered ${res.status} to the ${what}. Try again.`) };
  return { ok: true, json: await res.json() };
}
