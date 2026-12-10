import { useCV } from "../context/CVContext";
import { getTemplate } from "./templates";

export default function CVPreview() {
  const { cv } = useCV();

  const template = getTemplate(cv.settings.templateId);
  const TemplateComponent = template.component;

  return <TemplateComponent cv={cv} />;
}
