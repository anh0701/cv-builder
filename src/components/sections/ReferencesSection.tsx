import { Users } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { useLanguage } from "../../context/LanguageContext";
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
  const { language, t } = useLanguage();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  const labels = {
    vi: {
      description: "Thông tin người có thể xác nhận năng lực của bạn",
      empty: "Chưa có người tham chiếu.",
      item: "Người tham chiếu",
      name: "Họ và tên",
      position: "Chức vụ",
      company: "Công ty",
      email: "Email",
      phone: "Số điện thoại",
    },
    en: {
      description:
        "Contact information of people who can verify your qualifications",
      empty: "No references added yet.",
      item: "Reference",
      name: "Full Name",
      position: "Position",
      company: "Company",
      email: "Email",
      phone: "Phone Number",
    },
  }[language];

  return (
    <CVAccordion
      title={title || t("references")}
      description={labels.description}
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
          <EmptySection>{labels.empty}</EmptySection>
        ) : (
          cv.references.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`${labels.item} ${index + 1}`}
              onRemove={() => removeItem("references", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label={labels.name}
                  value={item.name}
                  onChange={(value) =>
                    updateItem<CVReference>("references", item.id, {
                      name: value,
                    })
                  }
                />

                <Field
                  label={labels.position}
                  value={item.position}
                  onChange={(value) =>
                    updateItem<CVReference>("references", item.id, {
                      position: value,
                    })
                  }
                />

                <Field
                  label={labels.company}
                  value={item.company}
                  onChange={(value) =>
                    updateItem<CVReference>("references", item.id, {
                      company: value,
                    })
                  }
                />

                <Field
                  label={labels.email}
                  type="email"
                  value={item.email}
                  onChange={(value) =>
                    updateItem<CVReference>("references", item.id, {
                      email: value,
                    })
                  }
                />

                <Field
                  label={labels.phone}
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
