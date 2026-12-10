import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from "react";

import type { CVData, CVSkill } from "../types/cv";
import { createEmptyCV } from "../data/initialCV";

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

function isCVData(value: unknown): value is CVData {
  if (!value || typeof value !== "object") {
    return false;
  }

  const data = value as Partial<CVData>;

  return (
    data.schemaVersion === 1 &&
    typeof data.id === "string" &&
    typeof data.updatedAt === "string" &&
    typeof data.personalInfo === "object" &&
    data.personalInfo !== null &&
    Array.isArray(data.experiences) &&
    Array.isArray(data.educations) &&
    Array.isArray(data.skills) &&
    Array.isArray(data.projects) &&
    Array.isArray(data.languages) &&
    Array.isArray(data.certifications) &&
    typeof data.settings === "object" &&
    data.settings !== null
  );
}

/**
 * Chuyển đổi dữ liệu Skills từ phiên bản cũ sang cấu trúc mới.
 *
 * Cũ: { id, name, level }
 * Mới: { id, category, items }
 */
function migrateSkills(skills: unknown[]): CVSkill[] {
  return skills.map((skill, index) => {
    if (!skill || typeof skill !== "object") {
      return {
        id: `skill-${index}`,
        category: "",
        items: "",
      };
    }

    const item = skill as Record<string, unknown>;

    return {
      id: typeof item.id === "string" ? item.id : `skill-${index}`,
      category: typeof item.category === "string" ? item.category : "",
      items:
        typeof item.items === "string"
          ? item.items
          : typeof item.name === "string"
            ? item.name
            : "",
    };
  });
}

/**
 * Chuẩn hóa dữ liệu CV sau khi đọc từ localStorage.
 */
function normalizeCVData(data: CVData): CVData {
  return {
    ...data,
    skills: migrateSkills(data.skills as unknown[]),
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
      return {
        ...action.cv,
        updatedAt: new Date().toISOString(),
      };

    case "RESET":
      return createEmptyCV();

    default:
      return state;
  }
}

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
      cv: normalizeCVData(newCV),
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
