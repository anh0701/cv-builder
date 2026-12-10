import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from "react";

import type { CVData, CVSection, CVSectionType, CVSkill } from "../types/cv";

import { createDefaultSections, createEmptyCV } from "../data/initialCV";

const STORAGE_KEY = "cv-builder-data";

type CVAction =
  | {
      type: "UPDATE";
      updater: (current: CVData) => CVData;
    }
  | {
      type: "REPLACE";
      cv: CVData;
    }
  | {
      type: "RESET";
    };

interface CVContextValue {
  cv: CVData;
  updateCV: (updater: (current: CVData) => CVData) => void;
  replaceCV: (cv: CVData) => void;
  resetCV: () => void;
}

const CVContext = createContext<CVContextValue | null>(null);

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const VALID_SECTION_TYPES: CVSectionType[] = [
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

/**
 * Kiểm tra dữ liệu CV cơ bản.
 * Chấp nhận cả schemaVersion 1 và 2.
 */
function isCVData(value: unknown): value is Record<string, unknown> {
  if (!isObject(value)) {
    return false;
  }

  return (
    (value.schemaVersion === 1 || value.schemaVersion === 2) &&
    typeof value.id === "string" &&
    typeof value.updatedAt === "string" &&
    isObject(value.personalInfo) &&
    isObject(value.settings)
  );
}

/**
 * Cấu trúc cũ:
 * { id, name, level }
 *
 * Cấu trúc mới:
 * { id, category, items, level? }
 */
function migrateSkills(skills: unknown): CVSkill[] {
  if (!Array.isArray(skills)) {
    return [];
  }

  return skills.map((skill, index) => {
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
  });
}

/**
 * Chuẩn hóa danh sách section.
 *
 * - Giữ nguyên section đã tồn tại.
 * - Giữ trạng thái visible và order.
 * - Bổ sung section mới nếu chưa có.
 * - Tạo mặc định nếu chưa có sections.
 */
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

  // Bổ sung những section chưa tồn tại.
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

/**
 * Chuyển đổi CV từ version 1 hoặc chuẩn hóa version 2.
 */
function normalizeCVData(data: Record<string, unknown>): CVData {
  const emptyCV = createEmptyCV();

  const personalInfo = isObject(data.personalInfo) ? data.personalInfo : {};

  const settings = isObject(data.settings) ? data.settings : {};

  return {
    id: typeof data.id === "string" ? data.id : emptyCV.id,

    schemaVersion: 2,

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

    skills: migrateSkills(data.skills),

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
    },
  };
}

function loadInitialCV(): CVData {
  if (typeof window === "undefined") {
    return createEmptyCV();
  }

  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
      return createEmptyCV();
    }

    const parsedData: unknown = JSON.parse(savedData);

    if (isCVData(parsedData)) {
      return normalizeCVData(parsedData);
    }
  } catch (error) {
    console.error("Không thể đọc dữ liệu CV đã lưu:", error);
  }

  return createEmptyCV();
}

function cvReducer(state: CVData, action: CVAction): CVData {
  switch (action.type) {
    case "UPDATE":
      return {
        ...action.updater(state),
        updatedAt: new Date().toISOString(),
      };

    case "REPLACE":
      return normalizeCVData({
        ...action.cv,
        updatedAt: new Date().toISOString(),
      });

    case "RESET":
      return createEmptyCV();

    default:
      return state;
  }
}

// ============================================
// Provider
// ============================================

interface CVProviderProps {
  children: ReactNode;
}

export function CVProvider({ children }: CVProviderProps) {
  const [cv, dispatch] = useReducer(cvReducer, undefined, loadInitialCV);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cv));
    } catch (error) {
      console.error("Không thể lưu dữ liệu CV:", error);
    }
  }, [cv]);

  const updateCV = useCallback((updater: (current: CVData) => CVData) => {
    dispatch({ type: "UPDATE", updater });
  }, []);

  const replaceCV = useCallback((newCV: CVData) => {
    dispatch({
      type: "REPLACE",
      cv: newCV,
    });
  }, []);

  const resetCV = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  return (
    <CVContext.Provider
      value={{
        cv,
        updateCV,
        replaceCV,
        resetCV,
      }}
    >
      {children}
    </CVContext.Provider>
  );
}

export function useCV(): CVContextValue {
  const context = useContext(CVContext);

  if (!context) {
    throw new Error("useCV phải được sử dụng bên trong CVProvider");
  }

  return context;
}
