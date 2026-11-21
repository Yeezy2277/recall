import { NextResponse } from "next/server";
import { SyncBody, type SyncResponse } from "@/core/sync";
import { apiError } from "@/lib/api";
import { databaseAvailable, getDb } from "@/db/client";
import { readAll, resetProgress, syncProgress } from "@/db/progress";

export const dynamic = "force-dynamic";

/*
 * Server copy of the review progress. The gate in middleware already requires
 * the signed cookie; writes also require a same-origin request, so another
 * site can't post ratings through a logged-in browser.
 */

const OFF: SyncResponse = { enabled: false, reason: "No database is configured; progress stays in this browser." };

function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return req.headers.get("sec-fetch-site") === "same-origin";
  return origin === new URL(req.url).origin;
}

export async function GET() {
  if (!databaseAvailable()) return NextResponse.json(OFF);
  try {
    const body: SyncResponse = { enabled: true, cards: await readAll(await getDb()) };
    return NextResponse.json(body, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return apiError(500, "progress_read_failed", e instanceof Error ? e.message : "Couldn't read progress.");
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Progress can only be saved from Recall itself.");
  if (!databaseAvailable()) return NextResponse.json(OFF);
  const parsed = SyncBody.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return apiError(400, "invalid_body", parsed.error.issues[0]?.message ?? "Send { cards, log }.");
  try {
    const body: SyncResponse = { enabled: true, cards: await syncProgress(await getDb(), parsed.data.cards, parsed.data.log) };
    return NextResponse.json(body, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return apiError(500, "progress_sync_failed", e instanceof Error ? e.message : "Couldn't save progress.");
  }
}

export async function DELETE(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Progress can only be reset from Recall itself.");
  if (!databaseAvailable()) return NextResponse.json(OFF);
  try {
    await resetProgress(await getDb());
    return NextResponse.json({ enabled: true, cards: {} } satisfies SyncResponse);
  } catch (e) {
    return apiError(500, "progress_reset_failed", e instanceof Error ? e.message : "Couldn't reset progress.");
  }
}
