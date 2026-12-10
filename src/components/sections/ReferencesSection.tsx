import { Users } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { createId } from "../../data/initialCV";
import type { CVReference } from "../../types/cv";

import CVAccordion from "../CVAccordion";
import { useCVEditor } from "../CVEditorLayout";

import { Field, ItemCard, EmptySection } from "./shared/CVSectionFields";

import useCVSectionActions from "./shared/useCVSectionActions";

interface Props {
  title?: string;
}

export default function ReferencesSection({ title }: Props) {
  const { cv } = useCV();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  return (
    <CVAccordion
      title={title || "Người tham chiếu"}
      description="Thông tin người có thể xác nhận năng lực của bạn"
      icon={<Users size={18} />}
      count={cv.references.length}
      isOpen={openSection === "references"}
      onToggle={() => toggleSection("references")}
      onAdd={() => {
        addItem<CVReference>("references", {
          id: createId(),
          name: "",
          position: "",
          company: "",
          email: "",
          phone: "",
        });

        openSectionById("references");
      }}
    >
      <div className="flex flex-col gap-4">
        {cv.references.length === 0 ? (
          <EmptySection>Chưa có người tham chiếu.</EmptySection>
        ) : (
          cv.references.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`Người tham chiếu ${index + 1}`}
              onRemove={() => removeItem("references", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label="Họ và tên"
                  value={item.name}
                  onChange={(value) =>
                    updateItem<CVReference>("references", item.id, {
                      name: value,
                    })
                  }
                />

                <Field
                  label="Chức vụ"
                  value={item.position}
                  onChange={(value) =>
                    updateItem<CVReference>("references", item.id, {
                      position: value,
                    })
                  }
                />

                <Field
                  label="Công ty"
                  value={item.company}
                  onChange={(value) =>
                    updateItem<CVReference>("references", item.id, {
                      company: value,
                    })
                  }
                />

                <Field
                  label="Email"
                  type="email"
                  value={item.email}
                  onChange={(value) =>
                    updateItem<CVReference>("references", item.id, {
                      email: value,
                    })
                  }
                />

                <Field
                  label="Số điện thoại"
                  value={item.phone}
                  onChange={(value) =>
                    updateItem<CVReference>("references", item.id, {
                      phone: value,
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
