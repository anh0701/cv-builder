import MarkdownRenderer from "../../../editor/MarkdownRenderer";

import type { CVContentSectionProps } from "../types";

import { formatDate, SectionHeading } from "../helpers";

import {
  bodyTextClass,
  dateClass,
  headingTextClass,
  itemClass,
  itemHeadingClass,
  itemTitleClass,
  paragraphClass,
  sectionClass,
  subtitleClass,
} from "../styles";

export default function AdditionalSections({
  cv,
  section,
  t,
}: CVContentSectionProps) {
  switch (section.type) {
    case "languages": {
      const items = cv.languages.filter((item) => item.name);

      if (!items.length) return null;

      return (
        <section className={sectionClass}>
          <SectionHeading section={section} t={t} />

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

    case "achievements": {
      const items = cv.achievements.filter((item) => item.title);

      if (!items.length) return null;

      return (
        <section className={sectionClass}>
          <SectionHeading section={section} t={t} />

          {items.map((item) => (
            <div className={itemClass} key={item.id}>
              <div className={itemHeadingClass}>
                <strong className={itemTitleClass}>{item.title}</strong>

                <span className={dateClass}>{formatDate(item.date)}</span>
              </div>

              {item.issuer && <p className={subtitleClass}>{item.issuer}</p>}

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

    case "references": {
      const items = cv.references.filter((item) => item.name);

      if (!items.length) return null;

      return (
        <section className={sectionClass}>
          <SectionHeading section={section} t={t} />

          {items.map((item) => (
            <div className={itemClass} key={item.id}>
              <strong className={itemTitleClass}>{item.name}</strong>

              {(item.position || item.company) && (
                <p className={subtitleClass}>
                  {[item.position, item.company].filter(Boolean).join(" · ")}
                </p>
              )}

              <div
                className={`mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[9pt] ${bodyTextClass}`}
              >
                {item.email && (
                  <a
                    href={`mailto:${item.email}`}
                    className="break-all text-[var(--cv-text)] hover:text-[var(--cv-accent)] no-underline hover:underline"
                  >
                    {item.email}
                  </a>
                )}

                {item.phone && (
                  <a
                    href={`tel:${item.phone}`}
                    className="text-[var(--cv-text)] no-underline hover:text-[var(--cv-accent)]"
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
        <section className={sectionClass}>
          <SectionHeading section={section} t={t} />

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
