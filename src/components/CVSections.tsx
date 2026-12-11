import { useCV } from "../context/CVContext";
import { useLanguage } from "../context/LanguageContext";

import type { CVSectionType } from "../types/cv";

import ExperienceSection from "./sections/ExperienceSection";
import EducationSection from "./sections/EducationSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/ProjectsSection";
import LanguagesSection from "./sections/LanguagesSection";
import CertificationsSection from "./sections/CertificationsSection";
import AchievementsSection from "./sections/AchievementsSection";
import VolunteerSection from "./sections/VolunteerSection";
import PublicationsSection from "./sections/PublicationsSection";
import ReferencesSection from "./sections/ReferencesSection";
import InterestsSection from "./sections/InterestsSection";

interface SectionProps {
  title?: string;
}

interface SectionConfig {
  type: CVSectionType;
  Component: React.ComponentType<SectionProps>;
  translationKey: string;
}

const SECTION_COMPONENTS: SectionConfig[] = [
  {
    type: "experience",
    Component: ExperienceSection,
    translationKey: "experience",
  },
  {
    type: "education",
    Component: EducationSection,
    translationKey: "education",
  },
  {
    type: "skills",
    Component: SkillsSection,
    translationKey: "skills",
  },
  {
    type: "projects",
    Component: ProjectsSection,
    translationKey: "projects",
  },
  {
    type: "languages",
    Component: LanguagesSection,
    translationKey: "languages",
  },
  {
    type: "certifications",
    Component: CertificationsSection,
    translationKey: "certifications",
  },
  {
    type: "achievements",
    Component: AchievementsSection,
    translationKey: "achievements",
  },
  {
    type: "volunteerExperiences",
    Component: VolunteerSection,
    translationKey: "volunteer",
  },
  {
    type: "publications",
    Component: PublicationsSection,
    translationKey: "publications",
  },
  {
    type: "references",
    Component: ReferencesSection,
    translationKey: "references",
  },
  {
    type: "interests",
    Component: InterestsSection,
    translationKey: "interests",
  },
];

export default function CVSections() {
  const { cv } = useCV();
  const { t } = useLanguage();

  const sections = [...SECTION_COMPONENTS]
    .map((config) => {
      const setting = cv.sections.find(
        (section) => section.type === config.type,
      );

      return {
        ...config,
        visible: setting?.visible ?? true,

        // Tên mặc định dịch theo ngôn ngữ hiện tại.
        // Nếu người dùng đã tùy chỉnh tên thì giữ nguyên.
        title:
          setting?.title?.trim() ||
          t(config.translationKey as Parameters<typeof t>[0]),

        order: setting?.order ?? 999,
      };
    })
    .filter((section) => section.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="flex flex-col">
      {sections.map(({ type, Component, title }) => (
        <Component key={type} title={title} />
      ))}
    </div>
  );
}
