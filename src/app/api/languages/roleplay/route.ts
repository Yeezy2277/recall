import { NextResponse } from "next/server";
import { findModule } from "@/core/languages";
import { MAX_TURNS, parseRoleplay, RoleplayError, roleplayBody, RoleplayRequest, type RoleplayContext } from "@/core/roleplay";
import { apiError } from "@/lib/api";
import { askClaude } from "@/lib/claude";
import { syllabus, trackById } from "@/lib/languages";
import { sameOrigin } from "@/lib/origin";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const NO_STORE = { "Cache-Control": "no-store" };

/** One turn of a role-play practice dialogue. Stateless: the client holds and resends the transcript. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return apiError(403, "cross_origin", "Role-play can only be requested from Recall itself.");
  const body = await req.json().catch(() => null);
  const parsed = RoleplayRequest.safeParse(body);
  if (!parsed.success) return apiError(400, "invalid_body", "Send { action: \"start\"|\"reply\", module, turns?, text? }.");
  const m = findModule(syllabus, parsed.data.module);
  if (!m || m.kind !== "module" || !m.align) return apiError(404, "unknown_module", "No such module, or this module has no speaking partner.");
  const track = trackById(m.track)!;
  const ctx: RoleplayContext = { track, module: m, scenario: m.align.canDo, skills: m.align.skills };

  const turnsLeft = parsed.data.action === "start" ? MAX_TURNS : MAX_TURNS - parsed.data.turns.filter((t) => t.speaker === "learner").length;
  const reqBody = parsed.data.action === "start" ? roleplayBody(ctx, [], null, turnsLeft) : roleplayBody(ctx, parsed.data.turns, parsed.data.text, turnsLeft);

  const res = await askClaude(reqBody, 55_000, "role-play turn");
  if (!res.ok) return res.response;
  try {
    const { reply, debrief } = parseRoleplay(res.json);
    return NextResponse.json({ reply, done: debrief !== null, debrief, turnsLeft: Math.max(0, turnsLeft - 1) }, { headers: NO_STORE });
  } catch (e) {
    if (e instanceof RoleplayError) return apiError(502, "roleplay_output", e.message);
    throw e;
  }
}
