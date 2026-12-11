import { BriefcaseBusiness } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { useLanguage } from "../../context/LanguageContext";
import { createId } from "../../data/initialCV";
import type { CVExperience } from "../../types/cv";

import CVAccordion from "../CVAccordion";
import { useCVEditor } from "../CVEditorLayout";
import MarkdownEditor from "../editor/MarkdownEditor";

import {
  Field,
  TextArea,
  ItemCard,
  EmptySection,
} from "./shared/CVSectionFields";

import useCVSectionActions from "./shared/useCVSectionActions";

interface Props {
  title?: string;
}

export default function ExperienceSection({ title }: Props) {
  const { cv } = useCV();
  const { t, language } = useLanguage();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  const labels = {
    vi: {
      description: "Quá trình làm việc và kinh nghiệm nghề nghiệp",
      empty: 'Chưa có kinh nghiệm làm việc. Nhấn "Thêm" để bổ sung.',
      item: "Kinh nghiệm",
      position: "Vị trí công việc",
      positionPlaceholder: "Frontend Developer",
      company: "Công ty",
      companyPlaceholder: "Tên công ty",
      location: "Địa điểm",
      locationPlaceholder: "Hà Nội",
      employmentType: "Hình thức làm việc",
      employmentTypePlaceholder: "Full-time, Part-time, Remote...",
      startDate: "Ngày bắt đầu",
      endDate: "Ngày kết thúc",
      currentJob: "Tôi hiện đang làm việc tại đây",
      descriptionLabel: "Mô tả công việc",
      descriptionPlaceholder: `**Trách nhiệm:**
- Phát triển giao diện bằng React.
- Tích hợp RESTful API.`,
      achievements: "Thành tích nổi bật (mỗi dòng một thành tích)",
      achievementsPlaceholder: `Tối ưu hiệu suất ứng dụng 30%.
Cải thiện trải nghiệm người dùng.`,
    },
    en: {
      description: "Work history and professional experience",
      empty: 'No work experience yet. Click "Add" to include one.',
      item: "Experience",
      position: "Job Title",
      positionPlaceholder: "Frontend Developer",
      company: "Company",
      companyPlaceholder: "Company name",
      location: "Location",
      locationPlaceholder: "New York",
      employmentType: "Employment Type",
      employmentTypePlaceholder: "Full-time, Part-time, Remote...",
      startDate: "Start Date",
      endDate: "End Date",
      currentJob: "I currently work here",
      descriptionLabel: "Job Description",
      descriptionPlaceholder: `**Responsibilities:**
- Develop user interfaces using React.
- Integrate RESTful APIs.`,
      achievements: "Key Achievements (one per line)",
      achievementsPlaceholder: `Improved application performance by 30%.
Enhanced user experience.`,
    },
  }[language];

  return (
    <CVAccordion
      title={title || t("experience")}
      description={labels.description}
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
          <EmptySection>{labels.empty}</EmptySection>
        ) : (
          cv.experiences.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`${labels.item} ${index + 1}`}
              onRemove={() => removeItem("experiences", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label={labels.position}
                  value={item.position}
                  placeholder={labels.positionPlaceholder}
                  onChange={(value) =>
                    updateItem<CVExperience>("experiences", item.id, {
                      position: value,
                    })
                  }
                />

                <Field
                  label={labels.company}
                  value={item.company}
                  placeholder={labels.companyPlaceholder}
                  onChange={(value) =>
                    updateItem<CVExperience>("experiences", item.id, {
                      company: value,
                    })
                  }
                />

                <Field
                  label={labels.location}
                  value={item.location}
                  placeholder={labels.locationPlaceholder}
                  onChange={(value) =>
                    updateItem<CVExperience>("experiences", item.id, {
                      location: value,
                    })
                  }
                />

                <Field
                  label={labels.employmentType}
                  value={item.employmentType ?? ""}
                  placeholder={labels.employmentTypePlaceholder}
                  onChange={(value) =>
                    updateItem<CVExperience>("experiences", item.id, {
                      employmentType: value,
                    })
                  }
                />

                <Field
                  label={labels.startDate}
                  type="month"
                  value={item.startDate}
                  onChange={(value) =>
                    updateItem<CVExperience>("experiences", item.id, {
                      startDate: value,
                    })
                  }
                />

                <Field
                  label={labels.endDate}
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
                {labels.currentJob}
              </label>

              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-slate-600">
                  {labels.descriptionLabel}
                </span>

                <MarkdownEditor
                  value={item.description}
                  rows={6}
                  placeholder={labels.descriptionPlaceholder}
                  onChange={(value) =>
                    updateItem<CVExperience>("experiences", item.id, {
                      description: value,
                    })
                  }
                />
              </div>

              <TextArea
                label={labels.achievements}
                value={(item.achievements ?? []).join("\n")}
                placeholder={labels.achievementsPlaceholder}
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
  );
}
