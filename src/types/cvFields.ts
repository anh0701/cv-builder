export const CV_FIELDS = {
  personalInfo: [
    "fullName",
    "jobTitle",
    "email",
    "phone",
    "address",
    "website",
    "linkedIn",
    "avatar",
    "summary",
  ],

  settings: ["templateId", "accentColor", "fontFamily"],

  experiences: [
    "id",
    "company",
    "position",
    "location",
    "startDate",
    "endDate",
    "description",
  ],

  educations: [
    "id",
    "school",
    "degree",
    "fieldOfStudy",
    "location",
    "startDate",
    "endDate",
    "description",
  ],

  skills: ["id", "category", "items"],

  projects: [
    "id",
    "name",
    "role",
    "url",
    "startDate",
    "endDate",
    "description",
  ],

  languages: ["id", "name", "level"],

  certifications: ["id", "name", "issuer", "issueDate", "url"],
} as const;
