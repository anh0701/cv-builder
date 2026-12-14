import MarkdownRenderer from "../../../editor/MarkdownRenderer";

import type { CVContentSectionProps } from "../types";

import { formatDate, normalizeUrl, period, SectionHeading } from "../helpers";

import {
  dateClass,
  headingTextClass,
  itemClass,
  itemHeadingClass,
  itemTitleClass,
  linkClass,
  paragraphClass,
  sectionClass,
  subtitleClass,
} from "../styles";

export default function ProjectsSection({
  cv,
  section,
  t,
}: CVContentSectionProps) {
  if (
    section.type !== "projects" &&
    section.type !== "certifications" &&
    section.type !== "publications"
  ) {
    return null;
  }

  const type = section.type;

  if (type === "projects") {
    const items = cv.projects.filter((item) => item.name);

    if (!items.length) return null;

    return (
      <section className={sectionClass}>
        <SectionHeading section={section} t={t} />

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

            {item.description?.trim() && (
              <MarkdownRenderer
                content={item.description}
                className={paragraphClass}
              />
            )}
          </div>
        ))}
      </section>
    );
  }

  if (type === "certifications") {
    const items = cv.certifications.filter((item) => item.name);

    if (!items.length) return null;

    return (
      <section className={sectionClass}>
        <SectionHeading section={section} t={t} />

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

  const items = cv.publications.filter((item) => item.title);

  if (!items.length) return null;

  return (
    <section className={sectionClass}>
      <SectionHeading section={section} t={t} />

      {items.map((item) => (
        <div className={itemClass} key={item.id}>
          <div className={itemHeadingClass}>
            <strong className={itemTitleClass}>{item.title}</strong>

            <span className={dateClass}>{formatDate(item.publishDate)}</span>
          </div>

          {item.publisher && <p className={subtitleClass}>{item.publisher}</p>}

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

          {item.description?.trim() && (
            <MarkdownRenderer
              content={item.description}
              className={paragraphClass}
            />
          )}
        </div>
      ))}
    </section>
  );
}
