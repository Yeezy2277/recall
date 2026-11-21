"use client";

import Link from "next/link";
import { useState } from "react";
import { learnLesson, useLearning } from "@/lib/learning";

type Props = { lessonId: string; cardSlugs: string[]; next: { href: string; label: string } };

/** "I've got it": marks the lesson learned and starts its cards in review. */
export function LessonDone({ lessonId, cardSlugs, next }: Props) {
  const learning = useLearning();
  const done = learning.lessons[lessonId] !== undefined;
  const [message, setMessage] = useState("");

  function finish() {
    learnLesson(lessonId, cardSlugs);
    setMessage(`Saved. ${cardSlugs.length} ${cardSlugs.length === 1 ? "card comes" : "cards come"} back as questions in about ten minutes, then on the usual schedule.`);
  }

  return (
    <section className="panel lesson-done" aria-labelledby="lesson-done-title">
      <h2 id="lesson-done-title" style={{ fontSize: "1rem" }}>
        {done ? "Learned" : "Got it?"}
      </h2>
      <p>
        {done
          ? "This lesson is learned; its cards are in your review queue."
          : `Answer the questions above in your own words first. Then mark the lesson learned: its ${cardSlugs.length} cards join your review.`}
      </p>
      <div className="today__actions">
        {!done && (
          <button type="button" className="btn btn--primary" onClick={finish}>
            I&apos;ve got it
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
