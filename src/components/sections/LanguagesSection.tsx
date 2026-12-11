import { Languages } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { useLanguage } from "../../context/LanguageContext";
import { createId } from "../../data/initialCV";
import type { CVLanguage } from "../../types/cv";

import CVAccordion from "../CVAccordion";
import { useCVEditor } from "../CVEditorLayout";

import { Field, ItemCard, EmptySection } from "./shared/CVSectionFields";

import useCVSectionActions from "./shared/useCVSectionActions";

interface Props {
  title?: string;
}

export default function LanguagesSection({ title }: Props) {
  const { cv } = useCV();
  const { t, language } = useLanguage();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  const labels = {
    vi: {
      description: "Các ngôn ngữ bạn có thể sử dụng",
      empty: 'Chưa có ngôn ngữ. Nhấn "Thêm" để bổ sung.',
      item: "Ngôn ngữ",
      name: "Ngôn ngữ",
      namePlaceholder: "Tiếng Anh",
      level: "Trình độ",
      levelPlaceholder: "IELTS 7.0, Giao tiếp tốt...",
    },
    en: {
      description: "Languages you can communicate in",
      empty: 'No languages added yet. Click "Add" to include one.',
      item: "Language",
      name: "Language",
      namePlaceholder: "English",
      level: "Proficiency Level",
      levelPlaceholder: "IELTS 7.0, Fluent...",
    },
  }[language];

  return (
    <CVAccordion
      title={title || t("languages")}
      description={labels.description}
      icon={<Languages size={18} />}
      count={cv.languages.length}
      isOpen={openSection === "languages"}
      onToggle={() => toggleSection("languages")}
      onAdd={() => {
        addItem<CVLanguage>("languages", {
          id: createId(),
          name: "",
          level: "",
        });

        openSectionById("languages");
      }}
    >
      <div className="flex flex-col gap-4">
        {cv.languages.length === 0 ? (
          <EmptySection>{labels.empty}</EmptySection>
        ) : (
          cv.languages.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`${labels.item} ${index + 1}`}
              onRemove={() => removeItem("languages", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label={labels.name}
                  value={item.name}
                  placeholder={labels.namePlaceholder}
                  onChange={(value) =>
                    updateItem<CVLanguage>("languages", item.id, {
                      name: value,
                    })
                  }
                />

                <Field
                  label={labels.level}
                  value={item.level}
                  placeholder={labels.levelPlaceholder}
                  onChange={(value) =>
                    updateItem<CVLanguage>("languages", item.id, {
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
