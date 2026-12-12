import { ArrowLeft, FileText } from "lucide-react";

import { useCV } from "../context/CVContext";

import { CV_TEMPLATES } from "../components/templates";
import TemplateCard from "../components/templates/TemplateCard";

interface Props {
  onBack: () => void;
  onSelectTemplate: () => void;
}

export default function TemplateGalleryPage({
  onBack,
  onSelectTemplate,
}: Props) {
  const { cv, updateCV } = useCV();

  const handleUseTemplate = (templateId: string) => {
    updateCV((current) => ({
      ...current,
      settings: {
        ...current.settings,
        templateId,
      },
    }));

    onSelectTemplate();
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

            <span className="font-bold text-slate-800">CV Builder</span>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            <ArrowLeft size={16} />
            Back to editor
          </button>
        </div>
      </header>

      {/* GALLERY */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
            Choose your CV template
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
            Choose a design that matches your professional style. You can change
            your template anytime without losing your CV data.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CV_TEMPLATES.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              cv={cv}
              selected={cv.settings.templateId === template.id}
              onPreview={() => {
                // Sẽ mở preview chi tiết ở bước tiếp theo.
                handleUseTemplate(template.id);
              }}
              onUse={() => handleUseTemplate(template.id)}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
