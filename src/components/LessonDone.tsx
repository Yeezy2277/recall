"use client";

import Link from "next/link";
import { useState } from "react";
import { learnLesson, useLearning } from "@/lib/learning";
import { useT } from "@/i18n/client";

type Props = { lessonId: string; cardSlugs: string[]; next: { href: string; label: string } };

/** "I've got it": marks the lesson learned and starts its cards in review. */
export function LessonDone({ lessonId, cardSlugs, next }: Props) {
  const learning = useLearning();
  const done = learning.lessons[lessonId] !== undefined;
  const [message, setMessage] = useState("");
  const D = useT().roadmap.done;

  function finish() {
    learnLesson(lessonId, cardSlugs);
    setMessage(D.saved(cardSlugs.length));
  }

  return (
    <section className="panel lesson-done" aria-labelledby="lesson-done-title">
      <h2 id="lesson-done-title" style={{ fontSize: "1rem" }}>
        {done ? D.learned : D.gotIt}
      </h2>
      <p>
        {done
          ? D.isLearned
          : D.ask(cardSlugs.length)}
      </p>
      <div className="today__actions">
        {!done && (
          <button type="button" className="btn btn--primary" onClick={finish}>
            {D.button}
          </button>
        )}
        <Link href={next.href} className={done ? "btn btn--primary" : "btn"}>
          {next.label}
        </Link>
      </div>
      <p role="status">{message}</p>
    </section>
  );
}
