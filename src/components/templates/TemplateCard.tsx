import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Check, Palette } from "lucide-react";

import type { CVData, CVTheme } from "../../types/cv";
import type { CVTemplate } from "./index";

import { useLanguage } from "../../context/LanguageContext";
import vi from "../../locales/vi";
import en from "../../locales/en";

import {
  createThemeFromPalette,
  getPalettesByTemplate,
} from "../../data/palettes";

type CVPalette = ReturnType<typeof getPalettesByTemplate>[number];

interface Props {
  template: CVTemplate;
  cv: CVData;
  selected: boolean;
  onPreview: (palette: CVPalette) => void;
  onUse: (palette: CVPalette) => void;
}

export default function TemplateCard({
  template,
  cv,
  selected,
  onPreview,
  onUse,
}: Props) {
  const TemplateComponent = template.component;

  const { language } = useLanguage();
  const t = language === "vi" ? vi : en;

  const palettes = getPalettesByTemplate(template.id);

  // Tìm palette hiện tại nếu CV đang sử dụng template này.
  const getInitialPaletteId = () => {
    const currentPalette = palettes.find(
      (palette) => palette.id === cv.settings.theme?.paletteId,
    );

    return currentPalette?.id ?? palettes[0]?.id ?? "";
  };

  const [selectedPaletteId, setSelectedPaletteId] =
    useState(getInitialPaletteId);

  const [showPalettes, setShowPalettes] = useState(false);

  // Đồng bộ palette khi template hoặc theme thay đổi từ bên ngoài.
  useEffect(() => {
    setSelectedPaletteId(getInitialPaletteId());
  }, [template.id, cv.settings.theme?.paletteId]);

  const selectedPalette =
    palettes.find((palette) => palette.id === selectedPaletteId) ?? palettes[0];

  if (!selectedPalette) return null;

  // Tạo theme cho thumbnail, không thay đổi CV thật.
  const previewTheme: CVTheme = createThemeFromPalette(selectedPalette);

  const previewCV: CVData = {
    ...cv,
    settings: {
      ...cv.settings,
      templateId: template.id,
      theme: previewTheme,
      accentColor: previewTheme.colors.accent,
    },
  };

  // CSS variables cho thumbnail.
  // Đồng bộ với CVPreview để tất cả template sử dụng cùng hệ màu.
  const themeStyles = {
    "--cv-accent": previewTheme.colors.accent,
    "--cv-sidebar": previewTheme.colors.sidebar,
    "--cv-background": previewTheme.colors.background,
    "--cv-text": previewTheme.colors.text,
    "--cv-heading": previewTheme.colors.heading,
    "--cv-muted": previewTheme.colors.muted,
  } as CSSProperties;

  // Chọn palette để xem trước.
  const handleSelectPalette = (palette: CVPalette) => {
    setSelectedPaletteId(palette.id);
  };

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-blue-300 hover:shadow-lg">
      {/* =========================================
          TEMPLATE THUMBNAIL
      ========================================= */}
      <div className="relative flex aspect-[210/297] justify-center overflow-hidden bg-slate-100">
        <div
          className="pointer-events-none absolute left-1/2 top-0 origin-top"
          style={{
            width: "794px",
            transform: "translateX(-50%) scale(0.34)",
          }}
        >
          <div className="cv-theme-preview" style={themeStyles}>
            <TemplateComponent cv={previewCV} />
          </div>
        </div>

        {/* SELECTED BADGE */}
        {selected && (
          <span className="absolute right-3 top-3 z-10 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
            {t.templateSelected}
          </span>
        )}

        {/* =========================================
            PALETTE BUTTON
        ========================================= */}
        <div className="absolute bottom-3 right-3 z-20">
          <button
            type="button"
            onClick={() => setShowPalettes((previous) => !previous)}
            title={t.themePalettes}
            aria-label={t.themePalettes}
            aria-expanded={showPalettes}
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-white/95 shadow-lg ring-1 ring-slate-200 transition hover:scale-110 hover:bg-white hover:shadow-xl"
          >
            <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full">
              <span
                className="absolute inset-0 rounded-full"
                style={{
                  backgroundColor: selectedPalette.colors.accent,
                }}
              />

              <span
                className="absolute inset-[4px] rounded-full"
                style={{
                  backgroundColor: selectedPalette.colors.background,
                }}
              />

              <span
                className="absolute inset-[8px] rounded-full"
                style={{
                  backgroundColor: selectedPalette.colors.text,
                }}
              />

              <span
                className="absolute inset-[11px] rounded-full"
                style={{
                  backgroundColor: selectedPalette.colors.heading,
                }}
              />
            </span>
          </button>

          {/* =========================================
              PALETTE POPOVER
          ========================================= */}
          {showPalettes && (
            <div className="absolute bottom-14 right-0 z-30 w-64 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Palette size={15} className="text-slate-500" />

                  <span className="text-sm font-semibold text-slate-800">
                    {t.themePalettes}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowPalettes(false)}
                  aria-label={t.themeClose}
                  className="rounded-md px-2 py-1 text-lg leading-none text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  ×
                </button>
              </div>

              {/* PALETTE LIST */}
              <div className="grid grid-cols-2 gap-2">
                {palettes.map((palette) => {
                  const active = selectedPaletteId === palette.id;

                  return (
                    <button
                      key={palette.id}
                      type="button"
                      onClick={() => handleSelectPalette(palette)}
                      aria-pressed={active}
                      className={`flex min-w-0 items-center gap-2 rounded-lg border p-2 text-left transition ${
                        active
                          ? "border-blue-500 bg-blue-50"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {/* PALETTE COLOR CIRCLE */}
                      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full">
                        <span
                          className="absolute inset-0"
                          style={{
                            backgroundColor: palette.colors.accent,
                          }}
                        />

                        <span
                          className="absolute inset-[5px] rounded-full"
                          style={{
                            backgroundColor: palette.colors.background,
                          }}
                        />

                        <span
                          className="absolute inset-[10px] rounded-full"
                          style={{
                            backgroundColor: palette.colors.text,
                          }}
                        />
                      </span>

                      {/* PALETTE NAME */}
                      <span className="min-w-0 flex-1 truncate text-xs font-medium text-slate-700">
                        {palette.name}
                      </span>

                      {/* SELECTED CHECK */}
                      {active && (
                        <Check size={14} className="shrink-0 text-blue-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =========================================
          TEMPLATE INFORMATION
      ========================================= */}
      <div className="p-4">
        <h3 className="font-semibold text-slate-800">{template.name}</h3>

        <p className="mt-1 text-sm text-slate-500">{template.description}</p>

        {/* SELECTED PALETTE INDICATOR */}
        <div className="mt-3 flex items-center gap-2">
          <span className="relative flex h-5 w-5 shrink-0 overflow-hidden rounded-full">
            <span
              className="absolute inset-0"
              style={{
                backgroundColor: selectedPalette.colors.accent,
              }}
            />

            <span
              className="absolute inset-[4px] rounded-full"
              style={{
                backgroundColor: selectedPalette.colors.background,
              }}
            />
          </span>

          <span className="truncate text-xs text-slate-500">
            {selectedPalette.name}
          </span>
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => onPreview(selectedPalette)}
            className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            {t.preview}
          </button>

          <button
            type="button"
            onClick={() => onUse(selectedPalette)}
            className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            {t.useTemplate}
          </button>
        </div>
      </div>
    </article>
  );
}
