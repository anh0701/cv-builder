import {
  FileText,
  Printer,
  FileEdit,
  LayoutList,
} from "lucide-react";

import { useCV } from "./context/CVContext";
import { useLanguage } from "./context/LanguageContext";

import CVEditor from "./components/CVEditor";
import CVPreview from "./components/CVPreview";
import CVSections from "./components/CVSections";
import CVFileActions from "./components/CVFileActions";
import CVSectionManager from "./components/CVSectionManager";
import LanguageSwitcher from "./components/LanguageSwitcher";

import { CV_TEMPLATES } from "./components/templates";
import CVEditorLayout, { useCVEditor } from "./components/CVEditorLayout";
import {
  headerPrimaryButtonClass,
} from "./components/shared/buttonStyles";
import CustomSelect from "./components/shared/CustomSelect";

function EditorPanel() {
  const { activeTab, setActiveTab } = useCVEditor();
  const { t } = useLanguage();

  return (
    <section className="no-print flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white sm:rounded-2xl">
      {/* EDITOR TABS */}
      <div className="flex shrink-0 border-b border-slate-200 px-4 pt-3 sm:px-6">
        <button
          type="button"
          onClick={() => setActiveTab("content")}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
            activeTab === "content"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <FileEdit size={17} />
          {t("content")}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("layout")}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
            activeTab === "layout"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <LayoutList size={17} />
          {t("layout")}
        </button>
      </div>

      {/* TAB CONTENT */}
      <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-y-contain p-4 sm:p-6">
        {activeTab === "content" ? (
          <div className="flex flex-col gap-4">
            <CVEditor />
            <CVSections />
          </div>
        ) : (
          <CVSectionManager />
        )}
      </div>
    </section>
  );
}

export default function App() {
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

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-800">
      {/* HEADER */}
      <header className="no-print sticky top-0 z-10 flex min-h-[76px] items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid size-[42px] shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
            <FileText size={21} />
          </div>

          <div className="min-w-0">
            <h1 className="text-lg font-bold text-slate-800">
              {t("appTitle")}
            </h1>

            <p className="text-xs text-slate-500">{t("appDescription")}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* LANGUAGE SWITCHER */}
          <LanguageSwitcher />

          {/* TEMPLATE SELECT */}
          <div className="flex h-10 shrink-0 items-center gap-2 whitespace-nowrap">
            {/* <span className="hidden text-xs font-medium text-slate-600 sm:inline">
              {t("cvTemplate")}
            </span> */}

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

          {/* FILE ACTIONS */}
          <CVFileActions />

          {/* EXPORT PDF */}
          <button
            onClick={handleExportPDF}
            type="button"
            className={headerPrimaryButtonClass}
          >
            <Printer size={16} />
            <span className="hidden sm:inline">{t("exportPDF")}</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="mx-auto grid min-h-[calc(100dvh-76px)] grid-cols-1 gap-5 p-3 sm:p-7 min-[1001px]:h-[calc(100dvh-76px)] min-[1001px]:min-h-0 min-[1001px]:grid-cols-[minmax(340px,440px)_minmax(0,1fr)] min-[1001px]:overflow-hidden">
        {/* EDITOR */}
        <CVEditorLayout>
          <EditorPanel />
        </CVEditorLayout>

        {/* PREVIEW */}
        <section className="preview-panel flex min-h-0 min-w-0 flex-col">
          <div className="preview-heading no-print mb-4 flex shrink-0 items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-800">
                {t("preview")}
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                {t("previewDescription")}
              </p>
            </div>

            <span className="whitespace-nowrap rounded-full bg-green-100 px-3 py-1.5 text-[11px] font-medium text-green-700">
              {t("autoSaved")}
            </span>
          </div>

          <div className="preview-stage min-h-[500px] min-w-0 flex-1 overflow-auto rounded-xl bg-slate-200 p-2 sm:p-6 min-[1001px]:min-h-0">
            <CVPreview />
          </div>
        </section>
      </div>
    </main>
  );
}
