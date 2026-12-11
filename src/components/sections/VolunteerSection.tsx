import { HeartHandshake } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { useLanguage } from "../../context/LanguageContext";
import { createId } from "../../data/initialCV";
import type { CVVolunteer } from "../../types/cv";

import CVAccordion from "../CVAccordion";
import { useCVEditor } from "../CVEditorLayout";
import MarkdownEditor from "../editor/MarkdownEditor";

import { Field, ItemCard, EmptySection } from "./shared/CVSectionFields";

import useCVSectionActions from "./shared/useCVSectionActions";

interface Props {
  title?: string;
}

export default function VolunteerSection({ title }: Props) {
  const { cv } = useCV();
  const { language, t } = useLanguage();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  const labels = {
    vi: {
      description: "Kinh nghiệm hoạt động cộng đồng",
      empty: "Chưa có hoạt động tình nguyện.",
      item: "Hoạt động",
      organization: "Tổ chức",
      position: "Vai trò",
      startDate: "Ngày bắt đầu",
      endDate: "Ngày kết thúc",
      descriptionPlaceholder: "Mô tả hoạt động và đóng góp...",
    },
    en: {
      description: "Community involvement and volunteer experience",
      empty: "No volunteer activities added yet.",
      item: "Activity",
      organization: "Organization",
      position: "Role",
      startDate: "Start Date",
      endDate: "End Date",
      descriptionPlaceholder: "Describe your activities and contributions...",
    },
  }[language];

  return (
    <CVAccordion
      title={title || t("volunteer")}
      description={labels.description}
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
          <EmptySection>{labels.empty}</EmptySection>
        ) : (
          cv.volunteerExperiences.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`${labels.item} ${index + 1}`}
              onRemove={() => removeItem("volunteerExperiences", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label={labels.organization}
                  value={item.organization}
                  onChange={(value) =>
                    updateItem<CVVolunteer>("volunteerExperiences", item.id, {
                      organization: value,
                    })
                  }
                />

                <Field
                  label={labels.position}
                  value={item.position}
                  onChange={(value) =>
                    updateItem<CVVolunteer>("volunteerExperiences", item.id, {
                      position: value,
                    })
                  }
                />

                <Field
                  label={labels.startDate}
                  type="month"
                  value={item.startDate}
                  onChange={(value) =>
                    updateItem<CVVolunteer>("volunteerExperiences", item.id, {
                      startDate: value,
                    })
                  }
                />

                <Field
                  label={labels.endDate}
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
                placeholder={labels.descriptionPlaceholder}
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
  );
}
