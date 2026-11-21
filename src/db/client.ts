import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import * as schema from "./schema";
import { serverEnv } from "@/lib/env";

/**
 * Neon over HTTP in production, an embedded PGlite file locally and in memory
 * in tests, so `npm run dev` still needs no setup. Neon's HTTP driver has no
 * interactive transactions, so the repository never relies on them.
 */
export type Db = PgDatabase<PgQueryResultHKT, typeof schema>;

const g = globalThis as unknown as { __recallDb?: Promise<Db> };

async function open(): Promise<Db> {
  const url = serverEnv().databaseUrl;
  if (url) {
    const { neon } = await import("@neondatabase/serverless");
    const { drizzle } = await import("drizzle-orm/neon-http");
    return drizzle(neon(url), { schema }) as unknown as Db;
  }
  return openPglite(".data/pglite");
}

/** Embedded Postgres with migrations applied; `dataDir` undefined means in-memory. */
export async function openPglite(dataDir?: string): Promise<Db> {
  if (dataDir) (await import("node:fs")).mkdirSync(dataDir, { recursive: true });
  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  const { migrate } = await import("drizzle-orm/pglite/migrator");
  const db = drizzle(new PGlite(dataDir), { schema });
  await migrate(db, { migrationsFolder: "drizzle" });
  return db as unknown as Db;
}

/** Whether progress can be stored on the server: a deployed copy needs Neon; PGlite files don't persist on Vercel. */
export function databaseAvailable(): boolean {
  return Boolean(serverEnv().databaseUrl) || !process.env.VERCEL;
}

export function getDb(): Promise<Db> {
  g.__recallDb ??= open().catch((err) => {
    g.__recallDb = undefined;
    throw err;
  });
  return g.__recallDb;
}
