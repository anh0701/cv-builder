import type { CVData, CVSectionType } from "../types/cv";
import { CV_FIELDS } from "./cvFields";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasStringFields(value: unknown, fields: readonly string[]): boolean {
  if (!isObject(value)) return false;

  return fields.every((field) => typeof value[field] === "string");
}

function hasOptionalStringFields(
  value: unknown,
  fields: readonly string[],
): boolean {
  if (!isObject(value)) return false;

  return fields.every(
    (field) => value[field] === undefined || typeof value[field] === "string",
  );
}

function isStringArray(value: unknown): boolean {
  return (
    Array.isArray(value) &&
    value.every((item: unknown) => typeof item === "string")
  );
}

function isValidItem(
  value: unknown,
  requiredFields: readonly string[],
  optionalFields: readonly string[] = [],
): boolean {
  return (
    hasStringFields(value, requiredFields) &&
    hasOptionalStringFields(value, optionalFields)
  );
}

function isArrayOfItems(
  value: unknown,
  requiredFields: readonly string[],
  optionalFields: readonly string[] = [],
): boolean {
  return (
    Array.isArray(value) &&
    value.every((item: unknown) =>
      isValidItem(item, requiredFields, optionalFields),
    )
  );
}

function isValidTheme(value: unknown): boolean {
  if (value === undefined) return true;

  if (!isObject(value)) return false;

  if (typeof value.paletteId !== "string") {
    return false;
  }

  if (!isObject(value.colors)) {
    return false;
  }

  const colors = value.colors;

  const colorFields = [
    "accent",
    "sidebar",
    "background",
    "text",
    "heading",
    "muted",
  ];

  return colorFields.every((field) => typeof colors[field] === "string");
}

function isValidSections(value: unknown): boolean {
  const validTypes: CVSectionType[] = [
    "summary",
    "experience",
    "education",
    "skills",
    "projects",
    "languages",
    "certifications",
    "achievements",
    "volunteerExperiences",
    "publications",
    "references",
    "interests",
  ];

  if (
    !isArrayOfItems(
      value,
      CV_FIELDS.sections.required.filter(
        (field) => field !== "visible" && field !== "order",
      ),
    )
  ) {
    return false;
  }

  if (!Array.isArray(value)) return false;

  const usedTypes = new Set<string>();

  return value.every((section: unknown) => {
    if (!isObject(section)) return false;

    const valid =
      typeof section.visible === "boolean" &&
      typeof section.order === "number" &&
      Number.isFinite(section.order) &&
      typeof section.type === "string" &&
      validTypes.includes(section.type as CVSectionType);

    if (!valid || usedTypes.has(section.type as string)) {
      return false;
    }

    usedTypes.add(section.type as string);

    return true;
  });
}

// =========================================
// SETTINGS VALIDATION
// =========================================

function isValidSettings(value: unknown): boolean {
  if (!isObject(value)) return false;

  return (
    hasStringFields(value, CV_FIELDS.settings.required) &&
    (value.language === "vi" || value.language === "en") &&
    isValidTheme(value.theme)
  );
}

// =========================================
// EXPERIENCE VALIDATION
// =========================================

function isValidExperiences(value: unknown): boolean {
  if (!Array.isArray(value)) return false;

  return value.every((item: unknown) => {
    if (!isObject(item)) return false;

    return (
      hasStringFields(
        item,
        CV_FIELDS.experiences.required.filter((field) => field !== "isCurrent"),
      ) &&
      typeof item.isCurrent === "boolean" &&
      hasOptionalStringFields(
        item,
        CV_FIELDS.experiences.optional.filter(
          (field) => field !== "achievements",
        ),
      ) &&
      (item.achievements === undefined || isStringArray(item.achievements))
    );
  });
}

// =========================================
// PROJECT VALIDATION
// =========================================

function isValidProjects(value: unknown): boolean {
  if (!Array.isArray(value)) return false;

  return value.every((item: unknown) => {
    if (!isObject(item)) return false;

    return (
      hasStringFields(item, CV_FIELDS.projects.required) &&
      hasOptionalStringFields(item, []) &&
      (item.technologies === undefined || isStringArray(item.technologies)) &&
      (item.teamSize === undefined ||
        (typeof item.teamSize === "number" && Number.isFinite(item.teamSize)))
    );
  });
}

// =========================================
// OTHER DATA VALIDATION
// =========================================

function isValidEducations(value: unknown): boolean {
  return isArrayOfItems(
    value,
    CV_FIELDS.educations.required,
    CV_FIELDS.educations.optional,
  );
}

function isValidSkills(value: unknown): boolean {
  return isArrayOfItems(
    value,
    CV_FIELDS.skills.required,
    CV_FIELDS.skills.optional,
  );
}

function isValidLanguages(value: unknown): boolean {
  return isArrayOfItems(value, CV_FIELDS.languages.required);
}

function isValidCertifications(value: unknown): boolean {
  return isArrayOfItems(
    value,
    CV_FIELDS.certifications.required,
    CV_FIELDS.certifications.optional,
  );
}

function isValidSimpleArray(
  value: unknown,
  fields: {
    required: readonly string[];
    optional: readonly string[];
  },
): boolean {
  return isArrayOfItems(value, fields.required, fields.optional);
}

// =========================================
// MAIN CV VALIDATION
// =========================================

export function isCVData(value: unknown): value is CVData {
  if (!isObject(value)) {
    console.error("CV JSON không hợp lệ: dữ liệu không phải object.");
    return false;
  }

  const version = value.schemaVersion;

  if (version !== 1 && version !== 2 && version !== 3) {
    console.error("CV JSON không hợp lệ: schemaVersion không hỗ trợ.");
    return false;
  }

  const commonChecks = {
    id: typeof value.id === "string",
    updatedAt: typeof value.updatedAt === "string",

    personalInfo:
      hasStringFields(value.personalInfo, CV_FIELDS.personalInfo.required) &&
      hasOptionalStringFields(
        value.personalInfo,
        CV_FIELDS.personalInfo.optional,
      ),

    settings: isValidSettings(value.settings),

    experiences: isValidExperiences(value.experiences),
    educations: isValidEducations(value.educations),
    skills: isValidSkills(value.skills),
    projects: isValidProjects(value.projects),
    languages: isValidLanguages(value.languages),
    certifications: isValidCertifications(value.certifications),
  };

  // =========================================
  // VERSION 1
  // =========================================

  if (version === 1) {
    const isValid = Object.values(commonChecks).every(Boolean);

    if (!isValid) {
      console.error("CV JSON phiên bản 1 không hợp lệ:", commonChecks);
    }

    return isValid;
  }

  // =========================================
  // VERSION 2 & 3
  // =========================================

  const newSectionChecks = {
    achievements: isValidSimpleArray(
      value.achievements,
      CV_FIELDS.achievements,
    ),

    volunteerExperiences: isValidSimpleArray(
      value.volunteerExperiences,
      CV_FIELDS.volunteerExperiences,
    ),

    publications: isValidSimpleArray(
      value.publications,
      CV_FIELDS.publications,
    ),

    references: isValidSimpleArray(value.references, CV_FIELDS.references),

    interests: isValidSimpleArray(value.interests, CV_FIELDS.interests),

    sections: isValidSections(value.sections),
  };

  const checks = {
    ...commonChecks,
    ...newSectionChecks,
  };

  const isValid = Object.values(checks).every(Boolean);

  if (!isValid) {
    console.error(`CV JSON phiên bản ${version} không hợp lệ:`, checks);
  }

  return isValid;
}

function sanitizeText(text: string): string {
  return text
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function createCVFileName(name: string, role?: string): string {
  const safeName = sanitizeText(name);
  const safeRole = role ? sanitizeText(role) : "";

  const fileName = [safeName, safeRole].filter(Boolean).join("-");

  return `${fileName || "My-CV"}.json`;
}
