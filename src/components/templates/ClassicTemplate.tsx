import type { CSSProperties } from "react";
import type { CVData } from "../../types/cv";

import CVHeader from "./CVHeader";
import CVContact from "./CVContact";
import CVContent from "./CVContent";

interface Props {
  cv: CVData;
}

export default function ClassicTemplate({ cv }: Props) {
  return (
    <article
      className="cv-paper cv-template cv-classic"
      style={
        {
          "--cv-accent": cv.settings.accentColor,
          fontFamily: cv.settings.fontFamily,
        } as CSSProperties
      }
    >
      <CVHeader info={cv.personalInfo} showAvatar={false} />
      <CVContact info={cv.personalInfo} />
      <CVContent cv={cv} layout="classic" />
    </article>
  );
}
