import { forDomain, toIndex } from "@/core/content";
import { getLibrary } from "@/lib/library";
import { Today } from "@/components/Today";
import { Search } from "@/components/Search";
import { ProgressTools } from "@/components/ProgressTools";
import { ContinueLearning } from "@/components/ContinueLearning";
import { outline } from "@/core/roadmap";
import { roadmap } from "@/lib/roadmap";

// Must be a literal for Next; keep in step with REVALIDATE in lib/library.
export const revalidate = 300;

export default async function Home() {
  // Today is interview prep; each language has its own path and queue under /lang.
  const lib = forDomain(await getLibrary(), "interview");
  const index = toIndex(lib);
  const topicBySlug = new Map(lib.topics.map((t) => [t.slug, t]));
  const searchItems = index.map((c) => {
    const t = c.topic ? topicBySlug.get(c.topic) : undefined;
    return { slug: c.slug, prompt: c.prompt, shortAnswer: c.shortAnswer, tags: c.tags, topic: t?.title ?? "", code: t?.code ?? "--" };
  });

  return (
    <div className="page">
      <Today index={index} topics={lib.topics}>
        <ContinueLearning nodes={outline(roadmap)} />
        <Search items={searchItems} />
      </Today>
      <ProgressTools />
    </div>
  );
}
