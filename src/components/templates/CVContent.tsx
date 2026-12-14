import type { CVData, CVSection } from "../../types/cv";

import { useLanguage } from "../../context/LanguageContext";

import SummarySection from "./CVContent/sections/SummarySection";
import ExperienceSection from "./CVContent/sections/ExperienceSection";
import EducationSection from "./CVContent/sections/EducationSection";
import SkillsSection from "./CVContent/sections/SkillsSection";
import ProjectsSection from "./CVContent/sections/ProjectsSection";
import AdditionalSections from "./CVContent/sections/AdditionalSections";

import type { CVContentSectionProps } from "./CVContent/types";

interface CVContentProps {
  cv: CVData;
  layout?: "classic" | "professional" | "modern";
  excludeSectionTypes?: CVSection["type"][];
}

function renderSection(props: CVContentSectionProps) {
  switch (props.section.type) {
    case "summary":
      return <SummarySection {...props} />;

    case "experience":
    case "volunteerExperiences":
      return <ExperienceSection {...props} />;

    case "education":
      return <EducationSection {...props} />;

    case "skills":
      return <SkillsSection {...props} />;

    case "projects":
    case "certifications":
    case "publications":
      return <ProjectsSection {...props} />;

    default:
      return <AdditionalSections {...props} />;
  }
}

export default function CVContent({
  cv,
  layout = "classic",
  excludeSectionTypes = [],
}: CVContentProps) {
  const { t } = useLanguage();

  const sortedSections = [...cv.sections]
    .filter(
      (section) =>
        section.visible && !excludeSectionTypes.includes(section.type),
    )
    .sort((a, b) => a.order - b.order);

  return (
    <div className={`cv-content-${layout}`}>
      {sortedSections.map((section) =>
        renderSection({
          cv,
          section,
          t,
        }),
      )}
    </div>
  );
}
