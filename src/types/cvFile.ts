import type { CVData } from "../types/cv";
import { CV_FIELDS } from "./cvFields";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasStringFields(value: unknown, fields: readonly string[]): boolean {
  if (!isObject(value)) return false;

  return fields.every((field) => typeof value[field] === "string");
}

function isArrayOfItems(value: unknown, fields: readonly string[]): boolean {
  return (
    Array.isArray(value) &&
    value.every((item: unknown) => hasStringFields(item, fields))
  );
}

export function isCVData(value: unknown): value is CVData {
  if (!isObject(value)) {
    console.error("CV JSON lỗi: dữ liệu gốc không phải object");
    return false;
  }

  const checks = {
    schemaVersion: value.schemaVersion === 1,
    id: typeof value.id === "string",
    updatedAt: typeof value.updatedAt === "string",
    personalInfo: hasStringFields(value.personalInfo, CV_FIELDS.personalInfo),
    settings: hasStringFields(value.settings, CV_FIELDS.settings),
    experiences:
      Array.isArray(value.experiences) &&
      value.experiences.every(
        (item: unknown) =>
          hasStringFields(item, CV_FIELDS.experiences) &&
          isObject(item) &&
          typeof item.isCurrent === "boolean",
      ),
    educations: isArrayOfItems(value.educations, CV_FIELDS.educations),
    skills: isArrayOfItems(value.skills, CV_FIELDS.skills),
    projects: isArrayOfItems(value.projects, CV_FIELDS.projects),
    languages: isArrayOfItems(value.languages, CV_FIELDS.languages),
    certifications: isArrayOfItems(
      value.certifications,
      CV_FIELDS.certifications,
    ),
    language:
      isObject(value.settings) &&
      (value.settings.language === "vi" || value.settings.language === "en"),
  };

  //   console.table(checks);

  return Object.values(checks).every(Boolean);
}

export function createCVFileName(name: string): string {
  const safeName = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${safeName || "My-CV"}.json`;
}
