import type { CVContentSectionProps } from "../types";

import { SectionHeading } from "../helpers";

import { bodyTextClass, headingTextClass, sectionClass } from "../styles";

export default function SkillsSection({
  cv,
  section,
  t,
}: CVContentSectionProps) {
  if (section.type !== "skills") return null;

  const items = cv.skills.filter((item) => item.items?.trim());

  if (!items.length) return null;

  return (
    <section className={sectionClass}>
      <SectionHeading section={section} t={t} />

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
