import { UserRound } from "lucide-react";

import { useCV } from "../context/CVContext";
import { useLanguage } from "../context/LanguageContext";

import type { CVPersonalInfo } from "../types/cv";

import AvatarUpload from "./AvatarUpload";
import CVAccordion from "./CVAccordion";
import { useCVEditor } from "./CVEditorLayout";
import MarkdownEditor from "./editor/MarkdownEditor";

interface FieldProps {
  label: string;
  value: string;
  placeholder?: string;
  type?: string;
  onChange: (value: string) => void;
}

function FormField({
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

export default function CVEditor() {
  const { cv, updateCV } = useCV();
  const { openSection, toggleSection } = useCVEditor();
  const { t, language } = useLanguage();

  const info = cv.personalInfo;

  const updateField = (field: keyof CVPersonalInfo, value: string) => {
    updateCV((current) => ({
      ...current,
      personalInfo: {
        ...current.personalInfo,
        [field]: value,
      },
    }));
  };

  const summaryPlaceholder =
    language === "vi"
      ? `Tôi là **Frontend Developer** có kinh nghiệm xây dựng ứng dụng web.

- Thành thạo React và TypeScript.
- Có kinh nghiệm làm việc với RESTful API.
- Quan tâm đến hiệu suất và trải nghiệm người dùng.`
      : `I am a **Frontend Developer** with experience in building web applications.

- Proficient in React and TypeScript.
- Experienced in working with RESTful APIs.
- Passionate about performance and user experience.`;

  return (
    <CVAccordion
      title={t("personalInfo")}
      description={t("personalInfoDescription")}
      icon={<UserRound size={18} />}
      isOpen={openSection === "personal"}
      onToggle={() => toggleSection("personal")}
    >
      <div className="flex flex-col gap-5">
        {/* AVATAR */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-slate-600">
            {t("avatar")}
          </span>

          <AvatarUpload
            value={info.avatar}
            onChange={(value) => updateField("avatar", value)}
          />
        </div>

        {/* PERSONAL FIELDS */}
        <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
          <FormField
            label={t("fullName")}
            value={info.fullName}
            placeholder={language === "vi" ? "Nguyễn Văn A" : "John Smith"}
            onChange={(value) => updateField("fullName", value)}
          />

          <FormField
            label={t("jobTitle")}
            value={info.jobTitle}
            placeholder="Frontend Developer"
            onChange={(value) => updateField("jobTitle", value)}
          />

          <FormField
            label="Email"
            value={info.email}
            placeholder="example@email.com"
            type="email"
            onChange={(value) => updateField("email", value)}
          />

          <FormField
            label={t("phone")}
            value={info.phone}
            placeholder="0123 456 789"
            onChange={(value) => updateField("phone", value)}
          />

          <FormField
            label={t("address")}
            value={info.address}
            placeholder={
              language === "vi" ? "Hà Nội, Việt Nam" : "New York, United States"
            }
            onChange={(value) => updateField("address", value)}
          />

          <FormField
            label={t("dateOfBirth")}
            value={info.dateOfBirth ?? ""}
            type="date"
            onChange={(value) => updateField("dateOfBirth", value)}
          />

          <FormField
            label={t("nationality")}
            value={info.nationality ?? ""}
            placeholder={language === "vi" ? "Việt Nam" : "Vietnamese"}
            onChange={(value) => updateField("nationality", value)}
          />

          <FormField
            label="Website"
            value={info.website}
            placeholder="https://example.com"
            onChange={(value) => updateField("website", value)}
          />

          <FormField
            label="LinkedIn"
            value={info.linkedIn}
            placeholder="linkedin.com/in/yourname"
            onChange={(value) => updateField("linkedIn", value)}
          />
        </div>

        {/* SUMMARY */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-slate-600">
            {t("summary")}
          </span>

          <MarkdownEditor
            value={info.summary}
            onChange={(value) => updateField("summary", value)}
            rows={7}
            placeholder={summaryPlaceholder}
          />
        </div>
      </div>
    </CVAccordion>
  );
}
