import { GraduationCap } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { useLanguage } from "../../context/LanguageContext";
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
  const { t, language } = useLanguage();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  const labels = {
    vi: {
      description: "Trường học, bằng cấp và chuyên ngành",
      empty: 'Chưa có thông tin học vấn. Nhấn "Thêm" để bổ sung.',
      item: "Học vấn",
      school: "Trường học",
      schoolPlaceholder: "Tên trường",
      degree: "Bằng cấp",
      degreePlaceholder: "Cử nhân",
      fieldOfStudy: "Chuyên ngành",
      fieldOfStudyPlaceholder: "Công nghệ thông tin",
      location: "Địa điểm",
      locationPlaceholder: "Hà Nội",
      grade: "GPA / Xếp loại",
      gradePlaceholder: "3.5/4.0 - Giỏi",
      startDate: "Ngày bắt đầu",
      endDate: "Ngày kết thúc",
      descriptionPlaceholder: "Mô tả quá trình học tập...",
      activities: "Hoạt động ngoại khóa",
      activitiesPlaceholder: "Câu lạc bộ, hoạt động tình nguyện...",
    },
    en: {
      description: "Schools, degrees and fields of study",
      empty: 'No education information yet. Click "Add" to include one.',
      item: "Education",
      school: "School",
      schoolPlaceholder: "School name",
      degree: "Degree",
      degreePlaceholder: "Bachelor's Degree",
      fieldOfStudy: "Field of Study",
      fieldOfStudyPlaceholder: "Computer Science",
      location: "Location",
      locationPlaceholder: "New York",
      grade: "GPA / Grade",
      gradePlaceholder: "3.5/4.0 - Excellent",
      startDate: "Start Date",
      endDate: "End Date",
      descriptionPlaceholder: "Describe your educational experience...",
      activities: "Extracurricular Activities",
      activitiesPlaceholder: "Clubs, volunteer activities...",
    },
  }[language];

  return (
    <CVAccordion
      title={title || t("education")}
      description={labels.description}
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
          <EmptySection>{labels.empty}</EmptySection>
        ) : (
          cv.educations.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`${labels.item} ${index + 1}`}
              onRemove={() => removeItem("educations", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label={labels.school}
                  value={item.school}
                  placeholder={labels.schoolPlaceholder}
                  onChange={(value) =>
                    updateItem<CVEducation>("educations", item.id, {
                      school: value,
                    })
                  }
                />

                <Field
                  label={labels.degree}
                  value={item.degree}
                  placeholder={labels.degreePlaceholder}
                  onChange={(value) =>
                    updateItem<CVEducation>("educations", item.id, {
                      degree: value,
                    })
                  }
                />

                <Field
                  label={labels.fieldOfStudy}
                  value={item.fieldOfStudy}
                  placeholder={labels.fieldOfStudyPlaceholder}
                  onChange={(value) =>
                    updateItem<CVEducation>("educations", item.id, {
                      fieldOfStudy: value,
                    })
                  }
                />

                <Field
                  label={labels.location}
                  value={item.location}
                  placeholder={labels.locationPlaceholder}
                  onChange={(value) =>
                    updateItem<CVEducation>("educations", item.id, {
                      location: value,
                    })
                  }
                />

                <Field
                  label={labels.grade}
                  value={item.grade ?? ""}
                  placeholder={labels.gradePlaceholder}
                  onChange={(value) =>
                    updateItem<CVEducation>("educations", item.id, {
                      grade: value,
                    })
                  }
                />

                <Field
                  label={labels.startDate}
                  type="month"
                  value={item.startDate}
                  onChange={(value) =>
                    updateItem<CVEducation>("educations", item.id, {
                      startDate: value,
                    })
                  }
                />

                <Field
                  label={labels.endDate}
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
                placeholder={labels.descriptionPlaceholder}
                onChange={(value) =>
                  updateItem<CVEducation>("educations", item.id, {
                    description: value,
                  })
                }
              />

              <TextArea
                label={labels.activities}
                value={item.activities ?? ""}
                placeholder={labels.activitiesPlaceholder}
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
