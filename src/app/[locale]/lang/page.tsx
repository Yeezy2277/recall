import type { Metadata } from "next";
import { syllabus } from "@/lib/languages";
import { PlanBoard } from "@/components/lang/PlanBoard";
import { CopyCommand } from "@/components/lang/CopyCommand";
import { i18n } from "@/i18n";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return { title: (await i18n(params)).t.lang.planTitle };
}

export default async function LanguagesPlanPage({ params }: Params) {
  const { t } = await i18n(params);
  return (
    <div className="page">
      <p className="eyebrow">{t.lang.eyebrow}</p>
      <h1 className="roadmap__title">{t.lang.planTitle}</h1>
      <p className="lede">{t.lang.planLede}</p>
      <PlanBoard tracks={syllabus.tracks} started={syllabus.started} />
      <div className="section">
        <CopyCommand command="/plan week" label={t.lang.planCommand} />
      </div>
    </div>
  );
}
