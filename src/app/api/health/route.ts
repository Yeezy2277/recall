import { NextResponse } from "next/server";
import { serverEnv } from "@/lib/env";
import { getLibrary } from "@/lib/library";

export const dynamic = "force-dynamic";

/** Booleans and counts only, never values. */
export async function GET() {
  let env;
  try {
    env = serverEnv();
  } catch {
    return NextResponse.json({ ok: false, env: false }, { status: 503 });
  }
  let content = false;
  let cards = 0;
  try {
    cards = (await getLibrary()).questions.length;
    content = cards > 0;
  } catch {
    content = false;
  }
  return NextResponse.json(
    { ok: content, env: true, contentful: Boolean(env.contentful), gate: Boolean(env.gate), docket: Boolean(env.docket), content, cards },
    { status: content ? 200 : 503 },
  );
}
