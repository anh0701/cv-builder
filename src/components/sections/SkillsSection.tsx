import { Code2 } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { useLanguage } from "../../context/LanguageContext";
import { createId } from "../../data/initialCV";
import type { CVSkill } from "../../types/cv";

import CVAccordion from "../CVAccordion";
import { useCVEditor } from "../CVEditorLayout";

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

export default function SkillsSection({ title }: Props) {
  const { cv } = useCV();
  const { language, t } = useLanguage();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  const labels = {
    vi: {
      description: "Các kỹ năng chuyên môn và kỹ năng mềm",
      empty: 'Chưa có kỹ năng. Nhấn "Thêm" để bổ sung.',
      item: "Nhóm kỹ năng",
      category: "Tên nhóm kỹ năng",
      categoryPlaceholder: "Frontend, Backend, Công cụ...",
      items: "Danh sách kỹ năng",
      itemsPlaceholder: "React, TypeScript, JavaScript...",
      level: "Trình độ (không bắt buộc)",
      levelPlaceholder: "Thành thạo, Nâng cao...",
    },
    en: {
      description: "Technical skills and soft skills",
      empty: 'No skills added yet. Click "Add" to include one.',
      item: "Skill Group",
      category: "Skill Group Name",
      categoryPlaceholder: "Frontend, Backend, Tools...",
      items: "Skills List",
      itemsPlaceholder: "React, TypeScript, JavaScript...",
      level: "Proficiency Level (optional)",
      levelPlaceholder: "Proficient, Advanced...",
    },
  }[language];

  return (
    <CVAccordion
      title={title || t("skills")}
      description={labels.description}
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
          <EmptySection>{labels.empty}</EmptySection>
        ) : (
          cv.skills.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`${labels.item} ${index + 1}`}
              onRemove={() => removeItem("skills", item.id)}
            >
              <div className="flex flex-col gap-4">
                <Field
                  label={labels.category}
                  value={item.category}
                  placeholder={labels.categoryPlaceholder}
                  onChange={(value) =>
                    updateItem<CVSkill>("skills", item.id, {
                      category: value,
                    })
                  }
                />

                <TextArea
                  label={labels.items}
                  value={item.items}
                  placeholder={labels.itemsPlaceholder}
                  onChange={(value) =>
                    updateItem<CVSkill>("skills", item.id, {
                      items: value,
                    })
                  }
                />

                <Field
                  label={labels.level}
                  value={item.level ?? ""}
                  placeholder={labels.levelPlaceholder}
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
  );
}
