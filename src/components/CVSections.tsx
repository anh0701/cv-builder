import {
  Trash2,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  FolderKanban,
  Languages,
  Award,
} from "lucide-react";

import { useCV } from "../context/CVContext";
import { createId } from "../data/initialCV";
import CVAccordion from "./CVAccordion";
import { useCVEditor } from "./CVEditorLayout";

import type {
  CVExperience,
  CVEducation,
  CVSkill,
  CVProject,
  CVLanguage,
  CVCertification,
} from "../types/cv";

import type { ReactNode } from "react";
import MarkdownEditor from "./editor/MarkdownEditor";

type ListKey =
  | "experiences"
  | "educations"
  | "skills"
  | "projects"
  | "languages"
  | "certifications";

interface FieldProps {
  label: string;
  value: string;
  placeholder?: string;
  type?: string;
  onChange: (value: string) => void;
}

function Field({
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

function TextArea({ label, value, placeholder, onChange }: TextAreaProps) {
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

function ItemActions({ onRemove }: { onRemove: () => void }) {
  return (
    <button
      type="button"
      onClick={onRemove}
      aria-label="Xóa mục này"
      className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-red-500 transition hover:bg-red-50 hover:text-red-600"
    >
      <Trash2 size={14} />
      Xóa
    </button>
  );
}

function EmptySection({ children }: { children: ReactNode }) {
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

function ItemCard({ title, onRemove, children }: ItemCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <strong className="text-[13px] font-semibold text-slate-700">
          {title}
        </strong>

        <ItemActions onRemove={onRemove} />
      </div>

      {children}
    </div>
  );
}

export default function CVSections() {
  const { cv, updateCV } = useCV();

  const { openSection, toggleSection, openSectionById } = useCVEditor();

  function updateItem<T extends { id: string }>(
    key: ListKey,
    id: string,
    patch: Partial<T>,
  ) {
    updateCV((current) => {
      const items = current[key] as unknown as T[];

      return {
        ...current,
        [key]: items.map((item) =>
          item.id === id ? { ...item, ...patch } : item,
        ),
      };
    });
  }

  function removeItem(key: ListKey, id: string) {
    updateCV((current) => {
      const items = current[key] as unknown as { id: string }[];

      return {
        ...current,
        [key]: items.filter((item) => item.id !== id),
      };
    });
  }

  function addItem<T extends { id: string }>(key: ListKey, item: T) {
    updateCV((current) => {
      const items = current[key] as unknown as T[];

      return {
        ...current,
        [key]: [...items, item],
      };
    });
  }

  const formGridClass = "grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2";

  return (
    <div className="flex flex-col">
      {/* KINH NGHIỆM */}
      <CVAccordion
        title="Kinh nghiệm làm việc"
        description="Quá trình làm việc và kinh nghiệm nghề nghiệp"
        icon={<BriefcaseBusiness size={18} />}
        count={cv.experiences.length}
        isOpen={openSection === "experiences"}
        onToggle={() => toggleSection("experiences")}
        onAdd={() => {
          addItem<CVExperience>("experiences", {
            id: createId(),
            company: "",
            position: "",
            location: "",
            startDate: "",
            endDate: "",
            isCurrent: false,
            description: "",
          });
          openSectionById("experiences");
        }}
      >
        <div className="flex flex-col gap-4">
          {cv.experiences.length === 0 ? (
            <EmptySection>
              Chưa có kinh nghiệm làm việc. Nhấn "Thêm" để bổ sung.
            </EmptySection>
          ) : (
            cv.experiences.map((item, index) => (
              <ItemCard
                key={item.id}
                title={`Kinh nghiệm ${index + 1}`}
                onRemove={() => removeItem("experiences", item.id)}
              >
                <div className={formGridClass}>
                  <Field
                    label="Vị trí công việc"
                    value={item.position}
                    placeholder="Frontend Developer"
                    onChange={(value) =>
                      updateItem<CVExperience>("experiences", item.id, {
                        position: value,
                      })
                    }
                  />

                  <Field
                    label="Công ty"
                    value={item.company}
                    placeholder="Tên công ty"
                    onChange={(value) =>
                      updateItem<CVExperience>("experiences", item.id, {
                        company: value,
                      })
                    }
                  />

                  <Field
                    label="Địa điểm"
                    value={item.location}
                    placeholder="Hà Nội"
                    onChange={(value) =>
                      updateItem<CVExperience>("experiences", item.id, {
                        location: value,
                      })
                    }
                  />

                  <Field
                    label="Ngày bắt đầu"
                    type="month"
                    value={item.startDate}
                    onChange={(value) =>
                      updateItem<CVExperience>("experiences", item.id, {
                        startDate: value,
                      })
                    }
                  />

                  <Field
                    label="Ngày kết thúc"
                    type="month"
                    value={item.endDate}
                    onChange={(value) =>
                      updateItem<CVExperience>("experiences", item.id, {
                        endDate: value,
                      })
                    }
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={item.isCurrent}
                    onChange={(event) =>
                      updateItem<CVExperience>("experiences", item.id, {
                        isCurrent: event.target.checked,
                      })
                    }
                    className="size-4 accent-blue-600"
                  />
                  Tôi hiện đang làm việc tại đây
                </label>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-slate-600">
                    Mô tả công việc và thành tích
                  </span>

                  <MarkdownEditor
                    value={item.description}
                    rows={6}
                    placeholder={`**Trách nhiệm:**
- Phát triển giao diện bằng React.
- Tích hợp RESTful API.

**Thành tích:**
- Tối ưu hiệu suất ứng dụng.
- Cải thiện trải nghiệm người dùng.`}
                    onChange={(value) =>
                      updateItem<CVExperience>("experiences", item.id, {
                        description: value,
                      })
                    }
                  />
                </div>
              </ItemCard>
            ))
          )}
        </div>
      </CVAccordion>

      {/* HỌC VẤN */}
      <CVAccordion
        title="Học vấn"
        description="Trường học, bằng cấp và chuyên ngành"
        icon={<GraduationCap size={19} />}
        count={cv.educations.length}
        isOpen={openSection === "educations"}
        onToggle={() => toggleSection("educations")}
        onAdd={() => {
          addItem<CVEducation>("educations", {
            id: createId(),
            school: "",
            degree: "",
            fieldOfStudy: "",
            location: "",
            startDate: "",
            endDate: "",
            description: "",
          });
          openSectionById("educations");
        }}
      >
        <div className="flex flex-col gap-4">
          {cv.educations.length === 0 ? (
            <EmptySection>
              Chưa có thông tin học vấn. Nhấn "Thêm" để bổ sung.
            </EmptySection>
          ) : (
            cv.educations.map((item, index) => (
              <ItemCard
                key={item.id}
                title={`Học vấn ${index + 1}`}
                onRemove={() => removeItem("educations", item.id)}
              >
                <div className={formGridClass}>
                  <Field
                    label="Trường học"
                    value={item.school}
                    placeholder="Tên trường"
                    onChange={(value) =>
                      updateItem<CVEducation>("educations", item.id, {
                        school: value,
                      })
                    }
                  />

                  <Field
                    label="Bằng cấp"
                    value={item.degree}
                    placeholder="Cử nhân"
                    onChange={(value) =>
                      updateItem<CVEducation>("educations", item.id, {
                        degree: value,
                      })
                    }
                  />

                  <Field
                    label="Chuyên ngành"
                    value={item.fieldOfStudy}
                    placeholder="Công nghệ thông tin"
                    onChange={(value) =>
                      updateItem<CVEducation>("educations", item.id, {
                        fieldOfStudy: value,
                      })
                    }
                  />

                  <Field
                    label="Địa điểm"
                    value={item.location}
                    placeholder="Hà Nội"
                    onChange={(value) =>
                      updateItem<CVEducation>("educations", item.id, {
                        location: value,
                      })
                    }
                  />

                  <Field
                    label="Ngày bắt đầu"
                    type="month"
                    value={item.startDate}
                    onChange={(value) =>
                      updateItem<CVEducation>("educations", item.id, {
                        startDate: value,
                      })
                    }
                  />

                  <Field
                    label="Ngày kết thúc"
                    type="month"
                    value={item.endDate}
                    onChange={(value) =>
                      updateItem<CVEducation>("educations", item.id, {
                        endDate: value,
                      })
                    }
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-slate-600">
                    Mô tả
                  </span>

                  <MarkdownEditor
                    value={item.description}
                    rows={5}
                    placeholder={`**Thành tích học tập:**
- GPA: 3.5/4.0.
- Đạt học bổng khuyến khích học tập.

**Hoạt động:**
- Thành viên câu lạc bộ công nghệ.`}
                    onChange={(value) =>
                      updateItem<CVEducation>("educations", item.id, {
                        description: value,
                      })
                    }
                  />
                </div>
              </ItemCard>
            ))
          )}
        </div>
      </CVAccordion>

      {/* KỸ NĂNG */}
      <CVAccordion
        title="Kỹ năng"
        description="Các kỹ năng chuyên môn và kỹ năng mềm"
        icon={<Code2 size={18} />}
        count={cv.skills.length}
        isOpen={openSection === "skills"}
        onToggle={() => toggleSection("skills")}
        onAdd={() => {
          addItem<CVSkill>("skills", {
            id: createId(),
            category: "",
            items: "",
          });
          openSectionById("skills");
        }}
      >
        <div className="flex flex-col gap-4">
          {cv.skills.length === 0 ? (
            <EmptySection>
              Chưa có kỹ năng. Nhấn "Thêm" để bổ sung.
            </EmptySection>
          ) : (
            cv.skills.map((item, index) => (
              <ItemCard
                key={item.id}
                title={`Nhóm kỹ năng ${index + 1}`}
                onRemove={() => removeItem("skills", item.id)}
              >
                <div className="flex flex-col gap-4">
                  <Field
                    label="Tên nhóm kỹ năng"
                    value={item.category}
                    placeholder="Frontend, Backend, Công cụ..."
                    onChange={(value) =>
                      updateItem<CVSkill>("skills", item.id, {
                        category: value,
                      })
                    }
                  />

                  <TextArea
                    label="Danh sách kỹ năng"
                    value={item.items}
                    placeholder="React, TypeScript, JavaScript, Tailwind CSS..."
                    onChange={(value) =>
                      updateItem<CVSkill>("skills", item.id, {
                        items: value,
                      })
                    }
                  />
                </div>
              </ItemCard>
            ))
          )}
        </div>
      </CVAccordion>

      {/* DỰ ÁN */}
      <CVAccordion
        title="Dự án"
        description="Các dự án cá nhân hoặc dự án đã tham gia"
        icon={<FolderKanban size={18} />}
        count={cv.projects.length}
        isOpen={openSection === "projects"}
        onToggle={() => toggleSection("projects")}
        onAdd={() => {
          addItem<CVProject>("projects", {
            id: createId(),
            name: "",
            role: "",
            url: "",
            startDate: "",
            endDate: "",
            description: "",
          });
          openSectionById("projects");
        }}
      >
        <div className="flex flex-col gap-4">
          {cv.projects.length === 0 ? (
            <EmptySection>Chưa có dự án. Nhấn "Thêm" để bổ sung.</EmptySection>
          ) : (
            cv.projects.map((item, index) => (
              <ItemCard
                key={item.id}
                title={`Dự án ${index + 1}`}
                onRemove={() => removeItem("projects", item.id)}
              >
                <div className={formGridClass}>
                  <Field
                    label="Tên dự án"
                    value={item.name}
                    placeholder="Tên dự án"
                    onChange={(value) =>
                      updateItem<CVProject>("projects", item.id, {
                        name: value,
                      })
                    }
                  />

                  <Field
                    label="Vai trò"
                    value={item.role}
                    placeholder="Frontend Developer"
                    onChange={(value) =>
                      updateItem<CVProject>("projects", item.id, {
                        role: value,
                      })
                    }
                  />

                  <Field
                    label="Đường dẫn dự án"
                    value={item.url}
                    placeholder="https://example.com"
                    onChange={(value) =>
                      updateItem<CVProject>("projects", item.id, {
                        url: value,
                      })
                    }
                  />

                  <Field
                    label="Ngày bắt đầu"
                    type="month"
                    value={item.startDate}
                    onChange={(value) =>
                      updateItem<CVProject>("projects", item.id, {
                        startDate: value,
                      })
                    }
                  />

                  <Field
                    label="Ngày kết thúc"
                    type="month"
                    value={item.endDate}
                    onChange={(value) =>
                      updateItem<CVProject>("projects", item.id, {
                        endDate: value,
                      })
                    }
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-slate-600">
                    Mô tả dự án
                  </span>

                  <MarkdownEditor
                    value={item.description}
                    rows={6}
                    placeholder={`**Mục tiêu:** Xây dựng ứng dụng quản lý công việc.

**Công nghệ:**
- React
- TypeScript
- Tailwind CSS

**Kết quả:** Hoàn thiện các chức năng quản lý công việc.`}
                    onChange={(value) =>
                      updateItem<CVProject>("projects", item.id, {
                        description: value,
                      })
                    }
                  />
                </div>
              </ItemCard>
            ))
          )}
        </div>
      </CVAccordion>

      {/* NGÔN NGỮ */}
      <CVAccordion
        title="Ngôn ngữ"
        description="Các ngôn ngữ bạn có thể sử dụng"
        icon={<Languages size={18} />}
        count={cv.languages.length}
        isOpen={openSection === "languages"}
        onToggle={() => toggleSection("languages")}
        onAdd={() => {
          addItem<CVLanguage>("languages", {
            id: createId(),
            name: "",
            level: "",
          });
          openSectionById("languages");
        }}
      >
        <div className="flex flex-col gap-4">
          {cv.languages.length === 0 ? (
            <EmptySection>
              Chưa có ngôn ngữ. Nhấn "Thêm" để bổ sung.
            </EmptySection>
          ) : (
            cv.languages.map((item, index) => (
              <ItemCard
                key={item.id}
                title={`Ngôn ngữ ${index + 1}`}
                onRemove={() => removeItem("languages", item.id)}
              >
                <div className={formGridClass}>
                  <Field
                    label="Ngôn ngữ"
                    value={item.name}
                    placeholder="Tiếng Anh"
                    onChange={(value) =>
                      updateItem<CVLanguage>("languages", item.id, {
                        name: value,
                      })
                    }
                  />

                  <Field
                    label="Trình độ"
                    value={item.level}
                    placeholder="IELTS 7.0, Giao tiếp tốt..."
                    onChange={(value) =>
                      updateItem<CVLanguage>("languages", item.id, {
                        level: value,
                      })
                    }
                  />
                </div>
              </ItemCard>
            ))
          )}
        </div>
      </CVAccordion>

      {/* CHỨNG CHỈ */}
      <CVAccordion
        title="Chứng chỉ"
        description="Chứng chỉ nghề nghiệp và các khóa học"
        icon={<Award size={18} />}
        count={cv.certifications.length}
        isOpen={openSection === "certifications"}
        onToggle={() => toggleSection("certifications")}
        onAdd={() => {
          addItem<CVCertification>("certifications", {
            id: createId(),
            name: "",
            issuer: "",
            issueDate: "",
            url: "",
          });
          openSectionById("certifications");
        }}
      >
        <div className="flex flex-col gap-4">
          {cv.certifications.length === 0 ? (
            <EmptySection>
              Chưa có chứng chỉ. Nhấn "Thêm" để bổ sung.
            </EmptySection>
          ) : (
            cv.certifications.map((item, index) => (
              <ItemCard
                key={item.id}
                title={`Chứng chỉ ${index + 1}`}
                onRemove={() => removeItem("certifications", item.id)}
              >
                <div className={formGridClass}>
                  <Field
                    label="Tên chứng chỉ"
                    value={item.name}
                    placeholder="Tên chứng chỉ"
                    onChange={(value) =>
                      updateItem<CVCertification>("certifications", item.id, {
                        name: value,
                      })
                    }
                  />

                  <Field
                    label="Đơn vị cấp"
                    value={item.issuer}
                    placeholder="Coursera, Google..."
                    onChange={(value) =>
                      updateItem<CVCertification>("certifications", item.id, {
                        issuer: value,
                      })
                    }
                  />

                  <Field
                    label="Ngày cấp"
                    type="month"
                    value={item.issueDate}
                    onChange={(value) =>
                      updateItem<CVCertification>("certifications", item.id, {
                        issueDate: value,
                      })
                    }
                  />

                  <Field
                    label="Đường dẫn chứng chỉ"
                    value={item.url}
                    placeholder="https://example.com/certificate"
                    onChange={(value) =>
                      updateItem<CVCertification>("certifications", item.id, {
                        url: value,
                      })
                    }
                  />
                </div>
              </ItemCard>
            ))
          )}
        </div>
      </CVAccordion>
    </div>
  );
}
