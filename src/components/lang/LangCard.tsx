import Link from "next/link";
import type { CardType, LangDomain, LangFields } from "@/core/content";
import { toSlug } from "@/core/languages";
import { Speak } from "./Speak";

export const CARD_TYPE_LABEL: Record<CardType, string> = {
  etymology: "Etymology",
  grammar: "Grammar",
  "false-friend": "False friend",
  "en-upgrade": "B2 → C1+",
  dialogue: "Dialogue",
  pronunciation: "Pronunciation",
};

const BRIDGE_ROWS = [
  ["root", "Root"],
  ["ru", "Русский"],
  ["en", "English"],
  ["es_pt", "Español / Português"],
  ["phoneticRule", "Rule"],
] as const;

/** The meta line of a language card: level, type and the module it came from. */
export function LangMeta({ lang, domain }: { lang: LangFields; domain: LangDomain }) {
  return (
    <p className="meta">
      <span className="meta__kind">{CARD_TYPE_LABEL[lang.cardType]}</span>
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
export function LangBlocks({ lang, domain }: { lang: LangFields; domain: LangDomain }) {
  return (
    <div className="lang-blocks">
      {lang.say && <Speak text={lang.say} lang={domain} />}

      {lang.upgrade && (
        <ol className="upgrade" aria-label="From B2 to C1+">
          <li className="upgrade__step upgrade__step--b2">
            <span className="eyebrow">Before · B2</span>
            <p>{lang.upgrade.b2}</p>
          </li>
          <li className="upgrade__step upgrade__step--c1">
            <span className="eyebrow">After · C1+</span>
            <p>{lang.upgrade.c1}</p>
          </li>
          <li className="upgrade__step upgrade__step--ctx">
            <span className="eyebrow">Where it lands</span>
            <p>{lang.upgrade.context}</p>
          </li>
        </ol>
      )}

      {lang.cardType === "false-friend" && (
        <p className="ff-warn" role="note">
          <strong>False friend.</strong> It looks like a word you know and means something else. Check the bridge below before trusting it.
        </p>
      )}

      {lang.etymologyBridge && (
        <figure className="bridge">
          <figcaption className="eyebrow">Etymology bridge</figcaption>
          <dl className="bridge__rows">
            {BRIDGE_ROWS.filter(([k]) => lang.etymologyBridge?.[k]).map(([k, label]) => (
              <div key={k} className={`bridge__row bridge__row--${k}`}>
                <dt>{label}</dt>
                <dd>{lang.etymologyBridge?.[k]}</dd>
              </div>
            ))}
          </dl>
        </figure>
      )}

      {lang.phoneticsHint && (
        <p className="phon">
          <span className="eyebrow">Say it</span> {lang.phoneticsHint}
        </p>
      )}
    </div>
  );
}
