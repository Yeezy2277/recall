"use client";

import Link from "next/link";
import { nodeProgress, type OutlineNode } from "@/core/roadmap";
import { useLearning } from "@/lib/learning";
import { useT } from "@/i18n/client";

/** Status line and lesson checklist for one node, from this browser's (synced) learning state. */
export function NodeProgressPanel({ node }: { node: OutlineNode }) {
  const learning = useLearning();
  const p = nodeProgress(node, learning);
  const test = learning.nodes[node.id];
  const R = useT().roadmap;
  return (
    <>
      <p className={`node__status node__status--${p.status}`} aria-live="polite">
        {R.status[p.status]}
        {p.lessonsTotal > 0 && R.lessonsN(p.lessonsDone, p.lessonsTotal)}
        {test && R.testScore(test.score)}
      </p>
      {node.lessons && (
        <ol className="lessons">
          {node.lessons.map((l, i) => {
            const done = learning.lessons[`${node.id}/${l.id}`] !== undefined;
            return (
              <li key={l.id} className={done ? "lessons__item lessons__item--done" : "lessons__item"}>
                <span className="code code--sm" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Link href={`/roadmap/${node.id}/${l.id}`}>{l.title}</Link>
                <span className="lessons__state">{done ? R.learned : R.toRead}</span>
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}
