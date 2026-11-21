"use client";

import Link from "next/link";
import { nextLesson, type OutlineNode } from "@/core/roadmap";
import { useLearning } from "@/lib/learning";

/** On Today: the next lesson to read, so new material comes before drilling. */
export function ContinueLearning({ nodes }: { nodes: OutlineNode[] }) {
  const learning = useLearning();
  const next = nextLesson(nodes, learning);
  return (
    <section className="section" aria-labelledby="learn-title">
      <div className="panel continue">
        <div>
          <p className="eyebrow">Learn next</p>
          <h2 id="learn-title" style={{ fontSize: "1.1rem", marginTop: 4 }}>
            {next ? next.lesson.title : "The roadmap"}
          </h2>
          <p>{next ? `in ${next.node.title}` : "Every written chapter is done. Pick a node to test out of, or review."}</p>
        </div>
        <div className="today__actions">
          {next && (
            <Link href={`/roadmap/${next.node.id}/${next.lesson.id}`} className="btn btn--primary">
              Open the lesson
            </Link>
          )}
          <Link href="/roadmap" className="btn">
            See the roadmap
          </Link>
        </div>
      </div>
    </section>
  );
}
