import { useRef, useState } from "react";
import { Camera, Trash2, UserRound } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import vi from "../locales/vi";
import en from "../locales/en";

interface AvatarUploadProps {
  value: string;
  onChange: (value: string) => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function AvatarUpload({ value, onChange }: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");

  const { language } = useLanguage();
  const t = language === "vi" ? vi : en;

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError(t.avatarInvalidType);
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError(t.avatarFileTooLarge);
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };

    reader.onerror = () => {
      setError(t.avatarReadFailed);
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  }

  return (
    <div className="w-full">
      <div className="flex min-h-28 items-center gap-4 rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300">
        <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-slate-400">
          {value ? (
            <img
              src={value}
              alt={t.headerAvatarAlt}
              className="size-full object-cover"
            />
          ) : (
            <UserRound size={30} strokeWidth={1.5} />
          )}
        </div>

        <div className="flex min-w-0 flex-col items-start gap-1.5">
          <strong className="text-sm font-medium text-slate-700">
            {value ? t.avatarCurrentImage : t.avatarEmptyImage}
          </strong>

          <span className="text-xs text-slate-400">
            {t.avatarSupportedFormats}
          </span>

          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700"
            >
              <Camera size={15} />
              {value ? t.avatarChange : t.avatarUpload}
            </button>

            {value && (
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setError("");
                }}
                className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-red-500 transition-colors hover:text-red-600"
              >
                <Trash2 size={14} />
                {t.avatarRemove}
              </button>
            )}
          </div>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        hidden
      />

      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}
