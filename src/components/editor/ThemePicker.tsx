import { useState } from "react";
import { Check, Palette, Pipette, X } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { useLanguage } from "../../context/LanguageContext";
import {
  createThemeFromPalette,
  getPalettesByTemplate,
} from "../../data/palettes";

const COLOR_FIELDS = [
  { key: "accent", label: "themeAccent" },
  { key: "sidebar", label: "themeSidebar" },
  { key: "background", label: "themeBackground" },
  { key: "text", label: "themeText" },
  { key: "heading", label: "themeHeading" },
  { key: "muted", label: "themeMuted" },
  { key: "subtitle", label: "themeSubtitle" },
] as const;

type Tab = "palettes" | "colors";

export default function ThemePicker() {
  const { cv, setTheme } = useCV();
  const { t } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("palettes");

  const templateId = cv.settings.templateId;
  const palettes = getPalettesByTemplate(templateId);
  const currentTheme = cv.settings.theme;

  if (!currentTheme) return null;

  const handlePaletteChange = (palette: (typeof palettes)[number]) => {
    setTheme(createThemeFromPalette(palette));
  };

  const handleColorChange = (
    key: (typeof COLOR_FIELDS)[number]["key"],
    value: string,
  ) => {
    setTheme({
      paletteId: "custom",
      colors: {
        ...currentTheme.colors,
        [key]: value,
      },
    });
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
        aria-label={t("themePickerButton")}
        aria-expanded={isOpen}
      >
        <Palette size={15} />
        <span>{t("themePickerButton")}</span>
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label={t("themeClose")}
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute right-0 top-11 z-50 w-[320px] max-w-[calc(100vw-32px)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <div>
                <h3 className="text-sm font-bold text-slate-800">
                  {t("themePickerTitle")}
                </h3>

                <p className="mt-0.5 text-[11px] text-slate-500">
                  {t("themePickerDescription")}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label={t("close")}
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 border-b border-slate-100 p-1">
              <button
                type="button"
                onClick={() => setActiveTab("palettes")}
                className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition ${
                  activeTab === "palettes"
                    ? "bg-slate-100 text-slate-900"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                <Palette size={14} />
                {t("themePalettes")}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("colors")}
                className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition ${
                  activeTab === "colors"
                    ? "bg-slate-100 text-slate-900"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                <Pipette size={14} />
                {t("themeColors")}
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-4">
              {activeTab === "palettes" && (
                <div className="space-y-3">
                  {palettes.map((palette) => {
                    const selected = currentTheme.paletteId === palette.id;

                    return (
                      <button
                        key={palette.id}
                        type="button"
                        onClick={() => handlePaletteChange(palette)}
                        className={`flex w-full items-center justify-between rounded-lg border p-3 text-left transition ${
                          selected
                            ? "border-slate-800 bg-slate-50"
                            : "border-slate-200 hover:border-slate-400"
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <span className="text-xs font-semibold text-slate-700">
                            {palette.name}
                          </span>

                          <div className="mt-2 flex h-7 overflow-hidden rounded-md border border-slate-200">
                            {[
                              palette.colors.accent,
                              palette.colors.sidebar,
                              palette.colors.background,
                              palette.colors.heading,
                              palette.colors.text,
                              palette.colors.muted,
                              palette.colors.subtitle,
                            ].map((color, index) => (
                              <span
                                key={`${color}-${index}`}
                                className="min-w-0 flex-1"
                                style={{ backgroundColor: color }}
                              />
                            ))}
                          </div>
                        </div>

                        {selected && (
                          <Check
                            size={17}
                            className="ml-3 shrink-0 text-slate-800"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {activeTab === "colors" && (
                <div className="space-y-3">
                  {COLOR_FIELDS.map((field) => (
                    <label
                      key={field.key}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="text-xs font-medium text-slate-600">
                        {t(field.label)}
                      </span>

                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase text-slate-400">
                          {currentTheme.colors[field.key]}
                        </span>

                        <input
                          type="color"
                          value={currentTheme.colors[field.key]}
                          onChange={(event) =>
                            handleColorChange(field.key, event.target.value)
                          }
                          className="h-8 w-9 cursor-pointer rounded border border-slate-200 bg-white p-0.5"
                          aria-label={t(field.label)}
                        />
                      </div>
                    </label>
                  ))}

                  <p className="border-t border-slate-100 pt-3 text-[11px] leading-relaxed text-slate-400">
                    {t("themeCustomHint")}
                  </p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
