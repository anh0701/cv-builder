import { useCV } from "../../../context/CVContext";

type ListKey =
  | "experiences"
  | "educations"
  | "skills"
  | "projects"
  | "languages"
  | "certifications"
  | "achievements"
  | "volunteerExperiences"
  | "publications"
  | "references"
  | "interests";

export default function useCVSectionActions() {
  const { updateCV } = useCV();

  function updateItem<T extends { id: string }>(
    key: ListKey,
    id: string,
    patch: Partial<T>,
  ) {
    updateCV((current) => {
      const items = current[key] as unknown as T[];

      return {
        ...current,
        [key]: items.map((item) =>
          item.id === id ? { ...item, ...patch } : item,
        ),
      };
    });
  }

  function removeItem(key: ListKey, id: string) {
    updateCV((current) => {
      const items = current[key] as unknown as { id: string }[];

      return {
        ...current,
        [key]: items.filter((item) => item.id !== id),
      };
    });
  }

  function addItem<T extends { id: string }>(key: ListKey, item: T) {
    updateCV((current) => {
      const items = current[key] as unknown as T[];

      return {
        ...current,
        [key]: [...items, item],
      };
    });
  }

  return {
    updateItem,
    removeItem,
    addItem,
  };
}
