import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLibrary } from "@/lib/library";
import { syllabus, trackById } from "@/lib/languages";
import { TrackPath } from "@/components/lang/TrackPath";
import { domainOf } from "@/core/content";
import { i18n } from "@/i18n";

export const revalidate = 300;

type Params = { params: Promise<{ locale: string; track: string }> };

export function generateStaticParams() {
  return syllabus.tracks.map((t) => ({ track: t.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return { title: trackById((await params).track)?.title ?? (await i18n(params)).t.meta.notFound };
}

export default async function TrackPage({ params }: Params) {
  const track = trackById((await params).track);
  if (!track) notFound();
  const lib = await getLibrary();
  const cards = lib.questions.filter((q) => domainOf(q) === track.id);
  const cardCounts: Record<string, number> = {};
  for (const q of cards) if (q.lang) cardCounts[q.lang.moduleId] = (cardCounts[q.lang.moduleId] ?? 0) + 1;

  return (
    <div className="page">
      <p className="eyebrow">
        {track.span} · {track.subtitle}
      </p>
      <h1 className="roadmap__title">{track.title}</h1>
      <TrackPath track={track} cardCounts={cardCounts} slugs={cards.map((q) => q.slug)} />
    </div>
  );
}
