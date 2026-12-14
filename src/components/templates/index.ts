import type { ComponentType } from "react";
import type { CVData, CVSection } from "../../types/cv";

import vi from "../../locales/vi";
import en from "../../locales/en";

import ClassicTemplate from "./ClassicTemplate";
import ProfessionalTemplate from "./ProfessionalTemplate";
import ModernTemplate from "./ModernTemplate";
import BurgundyTemplate from "./BurgundyTemplate";

interface TemplateProps {
  cv: CVData;
}

export interface CVTemplate {
  id: string;
  name: string;
  description: string;
  component: ComponentType<TemplateProps>;

  layout?: {
    sidebar?: CVSection["type"][];
  };
}

export const CV_TEMPLATES: CVTemplate[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Truyền thống, tối giản",
    component: ClassicTemplate,
  },
  {
    id: "professional",
    name: "Professional",
    description: "Chuyên nghiệp, rõ ràng",
    component: ProfessionalTemplate,
  },
  {
    id: "modern",
    name: "Modern",
    description: "Hiện đại, bố cục hai cột",
    component: ModernTemplate,
    layout: {
      sidebar: ["languages", "skills", "interests", "references"],
    },
  },
  {
    id: "burgundy",
    name: "Burgundy",
    description: "Thanh lịch, tông đỏ rượu vang",
    component: BurgundyTemplate,
    layout: {
      sidebar: ["languages", "skills", "interests", "references"],
    },
  },
];

export function getCVTemplates(language: "vi" | "en"): CVTemplate[] {
  const t = language === "vi" ? vi : en;

  return CV_TEMPLATES.map((template) => ({
    ...template,
    name: t[`template_${template.id}` as keyof typeof t] as string,
    description: t[
      `template_${template.id}_description` as keyof typeof t
    ] as string,
  }));
}

export function getTemplate(templateId: string) {
  return (
    CV_TEMPLATES.find((template) => template.id === templateId) ??
    CV_TEMPLATES[0]
  );
}
