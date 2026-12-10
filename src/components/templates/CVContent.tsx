import type { CVData } from "../../types/cv";
import MarkdownRenderer from "../editor/MarkdownRenderer";

interface CVContentProps {
  cv: CVData;
  layout?: "classic" | "professional" | "modern";
}

function formatDate(value: string) {
  if (!value) return "";

  const [year, month] = value.split("-");

  if (!month) return year;

  return `${month}/${year}`;
}

function period(start: string, end: string, current = false) {
  const from = formatDate(start);
  const to = current ? "Hiện tại" : formatDate(end);

  if (!from) return to;
  if (!to) return from;

  return `${from} — ${to}`;
}

const sectionClass = "mt-6 break-inside-auto first:mt-0";

const headingClass =
  "mb-3 border-b border-slate-300 pb-1.5 text-[11pt] font-bold tracking-wide text-[var(--cv-accent)]";

const itemClass = "mb-4 break-inside-avoid last:mb-0";

const itemHeadingClass = "flex items-baseline justify-between gap-3";

const itemTitleClass = "text-[10pt] font-bold text-slate-900";

const dateClass = "shrink-0 text-[8.5pt] text-slate-500";

const subtitleClass = "my-1 text-[9pt] text-slate-500";

const paragraphClass =
  "mt-1 whitespace-pre-line text-[10pt] leading-relaxed text-slate-700";

const linkClass =
  "mt-1 inline-block break-all text-[8.5pt] text-[var(--cv-accent)] no-underline hover:underline";

function normalizeUrl(url: string) {
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

export default function CVContent({ cv, layout = "classic" }: CVContentProps) {
  return (
    <div className={`cv-content-${layout}`}>
      {cv.personalInfo.summary && (
        <section className={sectionClass}>
          <h2 className={headingClass}>GIỚI THIỆU</h2>

          <MarkdownRenderer
            content={cv.personalInfo.summary}
            className={paragraphClass}
          />
        </section>
      )}

      {cv.experiences.some((item) => item.company || item.position) && (
        <section className={sectionClass}>
          <h2 className={headingClass}>KINH NGHIỆM LÀM VIỆC</h2>

          {cv.experiences
            .filter((item) => item.company || item.position)
            .map((item) => (
              <div className={itemClass} key={item.id}>
                <div className={itemHeadingClass}>
                  <strong className={itemTitleClass}>{item.position}</strong>
                  <span className={dateClass}>
                    {period(item.startDate, item.endDate, item.isCurrent)}
                  </span>
                </div>

                <p className={subtitleClass}>
                  {[item.company, item.location].filter(Boolean).join(" · ")}
                </p>

                {item.description && (
                  <MarkdownRenderer
                    content={item.description}
                    className={paragraphClass}
                  />
                )}
              </div>
            ))}
        </section>
      )}

      {cv.educations.some((item) => item.school || item.degree) && (
        <section className={sectionClass}>
          <h2 className={headingClass}>HỌC VẤN</h2>

          {cv.educations
            .filter((item) => item.school || item.degree)
            .map((item) => (
              <div className={itemClass} key={item.id}>
                <div className={itemHeadingClass}>
                  <strong className={itemTitleClass}>{item.school}</strong>
                  <span className={dateClass}>
                    {period(item.startDate, item.endDate)}
                  </span>
                </div>

                <p className={subtitleClass}>
                  {[item.degree, item.fieldOfStudy, item.location]
                    .filter(Boolean)
                    .join(" · ")}
                </p>

                {item.description && (
                  <MarkdownRenderer
                    content={item.description}
                    className={paragraphClass}
                  />
                )}
              </div>
            ))}
        </section>
      )}

      {cv.skills.some((item) => item.items?.trim()) && (
        <section className={sectionClass}>
          <h2 className={headingClass}>KỸ NĂNG</h2>

          <div className="flex flex-col gap-2">
            {cv.skills
              .filter((item) => item.items?.trim())
              .map((item) => {
                const skills = item.items
                  .split(/[,\n]/)
                  .map((skill) => skill.trim())
                  .filter(Boolean);

                return (
                  <div key={item.id} className="break-inside-avoid">
                    {item.category.trim() ? (
                      <div className="flex flex-wrap gap-x-2 text-[10pt] leading-relaxed">
                        <strong className="font-bold text-slate-900">
                          {item.category}:
                        </strong>

                        <span className="text-slate-700">
                          {skills.join(", ")}
                        </span>
                      </div>
                    ) : (
                      <ul className="list-disc space-y-1 pl-5 text-[10pt] leading-relaxed text-slate-700">
                        {skills.map((skill, index) => (
                          <li key={`${item.id}-${index}`}>{skill}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
          </div>
        </section>
      )}

      {cv.projects.some((item) => item.name) && (
        <section className={sectionClass}>
          <h2 className={headingClass}>DỰ ÁN</h2>

          {cv.projects
            .filter((item) => item.name)
            .map((item) => (
              <div className={itemClass} key={item.id}>
                <div className={itemHeadingClass}>
                  <strong className={itemTitleClass}>{item.name}</strong>
                  <span className={dateClass}>
                    {period(item.startDate, item.endDate)}
                  </span>
                </div>

                {item.role && <p className={subtitleClass}>{item.role}</p>}

                {item.url && (
                  <a
                    className={linkClass}
                    href={normalizeUrl(item.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.url}
                  </a>
                )}

                {item.description && (
                  <MarkdownRenderer
                    content={item.description}
                    className={paragraphClass}
                  />
                )}
              </div>
            ))}
        </section>
      )}

      {cv.languages.some((item) => item.name) && (
        <section className={sectionClass}>
          <h2 className={headingClass}>NGÔN NGỮ</h2>

          {cv.languages
            .filter((item) => item.name)
            .map((item) => (
              <p className={paragraphClass} key={item.id}>
                <strong className="font-semibold text-slate-900">
                  {item.name}
                </strong>
                {item.level ? ` — ${item.level}` : ""}
              </p>
            ))}
        </section>
      )}

      {cv.certifications.some((item) => item.name) && (
        <section className={sectionClass}>
          <h2 className={headingClass}>CHỨNG CHỈ</h2>

          {cv.certifications
            .filter((item) => item.name)
            .map((item) => (
              <div className={itemClass} key={item.id}>
                <div className={itemHeadingClass}>
                  <strong className={itemTitleClass}>{item.name}</strong>
                  <span className={dateClass}>
                    {formatDate(item.issueDate)}
                  </span>
                </div>

                {item.issuer && <p className={subtitleClass}>{item.issuer}</p>}

                {item.url && (
                  <a
                    className={linkClass}
                    href={normalizeUrl(item.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Xem chứng chỉ
                  </a>
                )}
              </div>
            ))}
        </section>
      )}
    </div>
  );
}
