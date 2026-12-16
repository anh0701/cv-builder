import MarkdownRenderer from "../../../editor/MarkdownRenderer";

import type { CVContentSectionProps } from "../types";

import { SectionHeading, period } from "../helpers";

import {
  bodyTextClass,
  dateClass,
  itemClass,
  itemHeadingClass,
  itemTitleClass,
  paragraphClass,
  sectionClass,
  subtitleClass,
} from "../styles";

export default function ExperienceSection({
  cv,
  section,
  t,
}: CVContentSectionProps) {
  if (
    section.type !== "experience" &&
    section.type !== "volunteerExperiences"
  ) {
    return null;
  }

  const isVolunteer = section.type === "volunteerExperiences";

  const items = isVolunteer
    ? cv.volunteerExperiences.filter(
        (item) => item.organization || item.position,
      )
    : cv.experiences.filter((item) => item.company || item.position);

  if (!items.length) return null;

  return (
    <section className={sectionClass}>
      <SectionHeading section={section} t={t} />

      {items.map((item) => (
        <div className={itemClass} key={item.id}>
          <div className={itemHeadingClass}>
            <strong className={itemTitleClass}>{item.position}</strong>

            <span className={dateClass}>
              {period(
                item.startDate,
                item.endDate,
                !isVolunteer && "isCurrent" in item ? item.isCurrent : false,
                t("current"),
              )}
            </span>
          </div>

          <p className={subtitleClass}>
            {isVolunteer
              ? "organization" in item
                ? item.organization
                : ""
              : [
                  "company" in item ? item.company : "",
                  "location" in item ? item.location : "",
                  "employmentType" in item ? item.employmentType : "",
                ]
                  .filter(Boolean)
                  .join(" · ")}
          </p>

          {item.description?.trim() && (
            <MarkdownRenderer
              content={item.description}
              className={paragraphClass}
            />
          )}

          {!isVolunteer &&
            "achievements" in item &&
            item.achievements &&
            item.achievements.length > 0 && (
              <ul
                className={`mt-1 list-disc space-y-0.5 pl-5 text-[10pt] leading-[1.55] ${bodyTextClass}`}
              >
                {item.achievements.filter(Boolean).map((achievement, index) => (
                  <li key={`${item.id}-achievement-${index}`}>{achievement}</li>
                ))}
              </ul>
            )}
        </div>
      ))}
    </section>
  );
}
