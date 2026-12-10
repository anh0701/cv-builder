import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  GripVertical,
  LayoutList,
} from "lucide-react";

import { useCV } from "../context/CVContext";
import type { CVSection, CVSectionType } from "../types/cv";

const SECTION_LABELS: Record<CVSectionType, string> = {
  experience: "Kinh nghiệm làm việc",
  education: "Học vấn",
  skills: "Kỹ năng",
  projects: "Dự án",
  languages: "Ngoại ngữ",
  certifications: "Chứng chỉ",
  achievements: "Thành tựu",
  volunteerExperiences: "Hoạt động tình nguyện",
  publications: "Ấn phẩm",
  references: "Người tham chiếu",
  interests: "Sở thích",
};

export default function CVSectionManager() {
  const { cv, updateCV } = useCV();

  const sections = [...cv.sections].sort((a, b) => a.order - b.order);

  const updateSection = (sectionId: string, changes: Partial<CVSection>) => {
    updateCV((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === sectionId ? { ...section, ...changes } : section,
      ),
    }));
  };

  const moveSection = (sectionId: string, direction: "up" | "down") => {
    const currentIndex = sections.findIndex(
      (section) => section.id === sectionId,
    );

    const targetIndex =
      direction === "up" ? currentIndex - 1 : currentIndex + 1;

    if (currentIndex < 0 || targetIndex < 0 || targetIndex >= sections.length) {
      return;
    }

    const reordered = [...sections];

    [reordered[currentIndex], reordered[targetIndex]] = [
      reordered[targetIndex],
      reordered[currentIndex],
    ];

    updateCV((current) => ({
      ...current,
      sections: current.sections.map((section) => {
        const newIndex = reordered.findIndex((item) => item.id === section.id);

        return {
          ...section,
          order: newIndex,
        };
      }),
    }));
  };

  const visibleCount = sections.filter((section) => section.visible).length;

  return (
    <div className="flex flex-col gap-5">
      {/* HEADING */}
      <div>
        <div className="flex items-center gap-2">
          <div className="grid size-9 place-items-center rounded-lg bg-blue-50 text-blue-600">
            <LayoutList size={18} />
          </div>

          <div>
            <h2 className="text-sm font-bold text-slate-800">Quản lý bố cục</h2>
            <p className="text-xs text-slate-500">
              Sắp xếp và tùy chỉnh các mục trong CV
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2.5">
          <span className="text-xs text-slate-600">Mục đang hiển thị</span>

          <span className="text-xs font-bold text-blue-600">
            {visibleCount}/{sections.length}
          </span>
        </div>
      </div>

      {/* SECTION LIST */}
      <div className="flex flex-col gap-2">
        {sections.map((section, index) => (
          <div
            key={section.id}
            className={`rounded-xl border p-3 transition ${
              section.visible
                ? "border-slate-200 bg-white"
                : "border-dashed border-slate-200 bg-slate-50"
            }`}
          >
            <div className="flex items-start gap-2">
              <div className="mt-2 shrink-0 text-slate-300">
                <GripVertical size={17} />
              </div>

              <div className="min-w-0 flex-1">
                <input
                  type="text"
                  value={section.title}
                  onChange={(event) =>
                    updateSection(section.id, {
                      title: event.target.value,
                    })
                  }
                  placeholder={SECTION_LABELS[section.type]}
                  className="w-full rounded-md border border-transparent bg-transparent px-2 py-1.5 text-sm font-semibold text-slate-800 outline-none transition hover:border-slate-200 focus:border-blue-400 focus:bg-white"
                />

                <p className="px-2 pt-0.5 text-[11px] text-slate-400">
                  {SECTION_LABELS[section.type]}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveSection(section.id, "up")}
                  disabled={index === 0}
                  title="Di chuyển lên"
                  className="grid size-8 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowUp size={15} />
                </button>

                <button
                  type="button"
                  onClick={() => moveSection(section.id, "down")}
                  disabled={index === sections.length - 1}
                  title="Di chuyển xuống"
                  className="grid size-8 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowDown size={15} />
                </button>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2">
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${
                  section.visible ? "text-green-600" : "text-slate-400"
                }`}
              >
                {section.visible ? (
                  <>
                    <Eye size={13} />
                    Đang hiển thị
                  </>
                ) : (
                  <>
                    <EyeOff size={13} />
                    Đang ẩn
                  </>
                )}
              </span>

              <button
                type="button"
                onClick={() =>
                  updateSection(section.id, {
                    visible: !section.visible,
                  })
                }
                className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition ${
                  section.visible
                    ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    : "bg-blue-50 text-blue-600 hover:bg-blue-100"
                }`}
              >
                {section.visible ? "Ẩn mục" : "Hiển thị"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <p className="text-[11px] leading-relaxed text-slate-400">
        Khi ẩn một mục, dữ liệu của mục đó vẫn được giữ lại. Bạn có thể bật lại
        bất cứ lúc nào.
      </p>
    </div>
  );
}
