import { FileText, Printer, LayoutGrid } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { useLanguage } from "../../context/LanguageContext";

import CVFileActions from "../CVFileActions";
import LanguageSwitcher from "../LanguageSwitcher";

import { CV_TEMPLATES } from "../templates";

import { headerPrimaryButtonClass } from "../shared/buttonStyles";
import CustomSelect from "../shared/CustomSelect";

interface Props {
  onBrowseTemplates: () => void;
}

export default function AppHeader({ onBrowseTemplates }: Props) {
  const { cv, updateCV } = useCV();
  const { t } = useLanguage();

  const handleTemplateChange = (templateId: string) => {
    updateCV((current) => ({
      ...current,
      settings: {
        ...current.settings,
        templateId,
      },
    }));
  };

  return (
    <header className="no-print sticky top-0 z-10 flex min-h-[76px] items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 sm:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <div className="grid size-[42px] shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
          <FileText size={21} />
        </div>

        <div className="min-w-0">
          <h1 className="text-lg font-bold text-slate-800">{t("appTitle")}</h1>
          <p className="text-xs text-slate-500">{t("appDescription")}</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <LanguageSwitcher />

        <button
          type="button"
          onClick={onBrowseTemplates}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
        >
          <LayoutGrid size={16} />
          <span className="hidden lg:inline">Templates</span>
        </button>

        <div className="flex h-10 shrink-0 items-center whitespace-nowrap">
          <CustomSelect
            value={cv.settings.templateId}
            onChange={handleTemplateChange}
            ariaLabel={t("cvTemplate")}
            icon={<FileText size={16} className="shrink-0 text-slate-500" />}
            options={CV_TEMPLATES.map((template) => ({
              value: template.id,
              label: template.name,
            }))}
            triggerClassName="min-w-[120px]"
          />
        </div>

        <CVFileActions />

        <button
          onClick={() => window.print()}
          type="button"
          className={headerPrimaryButtonClass}
        >
          <Printer size={16} />
          <span className="hidden sm:inline">{t("exportPDF")}</span>
        </button>
      </div>
    </header>
  );
}
