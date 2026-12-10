export const CV_FIELDS = {
  personalInfo: {
    required: [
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
    optional: ["dateOfBirth", "nationality"],
  },

  settings: {
    required: ["templateId", "accentColor", "fontFamily", "language"],
    optional: [],
  },

  experiences: {
    required: [
      "id",
      "company",
      "position",
      "location",
      "startDate",
      "endDate",
      "isCurrent",
      "description",
    ],
    optional: ["employmentType", "achievements"],
  },

  educations: {
    required: [
      "id",
      "school",
      "degree",
      "fieldOfStudy",
      "location",
      "startDate",
      "endDate",
      "description",
    ],
    optional: ["grade", "activities"],
  },

  skills: {
    required: ["id", "category", "items"],
    optional: ["level"],
  },

  projects: {
    required: [
      "id",
      "name",
      "role",
      "url",
      "startDate",
      "endDate",
      "description",
    ],
    optional: ["technologies", "teamSize"],
  },

  languages: {
    required: ["id", "name", "level"],
    optional: [],
  },

  certifications: {
    required: ["id", "name", "issuer", "issueDate", "url"],
    optional: ["expiryDate", "credentialId"],
  },

  achievements: {
    required: ["id", "title", "issuer", "date", "description"],
    optional: [],
  },

  volunteerExperiences: {
    required: [
      "id",
      "organization",
      "position",
      "startDate",
      "endDate",
      "description",
    ],
    optional: [],
  },

  publications: {
    required: ["id", "title", "publisher", "publishDate", "url", "description"],
    optional: [],
  },

  references: {
    required: ["id", "name", "position", "company", "email", "phone"],
    optional: [],
  },

  interests: {
    required: ["id", "name"],
    optional: [],
  },

  sections: {
    required: ["id", "type", "title", "visible", "order"],
    optional: [],
  },
} as const;
