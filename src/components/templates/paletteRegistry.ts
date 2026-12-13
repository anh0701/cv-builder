import type { CVTheme, CVThemeColors } from "../../types/cv";

export interface CVPalette {
  id: string;
  name: string;
  templateId: string;
  colors: CVThemeColors;
}

const createPalette = (
  templateId: string,
  id: string,
  name: string,
  accent: string,
  sidebar: string,
  background: string,
  text: string,
  heading: string,
  muted: string,
): CVPalette => ({
  id,
  name,
  templateId,
  colors: {
    accent,
    sidebar,
    background,
    text,
    heading,
    muted,
  },
});

export const CV_PALETTES: CVPalette[] = [
  // =========================================
  // CLASSIC
  // =========================================
  createPalette(
    "classic",
    "burgundy",
    "Burgundy",
    "#A00046",
    "#A00046",
    "#FFFFFF",
    "#333333",
    "#172033",
    "#777777",
  ),
  createPalette(
    "classic",
    "navy",
    "Navy",
    "#24527A",
    "#24527A",
    "#FFFFFF",
    "#333333",
    "#172033",
    "#777777",
  ),
  createPalette(
    "classic",
    "forest",
    "Forest",
    "#28745A",
    "#28745A",
    "#FFFFFF",
    "#333333",
    "#172033",
    "#777777",
  ),
  createPalette(
    "classic",
    "terracotta",
    "Terracotta",
    "#B65B43",
    "#B65B43",
    "#FFFFFF",
    "#333333",
    "#172033",
    "#777777",
  ),

  // =========================================
  // PROFESSIONAL
  // =========================================
  createPalette(
    "professional",
    "navy",
    "Navy",
    "#24476B",
    "#24476B",
    "#FFFFFF",
    "#333333",
    "#263445",
    "#778392",
  ),
  createPalette(
    "professional",
    "slate",
    "Slate",
    "#526579",
    "#526579",
    "#FFFFFF",
    "#333333",
    "#263445",
    "#89939E",
  ),
  createPalette(
    "professional",
    "emerald",
    "Emerald",
    "#26745B",
    "#26745B",
    "#FFFFFF",
    "#333333",
    "#263445",
    "#778A80",
  ),
  createPalette(
    "professional",
    "plum",
    "Plum",
    "#79506F",
    "#79506F",
    "#FFFFFF",
    "#333333",
    "#352A38",
    "#8D7E8B",
  ),

  // =========================================
  // MODERN
  // =========================================
  createPalette(
    "modern",
    "ocean",
    "Ocean",
    "#245B78",
    "#EAF1F5",
    "#FFFFFF",
    "#333333",
    "#20394A",
    "#778B98",
  ),
  createPalette(
    "modern",
    "burgundy",
    "Burgundy",
    "#8F294B",
    "#F5E9ED",
    "#FFFFFF",
    "#333333",
    "#472333",
    "#947B84",
  ),
  createPalette(
    "modern",
    "forest",
    "Forest",
    "#28634F",
    "#EAF1EC",
    "#FFFFFF",
    "#333333",
    "#203D32",
    "#7C9085",
  ),
  createPalette(
    "modern",
    "midnight",
    "Midnight",
    "#303B55",
    "#E9ECF2",
    "#FFFFFF",
    "#333333",
    "#242D42",
    "#81899B",
  ),

  // =========================================
  // BURGUNDY
  // =========================================
  createPalette(
    "burgundy",
    "classic-wine",
    "Classic Wine",
    "#A00046",
    "#A00046",
    "#FFFFFF",
    "#333333",
    "#A00046",
    "#888888",
  ),
  createPalette(
    "burgundy",
    "deep-ocean",
    "Deep Ocean",
    "#245B78",
    "#245B78",
    "#FFFFFF",
    "#333333",
    "#245B78",
    "#888888",
  ),
  createPalette(
    "burgundy",
    "pine",
    "Pine",
    "#28634F",
    "#28634F",
    "#FFFFFF",
    "#333333",
    "#28634F",
    "#888888",
  ),
  createPalette(
    "burgundy",
    "royal",
    "Royal",
    "#454078",
    "#454078",
    "#FFFFFF",
    "#333333",
    "#454078",
    "#888888",
  ),
];

export function getPalettesByTemplate(templateId: string): CVPalette[] {
  return CV_PALETTES.filter((palette) => palette.templateId === templateId);
}

export function getDefaultPalette(templateId: string): CVPalette {
  const palettes = getPalettesByTemplate(templateId);

  return (
    palettes[0] ??
    CV_PALETTES.find((palette) => palette.templateId === "classic")!
  );
}

export function getPaletteById(
  templateId: string,
  paletteId: string,
): CVPalette | undefined {
  return CV_PALETTES.find(
    (palette) => palette.templateId === templateId && palette.id === paletteId,
  );
}

export function createThemeFromPalette(palette: CVPalette): CVTheme {
  return {
    paletteId: palette.id,
    colors: { ...palette.colors },
  };
}
