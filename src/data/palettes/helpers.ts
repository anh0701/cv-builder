import type { CVTheme } from "../../types/cv";
import type { CVPalette } from "./types";

export const createPalette = (
  templateId: string,
  palette: Omit<CVPalette, "templateId">,
): CVPalette => ({
  templateId,
  ...palette,
});

export function createThemeFromPalette(palette: CVPalette): CVTheme {
  return {
    paletteId: palette.id,
    colors: {
      ...palette.colors,
      subtitle: palette.colors.subtitle ?? palette.colors.muted,
    },
  };
}
