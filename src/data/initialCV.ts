import type { CVData } from "../types/cv";

export function createId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function createEmptyCV(): CVData {
  return {
    id: createId(),
    schemaVersion: 1,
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
    },

    experiences: [],
    educations: [],
    skills: [],
    projects: [],
    languages: [],
    certifications: [],

    settings: {
      templateId: "classic",
      accentColor: "#2563eb",
      fontFamily: "Arial",
      language: "vi",
    },
  };
}
