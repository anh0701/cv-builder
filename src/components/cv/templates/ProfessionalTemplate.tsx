import type { CVData, CVLabels } from "../../../types/cv";
import CVAvatar from "../CVAvatar";
import CVContent from "../CVContent";
import CVHeader from "../CVHeader";

interface ProfessionalTemplateProps {
  cv: CVData;
  labels: CVLabels;
  isVi: boolean;
}

export default function ProfessionalTemplate({
  cv,
  labels,
  isVi,
}: ProfessionalTemplateProps) {
  return (
    <article className="cv-paper cv-professional relative">
      {/* Accent */}
      <div className="absolute left-0 top-0 h-full w-[5px] bg-[#17365d]" />

      <div
        className="
          grid w-full grid-cols-[minmax(0,1.1fr)_minmax(0,1.5fr)]
          items-start gap-6
          max-[700px]:grid-cols-1
          print:grid-cols-[minmax(0,1.1fr)_minmax(0,1.5fr)]
          print:gap-[18px]
        "
      >
        {/* Sidebar */}
        <aside
          className="
            min-w-0 overflow-wrap-anywhere
            border-t-[3px] border-[#17365d]
            bg-slate-100 px-[13px] py-4
          "
        >
          <CVAvatar avatar={cv.avatar} className="mb-6" />

          <CVHeader cv={cv} labels={labels} isVi={isVi} compact />

          <CVContent
            cv={{
              ...cv,
              summary: "",
              experiences: [],
              projects: [],
            }}
            labels={labels}
            isVi={isVi}
            layout="default"
          />
        </aside>

        {/* Main content */}
        <main className="min-w-0 overflow-wrap-anywhere">
          <CVContent
            cv={{
              ...cv,
              education: [],
              skills: [],
            }}
            labels={labels}
            isVi={isVi}
            layout="default"
          />
        </main>
      </div>
    </article>
  );
}
