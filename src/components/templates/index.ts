import type { ComponentType } from "react";
import type { CVData } from "../../types/cv";

import ClassicTemplate from "./ClassicTemplate";
import ProfessionalTemplate from "./ProfessionalTemplate";
import ModernTemplate from "./ModernTemplate";

interface TemplateProps {
  cv: CVData;
}

export interface CVTemplate {
  id: string;
  name: string;
  description: string;
  component: ComponentType<TemplateProps>;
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
  },
];

export function getTemplate(templateId: string) {
  return (
    CV_TEMPLATES.find((template) => template.id === templateId) ??
    CV_TEMPLATES[0]
  );
}
