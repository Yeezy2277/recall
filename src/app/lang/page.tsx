import type { Metadata } from "next";
import { syllabus } from "@/lib/languages";
import { PlanBoard } from "@/components/lang/PlanBoard";
import { CopyCommand } from "@/components/lang/CopyCommand";

export const metadata: Metadata = { title: "Roadmap & Schedule" };

export default function LanguagesPlanPage() {
  return (
    <div className="page">
      <p className="eyebrow">Languages</p>
      <h1 className="roadmap__title">Roadmap &amp; Schedule</h1>
      <p className="lede">
        English to C1+, French and German from zero to C1. Every module sits in a fixed order and a fixed slot of the week, so the only decision
        each day is to start.
      </p>
      <PlanBoard tracks={syllabus.tracks} started={syllabus.started} />
      <div className="section">
        <CopyCommand command="/plan week" label="A detailed week in Claude Code" />
      </div>
    </div>
  );
}
