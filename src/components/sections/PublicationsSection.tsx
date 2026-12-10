import { BookOpen } from "lucide-react";

import { useCV } from "../../context/CVContext";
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
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  return (
    <CVAccordion
      title={title || "Ấn phẩm và công bố"}
      description="Bài viết, nghiên cứu và công trình đã công bố"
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
          <EmptySection>Chưa có ấn phẩm hoặc công bố.</EmptySection>
        ) : (
          cv.publications.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`Ấn phẩm ${index + 1}`}
              onRemove={() => removeItem("publications", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label="Tiêu đề"
                  value={item.title}
                  onChange={(value) =>
                    updateItem<CVPublication>("publications", item.id, {
                      title: value,
                    })
                  }
                />

                <Field
                  label="Nhà xuất bản"
                  value={item.publisher}
                  onChange={(value) =>
                    updateItem<CVPublication>("publications", item.id, {
                      publisher: value,
                    })
                  }
                />

                <Field
                  label="Ngày xuất bản"
                  type="month"
                  value={item.publishDate}
                  onChange={(value) =>
                    updateItem<CVPublication>("publications", item.id, {
                      publishDate: value,
                    })
                  }
                />

                <Field
                  label="Đường dẫn"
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
                placeholder="Mô tả nội dung công bố..."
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
