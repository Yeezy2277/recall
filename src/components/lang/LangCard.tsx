import Link from "next/link";
import type { LangDomain, LangFields } from "@/core/content";
import type { Dict } from "@/i18n";
import { toSlug } from "@/core/languages";
import { Speak } from "./Speak";

const BRIDGE_ROWS = ["root", "ru", "en", "es_pt", "phoneticRule"] as const;

/** The meta line of a language card: level, type and the module it came from. */
export function LangMeta({ lang, domain, t }: { lang: LangFields; domain: LangDomain; t: Dict }) {
  return (
    <p className="meta">
      <span className="meta__kind">{t.lang.cardType[lang.cardType]}</span>
      <span>{lang.cefrLevel}</span>
      <Link href={`/lang/${domain}/${toSlug(lang.moduleId)}`}>{lang.moduleId}</Link>
    </p>
  );
}

/**
 * What a language card adds to the answer: the English upgrade ladder, the
 * etymology bridge, the false-friend warning and the pronunciation hint, each
 * labelled in text so none of it rests on colour.
 */
export function LangBlocks({ lang, domain, t }: { lang: LangFields; domain: LangDomain; t: Dict }) {
  const c = t.lang.card;
  return (
    <div className="lang-blocks">
      {lang.say && <Speak text={lang.say} lang={domain} />}

      {lang.upgrade && (
        <ol className="upgrade" aria-label={c.ladder}>
          <li className="upgrade__step upgrade__step--b2">
            <span className="eyebrow">{c.before}</span>
            <p>{lang.upgrade.b2}</p>
          </li>
          <li className="upgrade__step upgrade__step--c1">
            <span className="eyebrow">{c.after}</span>
            <p>{lang.upgrade.c1}</p>
          </li>
          <li className="upgrade__step upgrade__step--ctx">
            <span className="eyebrow">{c.lands}</span>
            <p>{lang.upgrade.context}</p>
          </li>
        </ol>
      )}

      {lang.cardType === "false-friend" && (
        <p className="ff-warn" role="note">
          <strong>{c.ffStrong}</strong>
          {c.ffBody}
        </p>
      )}

      {lang.etymologyBridge && (
        <figure className="bridge">
          <figcaption className="eyebrow">{c.bridge}</figcaption>
          <dl className="bridge__rows">
            {BRIDGE_ROWS.filter((k) => lang.etymologyBridge?.[k]).map((k) => (
              <div key={k} className={`bridge__row bridge__row--${k}`}>
                <dt>{t.lang.bridge[k]}</dt>
                <dd>{lang.etymologyBridge?.[k]}</dd>
              </div>
            ))}
          </dl>
        </figure>
      )}

      {lang.phoneticsHint && (
        <p className="phon">
          <span className="eyebrow">{c.sayIt}</span> {lang.phoneticsHint}
        </p>
      )}
    </div>
  );
}
