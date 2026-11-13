import { cache } from "react";
import { CdaCollection, fromCda, fromRepo, type Library } from "@/core/content";
import { serverEnv } from "./env";

/** Seconds between background refreshes of the card library. */
export const REVALIDATE = 300;

const PAGE = 1000;

/**
 * Reads one content type from the Delivery API with plain fetch, so Next's
 * data cache holds the response between requests and builds (the SDK's axios
 * calls bypassed it, which is why every page used to hit Contentful).
 */
async function fetchAll(contentType: string): Promise<CdaCollection> {
  const cf = serverEnv().contentful;
  if (!cf) throw new Error("Contentful is not configured");
  const items: CdaCollection["items"] = [];
  for (let skip = 0; ; skip += PAGE) {
    const url = new URL(`https://cdn.contentful.com/spaces/${cf.space}/environments/${cf.environment}/entries`);
    url.searchParams.set("content_type", contentType);
    url.searchParams.set("include", "0");
    url.searchParams.set("limit", String(PAGE));
    url.searchParams.set("skip", String(skip));
    url.searchParams.set("order", "sys.createdAt");
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${cf.token}` },
      next: { revalidate: REVALIDATE, tags: ["library"] },
    });
    if (!res.ok) throw new Error(`Contentful ${contentType}: HTTP ${res.status}`);
    const page = CdaCollection.parse(await res.json());
    items.push(...page.items);
    if (items.length >= page.total || page.items.length === 0) return { items, total: page.total };
  }
}

/** The whole library, once per request (React cache) and per revalidate window. */
export const getLibrary = cache(async (): Promise<Library> => {
  let lib: Library;
  if (serverEnv().contentful) {
    const [topics, questions] = await Promise.all([fetchAll("prepTopic"), fetchAll("prepQuestion")]);
    lib = fromCda(topics, questions);
  } else {
    // Zero-config mode: the same dataset the seed writes to Contentful.
    const data = await import("../../scripts/data/index.mjs");
    lib = fromRepo(data.topics, data.questions);
  }
  if (lib.skipped.length) console.warn(`[recall] skipped ${lib.skipped.length} invalid entries:\n${lib.skipped.join("\n")}`);
  return lib;
});

export function contentSource(): "contentful" | "repo" {
  return serverEnv().contentful ? "contentful" : "repo";
}
