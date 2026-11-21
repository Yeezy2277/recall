import type { Metadata } from "next";
import { layoutTrack, outline } from "@/core/roadmap";
import { roadmap } from "@/lib/roadmap";
import { RoadmapMap, type Lane } from "@/components/RoadmapMap";

export const metadata: Metadata = { title: "Roadmap" };

export default function RoadmapPage() {
  const lanes: Lane[] = roadmap.tracks.map((track) => {
    const { placed, rows, cols } = layoutTrack(roadmap, track.id);
    return { track, placed: placed.map((p) => ({ id: p.node.id, row: p.row, col: p.col })), rows, cols };
  });
  return (
    <div className="page">
      <p className="eyebrow">Roadmap</p>
      <h1 className="roadmap__title">From fundamentals to senior</h1>
      <p className="lede">
        Learn a node&apos;s lessons first, then its cards keep it fresh in Review. Already know a node? Take its five-question test and skip
        ahead.
      </p>
      <RoadmapMap lanes={lanes} nodes={outline(roadmap)} />
    </div>
  );
}
