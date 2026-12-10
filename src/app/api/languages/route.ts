import { NextResponse } from "next/server";
import { LanguagesBody, type LanguagesResponse } from "@/core/languages";
import { apiError } from "@/lib/api";
import { sameOrigin } from "@/lib/origin";
import { databaseAvailable, getDb } from "@/db/client";
import { readLanguages, syncLanguages } from "@/db/languages";

export const dynamic = "force-dynamic";

/*
 * Languages module progress: steps ticked, modules completed, checkpoint
 * scores. Written by the pages and by `scripts/languages.mjs` (Claude Code
 * skills), both behind the gate; writes must be same-origin like every other
 * progress route.
 */
const OFF: LanguagesResponse = { enabled: false, reason: "No database is configured; language progress stays in this browser." };

export async function GET() {
  if (!databaseAvailable()) return NextResponse.json(OFF);
  try {
    const body: LanguagesResponse = { enabled: true, modules: await readLanguages(await getDb()) };
    return NextResponse.json(body, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return apiError(500, "languages_read_failed", e instanceof Error ? e.message : "Couldn't read language progress.");
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Progress can only be saved from Recall itself.");
  if (!databaseAvailable()) return NextResponse.json(OFF);
  const parsed = LanguagesBody.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return apiError(400, "invalid_body", parsed.error.issues[0]?.message ?? "Send { modules }.");
  try {
    const body: LanguagesResponse = { enabled: true, modules: await syncLanguages(await getDb(), parsed.data.modules) };
    return NextResponse.json(body, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return apiError(500, "languages_sync_failed", e instanceof Error ? e.message : "Couldn't save language progress.");
  }
}
