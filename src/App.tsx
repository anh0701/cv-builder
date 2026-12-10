import { FileText, Printer } from "lucide-react";

import { useCV } from "./context/CVContext";
import CVEditor from "./components/CVEditor";
import CVPreview from "./components/CVPreview";
import CVSections from "./components/CVSections";
import CVFileActions from "./components/CVFileActions";
import { CV_TEMPLATES } from "./components/templates";
import CVEditorLayout from "./components/CVEditorLayout";

export default function App() {
  const { cv, updateCV } = useCV();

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
            <h1 className="text-lg font-bold text-slate-800">CV Builder</h1>

            <p className="text-xs text-slate-500">Tạo CV chuyên nghiệp</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Chọn mẫu CV */}
          <label className="flex items-center gap-2 text-xs text-slate-500">
            <span className="hidden sm:inline">Mẫu CV</span>

            <select
              value={cv.settings.templateId}
              onChange={(event) => handleTemplateChange(event.target.value)}
              className="max-w-[105px] rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 sm:max-w-none sm:px-3"
            >
              {CV_TEMPLATES.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
          </label>

          {/* Mở và tải CV JSON */}
          <CVFileActions />

          {/* Xuất PDF */}
          <button
            onClick={handleExportPDF}
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700 sm:px-4"
          >
            <Printer size={17} />
            <span className="hidden sm:inline">Xuất PDF</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="mx-auto grid min-h-[calc(100dvh-76px)] grid-cols-1 gap-5 p-3 sm:p-7 min-[1001px]:h-[calc(100dvh-76px)] min-[1001px]:min-h-0 min-[1001px]:grid-cols-[minmax(340px,440px)_minmax(0,1fr)] min-[1001px]:overflow-hidden">
        {/* EDITOR */}
        <section className="no-print flex min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white sm:rounded-2xl">
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6">
            <CVEditorLayout>
              <CVEditor />
              <CVSections />
            </CVEditorLayout>
          </div>
        </section>

        {/* PREVIEW */}
        <section className="preview-panel flex min-h-0 min-w-0 flex-col">
          <div className="preview-heading no-print mb-4 flex shrink-0 items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-800">
                Xem trước CV
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Bản xem trước được cập nhật tự động
              </p>
            </div>

            <span className="whitespace-nowrap rounded-full bg-green-100 px-3 py-1.5 text-[11px] font-medium text-green-700">
              Đã bật tự động lưu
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
