import {
  Trash2,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  FolderKanban,
  Languages,
  Award,
  Trophy,
  HeartHandshake,
  BookOpen,
  Users,
  Heart,
} from "lucide-react";

import type { ReactNode } from "react";

import { useCV } from "../context/CVContext";
import { createId } from "../data/initialCV";
import type {
  CVExperience,
  CVEducation,
  CVSkill,
  CVProject,
  CVLanguage,
  CVCertification,
  CVAchievement,
  CVVolunteer,
  CVPublication,
  CVReference,
  CVInterest,
} from "../types/cv";

import CVAccordion from "./CVAccordion";
import { useCVEditor } from "./CVEditorLayout";
import MarkdownEditor from "./editor/MarkdownEditor";

type ListKey =
  | "experiences"
  | "educations"
  | "skills"
  | "projects"
  | "languages"
  | "certifications"
  | "achievements"
  | "volunteerExperiences"
  | "publications"
  | "references"
  | "interests";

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

const formGridClass = "grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2";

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
      const items = current[key] as { id: string }[];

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
            employmentType: "",
            achievements: [],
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
                    label="Hình thức làm việc"
                    value={item.employmentType ?? ""}
                    placeholder="Full-time, Part-time, Remote..."
                    onChange={(value) =>
                      updateItem<CVExperience>("experiences", item.id, {
                        employmentType: value,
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
                    Mô tả công việc
                  </span>

                  <MarkdownEditor
                    value={item.description}
                    rows={6}
                    placeholder={`**Trách nhiệm:**
- Phát triển giao diện bằng React.
- Tích hợp RESTful API.`}
                    onChange={(value) =>
                      updateItem<CVExperience>("experiences", item.id, {
                        description: value,
                      })
                    }
                  />
                </div>

                <TextArea
                  label="Thành tích nổi bật (mỗi dòng một thành tích)"
                  value={(item.achievements ?? []).join("\n")}
                  placeholder={`Tối ưu hiệu suất ứng dụng 30%.
Cải thiện trải nghiệm người dùng.`}
                  onChange={(value) =>
                    updateItem<CVExperience>("experiences", item.id, {
                      achievements: value
                        .split("\n")
                        .map((line) => line.trim())
                        .filter(Boolean),
                    })
                  }
                />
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
            grade: "",
            activities: "",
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
                    label="GPA / Xếp loại"
                    value={item.grade ?? ""}
                    placeholder="3.5/4.0 - Giỏi"
                    onChange={(value) =>
                      updateItem<CVEducation>("educations", item.id, {
                        grade: value,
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

                <MarkdownEditor
                  value={item.description}
                  rows={5}
                  placeholder="Mô tả quá trình học tập..."
                  onChange={(value) =>
                    updateItem<CVEducation>("educations", item.id, {
                      description: value,
                    })
                  }
                />

                <TextArea
                  label="Hoạt động ngoại khóa"
                  value={item.activities ?? ""}
                  placeholder="Câu lạc bộ, hoạt động tình nguyện..."
                  onChange={(value) =>
                    updateItem<CVEducation>("educations", item.id, {
                      activities: value,
                    })
                  }
                />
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
            level: "",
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
                    placeholder="React, TypeScript, JavaScript..."
                    onChange={(value) =>
                      updateItem<CVSkill>("skills", item.id, {
                        items: value,
                      })
                    }
                  />

                  <Field
                    label="Trình độ (không bắt buộc)"
                    value={item.level ?? ""}
                    placeholder="Thành thạo, Nâng cao..."
                    onChange={(value) =>
                      updateItem<CVSkill>("skills", item.id, {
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
            technologies: [],
            teamSize: undefined,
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
                    label="Số thành viên"
                    type="number"
                    value={item.teamSize?.toString() ?? ""}
                    placeholder="5"
                    onChange={(value) =>
                      updateItem<CVProject>("projects", item.id, {
                        teamSize: value === "" ? undefined : Number(value),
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

                <TextArea
                  label="Công nghệ sử dụng (mỗi dòng một công nghệ)"
                  value={(item.technologies ?? []).join("\n")}
                  placeholder="React\nTypeScript\nTailwind CSS"
                  onChange={(value) =>
                    updateItem<CVProject>("projects", item.id, {
                      technologies: value
                        .split("\n")
                        .map((line) => line.trim())
                        .filter(Boolean),
                    })
                  }
                />

                <MarkdownEditor
                  value={item.description}
                  rows={6}
                  placeholder="Mô tả dự án, trách nhiệm và kết quả..."
                  onChange={(value) =>
                    updateItem<CVProject>("projects", item.id, {
                      description: value,
                    })
                  }
                />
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
            expiryDate: "",
            credentialId: "",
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
                    label="Ngày hết hạn"
                    type="month"
                    value={item.expiryDate ?? ""}
                    onChange={(value) =>
                      updateItem<CVCertification>("certifications", item.id, {
                        expiryDate: value,
                      })
                    }
                  />

                  <Field
                    label="Mã chứng chỉ"
                    value={item.credentialId ?? ""}
                    placeholder="Credential ID"
                    onChange={(value) =>
                      updateItem<CVCertification>("certifications", item.id, {
                        credentialId: value,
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

      {/* THÀNH TÍCH */}
      <CVAccordion
        title="Thành tích và giải thưởng"
        description="Các giải thưởng và thành tích nổi bật"
        icon={<Trophy size={18} />}
        count={cv.achievements.length}
        isOpen={openSection === "achievements"}
        onToggle={() => toggleSection("achievements")}
        onAdd={() => {
          addItem<CVAchievement>("achievements", {
            id: createId(),
            title: "",
            issuer: "",
            date: "",
            description: "",
          });
          openSectionById("achievements");
        }}
      >
        <div className="flex flex-col gap-4">
          {cv.achievements.length === 0 ? (
            <EmptySection>Chưa có thành tích.</EmptySection>
          ) : (
            cv.achievements.map((item, index) => (
              <ItemCard
                key={item.id}
                title={`Thành tích ${index + 1}`}
                onRemove={() => removeItem("achievements", item.id)}
              >
                <div className={formGridClass}>
                  <Field
                    label="Tên thành tích"
                    value={item.title}
                    onChange={(value) =>
                      updateItem<CVAchievement>("achievements", item.id, {
                        title: value,
                      })
                    }
                  />
                  <Field
                    label="Đơn vị trao tặng"
                    value={item.issuer}
                    onChange={(value) =>
                      updateItem<CVAchievement>("achievements", item.id, {
                        issuer: value,
                      })
                    }
                  />
                  <Field
                    label="Thời gian"
                    type="month"
                    value={item.date}
                    onChange={(value) =>
                      updateItem<CVAchievement>("achievements", item.id, {
                        date: value,
                      })
                    }
                  />
                </div>
                <MarkdownEditor
                  value={item.description}
                  rows={4}
                  placeholder="Mô tả thành tích..."
                  onChange={(value) =>
                    updateItem<CVAchievement>("achievements", item.id, {
                      description: value,
                    })
                  }
                />
              </ItemCard>
            ))
          )}
        </div>
      </CVAccordion>

      {/* TÌNH NGUYỆN */}
      <CVAccordion
        title="Hoạt động tình nguyện"
        description="Kinh nghiệm hoạt động cộng đồng"
        icon={<HeartHandshake size={18} />}
        count={cv.volunteerExperiences.length}
        isOpen={openSection === "volunteerExperiences"}
        onToggle={() => toggleSection("volunteerExperiences")}
        onAdd={() => {
          addItem<CVVolunteer>("volunteerExperiences", {
            id: createId(),
            organization: "",
            position: "",
            startDate: "",
            endDate: "",
            description: "",
          });
          openSectionById("volunteerExperiences");
        }}
      >
        <div className="flex flex-col gap-4">
          {cv.volunteerExperiences.length === 0 ? (
            <EmptySection>Chưa có hoạt động tình nguyện.</EmptySection>
          ) : (
            cv.volunteerExperiences.map((item, index) => (
              <ItemCard
                key={item.id}
                title={`Hoạt động ${index + 1}`}
                onRemove={() => removeItem("volunteerExperiences", item.id)}
              >
                <div className={formGridClass}>
                  <Field
                    label="Tổ chức"
                    value={item.organization}
                    onChange={(value) =>
                      updateItem<CVVolunteer>("volunteerExperiences", item.id, {
                        organization: value,
                      })
                    }
                  />
                  <Field
                    label="Vai trò"
                    value={item.position}
                    onChange={(value) =>
                      updateItem<CVVolunteer>("volunteerExperiences", item.id, {
                        position: value,
                      })
                    }
                  />
                  <Field
                    label="Ngày bắt đầu"
                    type="month"
                    value={item.startDate}
                    onChange={(value) =>
                      updateItem<CVVolunteer>("volunteerExperiences", item.id, {
                        startDate: value,
                      })
                    }
                  />
                  <Field
                    label="Ngày kết thúc"
                    type="month"
                    value={item.endDate}
                    onChange={(value) =>
                      updateItem<CVVolunteer>("volunteerExperiences", item.id, {
                        endDate: value,
                      })
                    }
                  />
                </div>
                <MarkdownEditor
                  value={item.description}
                  rows={4}
                  placeholder="Mô tả hoạt động và đóng góp..."
                  onChange={(value) =>
                    updateItem<CVVolunteer>("volunteerExperiences", item.id, {
                      description: value,
                    })
                  }
                />
              </ItemCard>
            ))
          )}
        </div>
      </CVAccordion>

      {/* CÔNG BỐ */}
      <CVAccordion
        title="Ấn phẩm và công bố"
        description="Bài viết, nghiên cứu và công trình đã công bố"
        icon={<BookOpen size={18} />}
        count={cv.publications.length}
        isOpen={openSection === "publications"}
        onToggle={() => toggleSection("publications")}
        onAdd={() => {
          addItem<CVPublication>("publications", {
            id: createId(),
            title: "",
            publisher: "",
            publishDate: "",
            url: "",
            description: "",
          });
          openSectionById("publications");
        }}
      >
        <div className="flex flex-col gap-4">
          {cv.publications.length === 0 ? (
            <EmptySection>Chưa có ấn phẩm hoặc công bố.</EmptySection>
          ) : (
            cv.publications.map((item, index) => (
              <ItemCard
                key={item.id}
                title={`Ấn phẩm ${index + 1}`}
                onRemove={() => removeItem("publications", item.id)}
              >
                <div className={formGridClass}>
                  <Field
                    label="Tiêu đề"
                    value={item.title}
                    onChange={(value) =>
                      updateItem<CVPublication>("publications", item.id, {
                        title: value,
                      })
                    }
                  />
                  <Field
                    label="Nhà xuất bản"
                    value={item.publisher}
                    onChange={(value) =>
                      updateItem<CVPublication>("publications", item.id, {
                        publisher: value,
                      })
                    }
                  />
                  <Field
                    label="Ngày xuất bản"
                    type="month"
                    value={item.publishDate}
                    onChange={(value) =>
                      updateItem<CVPublication>("publications", item.id, {
                        publishDate: value,
                      })
                    }
                  />
                  <Field
                    label="Đường dẫn"
                    value={item.url}
                    onChange={(value) =>
                      updateItem<CVPublication>("publications", item.id, {
                        url: value,
                      })
                    }
                  />
                </div>
                <MarkdownEditor
                  value={item.description}
                  rows={4}
                  placeholder="Mô tả nội dung công bố..."
                  onChange={(value) =>
                    updateItem<CVPublication>("publications", item.id, {
                      description: value,
                    })
                  }
                />
              </ItemCard>
            ))
          )}
        </div>
      </CVAccordion>

      {/* NGƯỜI THAM CHIẾU */}
      <CVAccordion
        title="Người tham chiếu"
        description="Thông tin người có thể xác nhận năng lực của bạn"
        icon={<Users size={18} />}
        count={cv.references.length}
        isOpen={openSection === "references"}
        onToggle={() => toggleSection("references")}
        onAdd={() => {
          addItem<CVReference>("references", {
            id: createId(),
            name: "",
            position: "",
            company: "",
            email: "",
            phone: "",
          });
          openSectionById("references");
        }}
      >
        <div className="flex flex-col gap-4">
          {cv.references.length === 0 ? (
            <EmptySection>Chưa có người tham chiếu.</EmptySection>
          ) : (
            cv.references.map((item, index) => (
              <ItemCard
                key={item.id}
                title={`Người tham chiếu ${index + 1}`}
                onRemove={() => removeItem("references", item.id)}
              >
                <div className={formGridClass}>
                  <Field
                    label="Họ và tên"
                    value={item.name}
                    onChange={(value) =>
                      updateItem<CVReference>("references", item.id, {
                        name: value,
                      })
                    }
                  />
                  <Field
                    label="Chức vụ"
                    value={item.position}
                    onChange={(value) =>
                      updateItem<CVReference>("references", item.id, {
                        position: value,
                      })
                    }
                  />
                  <Field
                    label="Công ty"
                    value={item.company}
                    onChange={(value) =>
                      updateItem<CVReference>("references", item.id, {
                        company: value,
                      })
                    }
                  />
                  <Field
                    label="Email"
                    type="email"
                    value={item.email}
                    onChange={(value) =>
                      updateItem<CVReference>("references", item.id, {
                        email: value,
                      })
                    }
                  />
                  <Field
                    label="Số điện thoại"
                    value={item.phone}
                    onChange={(value) =>
                      updateItem<CVReference>("references", item.id, {
                        phone: value,
                      })
                    }
                  />
                </div>
              </ItemCard>
            ))
          )}
        </div>
      </CVAccordion>

      {/* SỞ THÍCH */}
      <CVAccordion
        title="Sở thích"
        description="Sở thích và mối quan tâm cá nhân"
        icon={<Heart size={18} />}
        count={cv.interests.length}
        isOpen={openSection === "interests"}
        onToggle={() => toggleSection("interests")}
        onAdd={() => {
          addItem<CVInterest>("interests", {
            id: createId(),
            name: "",
          });
          openSectionById("interests");
        }}
      >
        <div className="flex flex-col gap-4">
          {cv.interests.length === 0 ? (
            <EmptySection>Chưa có sở thích.</EmptySection>
          ) : (
            cv.interests.map((item, index) => (
              <ItemCard
                key={item.id}
                title={`Sở thích ${index + 1}`}
                onRemove={() => removeItem("interests", item.id)}
              >
                <Field
                  label="Tên sở thích"
                  value={item.name}
                  placeholder="Đọc sách, thể thao..."
                  onChange={(value) =>
                    updateItem<CVInterest>("interests", item.id, {
                      name: value,
                    })
                  }
                />
              </ItemCard>
            ))
          )}
        </div>
      </CVAccordion>
    </div>
  );
}
