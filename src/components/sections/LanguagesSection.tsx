import { Languages } from "lucide-react";

import { useCV } from "../../context/CVContext";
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
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  return (
    <CVAccordion
      title={title || "Ngôn ngữ"}
      description="Các ngôn ngữ bạn có thể sử dụng"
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
          <EmptySection>Chưa có ngôn ngữ. Nhấn "Thêm" để bổ sung.</EmptySection>
        ) : (
          cv.languages.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`Ngôn ngữ ${index + 1}`}
              onRemove={() => removeItem("languages", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label="Ngôn ngữ"
                  value={item.name}
                  placeholder="Tiếng Anh"
                  onChange={(value) =>
                    updateItem<CVLanguage>("languages", item.id, {
                      name: value,
                    })
                  }
                />

                <Field
                  label="Trình độ"
                  value={item.level}
                  placeholder="IELTS 7.0, Giao tiếp tốt..."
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
