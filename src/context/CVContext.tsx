import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from "react";

import type { CVData, CVTheme } from "../types/cv";

import { createEmptyCV } from "../data/initialCV";

import {
  loadInitialCV,
  normalizeCVData,
  STORAGE_KEY,
  STORAGE_VERSION,
  type StoredCV,
} from "./cvStorage";
import {
  createThemeFromPalette,
  getDefaultPalette,
  getPaletteById,
} from "../components/templates/paletteRegistry";

// ============================================
// Actions
// ============================================

type CVAction =
  | {
      type: "CHANGE_TEMPLATE";
      templateId: string;
    }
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

// ============================================
// Context
// ============================================

interface CVContextValue {
  cv: CVData;

  updateCV: (updater: (current: CVData) => CVData) => void;

  replaceCV: (cv: CVData) => void;

  resetCV: () => void;

  setTheme: (theme: CVTheme) => void;

  changeTemplate: (templateId: string) => void;
}

const CVContext = createContext<CVContextValue | null>(null);

// ============================================
// Reducer
// ============================================

function cvReducer(state: CVState, action: CVAction): CVState {
  switch (action.type) {
    case "UPDATE":
      return {
        ...state,
        cv: normalizeCVData({
          ...action.updater(state.cv),
          updatedAt: new Date().toISOString(),
        }),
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
        cv: normalizeCVData(createEmptyCV()),
        canPersist: true,
      };

    case "CHANGE_TEMPLATE": {
      const defaultPalette = getDefaultPalette(action.templateId);

      return {
        ...state,
        cv: normalizeCVData({
          ...state.cv,
          updatedAt: new Date().toISOString(),
          settings: {
            ...state.cv.settings,
            templateId: action.templateId,
            theme: createThemeFromPalette(defaultPalette),
            accentColor: defaultPalette.colors.accent,
          },
        }),
      };
    }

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

  // ------------------------------------------
  // Persist
  // ------------------------------------------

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

  // ------------------------------------------
  // Update CV
  // ------------------------------------------

  const updateCV = useCallback((updater: (current: CVData) => CVData) => {
    dispatch({
      type: "UPDATE",
      updater,
    });
  }, []);

  // ------------------------------------------
  // Replace CV
  // ------------------------------------------

  const replaceCV = useCallback((newCV: CVData) => {
    dispatch({
      type: "REPLACE",
      cv: newCV,
    });
  }, []);

  // ------------------------------------------
  // Reset CV
  // ------------------------------------------

  const resetCV = useCallback(() => {
    dispatch({
      type: "RESET",
    });
  }, []);

  // ------------------------------------------
  // Update Theme
  // ------------------------------------------

  const setTheme = useCallback((theme: CVTheme) => {
    dispatch({
      type: "UPDATE",
      updater: (current) => {
        const palette = getPaletteById(
          current.settings.templateId,
          theme.paletteId,
        );

        return {
          ...current,
          settings: {
            ...current.settings,
            theme: {
              paletteId: palette ? theme.paletteId : "custom",
              colors: { ...theme.colors },
            },
            accentColor: theme.colors.accent,
          },
        };
      },
    });
  }, []);

  const changeTemplate = useCallback((templateId: string) => {
    dispatch({
      type: "CHANGE_TEMPLATE",
      templateId,
    });
  }, []);

  return (
    <CVContext.Provider
      value={{
        cv,
        updateCV,
        replaceCV,
        resetCV,
        setTheme,
        changeTemplate,
      }}
    >
      {children}
    </CVContext.Provider>
  );
}

// ============================================
// Hook
// ============================================

export function useCV(): CVContextValue {
  const context = useContext(CVContext);

  if (!context) {
    throw new Error("useCV phải được sử dụng bên trong CVProvider");
  }

  return context;
}
