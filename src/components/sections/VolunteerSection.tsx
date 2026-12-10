import { HeartHandshake } from "lucide-react";

import { useCV } from "../../context/CVContext";
import { createId } from "../../data/initialCV";
import type { CVVolunteer } from "../../types/cv";

import CVAccordion from "../CVAccordion";
import { useCVEditor } from "../CVEditorLayout";
import MarkdownEditor from "../editor/MarkdownEditor";

import { Field, ItemCard, EmptySection } from "./shared/CVSectionFields";

import useCVSectionActions from "./shared/useCVSectionActions";

interface Props {
  title?: string;
}

export default function VolunteerSection({ title }: Props) {
  const { cv } = useCV();
  const { openSection, toggleSection, openSectionById } = useCVEditor();

  const { addItem, updateItem, removeItem } = useCVSectionActions();

  return (
    <CVAccordion
      title={title || "Hoạt động tình nguyện"}
      description="Kinh nghiệm hoạt động cộng đồng"
      icon={<HeartHandshake size={18} />}
      count={cv.volunteerExperiences.length}
      isOpen={openSection === "volunteerExperiences"}
      onToggle={() => toggleSection("volunteerExperiences")}
      onAdd={() => {
        addItem<CVVolunteer>("volunteerExperiences", {
          id: createId(),
          organization: "",
          position: "",
          startDate: "",
          endDate: "",
          description: "",
        });

        openSectionById("volunteerExperiences");
      }}
    >
      <div className="flex flex-col gap-4">
        {cv.volunteerExperiences.length === 0 ? (
          <EmptySection>Chưa có hoạt động tình nguyện.</EmptySection>
        ) : (
          cv.volunteerExperiences.map((item, index) => (
            <ItemCard
              key={item.id}
              title={`Hoạt động ${index + 1}`}
              onRemove={() => removeItem("volunteerExperiences", item.id)}
            >
              <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
                <Field
                  label="Tổ chức"
                  value={item.organization}
                  onChange={(value) =>
                    updateItem<CVVolunteer>("volunteerExperiences", item.id, {
                      organization: value,
                    })
                  }
                />

                <Field
                  label="Vai trò"
                  value={item.position}
                  onChange={(value) =>
                    updateItem<CVVolunteer>("volunteerExperiences", item.id, {
                      position: value,
                    })
                  }
                />

                <Field
                  label="Ngày bắt đầu"
                  type="month"
                  value={item.startDate}
                  onChange={(value) =>
                    updateItem<CVVolunteer>("volunteerExperiences", item.id, {
                      startDate: value,
                    })
                  }
                />

                <Field
                  label="Ngày kết thúc"
                  type="month"
                  value={item.endDate}
                  onChange={(value) =>
                    updateItem<CVVolunteer>("volunteerExperiences", item.id, {
                      endDate: value,
                    })
                  }
                />
              </div>

              <MarkdownEditor
                value={item.description}
                rows={4}
                placeholder="Mô tả hoạt động và đóng góp..."
                onChange={(value) =>
                  updateItem<CVVolunteer>("volunteerExperiences", item.id, {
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
