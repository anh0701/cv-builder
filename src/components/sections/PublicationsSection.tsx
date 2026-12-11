import { BookOpen } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { useLanguage } from "../../context/LanguageContext";
import { createId } from "../../data/initialCV";
import type { CVPublication } from "../../types/cv";

import CVAccordion from "../CVAccordion";
import { useCVEditor } from "../CVEditorLayout";
import MarkdownEditor from "../editor/MarkdownEditor";

import { Field, ItemCard, EmptySection } from "./shared/CVSectionFields";

import useCVSectionActions from "./shared/useCVSectionActions";

interface Props {
  title?: string;
}

export default function PublicationsSection({ title }: Props) {
  const { cv } = useCV();
  const { t, language } = useLanguage();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  const labels = {
    vi: {
      description: "Bài viết, nghiên cứu và công trình đã công bố",
      empty: "Chưa có ấn phẩm hoặc công bố.",
      item: "Ấn phẩm",
      title: "Tiêu đề",
      publisher: "Nhà xuất bản",
      publishDate: "Ngày xuất bản",
      url: "Đường dẫn",
      descriptionPlaceholder: "Mô tả nội dung công bố...",
    },
    en: {
      description: "Articles, research and published works",
      empty: "No publications added yet.",
      item: "Publication",
      title: "Title",
      publisher: "Publisher",
      publishDate: "Publication Date",
      url: "URL",
      descriptionPlaceholder: "Describe your publication...",
    },
  }[language];

  return (
    <CVAccordion
      title={title || t("publications")}
      description={labels.description}
      icon={<BookOpen size={18} />}
      count={cv.publications.length}
      isOpen={openSection === "publications"}
      onToggle={() => toggleSection("publications")}
      onAdd={() => {
        addItem<CVPublication>("publications", {
          id: createId(),
          title: "",
          publisher: "",
          publishDate: "",
          url: "",
          description: "",
        });

        openSectionById("publications");
      }}
    >
      <div className="flex flex-col gap-4">
        {cv.publications.length === 0 ? (
          <EmptySection>{labels.empty}</EmptySection>
        ) : (
          cv.publications.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`${labels.item} ${index + 1}`}
              onRemove={() => removeItem("publications", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label={labels.title}
                  value={item.title}
                  onChange={(value) =>
                    updateItem<CVPublication>("publications", item.id, {
                      title: value,
                    })
                  }
                />

                <Field
                  label={labels.publisher}
                  value={item.publisher}
                  onChange={(value) =>
                    updateItem<CVPublication>("publications", item.id, {
                      publisher: value,
                    })
                  }
                />

                <Field
                  label={labels.publishDate}
                  type="month"
                  value={item.publishDate}
                  onChange={(value) =>
                    updateItem<CVPublication>("publications", item.id, {
                      publishDate: value,
                    })
                  }
                />

                <Field
                  label={labels.url}
                  value={item.url}
                  onChange={(value) =>
                    updateItem<CVPublication>("publications", item.id, {
                      url: value,
                    })
                  }
                />
              </div>

              <MarkdownEditor
                value={item.description}
                rows={4}
                placeholder={labels.descriptionPlaceholder}
                onChange={(value) =>
                  updateItem<CVPublication>("publications", item.id, {
                    description: value,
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
