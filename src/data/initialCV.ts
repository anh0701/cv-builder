import type { CVData, CVSection, CVTheme } from "../types/cv";

export const DEFAULT_CV_THEME: CVTheme = {
  paletteId: "default",
  colors: {
    accent: "#A00046",
    sidebar: "#A00046",
    background: "#FFFFFF",
    text: "#171717",
    heading: "#A00046",
    muted: "#777777",
    subtitle: "#87516A",
  },
};

export function createId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function createDefaultSections(): CVSection[] {
  const defaultSections: {
    type: CVSection["type"];
    title: string;
    visible: boolean;
  }[] = [
    { type: "summary", title: "Giới thiệu bản thân", visible: true },
    { type: "experience", title: "Work Experience", visible: true },
    { type: "education", title: "Education", visible: true },
    { type: "skills", title: "Skills", visible: true },
    { type: "projects", title: "Projects", visible: false },
    { type: "languages", title: "Languages", visible: false },
    { type: "certifications", title: "Certifications", visible: false },
    { type: "achievements", title: "Achievements", visible: false },
    {
      type: "volunteerExperiences",
      title: "Volunteer Experience",
      visible: false,
    },
    { type: "publications", title: "Publications", visible: false },
    { type: "references", title: "References", visible: false },
    { type: "interests", title: "Interests", visible: false },
  ];

  return defaultSections.map((section, index) => ({
    id: createId(),
    type: section.type,
    title: section.title,
    visible: section.visible,
    order: index,
  }));
}

export function createEmptyCV(): CVData {
  return {
    id: createId(),
    schemaVersion: 3,
    updatedAt: new Date().toISOString(),

    personalInfo: {
      fullName: "",
      jobTitle: "",
      email: "",
      phone: "",
      address: "",
      website: "",
      linkedIn: "",
      avatar: "",
      summary: "",

      dateOfBirth: "",
      nationality: "",
    },

    experiences: [],
    educations: [],
    skills: [],
    projects: [],
    languages: [],
    certifications: [],

    achievements: [],
    volunteerExperiences: [],
    publications: [],
    references: [],
    interests: [],

    sections: createDefaultSections(),

    settings: {
      templateId: "classic",
      accentColor: DEFAULT_CV_THEME.colors.accent,
      fontFamily: "Arial",
      language: "vi",
      theme: {
        ...DEFAULT_CV_THEME,
        colors: { ...DEFAULT_CV_THEME.colors },
      },
    },
  };
}
