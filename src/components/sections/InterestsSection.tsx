import { Heart } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { useLanguage } from "../../context/LanguageContext";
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
  const { t, language } = useLanguage();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  const labels = {
    vi: {
      description: "Sở thích và mối quan tâm cá nhân",
      empty: "Chưa có sở thích.",
      item: "Sở thích",
      name: "Tên sở thích",
      placeholder: "Đọc sách, thể thao...",
    },
    en: {
      description: "Personal hobbies and interests",
      empty: "No interests added yet.",
      item: "Interest",
      name: "Interest Name",
      placeholder: "Reading, sports...",
    },
  }[language];

  return (
    <CVAccordion
      title={title || t("interests")}
      description={labels.description}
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
          <EmptySection>{labels.empty}</EmptySection>
        ) : (
          cv.interests.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`${labels.item} ${index + 1}`}
              onRemove={() => removeItem("interests", item.id)}
            >
              <Field
                label={labels.name}
                value={item.name}
                placeholder={labels.placeholder}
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
