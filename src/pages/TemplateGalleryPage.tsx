import { useState } from "react";
import { ArrowLeft, FileText } from "lucide-react";

import { useCV } from "../context/CVContext";
import { useLanguage } from "../context/LanguageContext";

import { getCVTemplates, type CVTemplate } from "../components/templates";

import TemplateCard from "../components/templates/TemplateCard";
import TemplatePreviewModal from "../components/templates/TemplatePreviewModal";

import { createTemplatePreviewCV } from "../data/templatePreviewCV";
import {
  createThemeFromPalette,
  type getPalettesByTemplate,
} from "../data/palettes";

type CVPalette = ReturnType<typeof getPalettesByTemplate>[number];

interface Props {
  onBack: () => void;
  onSelectTemplate: () => void;
}

export default function TemplateGalleryPage({
  onBack,
  onSelectTemplate,
}: Props) {
  const { cv, updateCV } = useCV();
  const { t, language } = useLanguage();

  const templates = getCVTemplates(language);

  const [previewTemplateId, setPreviewTemplateId] = useState<string | null>(
    null,
  );

  const [previewPalette, setPreviewPalette] = useState<CVPalette | null>(null);

  const previewTemplate = templates.find(
    (template) => template.id === previewTemplateId,
  );

  // Tạo CV xem trước theo template và palette được chọn.
  const getPreviewCV = (templateId: string, palette?: CVPalette | null) => {
    const previewCV = createTemplatePreviewCV(cv, templateId);

    console.log("TEMPLATE:", templateId);
    console.log("THEME:", previewCV.settings.theme);
    console.log("PALETTE:", palette?.colors);

    if (!palette) return previewCV;

    const theme = createThemeFromPalette(palette);

    return {
      ...previewCV,
      settings: {
        ...previewCV.settings,
        templateId,
        theme,
        accentColor: theme.colors.accent,
      },
    };
  };

  // Áp dụng template và palette vào CV thật.
  const handleUseTemplate = (templateId: string, palette: CVPalette) => {
    const theme = createThemeFromPalette(palette);

    updateCV((current) => ({
      ...current,
      settings: {
        ...current.settings,
        templateId,
        theme,
        accentColor: theme.colors.accent,
      },
    }));

    setPreviewTemplateId(null);
    setPreviewPalette(null);

    onSelectTemplate();
  };

  const handlePreview = (template: CVTemplate, palette: CVPalette) => {
    setPreviewPalette(palette);
    setPreviewTemplateId(template.id);
  };

  const handleClosePreview = () => {
    setPreviewTemplateId(null);
    setPreviewPalette(null);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* HEADER */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
              <FileText size={21} />
            </div>

            <span className="font-bold text-slate-800">{t("appTitle")}</span>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            <ArrowLeft size={16} />
            {t("backToEditor")}
          </button>
        </div>
      </header>

      {/* GALLERY */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
            {t("templateGalleryTitle")}
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
            {t("templateGalleryDescription")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              cv={getPreviewCV(template.id)}
              selected={cv.settings.templateId === template.id}
              onPreview={(palette) => handlePreview(template, palette)}
              onUse={(palette) => handleUseTemplate(template.id, palette)}
            />
          ))}
        </div>
      </div>

      {/* PREVIEW MODAL */}
      {previewTemplate && previewPalette && (
        <TemplatePreviewModal
          template={previewTemplate}
          cv={getPreviewCV(previewTemplate.id, previewPalette)}
          onClose={handleClosePreview}
          onUse={() => handleUseTemplate(previewTemplate.id, previewPalette)}
        />
      )}
    </main>
  );
}
