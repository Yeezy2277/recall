#!/usr/bin/env node
/**
 * Languages progress from the terminal, for the Claude Code skills (/next,
 * /audit, /plan, /delf-mock, /goethe-mock, /cae-mock). It is a client of Recall's own API, so the rules, the
 * validation and the database stay in one place, and a module closed here
 * shows as completed on the next page load.
 *
 *   npm run lang -- status [en|fr|de]
 *   npm run lang -- step FR-A1-03 practice     # lesson | practice | ears | mouth | cards
 *   npm run lang -- done FR-A1-03
 *   npm run lang -- reopen FR-A1-03
 *   npm run lang -- audit FR-AUDIT-1 85
 *   npm run lang -- exam FR-EXAM-A1 CO=18 CE=20 PE=12 PO=15   # one score per part
 *
 * RECALL_URL picks the app (default http://localhost:3000, i.e. `npm run dev`);
 * APP_PASSWORD signs in when the app is gated. Both come from .env.
 */
import { pathToFileURL } from "node:url";
import { syllabus } from "./data/languages/index.mjs";

const STEPS = ["lesson", "practice", "ears", "mouth", "cards"];
const ALL = (1 << STEPS.length) - 1;
const AUDIT_PASS = 60;

const base = (process.env.RECALL_URL?.trim() || "http://localhost:3000").replace(/\/$/, "");
const origin = new URL(base).origin;
let cookie = "";

const items = syllabus.tracks.flatMap((t) =>
  t.groups.flatMap((g) => g.items.map((i) => ({ ...i, track: t.id, trackTitle: t.title, group: g.title }))),
);
const byId = new Map(items.map((i) => [i.id, i]));

/**
 * The exam rule, as in scoreExam (src/core/languages.ts): each part is out of
 * 100 / parts, the total must reach `pass` and every part its `partMin`.
 * Kept in step with the core by src/core/languages.test.ts ("CLI exam rule").
 */
export function scoreExam(exam, scores) {
  const partMax = 100 / exam.parts.length;
  const clamped = scores.map((p) => Math.max(0, Math.min(partMax, Math.round(p))));
  const score = clamped.reduce((x, y) => x + y, 0);
  const weak = exam.parts.filter((_, i) => clamped[i] < (exam.partMin ?? 0));
  return { score, passed: score >= exam.pass && weak.length === 0, weak };
}

/** "CO=18 CE=20 …" in any order, or bare numbers in the exam's part order. */
function partScores(exam, args) {
  const partMax = 100 / exam.parts.length;
  const named = Object.fromEntries(args.filter((x) => x.includes("=")).map((x) => x.split("=")));
  const bare = args.filter((x) => !x.includes("="));
  const out = exam.parts.map((p, i) => Number(Object.keys(named).length ? named[p] : bare[i]));
  if (out.some((n) => !Number.isFinite(n) || n < 0 || n > partMax)) {
    fail(`give each part out of ${partMax}: ${exam.parts.map((p) => `"${p}=<0-${partMax}>"`).join(" ")}`);
  }
  return out;
}

function fail(msg) {
  console.error(`languages: ${msg}`);
  process.exit(1);
}

async function signIn() {
  const password = process.env.APP_PASSWORD?.trim();
  if (!password) fail(`${base} asks for sign-in and APP_PASSWORD is not set in .env.`);
  const res = await fetch(`${base}/api/unlock`, {
    method: "POST",
    headers: { "content-type": "application/json", origin },
    body: JSON.stringify({ password }),
  });
  if (!res.ok) fail(`sign-in to ${base} failed (HTTP ${res.status}); check APP_PASSWORD.`);
  cookie = (res.headers.get("set-cookie") ?? "").split(";")[0];
}

async function call(method, body) {
  const init = () => ({
    method,
    headers: { "content-type": "application/json", origin, ...(cookie ? { cookie } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  let res;
  try {
    res = await fetch(`${base}/api/languages`, init());
    if (res.status === 401) {
      await signIn();
      res = await fetch(`${base}/api/languages`, init());
    }
  } catch {
    fail(`can't reach ${base}. Start it with \`npm run dev\`, or set RECALL_URL to the deployed app.`);
  }
  const json = await res.json().catch(() => null);
  if (!res.ok) fail(`${method} /api/languages: HTTP ${res.status} ${json?.message ?? ""}`);
  if (!json.enabled) fail(json.reason);
  return json.modules;
}

function need(id) {
  const item = byId.get(String(id ?? "").toUpperCase());
  if (!item) fail(`unknown module "${id}". Ids look like FR-A1-03 or DE-AUDIT-2.`);
  return item;
}

const blank = { steps: 0, doneAt: null, score: null };
async function write(id, change) {
  const cur = (await call("GET"))[id] ?? blank;
  const next = { ...blank, ...cur, ...change(cur), at: Date.now() };
  const saved = (await call("POST", { modules: { [id]: next } }))[id];
  return saved;
}

function stepsText(st) {
  return STEPS.map((s, i) => `${st && st.steps & (1 << i) ? "[x]" : "[ ]"} ${s}`).join("  ");
}

async function status(trackId) {
  const progress = await call("GET");
  for (const t of syllabus.tracks) {
    if (trackId && t.id !== trackId) continue;
    const list = items.filter((i) => i.track === t.id);
    const modules = list.filter((i) => !i.audit && !i.exam);
    const done = modules.filter((m) => progress[m.id]?.doneAt != null).length;
    const current = list.find((i) => progress[i.id]?.doneAt == null);
    console.log(`\n${t.title} (${t.id}): ${done}/${modules.length} modules`);
    if (!current) {
      console.log("  all done");
      continue;
    }
    const st = progress[current.id];
    const label = current.audit ? "checkpoint" : current.exam ? `[EXAM] ${current.exam.title} · parts: ${current.exam.parts.join(", ")}` : current.title;
    console.log(`  next: ${current.id} · ${label}${current.bridge ? ` · bridge: ${current.bridge}` : ""}`);
    if (current.audit || current.exam) console.log(`  last score: ${st?.score ?? "none"}`);
    else console.log(`  steps: ${stepsText(st)}`);
    if (!current.audit && !current.exam) console.log(`  trains: ${current.skills.join(", ")} · can do: ${current.canDo}`);
    const scored = list.filter((i) => (i.audit || i.exam) && progress[i.id]?.score != null);
    const last = scored.at(-1);
    if (last) console.log(`  last scored: ${last.id} ${progress[last.id].score}/100 ${progress[last.id].doneAt != null ? "passed" : "not passed"}`);
    const passed = list.filter((i) => i.exam?.certifies && progress[i.id]?.doneAt != null).at(-1);
    console.log(`  level confirmed by exam: ${passed ? passed.exam.certifies : "none yet"}`);
  }
}

const [cmd, a, b, ...rest] = process.argv.slice(2);
// Run only as a script; the tests import scoreExam.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();

async function main() {
switch (cmd) {
  case "status":
    await status(a ? a.toLowerCase() : null);
    break;
  case "step": {
    const m = need(a);
    const i = STEPS.indexOf(b);
    if (m.audit) fail(`${m.id} is a checkpoint; record it with \`audit ${m.id} <score>\`.`);
    if (m.exam) fail(`${m.id} is a mock exam; record it with \`exam ${m.id} <part=score>…\`.`);
    if (i < 0) fail(`unknown step "${b}". Steps: ${STEPS.join(", ")}.`);
    const st = await write(m.id, (cur) => ({ steps: cur.steps | (1 << i) }));
    console.log(`${m.id}: ${stepsText(st)}`);
    break;
  }
  case "done": {
    const m = need(a);
    if (m.audit) fail(`${m.id} is a checkpoint; it's done by its score: \`audit ${m.id} <score>\`.`);
    if (m.exam) fail(`${m.id} is a mock exam; it's done by passing it: \`exam ${m.id} <part=score>…\`.`);
    const st = await write(m.id, (cur) => ({ steps: ALL, doneAt: cur.doneAt ?? Date.now() }));
    console.log(`${m.id} completed (${new Date(st.doneAt).toISOString().slice(0, 10)}).`);
    break;
  }
  case "reopen": {
    const m = need(a);
    await write(m.id, () => ({ doneAt: null }));
    console.log(`${m.id} reopened.`);
    break;
  }
  case "audit": {
    const m = need(a);
    const score = Number(b);
    if (!m.audit) fail(`${m.id} is not a checkpoint${m.exam ? `; mocks go through \`exam ${m.id} …\`` : ""}.`);
    if (!Number.isInteger(score) || score < 0 || score > 100) fail("the score is a whole number from 0 to 100.");
    await write(m.id, (cur) => ({ score, doneAt: score >= AUDIT_PASS ? (cur.doneAt ?? Date.now()) : null }));
    console.log(`${m.id}: ${score}% ${score >= AUDIT_PASS ? "passed" : "not passed; retake after review"}.`);
    break;
  }
  case "exam": {
    const m = need(a);
    if (!m.exam) fail(`${m.id} is not a mock exam.`);
    const parts = partScores(m.exam, [b, ...rest].filter(Boolean));
    const v = scoreExam(m.exam, parts);
    await write(m.id, (cur) => ({ score: v.score, doneAt: v.passed ? (cur.doneAt ?? Date.now()) : null }));
    const detail = m.exam.parts.map((p, i) => `${p} ${parts[i]}/${100 / m.exam.parts.length}`).join(" · ");
    console.log(`${m.id} ${m.exam.title}: ${v.score}/100 (${detail})`);
    if (v.passed) console.log(m.exam.certifies ? `passed: ${m.exam.certifies} confirmed; the next level is open.` : "passed; the next block is open.");
    else {
      const why = [v.score < m.exam.pass ? `total below ${m.exam.pass}` : null, v.weak.length ? `below ${m.exam.partMin} in ${v.weak.join(", ")}` : null].filter(Boolean).join("; ");
      console.log(`not passed (${why}); the next level stays locked until a retake passes.`);
    }
    break;
  }
  default:
    console.log("usage: npm run lang -- status [en|fr|de] | step <ID> <step> | done <ID> | reopen <ID> | audit <ID> <score> | exam <ID> <part=score>…");
    process.exit(cmd ? 1 : 0);
}
}
