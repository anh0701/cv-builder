import type { CSSProperties } from "react";
import type { CVData } from "../../types/cv";
import CVHeader from "./CVHeader";
import CVContact from "./CVContact";
import CVContent from "./CVContent";

interface Props {
  cv: CVData;
}

export default function ModernTemplate({ cv }: Props) {
  return (
    <article
      className="cv-paper cv-template cv-modern"
      style={
        {
          "--cv-accent": cv.settings.accentColor,
          fontFamily: cv.settings.fontFamily,
        } as CSSProperties
      }
    >
      <CVHeader info={cv.personalInfo} layout="modern" />

      <div className="modern-layout">
        <aside className="modern-sidebar">
          <h2>LIÊN HỆ</h2>
          <CVContact info={cv.personalInfo} layout="modern" />
        </aside>

        <main className="modern-main">
          <CVContent cv={cv} layout="modern" />
        </main>
      </div>
    </article>
  );
}
