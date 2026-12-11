import { Award } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { useLanguage } from "../../context/LanguageContext";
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
  const { t, language } = useLanguage();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  const labels = {
    vi: {
      description: "Chứng chỉ nghề nghiệp và các khóa học",
      empty: 'Chưa có chứng chỉ. Nhấn "Thêm" để bổ sung.',
      item: "Chứng chỉ",
      name: "Tên chứng chỉ",
      issuer: "Đơn vị cấp",
      issuerPlaceholder: "Coursera, Google...",
      issueDate: "Ngày cấp",
      expiryDate: "Ngày hết hạn",
      credentialId: "Mã chứng chỉ",
      url: "Đường dẫn chứng chỉ",
    },
    en: {
      description: "Professional certifications and courses",
      empty: 'No certifications yet. Click "Add" to include one.',
      item: "Certification",
      name: "Certification Name",
      issuer: "Issuing Organization",
      issuerPlaceholder: "Coursera, Google...",
      issueDate: "Issue Date",
      expiryDate: "Expiration Date",
      credentialId: "Credential ID",
      url: "Certificate URL",
    },
  }[language];

  return (
    <CVAccordion
      title={title || t("certifications")}
      description={labels.description}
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
          <EmptySection>{labels.empty}</EmptySection>
        ) : (
          cv.certifications.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`${labels.item} ${index + 1}`}
              onRemove={() => removeItem("certifications", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label={labels.name}
                  value={item.name}
                  placeholder={labels.name}
                  onChange={(value) =>
                    updateItem<CVCertification>("certifications", item.id, {
                      name: value,
                    })
                  }
                />

                <Field
                  label={labels.issuer}
                  value={item.issuer}
                  placeholder={labels.issuerPlaceholder}
                  onChange={(value) =>
                    updateItem<CVCertification>("certifications", item.id, {
                      issuer: value,
                    })
                  }
                />

                <Field
                  label={labels.issueDate}
                  type="month"
                  value={item.issueDate}
                  onChange={(value) =>
                    updateItem<CVCertification>("certifications", item.id, {
                      issueDate: value,
                    })
                  }
                />

                <Field
                  label={labels.expiryDate}
                  type="month"
                  value={item.expiryDate ?? ""}
                  onChange={(value) =>
                    updateItem<CVCertification>("certifications", item.id, {
                      expiryDate: value,
                    })
                  }
                />

                <Field
                  label={labels.credentialId}
                  value={item.credentialId ?? ""}
                  placeholder="Credential ID"
                  onChange={(value) =>
                    updateItem<CVCertification>("certifications", item.id, {
                      credentialId: value,
                    })
                  }
                />

                <Field
                  label={labels.url}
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
