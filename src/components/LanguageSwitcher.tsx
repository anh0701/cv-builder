import { Languages } from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import CustomSelect from "./shared/CustomSelect";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <CustomSelect
      value={language}
      onChange={(value) => setLanguage(value as "vi" | "en")}
      ariaLabel={t("language")}
      icon={<Languages size={16} className="shrink-0 text-slate-500" />}
      options={[
        { value: "vi", label: "Tiếng Việt" },
        { value: "en", label: "English" },
      ]}
      triggerClassName="min-w-[120px]"
    />
  );
}
