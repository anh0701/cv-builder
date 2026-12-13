import { CLASSIC_PALETTES } from "./classic";
import { PROFESSIONAL_PALETTES } from "./professional";
import { MODERN_PALETTES } from "./modern";
import { BURGUNDY_PALETTES } from "./burgundy";

import type { CVPalette } from "./types";

export type { CVPalette } from "./types";
export { createThemeFromPalette } from "./helpers";

export const CV_PALETTES: CVPalette[] = [
  ...CLASSIC_PALETTES,
  ...PROFESSIONAL_PALETTES,
  ...MODERN_PALETTES,
  ...BURGUNDY_PALETTES,
];

// Lấy tất cả palette của một template
export function getPalettesByTemplate(templateId: string): CVPalette[] {
  return CV_PALETTES.filter((palette) => palette.templateId === templateId);
}

// Lấy palette mặc định của template
export function getDefaultPalette(templateId: string): CVPalette {
  const palettes = getPalettesByTemplate(templateId);

  return (
    palettes[0] ??
    CV_PALETTES.find((palette) => palette.templateId === "classic")!
  );
}

// Tìm palette theo templateId và paletteId
export function getPaletteById(
  templateId: string,
  paletteId: string,
): CVPalette | undefined {
  return CV_PALETTES.find(
    (palette) => palette.templateId === templateId && palette.id === paletteId,
  );
}
