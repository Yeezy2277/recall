import type { Metadata } from "next";
import { layoutTrack, outline } from "@/core/roadmap";
import { roadmap } from "@/lib/roadmap";
import { RoadmapMap, type Lane } from "@/components/RoadmapMap";
import { i18n } from "@/i18n";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return { title: (await i18n(params)).t.nav.roadmap };
}

export default async function RoadmapPage({ params }: Params) {
  const { t } = await i18n(params);
  const lanes: Lane[] = roadmap.tracks.map((track) => {
    const { placed, rows, cols } = layoutTrack(roadmap, track.id);
    return { track, placed: placed.map((p) => ({ id: p.node.id, row: p.row, col: p.col })), rows, cols };
  });
  return (
    <div className="page">
      <p className="eyebrow">{t.nav.roadmap}</p>
      <h1 className="roadmap__title">{t.roadmap.title}</h1>
      <p className="lede">{t.roadmap.lede}</p>
      <RoadmapMap lanes={lanes} nodes={outline(roadmap)} />
    </div>
  );
}
