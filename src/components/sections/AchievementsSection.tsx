import { Trophy } from "lucide-react";

import { useCV } from "../../context/CVContext";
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
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  return (
    <CVAccordion
      title={title || "Thành tích và giải thưởng"}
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
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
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
  );
}
