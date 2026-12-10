import type { CVData, CVSection } from "../types/cv";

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
  }[] = [
    { type: "experience", title: "Work Experience" },
    { type: "education", title: "Education" },
    { type: "skills", title: "Skills" },
    { type: "projects", title: "Projects" },
    { type: "languages", title: "Languages" },
    { type: "certifications", title: "Certifications" },
    { type: "achievements", title: "Achievements" },
    {
      type: "volunteerExperiences",
      title: "Volunteer Experience",
    },
    { type: "publications", title: "Publications" },
    { type: "references", title: "References" },
    { type: "interests", title: "Interests" },
  ];

  return defaultSections.map((section, index) => ({
    id: createId(),
    type: section.type,
    title: section.title,
    visible: true,
    order: index,
  }));
}

export function createEmptyCV(): CVData {
  return {
    id: createId(),
    schemaVersion: 2,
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
      accentColor: "#2563eb",
      fontFamily: "Arial",
      language: "vi",
    },
  };
}
