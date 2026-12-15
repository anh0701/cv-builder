import { createPalette } from "./helpers";

export const MODERN_PALETTES = [
  createPalette("modern", {
    id: "ocean",
    name: "Ocean",
    colors: {
      accent: "#245B78",
      sidebar: "#EAF1F5",
      background: "#FFFFFF",
      text: "#333333",
      heading: "#20394A",
      muted: "#778B98",
      subtitle: "#527487",
    },
  }),

  createPalette("modern", {
    id: "burgundy",
    name: "Burgundy",
    colors: {
      accent: "#8F294B",
      sidebar: "#F5E9ED",
      background: "#FFFFFF",
      text: "#333333",
      heading: "#472333",
      muted: "#947B84",
      subtitle: "#865366",
    },
  }),

  createPalette("modern", {
    id: "forest",
    name: "Forest",
    colors: {
      accent: "#28634F",
      sidebar: "#EAF1EC",
      background: "#FFFFFF",
      text: "#333333",
      heading: "#203D32",
      muted: "#7C9085",
      subtitle: "#55796A",
    },
  }),

  createPalette("modern", {
    id: "midnight",
    name: "Midnight",
    colors: {
      accent: "#303B55",
      sidebar: "#E9ECF2",
      background: "#FFFFFF",
      text: "#333333",
      heading: "#242D42",
      muted: "#81899B",
      subtitle: "#626F89",
    },
  }),
];
