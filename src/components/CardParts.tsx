import Link from "next/link";
import { domainOf, type LangDomain, type Question, type Topic } from "@/core/content";
import { InlineMarkdown, Markdown } from "./Markdown";
import { LangBlocks, LangMeta } from "./lang/LangCard";
import type { Dict } from "@/i18n";

const langDomain = (q: Question): LangDomain | null => {
  const d = domainOf(q);
  return d === "interview" ? null : d;
};

export function CardHead({ q, topic, t }: { q: Question; topic: Topic | undefined; t: Dict }) {
  return (
    <>
      <div className="crumbs">
        {topic ? (
          <Link href={`/topic/${topic.slug}`}>
            <span className="code code--sm" aria-hidden="true">
              {topic.code}
            </span>{" "}
            {topic.title}
          </Link>
        ) : (
          <Link href="/">{t.nav.today}</Link>
        )}
      </div>
      <h1 className="prompt">{q.prompt}</h1>
      {q.lang && langDomain(q) ? (
        <LangMeta lang={q.lang} domain={langDomain(q)!} t={t} />
      ) : (
        <p className="meta">
          <span className="meta__kind">{q.kind}</span>
          <span>{q.difficulty}</span>
        </p>
      )}
    </>
  );
}

export function CardAnswer({ q, t }: { q: Question; t: Dict }) {
  return (
    <>
      {q.shortAnswer && (
        <div className="index-card">
          <span className="eyebrow index-card__label">{t.card.inShort}</span>
          <InlineMarkdown>{q.shortAnswer}</InlineMarkdown>
        </div>
      )}
      {q.lang && langDomain(q) && <LangBlocks lang={q.lang} domain={langDomain(q)!} t={t} />}
      {q.answer && <Markdown>{q.answer}</Markdown>}
      {q.tags.length > 0 && (
        <ul className="tags" aria-label={t.card.tags} style={{ listStyle: "none", padding: 0 }}>
          {q.tags.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
