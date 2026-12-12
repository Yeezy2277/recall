import { NextResponse } from "next/server";
import { serverEnv } from "@/lib/env";
import { getLibrary } from "@/lib/library";
import { databaseAvailable, getDb } from "@/db/client";
import { sql } from "drizzle-orm";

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
  // Progress sync is optional: without a database Recall still works in browser-only mode.
  let database = false;
  if (databaseAvailable()) {
    try {
      await (await getDb()).execute(sql`select 1`);
      database = true;
    } catch {
      database = false;
    }
  }
  return NextResponse.json(
    {
      ok: content && (database || !databaseAvailable()),
      database,
      postgres: env.databaseUrl ? "neon" : databaseAvailable() ? "pglite" : "none",
      env: true,
      contentful: Boolean(env.contentful),
      gate: Boolean(env.gate),
      docket: Boolean(env.docket),
      claude: Boolean(env.anthropicKey),
      dictation: Boolean(env.groqKey),
      tts: Boolean(env.ttsKey),
      pronunciation: Boolean(env.pronunciation),
      content,
      cards,
    },
    { status: content && (database || !databaseAvailable()) ? 200 : 503 },
  );
}
