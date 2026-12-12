import { NextResponse } from "next/server";
import { publicSection } from "@/core/assess";
import { listeningBody, parseListening } from "@/core/listening";
import { TUTOR_MODEL, TutorError } from "@/core/tutor";
import { apiError } from "@/lib/api";
import { askClaude } from "@/lib/claude";
import { listeningContext, listeningModule } from "@/lib/listening";
import { sameOrigin } from "@/lib/origin";
import { databaseAvailable, getDb } from "@/db/client";
import { deleteListening, readListening, saveListening, type StoredListening } from "@/db/listening";

export const dynamic = "force-dynamic";
// Writing a listening check is a small job; it shouldn't take as long as a full lesson.
export const maxDuration = 120;

const NO_STORE = { "Cache-Control": "no-store" };

/**
 * Writes a module's listening check with Claude and stores it, or returns
 * the stored one — a one-section, 2-3-item recording check built only from
 * that module's own material. `fresh: true` drops the stored check first.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Listening checks can only be requested from Recall itself.");
  const body = (await req.json().catch(() => null)) as { module?: unknown; fresh?: unknown } | null;
  const m = typeof body?.module === "string" ? listeningModule(body.module) : undefined;
  if (!m) return apiError(404, "unknown_module", "No such module.");
  if (!databaseAvailable()) return apiError(503, "no_database", "No database is configured, so there's nowhere to keep the check.");
  const db = await getDb();
  const fresh = body?.fresh === true;

  if (fresh) await deleteListening(db, m.id);
  else {
    const stored = await readListening(db, m.id);
    if (stored) return NextResponse.json({ section: publicSection(stored.section) }, { headers: NO_STORE });
  }

  const res = await askClaude(listeningBody(await listeningContext(m)), 110_000, "listening check");
  if (!res.ok) return res.response;
  let section;
  try {
    section = parseListening(res.json);
  } catch (e) {
    if (e instanceof TutorError) return apiError(502, "listening_output", e.message);
    throw e;
  }
  const s: StoredListening = { moduleId: m.id, section, model: TUTOR_MODEL, createdAt: Date.now() };
  const saved = await saveListening(db, s);
  return NextResponse.json({ section: publicSection(saved.section) }, { headers: NO_STORE });
}
