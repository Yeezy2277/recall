// Applies drizzle/ migrations to DATABASE_URL (Neon). Runs before `next build`
// on Vercel; locally the embedded PGlite migrates itself on first use.
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { migrate } from "drizzle-orm/neon-http/migrator";

const url = process.env.DATABASE_URL?.trim();
if (!url) {
  console.log("db:migrate: no DATABASE_URL, skipping (progress stays in the browser on a deploy without one).");
  process.exit(0);
}
await migrate(drizzle(neon(url)), { migrationsFolder: "drizzle" });
console.log("db:migrate: up to date.");
