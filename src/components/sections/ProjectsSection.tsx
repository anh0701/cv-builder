import { FolderKanban } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { useLanguage } from "../../context/LanguageContext";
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
  const { t, language } = useLanguage();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  const labels = {
    vi: {
      description: "Các dự án cá nhân hoặc dự án đã tham gia",
      empty: 'Chưa có dự án. Nhấn "Thêm" để bổ sung.',
      item: "Dự án",
      name: "Tên dự án",
      namePlaceholder: "Tên dự án",
      role: "Vai trò",
      rolePlaceholder: "Frontend Developer",
      url: "Đường dẫn dự án",
      urlPlaceholder: "https://example.com",
      teamSize: "Số thành viên",
      teamSizePlaceholder: "5",
      startDate: "Ngày bắt đầu",
      endDate: "Ngày kết thúc",
      technologies: "Công nghệ sử dụng (mỗi dòng một công nghệ)",
      technologiesPlaceholder: "React\nTypeScript\nTailwind CSS",
      descriptionPlaceholder: "Mô tả dự án, trách nhiệm và kết quả...",
    },
    en: {
      description: "Personal projects or projects you have participated in",
      empty: 'No projects added yet. Click "Add" to include one.',
      item: "Project",
      name: "Project Name",
      namePlaceholder: "Project name",
      role: "Role",
      rolePlaceholder: "Frontend Developer",
      url: "Project URL",
      urlPlaceholder: "https://example.com",
      teamSize: "Team Size",
      teamSizePlaceholder: "5",
      startDate: "Start Date",
      endDate: "End Date",
      technologies: "Technologies Used (one per line)",
      technologiesPlaceholder: "React\nTypeScript\nTailwind CSS",
      descriptionPlaceholder:
        "Describe the project, your responsibilities and results...",
    },
  }[language];

  return (
    <CVAccordion
      title={title || t("projects")}
      description={labels.description}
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
          <EmptySection>{labels.empty}</EmptySection>
        ) : (
          cv.projects.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`${labels.item} ${index + 1}`}
              onRemove={() => removeItem("projects", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label={labels.name}
                  value={item.name}
                  placeholder={labels.namePlaceholder}
                  onChange={(value) =>
                    updateItem<CVProject>("projects", item.id, {
                      name: value,
                    })
                  }
                />

                <Field
                  label={labels.role}
                  value={item.role}
                  placeholder={labels.rolePlaceholder}
                  onChange={(value) =>
                    updateItem<CVProject>("projects", item.id, {
                      role: value,
                    })
                  }
                />

                <Field
                  label={labels.url}
                  value={item.url}
                  placeholder={labels.urlPlaceholder}
                  onChange={(value) =>
                    updateItem<CVProject>("projects", item.id, {
                      url: value,
                    })
                  }
                />

                <Field
                  label={labels.teamSize}
                  type="number"
                  value={item.teamSize?.toString() ?? ""}
                  placeholder={labels.teamSizePlaceholder}
                  onChange={(value) =>
                    updateItem<CVProject>("projects", item.id, {
                      teamSize: value === "" ? undefined : Number(value),
                    })
                  }
                />

                <Field
                  label={labels.startDate}
                  type="month"
                  value={item.startDate}
                  onChange={(value) =>
                    updateItem<CVProject>("projects", item.id, {
                      startDate: value,
                    })
                  }
                />

                <Field
                  label={labels.endDate}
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
                label={labels.technologies}
                value={(item.technologies ?? []).join("\n")}
                placeholder={labels.technologiesPlaceholder}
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
                placeholder={labels.descriptionPlaceholder}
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
