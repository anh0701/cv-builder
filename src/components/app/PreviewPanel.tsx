import { useLanguage } from "../../context/LanguageContext";
import CVPreview from "../CVPreview";
import ThemePicker from "../editor/ThemePicker";

export default function PreviewPanel() {
  const { t } = useLanguage();

  return (
    <section className="preview-panel flex min-h-0 min-w-0 flex-col">
      <div className="preview-heading no-print mb-4 flex shrink-0 items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-800">{t("preview")}</h2>

          <p className="mt-1 text-xs text-slate-500">
            {t("previewDescription")}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <ThemePicker />

          <span className="whitespace-nowrap rounded-full bg-green-100 px-3 py-1.5 text-[11px] font-medium text-green-700">
            {t("autoSaved")}
          </span>
        </div>
      </div>

      <div className="preview-stage min-h-[500px] min-w-0 flex-1 overflow-auto rounded-xl bg-slate-200 p-2 sm:p-6 min-[1001px]:min-h-0">
        <CVPreview />
      </div>
    </section>
  );
}
