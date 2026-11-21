"use client";

import Link from "next/link";
import { NODE_STATUS_LABEL, nodeProgress, type OutlineNode } from "@/core/roadmap";
import { useLearning } from "@/lib/learning";

/** Status line and lesson checklist for one node, from this browser's (synced) learning state. */
export function NodeProgressPanel({ node }: { node: OutlineNode }) {
  const learning = useLearning();
  const p = nodeProgress(node, learning);
  const test = learning.nodes[node.id];
  return (
    <>
      <p className={`node__status node__status--${p.status}`} aria-live="polite">
        {NODE_STATUS_LABEL[p.status]}
        {p.lessonsTotal > 0 && ` · ${p.lessonsDone}/${p.lessonsTotal} lessons`}
        {test && ` · test ${test.score}/5`}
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
                <span className="lessons__state">{done ? "Learned" : "To read"}</span>
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}
