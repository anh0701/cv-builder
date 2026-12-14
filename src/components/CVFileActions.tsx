import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { AlertCircle, CheckCircle2, Download, Upload, X } from "lucide-react";

import { useCV } from "../context/CVContext";
import { useLanguage } from "../context/LanguageContext";
import { createCVFileName, isCVData } from "../types/cvFile";
import { CV_TEMPLATES } from "./templates";
import { headerButtonClass } from "./shared/buttonStyles";

type ToastType = "success" | "error";

interface ToastState {
  type: ToastType;
  message: string;
  description?: string;
  templateName?: string;
}

export default function CVFileActions() {
  const { cv, replaceCV } = useCV();
  const { t } = useLanguage();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    if (!toast) return;

    const timeout = window.setTimeout(() => {
      setToast(null);
    }, 4500);

    return () => window.clearTimeout(timeout);
  }, [toast]);

  const showToast = (
    type: ToastType,
    message: string,
    description?: string,
    templateName?: string,
  ) => {
    setToast({
      type,
      message,
      description,
      templateName,
    });
  };

  // Tải CV dưới dạng JSON.
  const handleDownloadCV = () => {
    try {
      const json = JSON.stringify(cv, null, 2);

      const blob = new Blob([json], {
        type: "application/json;charset=utf-8",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = createCVFileName(
        cv.personalInfo.fullName,
        cv.personalInfo.jobTitle,
      );

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      showToast("success", t("cvDownloadSuccess"));
    } catch (error) {
      console.error("Lỗi khi tải CV:", error);
      showToast("error", t("cvDownloadError"));
    }
  };

  // Mở hộp thoại chọn file.
  const handleOpenCV = () => {
    fileInputRef.current?.click();
  };

  // Đọc và khôi phục dữ liệu CV.
  const handleImportCV = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];

    if (!file) return;

    try {
      if (!file.name.toLowerCase().endsWith(".json")) {
        throw new Error("INVALID_FILE");
      }

      const content = await file.text();
      const parsed: unknown = JSON.parse(content);

      if (!isCVData(parsed)) {
        throw new Error("INVALID_CV");
      }

      const templateId = parsed.settings.templateId;

      const selectedTemplate = CV_TEMPLATES.find(
        (template) => template.id === templateId,
      );

      replaceCV(parsed);

      showToast(
        "success",
        t("cvRestoreSuccess"),
        t("cvRestoreDescription"),
        selectedTemplate?.name ?? templateId,
      );
    } catch (error) {
      console.error("Lỗi khi mở CV:", error);

      if (error instanceof SyntaxError) {
        showToast("error", t("cvInvalidJson"));
      } else if (error instanceof Error && error.message === "INVALID_FILE") {
        showToast("error", t("cvInvalidFileType"));
      } else {
        showToast("error", t("cvInvalidFormat"));
      }
    } finally {
      input.value = "";
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleImportCV}
        className="hidden"
      />

      {/* Mở CV */}
      <button
        onClick={handleOpenCV}
        type="button"
        title={t("openCVTooltip")}
        className={headerButtonClass}
      >
        <Upload size={16} />
        <span className="hidden sm:inline">{t("openCV")}</span>
      </button>

      {/* Tải CV */}
      <button
        onClick={handleDownloadCV}
        type="button"
        title={t("downloadCVTooltip")}
        className={headerButtonClass}
      >
        <Download size={16} />
        <span className="hidden sm:inline">{t("downloadCV")}</span>
      </button>

      {/* Toast notification */}
      {toast && (
        <div
          className="no-print fixed right-4 top-20 z-[100] w-[calc(100%-2rem)] max-w-sm animate-in slide-in-from-top-2 fade-in duration-200"
          role={toast.type === "error" ? "alert" : "status"}
        >
          <div
            className={`flex items-start gap-3 rounded-xl border bg-white p-4 shadow-xl ${
              toast.type === "success" ? "border-green-200" : "border-red-200"
            }`}
          >
            <div
              className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-full ${
                toast.type === "success"
                  ? "bg-green-50 text-green-600"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {toast.type === "success" ? (
                <CheckCircle2 size={19} />
              ) : (
                <AlertCircle size={19} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p
                className={`text-sm font-semibold ${
                  toast.type === "success" ? "text-green-700" : "text-red-700"
                }`}
              >
                {toast.message}
              </p>

              {toast.description && (
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {toast.description}
                </p>
              )}

              {toast.templateName && (
                <div className="mt-2 flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2">
                  <span className="text-xs text-slate-500">
                    {t("cvRestoreTemplate")}:
                  </span>

                  <span className="text-xs font-semibold text-slate-700">
                    {toast.templateName}
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label={t("closeNotification")}
              className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
