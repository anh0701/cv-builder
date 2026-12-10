import { useCV } from "../context/CVContext";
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

const SECTION_COMPONENTS: {
  type: CVSectionType;
  Component: React.ComponentType<SectionProps>;
  fallbackTitle: string;
}[] = [
  {
    type: "experience",
    Component: ExperienceSection,
    fallbackTitle: "Kinh nghiệm làm việc",
  },
  {
    type: "education",
    Component: EducationSection,
    fallbackTitle: "Học vấn",
  },
  {
    type: "skills",
    Component: SkillsSection,
    fallbackTitle: "Kỹ năng",
  },
  {
    type: "projects",
    Component: ProjectsSection,
    fallbackTitle: "Dự án",
  },
  {
    type: "languages",
    Component: LanguagesSection,
    fallbackTitle: "Ngôn ngữ",
  },
  {
    type: "certifications",
    Component: CertificationsSection,
    fallbackTitle: "Chứng chỉ",
  },
  {
    type: "achievements",
    Component: AchievementsSection,
    fallbackTitle: "Thành tích và giải thưởng",
  },
  {
    type: "volunteerExperiences",
    Component: VolunteerSection,
    fallbackTitle: "Hoạt động tình nguyện",
  },
  {
    type: "publications",
    Component: PublicationsSection,
    fallbackTitle: "Ấn phẩm và công bố",
  },
  {
    type: "references",
    Component: ReferencesSection,
    fallbackTitle: "Người tham chiếu",
  },
  {
    type: "interests",
    Component: InterestsSection,
    fallbackTitle: "Sở thích",
  },
];

export default function CVSections() {
  const { cv } = useCV();

  const sections = [...SECTION_COMPONENTS]
    .map((config) => {
      const setting = cv.sections.find(
        (section) => section.type === config.type,
      );

      return {
        ...config,
        visible: setting?.visible ?? true,
        title: setting?.title?.trim() || config.fallbackTitle,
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
