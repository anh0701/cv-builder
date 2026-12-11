import { useState } from "react";
import type { DragEvent } from "react";
import { Eye, EyeOff, GripVertical, LayoutList, ArrowDown } from "lucide-react";

import { useCV } from "../context/CVContext";
import { useLanguage } from "../context/LanguageContext";
import type { CVSection, CVSectionType } from "../types/cv";

const SECTION_LABELS = {
  vi: {
    experience: "Kinh nghiệm làm việc",
    education: "Học vấn",
    skills: "Kỹ năng",
    projects: "Dự án",
    languages: "Ngôn ngữ",
    certifications: "Chứng chỉ",
    achievements: "Thành tích và giải thưởng",
    volunteerExperiences: "Hoạt động tình nguyện",
    publications: "Ấn phẩm và công bố",
    references: "Người tham chiếu",
    interests: "Sở thích",
  },
  en: {
    experience: "Work Experience",
    education: "Education",
    skills: "Skills",
    projects: "Projects",
    languages: "Languages",
    certifications: "Certifications",
    achievements: "Achievements and Awards",
    volunteerExperiences: "Volunteer Experience",
    publications: "Publications",
    references: "References",
    interests: "Interests",
  },
};

type DropGroup = "visible" | "hidden";
type DropPosition = "before" | "after";

export default function CVSectionManager() {
  const { cv, updateCV } = useCV();
  const { language } = useLanguage();

  const labels = {
    vi: {
      title: "Bố cục CV",
      description:
        "Quản lý các mục xuất hiện trên CV. Kéo các mục giữa hai khu vực để bật hoặc ẩn, hoặc kéo lên xuống để thay đổi thứ tự.",
      visible: "Đang hiển thị",
      hidden: "Chưa hiển thị",
      items: "mục",
      dropVisible: "Kéo mục vào đây để hiển thị.",
      dropHidden: "Kéo mục vào đây để ẩn.",
      dragTitle: "Giữ và kéo để sắp xếp",
      dragAriaLabel: "Kéo",
      instructionsTitle: "Hướng dẫn kéo thả",
      instruction1: "Giữ biểu tượng kéo để di chuyển mục.",
      instruction2: "Kéo mục giữa hai khu vực để bật hoặc ẩn trên CV.",
      instruction3:
        "Thả vào nửa trên hoặc nửa dưới một mục để chèn trước hoặc sau mục đó.",
      instruction4: "Thứ tự của hai khu vực được lưu độc lập.",
    },
    en: {
      title: "CV Layout",
      description:
        "Manage the sections displayed on your CV. Drag sections between the two areas to show or hide them, or drag up and down to change their order.",
      visible: "Visible",
      hidden: "Hidden",
      items: "items",
      dropVisible: "Drop a section here to show it.",
      dropHidden: "Drop a section here to hide it.",
      dragTitle: "Drag to reorder",
      dragAriaLabel: "Drag",
      instructionsTitle: "Drag and Drop Instructions",
      instruction1: "Hold the drag handle to move a section.",
      instruction2:
        "Move sections between the two areas to show or hide them on your CV.",
      instruction3:
        "Drop on the upper or lower half of a section to insert before or after it.",
      instruction4: "The order of the two areas is saved independently.",
    },
  }[language];

  const sectionLabels = SECTION_LABELS[language];

  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [overGroup, setOverGroup] = useState<DropGroup | null>(null);
  const [overPosition, setOverPosition] = useState<DropPosition>("before");

  // Luôn sắp xếp riêng thứ tự của hai nhóm.
  const sortedSections = [...cv.sections].sort((a, b) => a.order - b.order);

  const visibleSections = sortedSections.filter((section) => section.visible);

  const hiddenSections = sortedSections.filter((section) => !section.visible);

  /**
   * Lưu hai nhóm độc lập.
   *
   * Các section đang hiển thị được xếp trước,
   * các section đang ẩn được xếp sau.
   *
   * Khi lọc visible/hidden và sort theo order,
   * thứ tự bên trong từng nhóm luôn được giữ nguyên.
   */
  const saveSections = (visible: CVSection[], hidden: CVSection[]) => {
    const reorderedSections = [...visible, ...hidden];

    updateCV((current) => ({
      ...current,
      sections: reorderedSections.map((section, index) => ({
        ...section,
        order: index,
      })),
    }));
  };

  const updateTitle = (id: string, title: string) => {
    updateCV((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === id ? { ...section, title } : section,
      ),
    }));
  };

  const startDrag = (
    event: DragEvent<HTMLButtonElement>,
    section: CVSection,
  ) => {
    setDraggingId(section.id);

    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", section.id);
  };

  const endDrag = () => {
    setDraggingId(null);
    setOverId(null);
    setOverGroup(null);
    setOverPosition("before");
  };

  /**
   * Xác định thả vào nửa trên hay nửa dưới của section.
   * Nửa trên: chèn trước.
   * Nửa dưới: chèn sau.
   */
  const handleDragOver = (
    event: DragEvent<HTMLDivElement>,
    group: DropGroup,
    targetId?: string,
  ) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";

    setOverGroup(group);
    setOverId(targetId ?? null);

    if (targetId) {
      const rect = event.currentTarget.getBoundingClientRect();
      const middle = rect.top + rect.height / 2;

      setOverPosition(event.clientY >= middle ? "after" : "before");
    } else {
      setOverPosition("before");
    }
  };

  /**
   * Xử lý kéo thả.
   *
   * Quan trọng:
   * - Chỉ thao tác trên danh sách của nhóm đích.
   * - Không chèn vào danh sách chung như logic cũ.
   * - Nhóm còn lại giữ nguyên thứ tự.
   */
  const handleDrop = (
    event: DragEvent<HTMLDivElement>,
    targetGroup: DropGroup,
    targetId?: string,
  ) => {
    event.preventDefault();
    event.stopPropagation();

    const sourceId = draggingId || event.dataTransfer.getData("text/plain");

    if (!sourceId) {
      endDrag();
      return;
    }

    if (sourceId === targetId) {
      endDrag();
      return;
    }

    const source = sortedSections.find((section) => section.id === sourceId);

    if (!source) {
      endDrag();
      return;
    }

    const targetVisible = targetGroup === "visible";

    // Tạo lại hai danh sách độc lập, loại bỏ section đang kéo.
    const nextVisible = visibleSections.filter(
      (section) => section.id !== sourceId,
    );

    const nextHidden = hiddenSections.filter(
      (section) => section.id !== sourceId,
    );

    // Chọn danh sách đích.
    const targetSections = targetGroup === "visible" ? nextVisible : nextHidden;

    // Cập nhật trạng thái hiển thị của section được kéo.
    const movedSection: CVSection = {
      ...source,
      visible: targetVisible,
    };

    let insertIndex = targetSections.length;

    if (targetId) {
      const targetIndex = targetSections.findIndex(
        (section) => section.id === targetId,
      );

      if (targetIndex !== -1) {
        insertIndex = targetIndex + (overPosition === "after" ? 1 : 0);
      }
    }

    // Chèn section vào đúng vị trí trong nhóm đích.
    targetSections.splice(insertIndex, 0, movedSection);

    saveSections(nextVisible, nextHidden);
    endDrag();
  };

  const renderSection = (section: CVSection, group: DropGroup) => {
    const isDragging = draggingId === section.id;

    const isOver = overId === section.id && overGroup === group;

    const showBefore = isOver && overPosition === "before";
    const showAfter = isOver && overPosition === "after";

    // Nếu tiêu đề đang là tên mặc định tiếng Việt,
    // hiển thị tên tương ứng theo ngôn ngữ hiện tại.
    const defaultVietnameseTitle = SECTION_LABELS.vi[section.type];
    const displayTitle =
      section.title === defaultVietnameseTitle
        ? sectionLabels[section.type]
        : section.title;

    return (
      <div
        key={section.id}
        onDragOver={(event) => handleDragOver(event, group, section.id)}
        onDrop={(event) => handleDrop(event, group, section.id)}
        className={`
          relative w-full min-w-0 rounded-xl border bg-white
          transition-all duration-150
          ${
            isDragging
              ? "scale-[0.99] opacity-40"
              : isOver
                ? "border-blue-300 shadow-sm"
                : "border-slate-200 hover:border-slate-300"
          }
        `}
      >
        {showBefore && (
          <div className="absolute -top-[3px] left-3 right-3 z-10 h-1 rounded-full bg-blue-500" />
        )}

        {showAfter && (
          <div className="absolute -bottom-[3px] left-3 right-3 z-10 h-1 rounded-full bg-blue-500" />
        )}

        <div className="flex w-full min-w-0 items-center gap-2 p-3 sm:gap-3">
          {/* Drag handle */}
          <button
            type="button"
            draggable
            onDragStart={(event) => startDrag(event, section)}
            onDragEnd={endDrag}
            title={labels.dragTitle}
            aria-label={`${labels.dragAriaLabel} ${displayTitle}`}
            className="
              flex size-9 shrink-0 cursor-grab items-center
              justify-center rounded-lg text-slate-400
              hover:bg-slate-100 hover:text-slate-700
              active:cursor-grabbing
            "
          >
            <GripVertical size={19} />
          </button>

          {/* Section title */}
          <div className="min-w-0 flex-1">
            <input
              type="text"
              value={displayTitle}
              onChange={(event) => updateTitle(section.id, event.target.value)}
              placeholder={sectionLabels[section.type]}
              className="
                block w-full min-w-0 border-0 bg-transparent
                px-1 py-1 text-sm font-semibold text-slate-700
                outline-none placeholder:text-slate-400
                focus:ring-0
              "
            />

            <p className="break-words px-1 text-xs leading-relaxed text-slate-400">
              {sectionLabels[section.type]}
            </p>
          </div>

          {/* Visibility indicator */}
          <span
            className={`
              flex size-9 shrink-0 items-center justify-center
              rounded-lg
              ${
                group === "visible"
                  ? "bg-blue-50 text-blue-600"
                  : "bg-slate-100 text-slate-400"
              }
            `}
          >
            {group === "visible" ? <Eye size={17} /> : <EyeOff size={17} />}
          </span>
        </div>
      </div>
    );
  };

  const renderGroup = (group: DropGroup, sections: CVSection[]) => {
    const isVisibleGroup = group === "visible";

    return (
      <section className="flex w-full min-w-0 flex-col gap-3">
        {/* Group heading */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            {isVisibleGroup ? (
              <Eye size={17} className="shrink-0 text-blue-600" />
            ) : (
              <EyeOff size={17} className="shrink-0 text-slate-400" />
            )}

            <h4 className="text-sm font-bold text-slate-700">
              {isVisibleGroup ? labels.visible : labels.hidden}
            </h4>
          </div>

          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">
            {sections.length} {labels.items}
          </span>
        </div>

        {/* Drop zone */}
        <div
          onDragOver={(event) => handleDragOver(event, group)}
          onDrop={(event) => handleDrop(event, group)}
          className={`
            flex min-h-[100px] w-full min-w-0 flex-col gap-2
            rounded-xl border-2 border-dashed p-2 sm:p-3
            transition-colors
            ${
              overGroup === group && !overId
                ? "border-blue-400 bg-blue-50"
                : "border-slate-200 bg-slate-50/70"
            }
          `}
        >
          {sections.length > 0 ? (
            sections.map((section) => renderSection(section, group))
          ) : (
            <div className="flex min-h-[100px] flex-col items-center justify-center gap-2 px-4 py-5 text-center">
              <ArrowDown size={20} className="text-slate-300" />

              <p className="text-xs leading-relaxed text-slate-400">
                {isVisibleGroup ? labels.dropVisible : labels.dropHidden}
              </p>
            </div>
          )}
        </div>
      </section>
    );
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-5">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
          <LayoutList size={19} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold text-slate-800">{labels.title}</h3>

          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            {labels.description}
          </p>
        </div>
      </div>

      {/* Hai khu vực xếp dọc, sử dụng toàn bộ chiều rộng */}
      <div className="flex w-full min-w-0 flex-col gap-6">
        {renderGroup("hidden", hiddenSections)}
        {renderGroup("visible", visibleSections)}
      </div>

      {/* Instructions */}
      <div className="rounded-xl border border-blue-100 bg-blue-50/70 px-3 py-3 sm:px-4">
        <p className="text-xs font-semibold text-blue-800">
          {labels.instructionsTitle}
        </p>

        <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-blue-700">
          <li>
            <GripVertical size={13} className="mr-1 inline" />
            {labels.instruction1}
          </li>
          <li>{labels.instruction2}</li>
          <li>{labels.instruction3}</li>
          <li>{labels.instruction4}</li>
        </ul>
      </div>
    </div>
  );
}
