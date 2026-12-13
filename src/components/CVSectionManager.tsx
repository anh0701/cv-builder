import { useState } from "react";
import type { DragEvent } from "react";
import { Eye, EyeOff, GripVertical, LayoutList, ArrowDown } from "lucide-react";

import { useCV } from "../context/CVContext";
import { useLanguage } from "../context/LanguageContext";
import type { CVSection } from "../types/cv";

import vi from "../locales/vi";
import en from "../locales/en";

const SECTION_TRANSLATION_KEYS: Record<CVSection["type"], keyof typeof vi> = {
  summary: "summary",
  experience: "experience",
  education: "education",
  skills: "skills",
  projects: "projects",
  languages: "languages",
  certifications: "certifications",
  achievements: "achievements",
  volunteerExperiences: "volunteer",
  publications: "publications",
  references: "references",
  interests: "interests",
};

export default function CVSectionManager() {
  const { cv, updateCV } = useCV();
  const { language } = useLanguage();

  const [draggedSectionId, setDraggedSectionId] = useState<string | null>(null);

  const labels = {
    title: language === "vi" ? "Quản lý mục CV" : "Manage CV sections",
    description:
      language === "vi"
        ? "Sắp xếp, ẩn hoặc hiện các mục trong CV của bạn."
        : "Reorder, hide or show sections in your CV.",
    visible: language === "vi" ? "Mục đang hiển thị" : "Visible sections",
    hidden: language === "vi" ? "Mục đang ẩn" : "Hidden sections",
    emptyVisible:
      language === "vi"
        ? "Chưa có mục nào đang hiển thị."
        : "No visible sections.",
    emptyHidden:
      language === "vi" ? "Không có mục nào đang ẩn." : "No hidden sections.",
    dragHint:
      language === "vi"
        ? "Kéo thả để thay đổi thứ tự các mục."
        : "Drag and drop to reorder sections.",
    show: language === "vi" ? "Hiện mục này" : "Show this section",
    hide: language === "vi" ? "Ẩn mục này" : "Hide this section",
    moveDown: language === "vi" ? "Di chuyển xuống" : "Move down",
  };

  const getSectionLabel = (type: CVSection["type"]) => {
    const key = SECTION_TRANSLATION_KEYS[type];
    return language === "vi" ? vi[key] : en[key];
  };

  // Cập nhật sections thông qua updateCV của CVContext.
  const saveSections = (sections: CVSection[]) => {
    const visibleSections = sections.filter((section) => section.visible);
    const hiddenSections = sections.filter((section) => !section.visible);

    const orderedSections = [...visibleSections, ...hiddenSections].map(
      (section, index) => ({
        ...section,
        order: index,
      }),
    );

    updateCV((current) => ({
      ...current,
      sections: orderedSections,
    }));
  };

  // Ẩn hoặc hiện section.
  const handleToggleVisibility = (sectionId: string) => {
    const updatedSections = [...cv.sections]
      .sort((a, b) => a.order - b.order)
      .map((section) =>
        section.id === sectionId
          ? { ...section, visible: !section.visible }
          : section,
      );

    saveSections(updatedSections);
  };

  // Bắt đầu kéo section.
  const handleDragStart = (
    event: DragEvent<HTMLDivElement>,
    sectionId: string,
  ) => {
    setDraggedSectionId(sectionId);

    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", sectionId);
  };

  // Cho phép thả.
  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  // Thả section vào vị trí mới.
  const handleDrop = (
    event: DragEvent<HTMLDivElement>,
    targetSectionId: string,
  ) => {
    event.preventDefault();

    const sourceId =
      draggedSectionId || event.dataTransfer.getData("text/plain");

    if (!sourceId || sourceId === targetSectionId) {
      setDraggedSectionId(null);
      return;
    }

    const sections = [...cv.sections].sort((a, b) => a.order - b.order);

    const sourceIndex = sections.findIndex(
      (section) => section.id === sourceId,
    );

    const targetIndex = sections.findIndex(
      (section) => section.id === targetSectionId,
    );

    if (sourceIndex === -1 || targetIndex === -1) {
      setDraggedSectionId(null);
      return;
    }

    const [movedSection] = sections.splice(sourceIndex, 1);

    const adjustedTargetIndex = sections.findIndex(
      (section) => section.id === targetSectionId,
    );

    // Section được kéo sang nhóm nào sẽ nhận trạng thái của nhóm đó.
    const targetVisible = sections[adjustedTargetIndex].visible;

    sections.splice(adjustedTargetIndex, 0, {
      ...movedSection,
      visible: targetVisible,
    });

    saveSections(sections);
    setDraggedSectionId(null);
  };

  const handleDragEnd = () => {
    setDraggedSectionId(null);
  };

  // Di chuyển section xuống dưới trong cùng nhóm.
  const handleMoveDown = (sectionId: string) => {
    const sections = [...cv.sections].sort((a, b) => a.order - b.order);

    const currentIndex = sections.findIndex(
      (section) => section.id === sectionId,
    );

    if (currentIndex === -1) return;

    const currentSection = sections[currentIndex];

    const nextIndex = sections.findIndex(
      (section, index) =>
        index > currentIndex && section.visible === currentSection.visible,
    );

    if (nextIndex === -1) return;

    [sections[currentIndex], sections[nextIndex]] = [
      sections[nextIndex],
      sections[currentIndex],
    ];

    saveSections(sections);
  };

  const renderSection = (section: CVSection, index: number) => {
    const translationKey = SECTION_TRANSLATION_KEYS[section.type];

    const defaultVietnameseTitle = vi[translationKey];
    const defaultEnglishTitle = en[translationKey];
    const translatedTitle = getSectionLabel(section.type);

    // Nếu title là mặc định thì hiển thị theo ngôn ngữ hiện tại.
    // Nếu người dùng đã tự đổi title thì giữ nguyên.
    const displayTitle =
      section.title === defaultVietnameseTitle ||
      section.title === defaultEnglishTitle
        ? translatedTitle
        : section.title;

    const sameGroupSections = section.visible
      ? visibleSections
      : hiddenSections;

    return (
      <div
        key={section.id}
        draggable
        onDragStart={(event) => handleDragStart(event, section.id)}
        onDragOver={handleDragOver}
        onDrop={(event) => handleDrop(event, section.id)}
        onDragEnd={handleDragEnd}
        className={`flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 transition ${
          draggedSectionId === section.id
            ? "opacity-40"
            : "hover:border-blue-300"
        }`}
      >
        <div className="cursor-grab text-gray-400 active:cursor-grabbing">
          <GripVertical size={18} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-gray-800">
            {displayTitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleToggleVisibility(section.id)}
          title={section.visible ? labels.hide : labels.show}
          aria-label={section.visible ? labels.hide : labels.show}
          className="rounded-md p-2 text-gray-500 transition hover:bg-gray-100 hover:text-blue-600"
        >
          {section.visible ? <Eye size={18} /> : <EyeOff size={18} />}
        </button>

        {section.visible && (
          <button
            type="button"
            onClick={() => handleMoveDown(section.id)}
            disabled={index === sameGroupSections.length - 1}
            title={labels.moveDown}
            aria-label={labels.moveDown}
            className="rounded-md p-2 text-gray-500 transition hover:bg-gray-100 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowDown size={18} />
          </button>
        )}
      </div>
    );
  };

  const sortedSections = [...cv.sections].sort((a, b) => a.order - b.order);

  const visibleSections = sortedSections.filter((section) => section.visible);

  const hiddenSections = sortedSections.filter((section) => !section.visible);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <div className="mb-1 flex items-center gap-2">
          <LayoutList size={20} className="text-blue-600" />

          <h2 className="text-base font-semibold text-gray-800">
            {labels.title}
          </h2>
        </div>

        <p className="text-sm text-gray-500">{labels.description}</p>

        <p className="mt-1 text-xs text-gray-400">{labels.dragHint}</p>
      </div>

      {/* Visible sections */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-700">
          {labels.visible} ({visibleSections.length})
        </h3>

        {visibleSections.length > 0 ? (
          <div className="space-y-2">
            {visibleSections.map((section, index) =>
              renderSection(section, index),
            )}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed border-gray-300 p-4 text-center text-sm text-gray-400">
            {labels.emptyVisible}
          </p>
        )}
      </div>

      {/* Hidden sections */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-700">
          {labels.hidden} ({hiddenSections.length})
        </h3>

        {hiddenSections.length > 0 ? (
          <div className="space-y-2">
            {hiddenSections.map((section, index) =>
              renderSection(section, index),
            )}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed border-gray-300 p-4 text-center text-sm text-gray-400">
            {labels.emptyHidden}
          </p>
        )}
      </div>
    </div>
  );
}
