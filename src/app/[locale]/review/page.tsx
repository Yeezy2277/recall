import type { Metadata } from "next";
import { domainOf } from "@/core/content";
import { getLibrary } from "@/lib/library";
import { ReviewStart } from "@/components/Review";
import { i18n } from "@/i18n";

// Must be a literal for Next; keep in step with REVALIDATE in lib/library.
export const revalidate = 300;
type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return { title: (await i18n(params)).t.nav.review };
}

export default async function ReviewPage() {
  const lib = await getLibrary();
  const deck = lib.questions.map((q) => ({ slug: q.slug, topic: q.topic, domain: domainOf(q) }));
  return (
    <div className="page page--narrow">
      <ReviewStart deck={deck} topics={lib.topics} />
    </div>
  );
}
