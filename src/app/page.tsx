import { toIndex } from "@/core/content";
import { getLibrary } from "@/lib/library";
import { Today } from "@/components/Today";
import { Search } from "@/components/Search";
import { ProgressTools } from "@/components/ProgressTools";

// Must be a literal for Next; keep in step with REVALIDATE in lib/library.
export const revalidate = 300;

export default async function Home() {
  const lib = await getLibrary();
  const index = toIndex(lib);
  const topicBySlug = new Map(lib.topics.map((t) => [t.slug, t]));
  const searchItems = index.map((c) => {
    const t = c.topic ? topicBySlug.get(c.topic) : undefined;
    return { slug: c.slug, prompt: c.prompt, shortAnswer: c.shortAnswer, tags: c.tags, topic: t?.title ?? "", code: t?.code ?? "--" };
  });

  return (
    <div className="page">
      <Today index={index} topics={lib.topics}>
        <Search items={searchItems} />
      </Today>
      <ProgressTools />
    </div>
  );
}
