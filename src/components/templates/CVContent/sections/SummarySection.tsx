import MarkdownRenderer from "../../../editor/MarkdownRenderer";

import type { CVContentSectionProps } from "../types";

import { SectionHeading } from "../helpers";
import { paragraphClass, sectionClass } from "../styles";

export default function SummarySection({
  cv,
  section,
  t,
}: CVContentSectionProps) {
  if (section.type !== "summary") return null;

  const summary = cv.personalInfo.summary;

  if (!summary?.trim()) return null;

  return (
    <section className={sectionClass}>
      <SectionHeading section={section} t={t} />

      <MarkdownRenderer content={summary} className={paragraphClass} />
    </section>
  );
}
