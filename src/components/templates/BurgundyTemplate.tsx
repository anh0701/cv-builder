import type { CSSProperties } from "react";
import type { CVData } from "../../types/cv";
import { useLanguage } from "../../context/LanguageContext";

import { getTemplate } from "./index";

import CVHeader from "./CVHeader";
import CVContact from "./CVContact";
import { cvSectionHeadingClass } from "./CVContent/styles";
import CVContent from "./CVContent";

interface Props {
  cv: CVData;
}

export default function BurgundyTemplate({ cv }: Props) {
  const { t } = useLanguage();

  const sidebarSections = getTemplate("burgundy").layout?.sidebar ?? [];
  const colors = cv.settings.theme?.colors;

  return (
    <article
      className="cv-paper cv-template cv-burgundy !p-0"
      style={
        {
          "--cv-accent": colors?.accent ?? cv.settings.accentColor,
          "--cv-sidebar": colors?.sidebar ?? cv.settings.accentColor,
          "--cv-background": colors?.background ?? "#ffffff",
          "--cv-text": colors?.text ?? "#333333",
          "--cv-heading": colors?.heading ?? "#a00046",
          "--cv-muted": colors?.muted ?? "#888888",
          "--cv-subtitle": colors?.subtitle ?? "#778392",
          fontFamily: cv.settings.fontFamily,
        } as CSSProperties
      }
    >
      <div className="burgundy-layout grid min-h-[250mm] grid-cols-[62mm_minmax(0,1fr)] items-stretch max-[600px]:grid-cols-1">
        <aside className="burgundy-sidebar relative min-w-0 px-[10mm] pt-[92mm] pb-[18mm] max-[600px]:px-5">
          <CVHeader
            info={cv.personalInfo}
            layout="modern"
            templateId="burgundy"
          />

          <div className="burgundy-sidebar-content relative z-10">
            <h2 className={cvSectionHeadingClass}>{t("contact")}</h2>

            <CVContact info={cv.personalInfo} layout="modern" />

            <CVContent
              cv={cv}
              layout="modern"
              excludeSectionTypes={cv.sections
                .filter((section) => !sidebarSections.includes(section.type))
                .map((section) => section.type)}
            />
          </div>
        </aside>

        <main className="burgundy-main min-w-0 px-[12mm] pt-[12mm] pb-[18mm] max-[600px]:p-5">
          <CVContent
            cv={cv}
            layout="modern"
            excludeSectionTypes={sidebarSections}
          />
        </main>
      </div>
    </article>
  );
}
