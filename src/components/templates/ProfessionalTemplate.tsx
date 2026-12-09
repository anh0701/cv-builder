import type { CSSProperties } from "react";
import type { CVData } from "../../types/cv";
import CVHeader from "./CVHeader";
import CVContact from "./CVContact";
import CVContent from "./CVContent";

interface Props {
  cv: CVData;
}

export default function ProfessionalTemplate({ cv }: Props) {
  return (
    <article
      className="cv-paper cv-template cv-professional"
      style={
        {
          "--cv-accent": cv.settings.accentColor,
          fontFamily: cv.settings.fontFamily,
        } as CSSProperties
      }
    >
      <div className="professional-top-line" />

      <CVHeader info={cv.personalInfo} />
      <CVContact info={cv.personalInfo} />
      <CVContent cv={cv} layout="professional" />
    </article>
  );
}
