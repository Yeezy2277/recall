"use client";

import Link from "next/link";
import { NODE_STATUS_LABEL, nextLesson, nodeProgress, type NodeProgress, type OutlineNode, type Track } from "@/core/roadmap";
import { useLearning } from "@/lib/learning";

export type Lane = { track: Track; placed: { id: string; row: number; col: number }[]; rows: number; cols: number };

// Card geometry for the desktop map, in CSS pixels.
const W = 196;
const H = 66;
const GAP_X = 26;
const GAP_Y = 46;

function ProgressText({ p }: { p: NodeProgress }) {
  return (
    <span className={`node__status node__status--${p.status}`}>
      {NODE_STATUS_LABEL[p.status]}
      {p.lessonsTotal > 0 && p.status !== "tested" && (
        <span className="node__count">
          {" "}
          {p.lessonsDone}/{p.lessonsTotal}
        </span>
      )}
    </span>
  );
}

/** One track as a small top-to-bottom tree; edges are prerequisites inside the track. */
function LaneMap({ lane, byId, progress }: { lane: Lane; byId: Map<string, OutlineNode>; progress: Map<string, NodeProgress> }) {
  const width = lane.cols * W + (lane.cols - 1) * GAP_X;
  const height = lane.rows * H + (lane.rows - 1) * GAP_Y;
  const perRow = new Map<number, number>();
  for (const p of lane.placed) perRow.set(p.row, (perRow.get(p.row) ?? 0) + 1);
  // Rows are centred, so a lone node sits in the middle rather than on the left.
  const pos = new Map(
    lane.placed.map((p) => {
      const n = perRow.get(p.row)!;
      const offset = (width - (n * W + (n - 1) * GAP_X)) / 2;
      return [p.id, { x: offset + p.col * (W + GAP_X), y: p.row * (H + GAP_Y) }];
    }),
  );
  const edges: { from: string; to: string }[] = [];
  for (const p of lane.placed) for (const need of byId.get(p.id)?.needs ?? []) if (pos.has(need)) edges.push({ from: need, to: p.id });

  return (
    <div className="lane__map" style={{ width, height }}>
      <svg className="lane__edges" width={width} height={height} aria-hidden="true">
        {edges.map(({ from, to }) => {
          const a = pos.get(from)!;
          const b = pos.get(to)!;
          const x1 = a.x + W / 2;
          const y1 = a.y + H;
          const x2 = b.x + W / 2;
          const y2 = b.y;
          const mid = (y1 + y2) / 2;
          return <path key={`${from}-${to}`} d={`M${x1},${y1} C${x1},${mid} ${x2},${mid} ${x2},${y2}`} />;
        })}
      </svg>
      {lane.placed.map((p) => {
        const node = byId.get(p.id)!;
        const pr = progress.get(p.id)!;
        const xy = pos.get(p.id)!;
        return (
          <Link key={p.id} href={`/roadmap/${p.id}`} className={`node node--${pr.status}`} style={{ left: xy.x, top: xy.y, width: W, height: H }}>
            <span className="node__title">{node.title}</span>
            <ProgressText p={pr} />
          </Link>
        );
      })}
    </div>
  );
}

export function RoadmapMap({ lanes, nodes }: { lanes: Lane[]; nodes: OutlineNode[] }) {
  const learning = useLearning();
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const progress = new Map(nodes.map((n) => [n.id, nodeProgress(n, learning)]));
  const next = nextLesson(nodes, learning);
  const withLessons = nodes.filter((n) => n.lessons);
  const covered = nodes.filter((n) => ["done", "tested"].includes(progress.get(n.id)!.status)).length;
  const lessonsDone = Object.keys(learning.lessons).length;

  return (
    <>
      <section className="today roadmap__head" aria-labelledby="continue-title">
        <div>
          <p className="eyebrow">Continue</p>
          {next ? (
            <>
              <h2 id="continue-title" className="roadmap__next">
                {next.lesson.title}
              </h2>
              <p className="lede" style={{ marginTop: 4 }}>
                in <strong>{next.node.title}</strong>
              </p>
              <div className="today__actions">
                <Link href={`/roadmap/${next.node.id}/${next.lesson.id}`} className="btn btn--primary">
                  Open the lesson
                </Link>
                <Link href={`/roadmap/${next.node.id}/test`} className="btn">
                  I know this: take the test
                </Link>
              </div>
            </>
          ) : (
            <>
              <h2 id="continue-title" className="roadmap__next">
                Every written chapter is done
              </h2>
              <p className="lede">New chapters arrive node by node; your cards keep what you&apos;ve learned fresh in Review.</p>
            </>
          )}
        </div>
        <dl className="stats">
          {[
            ["Nodes", nodes.length],
            ["With lessons", withLessons.length],
            ["Covered", covered],
            ["Lessons learned", lessonsDone],
          ].map(([label, n]) => (
            <div className="stat" key={label}>
              <dt className="eyebrow">{label}</dt>
              <dd style={{ margin: 0 }} className="stat__num">
                {n}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {lanes.map((lane) => (
        <section key={lane.track.id} className="section lane" aria-labelledby={`lane-${lane.track.id}`}>
          <div className="section__head">
            <h2 id={`lane-${lane.track.id}`}>{lane.track.title}</h2>
            <span className="eyebrow">{lane.track.blurb}</span>
          </div>
          <LaneMap lane={lane} byId={byId} progress={progress} />
          {/* Phones get a list: a graph this wide doesn't read at 360px. */}
          <ol className="lane__list">
            {[...lane.placed]
              .sort((a, b) => a.row - b.row || a.col - b.col)
              .map((p) => {
                const node = byId.get(p.id)!;
                const outside = node.needs.filter((n) => byId.get(n)?.track !== lane.track.id).map((n) => byId.get(n)?.title ?? n);
                return (
                  <li key={p.id}>
                    <Link href={`/roadmap/${p.id}`} className={`node node--row node--${progress.get(p.id)!.status}`}>
                      <span className="node__title">{node.title}</span>
                      <ProgressText p={progress.get(p.id)!} />
                    </Link>
                    {outside.length > 0 && <p className="lane__needs">Also needs: {outside.join(", ")}</p>}
                  </li>
                );
              })}
          </ol>
        </section>
      ))}
    </>
  );
}
