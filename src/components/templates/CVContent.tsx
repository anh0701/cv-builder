import type { ReactNode } from "react";
import type { CVData, CVSection } from "../../types/cv";

import { useLanguage } from "../../context/LanguageContext";
import vi from "../../locales/vi";
import en from "../../locales/en";

import MarkdownRenderer from "../editor/MarkdownRenderer";

interface CVContentProps {
  cv: CVData;
  layout?: "classic" | "professional" | "modern";
  excludeSectionTypes?: CVSection["type"][];
}

type Translate = ReturnType<typeof useLanguage>["t"];

const SECTION_TRANSLATION_KEYS = {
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
} as const;

function formatDate(value: string) {
  if (!value) return "";

  const [year, month] = value.split("-");

  if (!month) return year;

  return `${month}/${year}`;
}

function period(
  start: string,
  end: string,
  current = false,
  currentLabel = "Hiện tại",
) {
  const from = formatDate(start);
  const to = current ? currentLabel : formatDate(end);

  if (!from) return to;
  if (!to) return from;

  return `${from} — ${to}`;
}

function normalizeUrl(url: string) {
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

const sectionClass = "mt-6 break-inside-auto first:mt-0";

export const cvSectionHeadingClass =
  "uppercase mb-3 border-b border-slate-300 pb-1.5 text-[11pt] font-bold tracking-wide text-[var(--cv-accent)]";

const itemClass = "mb-4 break-inside-avoid last:mb-0";

const itemHeadingClass = "flex items-baseline justify-between gap-3";

// Tên vị trí, trường học, dự án, chứng chỉ...
const itemTitleClass = "text-[10pt] font-bold text-[var(--cv-heading)]";

// Ngày tháng
const dateClass = "shrink-0 text-[8.5pt] text-[var(--cv-muted)]";

// Công ty, chuyên ngành, tổ chức...
const subtitleClass = "my-1 text-[9pt] text-[var(--cv-muted)]";

// Nội dung mô tả
const paragraphClass =
  "mt-1 whitespace-pre-line text-[10pt] leading-relaxed text-[var(--cv-text)]";

// Đường dẫn
const linkClass =
  "mt-1 inline-block break-all text-[8.5pt] text-[var(--cv-accent)] no-underline hover:underline";

// Màu chữ nội dung
const bodyTextClass = "text-[var(--cv-text)]";

// Màu chữ tiêu đề nhỏ
const headingTextClass = "text-[var(--cv-heading)]";

function renderDescription(description: string) {
  if (!description?.trim()) return null;

  return <MarkdownRenderer content={description} className={paragraphClass} />;
}

function getSectionTitle(section: CVSection, t: Translate) {
  const key = SECTION_TRANSLATION_KEYS[section.type];

  const defaultTitleVi = vi[key];
  const defaultTitleEn = en[key];

  const isDefaultTitle =
    !section.title ||
    section.title === defaultTitleVi ||
    section.title === defaultTitleEn;

  return isDefaultTitle ? t(key) : section.title;
}

function renderSection(
  section: CVSection,
  cv: CVData,
  t: Translate,
): ReactNode {
  const heading = (
    <h2 className={cvSectionHeadingClass}>{getSectionTitle(section, t)}</h2>
  );

  switch (section.type) {
    case "summary": {
      if (!cv.personalInfo.summary?.trim()) return null;

      return (
        <section key={section.id} className={sectionClass}>
          {heading}

          <MarkdownRenderer
            content={cv.personalInfo.summary}
            className={paragraphClass}
          />
        </section>
      );
    }

    case "experience": {
      const items = cv.experiences.filter(
        (item) => item.company || item.position,
      );

      if (!items.length) return null;

      return (
        <section key={section.id} className={sectionClass}>
          {heading}

          {items.map((item) => (
            <div className={itemClass} key={item.id}>
              <div className={itemHeadingClass}>
                <strong className={itemTitleClass}>{item.position}</strong>

                <span className={dateClass}>
                  {period(
                    item.startDate,
                    item.endDate,
                    item.isCurrent,
                    t("current"),
                  )}
                </span>
              </div>

              <p className={subtitleClass}>
                {[item.company, item.location, item.employmentType]
                  .filter(Boolean)
                  .join(" · ")}
              </p>

              {renderDescription(item.description)}

              {item.achievements && item.achievements.length > 0 && (
                <ul
                  className={`mt-2 list-disc space-y-1 pl-5 text-[10pt] leading-relaxed ${bodyTextClass}`}
                >
                  {item.achievements
                    .filter(Boolean)
                    .map((achievement, index) => (
                      <li key={`${item.id}-achievement-${index}`}>
                        {achievement}
                      </li>
                    ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      );
    }

    case "education": {
      const items = cv.educations.filter((item) => item.school || item.degree);

      if (!items.length) return null;

      return (
        <section key={section.id} className={sectionClass}>
          {heading}

          {items.map((item) => (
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

              {item.grade && (
                <p className={paragraphClass}>
                  {t("grade")}: {item.grade}
                </p>
              )}

              {renderDescription(item.description)}

              {item.activities && (
                <p className={paragraphClass}>
                  {t("activities")}: {item.activities}
                </p>
              )}
            </div>
          ))}
        </section>
      );
    }

    case "skills": {
      const items = cv.skills.filter((item) => item.items?.trim());

      if (!items.length) return null;

      return (
        <section key={section.id} className={sectionClass}>
          {heading}

          <div className="flex flex-col gap-2">
            {items.map((item) => {
              const skills = item.items
                .split(/[,\n]/)
                .map((skill) => skill.trim())
                .filter(Boolean);

              return (
                <div key={item.id} className="break-inside-avoid">
                  {item.category.trim() ? (
                    <div className="flex flex-wrap gap-x-2 text-[10pt] leading-relaxed">
                      <strong className={`font-bold ${headingTextClass}`}>
                        {item.category}:
                      </strong>

                      <span className={bodyTextClass}>{skills.join(", ")}</span>
                    </div>
                  ) : (
                    <ul
                      className={`list-disc space-y-1 pl-5 text-[10pt] leading-relaxed ${bodyTextClass}`}
                    >
                      {skills.map((skill, index) => (
                        <li key={`${item.id}-${index}`}>{skill}</li>
                      ))}
                    </ul>
                  )}

                  {item.level && (
                    <p className="text-[8.5pt] text-[var(--cv-muted)]">
                      {item.level}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      );
    }

    case "projects": {
      const items = cv.projects.filter((item) => item.name);

      if (!items.length) return null;

      return (
        <section key={section.id} className={sectionClass}>
          {heading}

          {items.map((item) => (
            <div className={itemClass} key={item.id}>
              <div className={itemHeadingClass}>
                <strong className={itemTitleClass}>{item.name}</strong>

                <span className={dateClass}>
                  {period(item.startDate, item.endDate)}
                </span>
              </div>

              {item.role && <p className={subtitleClass}>{item.role}</p>}

              {item.teamSize !== undefined && (
                <p className={subtitleClass}>
                  {t("teamSize")}: {item.teamSize} {t("people")}
                </p>
              )}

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

              {item.technologies && item.technologies.length > 0 && (
                <p className={paragraphClass}>
                  <strong className={headingTextClass}>
                    {t("technologies")}:
                  </strong>{" "}
                  {item.technologies.join(", ")}
                </p>
              )}

              {renderDescription(item.description)}
            </div>
          ))}
        </section>
      );
    }

    case "languages": {
      const items = cv.languages.filter((item) => item.name);

      if (!items.length) return null;

      return (
        <section key={section.id} className={sectionClass}>
          {heading}

          {items.map((item) => (
            <p className={paragraphClass} key={item.id}>
              <strong className={`font-semibold ${headingTextClass}`}>
                {item.name}
              </strong>

              {item.level ? ` — ${item.level}` : ""}
            </p>
          ))}
        </section>
      );
    }

    case "certifications": {
      const items = cv.certifications.filter((item) => item.name);

      if (!items.length) return null;

      return (
        <section key={section.id} className={sectionClass}>
          {heading}

          {items.map((item) => (
            <div className={itemClass} key={item.id}>
              <div className={itemHeadingClass}>
                <strong className={itemTitleClass}>{item.name}</strong>

                <span className={dateClass}>{formatDate(item.issueDate)}</span>
              </div>

              {item.issuer && <p className={subtitleClass}>{item.issuer}</p>}

              {item.credentialId && (
                <p className={paragraphClass}>
                  {t("credentialId")}: {item.credentialId}
                </p>
              )}

              {item.expiryDate && (
                <p className={paragraphClass}>
                  {t("expiry")}: {formatDate(item.expiryDate)}
                </p>
              )}

              {item.url && (
                <a
                  className={linkClass}
                  href={normalizeUrl(item.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("viewCertificate")}
                </a>
              )}
            </div>
          ))}
        </section>
      );
    }

    case "achievements": {
      const items = cv.achievements.filter((item) => item.title);

      if (!items.length) return null;

      return (
        <section key={section.id} className={sectionClass}>
          {heading}

          {items.map((item) => (
            <div className={itemClass} key={item.id}>
              <div className={itemHeadingClass}>
                <strong className={itemTitleClass}>{item.title}</strong>

                <span className={dateClass}>{formatDate(item.date)}</span>
              </div>

              {item.issuer && <p className={subtitleClass}>{item.issuer}</p>}

              {renderDescription(item.description)}
            </div>
          ))}
        </section>
      );
    }

    case "volunteerExperiences": {
      const items = cv.volunteerExperiences.filter(
        (item) => item.organization || item.position,
      );

      if (!items.length) return null;

      return (
        <section key={section.id} className={sectionClass}>
          {heading}

          {items.map((item) => (
            <div className={itemClass} key={item.id}>
              <div className={itemHeadingClass}>
                <strong className={itemTitleClass}>{item.position}</strong>

                <span className={dateClass}>
                  {period(item.startDate, item.endDate)}
                </span>
              </div>

              {item.organization && (
                <p className={subtitleClass}>{item.organization}</p>
              )}

              {renderDescription(item.description)}
            </div>
          ))}
        </section>
      );
    }

    case "publications": {
      const items = cv.publications.filter((item) => item.title);

      if (!items.length) return null;

      return (
        <section key={section.id} className={sectionClass}>
          {heading}

          {items.map((item) => (
            <div className={itemClass} key={item.id}>
              <div className={itemHeadingClass}>
                <strong className={itemTitleClass}>{item.title}</strong>

                <span className={dateClass}>
                  {formatDate(item.publishDate)}
                </span>
              </div>

              {item.publisher && (
                <p className={subtitleClass}>{item.publisher}</p>
              )}

              {item.url && (
                <a
                  className={linkClass}
                  href={normalizeUrl(item.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("viewPublication")}
                </a>
              )}

              {renderDescription(item.description)}
            </div>
          ))}
        </section>
      );
    }

    case "references": {
      const items = cv.references.filter((item) => item.name);

      if (!items.length) return null;

      return (
        <section key={section.id} className={sectionClass}>
          {heading}

          {items.map((item) => (
            <div className={itemClass} key={item.id}>
              <strong className={itemTitleClass}>{item.name}</strong>

              <p className={subtitleClass}>
                {[item.position, item.company].filter(Boolean).join(" · ")}
              </p>

              <div
                className={`mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[9pt] ${bodyTextClass}`}
              >
                {item.email && (
                  <a
                    href={`mailto:${item.email}`}
                    className="break-all text-[var(--cv-accent)] no-underline hover:underline"
                  >
                    {item.email}
                  </a>
                )}

                {item.phone && (
                  <a
                    href={`tel:${item.phone}`}
                    className="text-[var(--cv-accent)] no-underline hover:underline"
                  >
                    {item.phone}
                  </a>
                )}
              </div>
            </div>
          ))}
        </section>
      );
    }

    case "interests": {
      const items = cv.interests.filter((item) => item.name);

      if (!items.length) return null;

      return (
        <section key={section.id} className={sectionClass}>
          {heading}

          <p className={paragraphClass}>
            {items.map((item) => item.name).join(" · ")}
          </p>
        </section>
      );
    }

    default:
      return null;
  }
}

export default function CVContent({
  cv,
  layout = "classic",
  excludeSectionTypes = [],
}: CVContentProps) {
  const { t } = useLanguage();

  const sortedSections = [...cv.sections]
    .filter(
      (section) =>
        section.visible && !excludeSectionTypes.includes(section.type),
    )
    .sort((a, b) => a.order - b.order);

  return (
    <div className={`cv-content-${layout}`}>
      {sortedSections.map((section) => renderSection(section, cv, t))}
    </div>
  );
}
