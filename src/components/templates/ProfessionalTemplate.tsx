import type { CSSProperties } from "react";
import type { CVData } from "../../types/cv";

import CVHeader from "./CVHeader";
import CVContact from "./CVContact";
import CVContent from "./CVContent";

interface Props {
  cv: CVData;
}

export default function ProfessionalTemplate({ cv }: Props) {
  const colors = cv.settings.theme?.colors;

  return (
    <article
      className="cv-paper cv-template cv-professional"
      style={
        {
          "--cv-accent": colors?.accent ?? cv.settings.accentColor,
          "--cv-sidebar":
            colors?.sidebar ?? colors?.accent ?? cv.settings.accentColor,
          "--cv-background": colors?.background ?? "#FFFFFF",
          "--cv-text": colors?.text ?? "#333333",
          "--cv-heading": colors?.heading ?? "#263445",
          "--cv-muted": colors?.muted ?? "#778392",
          "--cv-subtitle": colors?.subtitle ?? "#778392",
          fontFamily: cv.settings.fontFamily,
        } as CSSProperties
      }
    >
      <CVHeader info={cv.personalInfo} />

      <CVContact info={cv.personalInfo} />

      <CVContent cv={cv} layout="professional" />
    </article>
  );
}
