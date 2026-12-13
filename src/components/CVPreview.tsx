import type { CSSProperties } from "react";

import { useCV } from "../context/CVContext";
import { getTemplate } from "./templates";
import { getDefaultPalette } from "./templates/paletteRegistry";

export default function CVPreview() {
  const { cv } = useCV();

  const template = getTemplate(cv.settings.templateId);
  const TemplateComponent = template.component;

  const defaultPalette = getDefaultPalette(cv.settings.templateId);

  const theme = cv.settings.theme ?? {
    paletteId: defaultPalette.id,
    colors: defaultPalette.colors,
  };

  const colors = theme.colors;

  const themeStyles = {
    "--cv-accent": colors.accent,
    "--cv-sidebar": colors.sidebar,
    "--cv-background": colors.background,
    "--cv-text": colors.text,
    "--cv-heading": colors.heading,
    "--cv-muted": colors.muted,
  } as CSSProperties;

  return (
    <div className="cv-theme-preview" style={themeStyles}>
      <TemplateComponent cv={cv} />
    </div>
  );
}
