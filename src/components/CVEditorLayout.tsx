import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

export type CVSectionId =
  | "personal"
  | "experiences"
  | "educations"
  | "skills"
  | "projects"
  | "languages"
  | "certifications"
  | "achievements"
  | "volunteerExperiences"
  | "publications"
  | "references"
  | "interests";

interface CVEditorContextValue {
  openSection: CVSectionId | null;
  toggleSection: (section: CVSectionId) => void;
  openSectionById: (section: CVSectionId) => void;
}

const CVEditorContext = createContext<CVEditorContextValue | null>(null);

export function useCVEditor() {
  const context = useContext(CVEditorContext);

  if (!context) {
    throw new Error("useCVEditor must be used inside CVEditorLayout");
  }

  return context;
}

export default function CVEditorLayout({ children }: { children: ReactNode }) {
  const [openSection, setOpenSection] = useState<CVSectionId | null>(
    "personal",
  );

  const toggleSection = (section: CVSectionId) => {
    setOpenSection((current) => (current === section ? null : section));
  };

  const openSectionById = (section: CVSectionId) => {
    setOpenSection(section);
  };

  return (
    <CVEditorContext.Provider
      value={{
        openSection,
        toggleSection,
        openSectionById,
      }}
    >
      <div className="flex flex-col">{children}</div>
    </CVEditorContext.Provider>
  );
}
