import { GraduationCap } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { createId } from "../../data/initialCV";
import type { CVEducation } from "../../types/cv";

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

export default function EducationSection({ title }: Props) {
  const { cv } = useCV();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  return (
    <CVAccordion
      title={title || "Học vấn"}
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
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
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
  );
}
