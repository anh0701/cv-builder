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

// Tăng version mỗi khi thay đổi cấu trúc dữ liệu lưu trữ.
// - STORAGE_VERSION: chỉ tăng khi thay đổi định dạng lưu trữ hoặc cần migration dữ liệu.
// - schemaVersion: tăng khi thay đổi cấu trúc dữ liệu CV.
const STORAGE_VERSION = 2;

type StoredCV = {
  version: number;
  data: unknown;
};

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

interface CVState {
  cv: CVData;
  canPersist: boolean;
}

interface CVLoadResult {
  cv: CVData;
  canPersist: boolean;
}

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
 * Khi có V3, thêm:
 *
 * function migrateV2ToV3(data: unknown): unknown {
 *   ...
 *
 *  return {
 *   ...data,
 *    schemaVersion: 3,
 *  };
 *
 * }
 *
 */

function migrateStoredData(data: unknown, version: number): unknown {
  let currentData = data;
  let currentVersion = version;

  while (currentVersion < STORAGE_VERSION) {
    switch (currentVersion) {
      case 1:
        currentData = migrateV1ToV2(currentData);
        break;

      // Khi có V3:
      // case 2:
      //   currentData = migrateV2ToV3(currentData);
      //   break;

      default:
        throw new Error(
          `Không tìm thấy migration cho version ${currentVersion}`,
        );
    }

    currentVersion++;
  }

  return currentData;
}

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

function normalizeCVData(data: unknown): CVData {
  const emptyCV = createEmptyCV();

  if (!isObject(data)) {
    return emptyCV;
  }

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

    skills: Array.isArray(data.skills)
      ? (data.skills.map((skill, index) => {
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
        }) as CVSkill[])
      : [],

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

function loadInitialCV(): CVLoadResult {
  const fallback = createEmptyCV();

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

  // Người dùng chưa có dữ liệu.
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

    // Định dạng mới: { version, data }
    if (
      isObject(parsed) &&
      typeof parsed.version === "number" &&
      Number.isInteger(parsed.version) &&
      "data" in parsed
    ) {
      version = parsed.version;
      data = parsed.data;
    } else {
      // Định dạng cũ: CVData được lưu trực tiếp.
      if (!isObject(parsed)) {
        throw new Error("Dữ liệu CV không hợp lệ.");
      }

      data = parsed;

      // Nhận diện version từ schemaVersion cũ.
      version = parsed.schemaVersion === 2 ? 2 : 1;
    }

    // Không hỗ trợ dữ liệu từ version tương lai.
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

    // Migration tuần tự.
    const migratedData = migrateStoredData(data, version);

    // Chuẩn hóa dữ liệu.
    const cv = normalizeCVData(migratedData);

    return {
      cv,
      canPersist: true,
    };
  } catch (error) {
    console.error("Không thể đọc hoặc migration dữ liệu CV:", error);

    // Không cho phép useEffect ghi đè dữ liệu gốc.
    return {
      cv: fallback,
      canPersist: false,
    };
  }
}

function cvReducer(state: CVState, action: CVAction): CVState {
  switch (action.type) {
    case "UPDATE":
      return {
        ...state,
        cv: {
          ...action.updater(state.cv),
          updatedAt: new Date().toISOString(),
        },
      };

    case "REPLACE":
      return {
        cv: normalizeCVData({
          ...action.cv,
          updatedAt: new Date().toISOString(),
        }),
        canPersist: true,
      };

    case "RESET":
      return {
        cv: createEmptyCV(),
        canPersist: true,
      };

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
  const [state, dispatch] = useReducer(cvReducer, undefined, (): CVState =>
    loadInitialCV(),
  );

  const { cv, canPersist } = state;

  useEffect(() => {
    if (!canPersist) {
      return;
    }

    try {
      const storedData: StoredCV = {
        version: STORAGE_VERSION,
        data: cv,
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(storedData));
    } catch (error) {
      console.error("Không thể lưu dữ liệu CV:", error);
    }
  }, [cv, canPersist]);

  const updateCV = useCallback((updater: (current: CVData) => CVData) => {
    dispatch({
      type: "UPDATE",
      updater,
    });
  }, []);

  const replaceCV = useCallback((newCV: CVData) => {
    dispatch({
      type: "REPLACE",
      cv: newCV,
    });
  }, []);

  const resetCV = useCallback(() => {
    dispatch({
      type: "RESET",
    });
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
