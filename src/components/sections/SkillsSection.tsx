import { Code2 } from "lucide-react";

import { useCV } from "../../context/CVContext";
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
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  return (
    <CVAccordion
      title={title || "Kỹ năng"}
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
          <EmptySection>Chưa có kỹ năng. Nhấn "Thêm" để bổ sung.</EmptySection>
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
  );
}
