import type {
  CVData,
  CVSection,
  CVSectionType,
  CVSkill,
  CVTheme,
  CVThemeColors,
} from "../types/cv";

import { createDefaultSections, createEmptyCV } from "../data/initialCV";
import { getDefaultPalette } from "../data/palettes";

export const STORAGE_KEY = "cv-builder-data";
export const STORAGE_VERSION = 3;

export type StoredCV = {
  version: number;
  data: unknown;
};

export interface CVLoadResult {
  cv: CVData;
  canPersist: boolean;
}

// ============================================
// Helpers
// ============================================

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const VALID_SECTION_TYPES: CVSectionType[] = [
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

function isCVSectionType(value: unknown): value is CVSectionType {
  return (
    typeof value === "string" &&
    VALID_SECTION_TYPES.includes(value as CVSectionType)
  );
}

// ============================================
// Theme normalization
// ============================================

function normalizeTheme(
  value: unknown,
  legacyAccentColor: unknown,
  templateId: unknown,
): CVTheme {
  const theme = isObject(value) ? value : {};
  const rawColors = isObject(theme.colors) ? theme.colors : {};

  const safeTemplateId =
    typeof templateId === "string" && templateId.trim()
      ? templateId
      : "classic";

  const defaultPalette = getDefaultPalette(safeTemplateId);
  const defaults = defaultPalette.colors;

  const legacyAccent =
    typeof legacyAccentColor === "string" && legacyAccentColor.trim()
      ? legacyAccentColor
      : defaults.accent;

  const colors: CVThemeColors = {
    accent:
      typeof rawColors.accent === "string" ? rawColors.accent : legacyAccent,

    sidebar:
      typeof rawColors.sidebar === "string"
        ? rawColors.sidebar
        : defaults.sidebar,

    background:
      typeof rawColors.background === "string"
        ? rawColors.background
        : defaults.background,

    text: typeof rawColors.text === "string" ? rawColors.text : defaults.text,

    heading:
      typeof rawColors.heading === "string"
        ? rawColors.heading
        : defaults.heading,

    muted:
      typeof rawColors.muted === "string" ? rawColors.muted : defaults.muted,

    subtitle:
      typeof rawColors.subtitle === "string"
        ? rawColors.subtitle
        : (defaults.subtitle ?? defaults.muted),
  };

  return {
    paletteId:
      typeof theme.paletteId === "string" && theme.paletteId.trim()
        ? theme.paletteId
        : isObject(value)
          ? "custom"
          : defaultPalette.id,

    colors,
  };
}

// ============================================
// Migration
// ============================================

/**
 * V1 -> V2
 *
 * Chuyển đổi cấu trúc Skills cũ:
 * { id, name, level }
 *
 * Thành:
 * { id, category, items, level? }
 */
function migrateV1ToV2(data: unknown): unknown {
  if (!isObject(data)) {
    return data;
  }

  const skills = Array.isArray(data.skills)
    ? data.skills.map((skill, index) => {
        if (!isObject(skill)) {
          return {
            id: `skill-${index}`,
            category: "",
            items: "",
          };
        }

        return {
          id: typeof skill.id === "string" ? skill.id : `skill-${index}`,

          category: typeof skill.category === "string" ? skill.category : "",

          items:
            typeof skill.items === "string"
              ? skill.items
              : typeof skill.name === "string"
                ? skill.name
                : "",

          ...(typeof skill.level === "string" ? { level: skill.level } : {}),
        };
      })
    : [];

  return {
    ...data,
    schemaVersion: 2,
    skills,
  };
}

/**
 * V2 -> V3
 *
 * Bổ sung theme cho CV.
 * Giữ accentColor cũ để tương thích.
 */

function migrateV2ToV3(data: unknown): unknown {
  if (!isObject(data)) {
    return data;
  }

  const settings = isObject(data.settings) ? data.settings : {};

  return {
    ...data,
    schemaVersion: 3,
    settings: {
      ...settings,

      theme: normalizeTheme(
        settings.theme,
        settings.accentColor,
        settings.templateId,
      ),
    },
  };
}

function migrateStoredData(data: unknown, version: number): unknown {
  let currentData = data;
  let currentVersion = version;

  while (currentVersion < STORAGE_VERSION) {
    switch (currentVersion) {
      case 1:
        currentData = migrateV1ToV2(currentData);
        break;

      case 2:
        currentData = migrateV2ToV3(currentData);
        break;

      default:
        throw new Error(
          `Không tìm thấy migration cho version ${currentVersion}`,
        );
    }

    currentVersion++;
  }

  return currentData;
}

// ============================================
// Section normalization
// ============================================

function normalizeSections(value: unknown): CVSection[] {
  const defaults = createDefaultSections();

  if (!Array.isArray(value) || value.length === 0) {
    return defaults;
  }

  const sections: CVSection[] = [];
  const usedTypes = new Set<CVSectionType>();

  value.forEach((item) => {
    if (
      !isObject(item) ||
      !isCVSectionType(item.type) ||
      usedTypes.has(item.type)
    ) {
      return;
    }

    const defaultSection = defaults.find(
      (section) => section.type === item.type,
    );

    usedTypes.add(item.type);

    sections.push({
      id:
        typeof item.id === "string"
          ? item.id
          : (defaultSection?.id ?? `${item.type}-${sections.length}`),

      type: item.type,

      title:
        typeof item.title === "string"
          ? item.title
          : (defaultSection?.title ?? item.type),

      visible: typeof item.visible === "boolean" ? item.visible : true,

      order:
        typeof item.order === "number" && Number.isFinite(item.order)
          ? item.order
          : sections.length,
    });
  });

  defaults.forEach((section) => {
    if (!usedTypes.has(section.type)) {
      sections.push({
        ...section,
        order: sections.length,
      });
    }
  });

  return sections;
}

// ============================================
// CV normalization
// ============================================

export function normalizeCVData(data: unknown): CVData {
  const emptyCV = createEmptyCV();

  if (!isObject(data)) {
    return emptyCV;
  }

  const personalInfo = isObject(data.personalInfo) ? data.personalInfo : {};

  const settings = isObject(data.settings) ? data.settings : {};

  const theme = normalizeTheme(
    settings.theme,
    settings.accentColor,
    settings.templateId,
  );

  const skills: CVSkill[] = Array.isArray(data.skills)
    ? data.skills.map((skill, index) => {
        if (!isObject(skill)) {
          return {
            id: `skill-${index}`,
            category: "",
            items: "",
          };
        }

        return {
          id: typeof skill.id === "string" ? skill.id : `skill-${index}`,
          category: typeof skill.category === "string" ? skill.category : "",
          items: typeof skill.items === "string" ? skill.items : "",
          ...(typeof skill.level === "string" ? { level: skill.level } : {}),
        };
      })
    : [];

  return {
    id: typeof data.id === "string" ? data.id : emptyCV.id,

    schemaVersion: 3,

    updatedAt:
      typeof data.updatedAt === "string"
        ? data.updatedAt
        : new Date().toISOString(),

    personalInfo: {
      ...emptyCV.personalInfo,
      ...personalInfo,
    },

    experiences: Array.isArray(data.experiences)
      ? (data.experiences as CVData["experiences"])
      : [],

    educations: Array.isArray(data.educations)
      ? (data.educations as CVData["educations"])
      : [],

    skills,

    projects: Array.isArray(data.projects)
      ? (data.projects as CVData["projects"])
      : [],

    languages: Array.isArray(data.languages)
      ? (data.languages as CVData["languages"])
      : [],

    certifications: Array.isArray(data.certifications)
      ? (data.certifications as CVData["certifications"])
      : [],

    achievements: Array.isArray(data.achievements)
      ? (data.achievements as CVData["achievements"])
      : [],

    volunteerExperiences: Array.isArray(data.volunteerExperiences)
      ? (data.volunteerExperiences as CVData["volunteerExperiences"])
      : [],

    publications: Array.isArray(data.publications)
      ? (data.publications as CVData["publications"])
      : [],

    references: Array.isArray(data.references)
      ? (data.references as CVData["references"])
      : [],

    interests: Array.isArray(data.interests)
      ? (data.interests as CVData["interests"])
      : [],

    sections: normalizeSections(data.sections),

    settings: {
      ...emptyCV.settings,
      ...settings,

      // Đồng bộ màu accent cũ với theme mới.
      accentColor: theme.colors.accent,

      theme,
    },
  };
}

// ============================================
// LocalStorage
// ============================================

export function loadInitialCV(): CVLoadResult {
  const fallback = normalizeCVData(createEmptyCV());

  if (typeof window === "undefined") {
    return {
      cv: fallback,
      canPersist: false,
    };
  }

  let savedData: string | null;

  try {
    savedData = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.error("Không thể truy cập localStorage:", error);

    return {
      cv: fallback,
      canPersist: false,
    };
  }

  if (!savedData) {
    return {
      cv: fallback,
      canPersist: true,
    };
  }

  try {
    const parsed: unknown = JSON.parse(savedData);

    let version: number;
    let data: unknown;

    if (
      isObject(parsed) &&
      typeof parsed.version === "number" &&
      Number.isInteger(parsed.version) &&
      "data" in parsed
    ) {
      version = parsed.version;
      data = parsed.data;
    } else {
      if (!isObject(parsed)) {
        throw new Error("Dữ liệu CV không hợp lệ.");
      }

      data = parsed;

      const schemaVersion =
        typeof parsed.schemaVersion === "number" ? parsed.schemaVersion : 1;

      version = schemaVersion;
    }

    if (version > STORAGE_VERSION) {
      console.warn(
        `CV đang ở storage version ${version}, ` +
          `ứng dụng hiện tại chỉ hỗ trợ version ${STORAGE_VERSION}.`,
      );

      return {
        cv: fallback,
        canPersist: false,
      };
    }

    if (version < 1) {
      throw new Error("Storage version không hợp lệ.");
    }

    if (!isObject(data)) {
      throw new Error("Dữ liệu CV không hợp lệ.");
    }

    const migratedData = migrateStoredData(data, version);
    const cv = normalizeCVData(migratedData);

    return {
      cv,
      canPersist: true,
    };
  } catch (error) {
    console.error("Không thể đọc hoặc migration dữ liệu CV:", error);

    return {
      cv: fallback,
      canPersist: false,
    };
  }
}
