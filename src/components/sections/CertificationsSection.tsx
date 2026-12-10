import { Award } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { createId } from "../../data/initialCV";
import type { CVCertification } from "../../types/cv";

import CVAccordion from "../CVAccordion";
import { useCVEditor } from "../CVEditorLayout";

import { Field, ItemCard, EmptySection } from "./shared/CVSectionFields";

import useCVSectionActions from "./shared/useCVSectionActions";

interface Props {
  title?: string;
}

export default function CertificationsSection({ title }: Props) {
  const { cv } = useCV();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  return (
    <CVAccordion
      title={title || "Chứng chỉ"}
      description="Chứng chỉ nghề nghiệp và các khóa học"
      icon={<Award size={18} />}
      count={cv.certifications.length}
      isOpen={openSection === "certifications"}
      onToggle={() => toggleSection("certifications")}
      onAdd={() => {
        addItem<CVCertification>("certifications", {
          id: createId(),
          name: "",
          issuer: "",
          issueDate: "",
          url: "",
          expiryDate: "",
          credentialId: "",
        });

        openSectionById("certifications");
      }}
    >
      <div className="flex flex-col gap-4">
        {cv.certifications.length === 0 ? (
          <EmptySection>
            Chưa có chứng chỉ. Nhấn "Thêm" để bổ sung.
          </EmptySection>
        ) : (
          cv.certifications.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`Chứng chỉ ${index + 1}`}
              onRemove={() => removeItem("certifications", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label="Tên chứng chỉ"
                  value={item.name}
                  placeholder="Tên chứng chỉ"
                  onChange={(value) =>
                    updateItem<CVCertification>("certifications", item.id, {
                      name: value,
                    })
                  }
                />

                <Field
                  label="Đơn vị cấp"
                  value={item.issuer}
                  placeholder="Coursera, Google..."
                  onChange={(value) =>
                    updateItem<CVCertification>("certifications", item.id, {
                      issuer: value,
                    })
                  }
                />

                <Field
                  label="Ngày cấp"
                  type="month"
                  value={item.issueDate}
                  onChange={(value) =>
                    updateItem<CVCertification>("certifications", item.id, {
                      issueDate: value,
                    })
                  }
                />

                <Field
                  label="Ngày hết hạn"
                  type="month"
                  value={item.expiryDate ?? ""}
                  onChange={(value) =>
                    updateItem<CVCertification>("certifications", item.id, {
                      expiryDate: value,
                    })
                  }
                />

                <Field
                  label="Mã chứng chỉ"
                  value={item.credentialId ?? ""}
                  placeholder="Credential ID"
                  onChange={(value) =>
                    updateItem<CVCertification>("certifications", item.id, {
                      credentialId: value,
                    })
                  }
                />

                <Field
                  label="Đường dẫn chứng chỉ"
                  value={item.url}
                  placeholder="https://example.com/certificate"
                  onChange={(value) =>
                    updateItem<CVCertification>("certifications", item.id, {
                      url: value,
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
