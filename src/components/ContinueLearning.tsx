"use client";

import Link from "next/link";
import { nextLesson, type OutlineNode } from "@/core/roadmap";
import { useLearning } from "@/lib/learning";
import { useT } from "@/i18n/client";

/** On Today: the next lesson to read, so new material comes before drilling. */
export function ContinueLearning({ nodes }: { nodes: OutlineNode[] }) {
  const learning = useLearning();
  const next = nextLesson(nodes, learning);
  const L = useT().learnNext;
  return (
    <section className="section" aria-labelledby="learn-title">
      <div className="panel continue">
        <div>
          <p className="eyebrow">{L.eyebrow}</p>
          <h2 id="learn-title" style={{ fontSize: "1.1rem", marginTop: 4 }}>
            {next ? next.lesson.title : L.theRoadmap}
          </h2>
          <p>{next ? L.inNode(next.node.title) : L.allDone}</p>
        </div>
        <div className="today__actions">
          {next && (
            <Link href={`/roadmap/${next.node.id}/${next.lesson.id}`} className="btn btn--primary">
              {L.open}
            </Link>
          )}
          <Link href="/roadmap" className="btn">
            {L.see}
          </Link>
        </div>
      </div>
    </section>
  );
}
