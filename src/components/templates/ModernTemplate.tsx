import type { CSSProperties } from "react";

import type { CVData } from "../../types/cv";
import { useLanguage } from "../../context/LanguageContext";

import CVHeader from "./CVHeader";
import CVContact from "./CVContact";
import CVContent, { cvSectionHeadingClass } from "./CVContent";

interface Props {
  cv: CVData;
}

export default function ModernTemplate({ cv }: Props) {
  const { t } = useLanguage();

  return (
    <article
      className="cv-paper cv-template cv-modern !p-0"
      style={
        {
          "--cv-accent": cv.settings.accentColor,
          fontFamily: cv.settings.fontFamily,
        } as CSSProperties
      }
    >
      <CVHeader info={cv.personalInfo} layout="modern" />

      <div className="modern-layout grid min-h-[250mm] grid-cols-[62mm_minmax(0,1fr)] items-stretch max-[600px]:grid-cols-1">
        <aside className="modern-sidebar min-w-0 bg-slate-100 px-[10mm] py-[18mm] max-[600px]:p-5">
          <h2 className={cvSectionHeadingClass}>{t("contact")}</h2>

          <CVContact info={cv.personalInfo} layout="modern" />
        </aside>

        <main className="modern-main min-w-0 px-[12mm] pt-[12mm] pb-[18mm] max-[600px]:p-5">
          <CVContent cv={cv} layout="modern" />
        </main>
      </div>
    </article>
  );
}
