import type { CVData } from "../types/cv";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasStringFields(value: unknown, fields: string[]): boolean {
  if (!isObject(value)) return false;

  return fields.every((field) => typeof value[field] === "string");
}

function isArrayOfItems(value: unknown, fields: string[]): boolean {
  return (
    Array.isArray(value) &&
    value.every((item: unknown) => hasStringFields(item, fields))
  );
}

export function isCVData(value: unknown): value is CVData {
  if (!isObject(value)) return false;

  const personalInfoFields = [
    "fullName",
    "jobTitle",
    "email",
    "phone",
    "address",
    "website",
    "linkedIn",
    "avatar",
    "summary",
  ];

  const settingsFields = ["templateId", "accentColor", "fontFamily"];

  const experienceFields = [
    "id",
    "company",
    "position",
    "location",
    "startDate",
    "endDate",
    "description",
  ];

  const educationFields = [
    "id",
    "school",
    "degree",
    "fieldOfStudy",
    "location",
    "startDate",
    "endDate",
    "description",
  ];

  const skillFields = ["id", "name", "level"];

  const projectFields = [
    "id",
    "name",
    "role",
    "url",
    "startDate",
    "endDate",
    "description",
  ];

  const languageFields = ["id", "name", "level"];

  const certificationFields = ["id", "name", "issuer", "issueDate", "url"];

  if (
    value.schemaVersion !== 1 ||
    typeof value.id !== "string" ||
    typeof value.updatedAt !== "string" ||
    !hasStringFields(value.personalInfo, personalInfoFields) ||
    !hasStringFields(value.settings, settingsFields)
  ) {
    return false;
  }

  const settings = value.settings;

  if (
    !isObject(settings) ||
    (settings.language !== "vi" && settings.language !== "en")
  ) {
    return false;
  }

  // Kiểm tra experiences riêng vì có thêm trường isCurrent kiểu boolean.
  if (
    !Array.isArray(value.experiences) ||
    !value.experiences.every(
      (item: unknown) =>
        hasStringFields(item, experienceFields) &&
        isObject(item) &&
        typeof item.isCurrent === "boolean",
    )
  ) {
    return false;
  }

  if (
    !isArrayOfItems(value.educations, educationFields) ||
    !isArrayOfItems(value.skills, skillFields) ||
    !isArrayOfItems(value.projects, projectFields) ||
    !isArrayOfItems(value.languages, languageFields) ||
    !isArrayOfItems(value.certifications, certificationFields)
  ) {
    return false;
  }

  return true;
}

export function createCVFileName(name: string): string {
  const safeName = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${safeName || "My-CV"}.json`;
}
