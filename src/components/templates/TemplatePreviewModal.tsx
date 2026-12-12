import { X } from "lucide-react";

import type { CVData } from "../../types/cv";
import type { CVTemplate } from "./index";

import { useLanguage } from "../../context/LanguageContext";

interface Props {
  template: CVTemplate;
  cv: CVData;
  onClose: () => void;
  onUse: () => void;
}

export default function TemplatePreviewModal({
  template,
  cv,
  onClose,
  onUse,
}: Props) {
  const { t } = useLanguage();
  const TemplateComponent = template.component;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* HEADER */}
        <header className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="font-semibold text-slate-800">{template.name}</h2>
            <p className="mt-1 text-sm text-slate-500">
              {t("templatePreviewDescription")}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t("close")}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </header>

        {/* CV PREVIEW */}
        <div className="min-h-0 flex-1 overflow-auto bg-slate-100 p-6">
          <div className="mx-auto w-[210mm] min-h-[297mm] bg-white shadow-lg">
            <TemplateComponent cv={cv} />
          </div>
        </div>

        {/* FOOTER */}
        <footer className="flex shrink-0 justify-end gap-3 border-t border-slate-200 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            {t("close")}
          </button>

          <button
            type="button"
            onClick={onUse}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            {t("useTemplate")}
          </button>
        </footer>
      </div>
    </div>
  );
}
