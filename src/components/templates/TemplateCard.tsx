import type { CVData } from "../../types/cv";
import type { CVTemplate } from "./index";

import { useLanguage } from "../../context/LanguageContext";
import vi from "../../locales/vi";
import en from "../../locales/en";

interface Props {
  template: CVTemplate;
  cv: CVData;
  selected: boolean;
  onPreview: () => void;
  onUse: () => void;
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

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-blue-300 hover:shadow-lg">
      {/* TEMPLATE THUMBNAIL */}
      <div className="relative flex aspect-[210/297] justify-center overflow-hidden bg-slate-100">
        <div
          className="pointer-events-none absolute left-1/2 top-0 origin-top"
          style={{
            width: "794px",
            transform: "translateX(-50%) scale(0.34)",
          }}
        >
          <TemplateComponent cv={cv} />
        </div>

        {selected && (
          <span className="absolute right-3 top-3 z-10 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
            {t.templateSelected}
          </span>
        )}
      </div>

      {/* TEMPLATE INFORMATION */}
      <div className="p-4">
        <h3 className="font-semibold text-slate-800">{template.name}</h3>

        <p className="mt-1 text-sm text-slate-500">{template.description}</p>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={onPreview}
            className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            {t.preview}
          </button>

          <button
            type="button"
            onClick={onUse}
            className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            {t.useTemplate}
          </button>
        </div>
      </div>
    </article>
  );
}
