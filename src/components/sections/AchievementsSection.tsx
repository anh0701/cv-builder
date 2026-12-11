import { Trophy } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { useLanguage } from "../../context/LanguageContext";
import { createId } from "../../data/initialCV";
import type { CVAchievement } from "../../types/cv";

import CVAccordion from "../CVAccordion";
import { useCVEditor } from "../CVEditorLayout";
import MarkdownEditor from "../editor/MarkdownEditor";

import { Field, ItemCard, EmptySection } from "./shared/CVSectionFields";

import useCVSectionActions from "./shared/useCVSectionActions";

interface Props {
  title?: string;
}

export default function AchievementsSection({ title }: Props) {
  const { cv } = useCV();
  const { t, language } = useLanguage();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  const labels = {
    vi: {
      title: "Thành tích và giải thưởng",
      description: "Các giải thưởng và thành tích nổi bật",
      empty: "Chưa có thành tích.",
      item: "Thành tích",
      achievementName: "Tên thành tích",
      issuer: "Đơn vị trao tặng",
      date: "Thời gian",
      placeholder: "Mô tả thành tích...",
    },
    en: {
      title: "Achievements and Awards",
      description: "Notable awards and achievements",
      empty: "No achievements added yet.",
      item: "Achievement",
      achievementName: "Achievement Name",
      issuer: "Issuing Organization",
      date: "Date",
      placeholder: "Describe your achievement...",
    },
  }[language];

  return (
    <CVAccordion
      title={title || t("achievements")}
      description={labels.description}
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
          <EmptySection>{labels.empty}</EmptySection>
        ) : (
          cv.achievements.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`${labels.item} ${index + 1}`}
              onRemove={() => removeItem("achievements", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label={labels.achievementName}
                  value={item.title}
                  onChange={(value) =>
                    updateItem<CVAchievement>("achievements", item.id, {
                      title: value,
                    })
                  }
                />

                <Field
                  label={labels.issuer}
                  value={item.issuer}
                  onChange={(value) =>
                    updateItem<CVAchievement>("achievements", item.id, {
                      issuer: value,
                    })
                  }
                />

                <Field
                  label={labels.date}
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
                placeholder={labels.placeholder}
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
  );
}
