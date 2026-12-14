import MarkdownRenderer from "../../../editor/MarkdownRenderer";

import type { CVContentSectionProps } from "../types";

import { SectionHeading, period } from "../helpers";

import {
  dateClass,
  itemClass,
  itemHeadingClass,
  itemTitleClass,
  paragraphClass,
  sectionClass,
  subtitleClass,
} from "../styles";

export default function EducationSection({
  cv,
  section,
  t,
}: CVContentSectionProps) {
  if (section.type !== "education") return null;

  const items = cv.educations.filter((item) => item.school || item.degree);

  if (!items.length) return null;

  return (
    <section className={sectionClass}>
      <SectionHeading section={section} t={t} />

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

          {item.description?.trim() && (
            <MarkdownRenderer
              content={item.description}
              className={paragraphClass}
            />
          )}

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
