import { NextResponse } from "next/server";
import { LearningBody, type LearningResponse } from "@/core/sync";
import { apiError } from "@/lib/api";
import { sameOrigin } from "@/lib/origin";
import { databaseAvailable, getDb } from "@/db/client";
import { readLearning, syncLearning } from "@/db/learning";

export const dynamic = "force-dynamic";

/** Roadmap progress (lessons learned, nodes tested out). Same rules as /api/progress. */
const OFF: LearningResponse = { enabled: false, reason: "No database is configured; roadmap progress stays in this browser." };

export async function GET() {
  if (!databaseAvailable()) return NextResponse.json(OFF);
  try {
    const body: LearningResponse = { enabled: true, ...(await readLearning(await getDb())) };
    return NextResponse.json(body, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return apiError(500, "learning_read_failed", e instanceof Error ? e.message : "Couldn't read roadmap progress.");
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Progress can only be saved from Recall itself.");
  if (!databaseAvailable()) return NextResponse.json(OFF);
  const parsed = LearningBody.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return apiError(400, "invalid_body", parsed.error.issues[0]?.message ?? "Send { lessons, nodes }.");
  try {
    const body: LearningResponse = { enabled: true, ...(await syncLearning(await getDb(), parsed.data)) };
    return NextResponse.json(body, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return apiError(500, "learning_sync_failed", e instanceof Error ? e.message : "Couldn't save roadmap progress.");
  }
}
