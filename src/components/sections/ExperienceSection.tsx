import { BriefcaseBusiness } from "lucide-react";

import { useCV } from "../../context/CVContext";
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
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  return (
    <CVAccordion
      title={title || "Kinh nghiệm làm việc"}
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
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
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
  );
}
