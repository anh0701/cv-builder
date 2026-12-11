import { Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import { useLanguage } from "../../../context/LanguageContext";

interface FieldProps {
  label: string;
  value: string;
  placeholder?: string;
  type?: string;
  onChange: (value: string) => void;
}

export function Field({
  label,
  value,
  placeholder,
  type = "text",
  onChange,
}: FieldProps) {
  return (
    <label className="flex min-w-0 flex-col gap-2">
      <span className="text-xs font-semibold text-slate-600">{label}</span>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-[13px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10"
      />
    </label>
  );
}

interface TextAreaProps {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

export function TextArea({
  label,
  value,
  placeholder,
  onChange,
}: TextAreaProps) {
  return (
    <label className="flex min-w-0 flex-col gap-2">
      <span className="text-xs font-semibold text-slate-600">{label}</span>

      <textarea
        rows={4}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-[13px] leading-relaxed text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10"
      />
    </label>
  );
}

export function EmptySection({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 px-4 py-5 text-center text-xs leading-relaxed text-slate-400">
      {children}
    </div>
  );
}

interface ItemCardProps {
  title: string;
  onRemove: () => void;
  children: ReactNode;
}

export function ItemCard({ title, onRemove, children }: ItemCardProps) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <strong className="text-[13px] font-semibold text-slate-700">
          {title}
        </strong>

        <button
          type="button"
          onClick={onRemove}
          aria-label={t("deleteItem")}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-red-500 transition hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 size={14} />
          {t("delete")}
        </button>
      </div>

      {children}
    </div>
  );
}

export const formGridClass = "grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2";
