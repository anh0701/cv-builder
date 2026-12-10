import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { AlertCircle, CheckCircle2, Download, Upload, X } from "lucide-react";

import { useCV } from "../context/CVContext";
import { createCVFileName, isCVData } from "../types/cvFile";

type ToastType = "success" | "error";

interface ToastState {
  type: ToastType;
  message: string;
}

export default function CVFileActions() {
  const { cv, replaceCV } = useCV();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Tự động ẩn thông báo sau 3,5 giây.
  useEffect(() => {
    if (!toast) return;

    const timeout = window.setTimeout(() => {
      setToast(null);
    }, 3500);

    return () => window.clearTimeout(timeout);
  }, [toast]);

  const showToast = (type: ToastType, message: string) => {
    setToast({ type, message });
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
      link.download = createCVFileName(cv.personalInfo.fullName);

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Tránh thu hồi URL quá sớm khi trình duyệt chưa xử lý tải xuống.
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      showToast("success", "CV đã được tải xuống thành công!");
    } catch (error) {
      console.error("Lỗi khi tải CV:", error);
      showToast("error", "Không thể tải CV. Vui lòng thử lại!");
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

      replaceCV(parsed);

      showToast("success", "Đã khôi phục CV thành công!");
    } catch (error) {
      console.error("Lỗi khi mở CV:", error);

      if (error instanceof SyntaxError) {
        showToast("error", "File JSON không hợp lệ hoặc đã bị hỏng!");
      } else if (error instanceof Error && error.message === "INVALID_FILE") {
        showToast("error", "Vui lòng chọn file có định dạng .json!");
      } else {
        showToast(
          "error",
          "File không đúng định dạng CV Builder hoặc dữ liệu không hợp lệ!",
        );
      }
    } finally {
      // Cho phép chọn lại chính file vừa mở.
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
        title="Mở CV từ file JSON"
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
      >
        <Upload size={16} />
        <span className="hidden sm:inline">Mở CV</span>
      </button>

      {/* Tải CV */}
      <button
        onClick={handleDownloadCV}
        type="button"
        title="Tải CV dạng JSON"
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
      >
        <Download size={16} />
        <span className="hidden sm:inline">Tải CV</span>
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
                {toast.type === "success" ? "Thành công" : "Có lỗi xảy ra"}
              </p>

              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {toast.message}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Đóng thông báo"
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
