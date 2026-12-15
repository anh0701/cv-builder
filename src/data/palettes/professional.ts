import { createPalette } from "./helpers";

export const PROFESSIONAL_PALETTES = [
  createPalette("professional", {
    id: "navy",
    name: "Navy",
    colors: {
      accent: "#24476B",
      sidebar: "#24476B",
      background: "#FFFFFF",
      text: "#333333",
      heading: "#263445",
      muted: "#778392",
      subtitle: "#526579",
    },
  }),

  createPalette("professional", {
    id: "slate",
    name: "Slate",
    colors: {
      accent: "#526579",
      sidebar: "#526579",
      background: "#FFFFFF",
      text: "#333333",
      heading: "#263445",
      muted: "#89939E",
      subtitle: "#647B91",
    },
  }),

  createPalette("professional", {
    id: "emerald",
    name: "Emerald",
    colors: {
      accent: "#26745B",
      sidebar: "#26745B",
      background: "#FFFFFF",
      text: "#333333",
      heading: "#263445",
      muted: "#778A80",
      subtitle: "#477B68",
    },
  }),

  createPalette("professional", {
    id: "plum",
    name: "Plum",
    colors: {
      accent: "#79506F",
      sidebar: "#79506F",
      background: "#FFFFFF",
      text: "#333333",
      heading: "#352A38",
      muted: "#8D7E8B",
      subtitle: "#795F76",
    },
  }),
];
