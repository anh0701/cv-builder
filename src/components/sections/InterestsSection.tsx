import { Heart } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { createId } from "../../data/initialCV";
import type { CVInterest } from "../../types/cv";

import CVAccordion from "../CVAccordion";
import { useCVEditor } from "../CVEditorLayout";

import { Field, ItemCard, EmptySection } from "./shared/CVSectionFields";

import useCVSectionActions from "./shared/useCVSectionActions";

interface Props {
  title?: string;
}

export default function InterestsSection({ title }: Props) {
  const { cv } = useCV();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  return (
    <CVAccordion
      title={title || "Sở thích"}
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
  );
}
