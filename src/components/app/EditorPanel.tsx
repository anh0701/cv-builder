import { FileEdit, LayoutList } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

import CVEditor from "../CVEditor";
import CVSections from "../CVSections";
import CVSectionManager from "../CVSectionManager";

import { useCVEditor } from "../CVEditorLayout";

export default function EditorPanel() {
  const { activeTab, setActiveTab } = useCVEditor();
  const { t } = useLanguage();

  return (
    <section className="no-print flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white sm:rounded-2xl">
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
