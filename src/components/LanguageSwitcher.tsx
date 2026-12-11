import { Languages } from "lucide-react";
import { useLanguage, type Language } from "../context/LanguageContext";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  const handleChange = (value: string) => {
    setLanguage(value as Language);
  };

  return (
    <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-600 transition hover:border-blue-300">
      <Languages size={16} className="shrink-0 text-slate-500" />

      <select
        value={language}
        onChange={(event) => handleChange(event.target.value)}
        aria-label={t("language")}
        className="max-w-[105px] cursor-pointer bg-transparent text-xs font-medium text-slate-700 outline-none sm:max-w-none"
      >
        <option value="vi">Tiếng Việt</option>
        <option value="en">English</option>
      </select>
    </label>
  );
}
