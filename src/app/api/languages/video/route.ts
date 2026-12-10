import { NextResponse } from "next/server";
import { VideoRequest } from "@/core/tutor";
import { apiError } from "@/lib/api";
import { courseVideos } from "@/lib/languages";
import { sameOrigin } from "@/lib/origin";
import { databaseAvailable, getDb } from "@/db/client";
import { saveSkippedVideo } from "@/db/tutor";

export const dynamic = "force-dynamic";

/** Marks a lesson video as unfit (`skip`) so the next candidate plays, or starts over (`reset`). */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Videos can only be changed from Recall itself.");
  const parsed = VideoRequest.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return apiError(400, "invalid_body", "Send { module, skip: videoId } or { module, reset: true }.");
  const videos = courseVideos.get(parsed.data.module);
  if (!videos?.length) return apiError(404, "no_videos", "This module has no lesson videos.");
  const skip = "skip" in parsed.data ? parsed.data.skip : null;
  if (skip && !videos.some((v) => v.id === skip)) return apiError(404, "unknown_video", "That video isn't one of this lesson's.");
  if (!databaseAvailable()) return apiError(503, "no_database", "No database is configured, so the choice can't be kept.");
  const skipped = await saveSkippedVideo(await getDb(), parsed.data.module, skip);
  return NextResponse.json({ skipped }, { headers: { "Cache-Control": "no-store" } });
}
