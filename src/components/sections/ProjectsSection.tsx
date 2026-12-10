import { FolderKanban } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { createId } from "../../data/initialCV";
import type { CVProject } from "../../types/cv";

import CVAccordion from "../CVAccordion";
import { useCVEditor } from "../CVEditorLayout";
import MarkdownEditor from "../editor/MarkdownEditor";

import {
  Field,
  TextArea,
  ItemCard,
  EmptySection,
} from "./shared/CVSectionFields";

import useCVSectionActions from "./shared/useCVSectionActions";

interface Props {
  title?: string;
}

export default function ProjectsSection({ title }: Props) {
  const { cv } = useCV();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  return (
    <CVAccordion
      title={title || "Dự án"}
      description="Các dự án cá nhân hoặc dự án đã tham gia"
      icon={<FolderKanban size={18} />}
      count={cv.projects.length}
      isOpen={openSection === "projects"}
      onToggle={() => toggleSection("projects")}
      onAdd={() => {
        addItem<CVProject>("projects", {
          id: createId(),
          name: "",
          role: "",
          url: "",
          startDate: "",
          endDate: "",
          description: "",
          technologies: [],
          teamSize: undefined,
        });

        openSectionById("projects");
      }}
    >
      <div className="flex flex-col gap-4">
        {cv.projects.length === 0 ? (
          <EmptySection>Chưa có dự án. Nhấn "Thêm" để bổ sung.</EmptySection>
        ) : (
          cv.projects.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`Dự án ${index + 1}`}
              onRemove={() => removeItem("projects", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label="Tên dự án"
                  value={item.name}
                  placeholder="Tên dự án"
                  onChange={(value) =>
                    updateItem<CVProject>("projects", item.id, {
                      name: value,
                    })
                  }
                />

                <Field
                  label="Vai trò"
                  value={item.role}
                  placeholder="Frontend Developer"
                  onChange={(value) =>
                    updateItem<CVProject>("projects", item.id, {
                      role: value,
                    })
                  }
                />

                <Field
                  label="Đường dẫn dự án"
                  value={item.url}
                  placeholder="https://example.com"
                  onChange={(value) =>
                    updateItem<CVProject>("projects", item.id, {
                      url: value,
                    })
                  }
                />

                <Field
                  label="Số thành viên"
                  type="number"
                  value={item.teamSize?.toString() ?? ""}
                  placeholder="5"
                  onChange={(value) =>
                    updateItem<CVProject>("projects", item.id, {
                      teamSize: value === "" ? undefined : Number(value),
                    })
                  }
                />

                <Field
                  label="Ngày bắt đầu"
                  type="month"
                  value={item.startDate}
                  onChange={(value) =>
                    updateItem<CVProject>("projects", item.id, {
                      startDate: value,
                    })
                  }
                />

                <Field
                  label="Ngày kết thúc"
                  type="month"
                  value={item.endDate}
                  onChange={(value) =>
                    updateItem<CVProject>("projects", item.id, {
                      endDate: value,
                    })
                  }
                />
              </div>

              <TextArea
                label="Công nghệ sử dụng (mỗi dòng một công nghệ)"
                value={(item.technologies ?? []).join("\n")}
                placeholder="React\nTypeScript\nTailwind CSS"
                onChange={(value) =>
                  updateItem<CVProject>("projects", item.id, {
                    technologies: value
                      .split("\n")
                      .map((line) => line.trim())
                      .filter(Boolean),
                  })
                }
              />

              <MarkdownEditor
                value={item.description}
                rows={6}
                placeholder="Mô tả dự án, trách nhiệm và kết quả..."
                onChange={(value) =>
                  updateItem<CVProject>("projects", item.id, {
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
