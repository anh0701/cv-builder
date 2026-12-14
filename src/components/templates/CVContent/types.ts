import type { CVData, CVSection } from "../../../types/cv";
import type { useLanguage } from "../../../context/LanguageContext";

export type Translate = ReturnType<typeof useLanguage>["t"];

export interface CVContentSectionProps {
  cv: CVData;
  section: CVSection;
  t: Translate;
}
