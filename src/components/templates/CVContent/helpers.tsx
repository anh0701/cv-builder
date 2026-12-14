import type { CVSection } from "../../../types/cv";

import vi from "../../../locales/vi";
import en from "../../../locales/en";

import type { Translate } from "./types";

import { cvSectionHeadingClass } from "./styles";

const SECTION_TRANSLATION_KEYS = {
  summary: "summary",
  experience: "experience",
  education: "education",
  skills: "skills",
  projects: "projects",
  languages: "languages",
  certifications: "certifications",
  achievements: "achievements",
  volunteerExperiences: "volunteer",
  publications: "publications",
  references: "references",
  interests: "interests",
} as const;

export function formatDate(value: string) {
  if (!value) return "";

  const [year, month] = value.split("-");

  if (!month) return year;

  return `${month}/${year}`;
}

export function period(
  start: string,
  end: string,
  current = false,
  currentLabel = "Hiện tại",
) {
  const from = formatDate(start);
  const to = current ? currentLabel : formatDate(end);

  if (!from) return to;
  if (!to) return from;

  return `${from} — ${to}`;
}

export function normalizeUrl(url: string) {
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

export function getSectionTitle(section: CVSection, t: Translate) {
  const key = SECTION_TRANSLATION_KEYS[section.type];

  const defaultTitleVi = vi[key];
  const defaultTitleEn = en[key];

  const isDefaultTitle =
    !section.title ||
    section.title === defaultTitleVi ||
    section.title === defaultTitleEn;

  return isDefaultTitle ? t(key) : section.title;
}

export function SectionHeading({
  section,
  t,
}: {
  section: CVSection;
  t: Translate;
}) {
  return (
    <h2 className={cvSectionHeadingClass}>{getSectionTitle(section, t)}</h2>
  );
}

export function renderDescription(description: string) {
  if (!description?.trim()) return null;

  // Import động không cần thiết; MarkdownRenderer được dùng trong từng section.
  return description;
}
