import { UserRound } from "lucide-react";
import { useCV } from "../context/CVContext";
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

  return (
    <CVAccordion
      title="Thông tin cá nhân"
      description="Ảnh đại diện và thông tin liên hệ"
      icon={<UserRound size={18} />}
      isOpen={openSection === "personal"}
      onToggle={() => toggleSection("personal")}
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-slate-600">
            Ảnh đại diện
          </span>

          <AvatarUpload
            value={info.avatar}
            onChange={(value) => updateField("avatar", value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
          <FormField
            label="Họ và tên"
            value={info.fullName}
            placeholder="Nguyễn Văn A"
            onChange={(value) => updateField("fullName", value)}
          />

          <FormField
            label="Vị trí ứng tuyển"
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
            label="Số điện thoại"
            value={info.phone}
            placeholder="0123 456 789"
            onChange={(value) => updateField("phone", value)}
          />

          <FormField
            label="Địa chỉ"
            value={info.address}
            placeholder="Hà Nội, Việt Nam"
            onChange={(value) => updateField("address", value)}
          />

          <FormField
            label="Ngày sinh"
            value={info.dateOfBirth ?? ""}
            type="date"
            onChange={(value) => updateField("dateOfBirth", value)}
          />

          <FormField
            label="Quốc tịch"
            value={info.nationality ?? ""}
            placeholder="Việt Nam"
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

        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-slate-600">
            Giới thiệu bản thân
          </span>

          <MarkdownEditor
            value={info.summary}
            onChange={(value) => updateField("summary", value)}
            rows={7}
            placeholder={`Tôi là **Frontend Developer** có kinh nghiệm xây dựng ứng dụng web.

- Thành thạo React và TypeScript.
- Có kinh nghiệm làm việc với RESTful API.
- Quan tâm đến hiệu suất và trải nghiệm người dùng.`}
          />
        </div>
      </div>
    </CVAccordion>
  );
}
