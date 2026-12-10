import { ChevronDown, Plus } from "lucide-react";
import type { ReactNode } from "react";

interface CVAccordionProps {
  title: string;
  description?: string;
  icon: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  count?: number;
  onAdd?: () => void;
  children: ReactNode;
}

export default function CVAccordion({
  title,
  description,
  icon,
  isOpen,
  onToggle,
  count,
  onAdd,
  children,
}: CVAccordionProps) {
  return (
    <section className="border-b border-slate-200 last:border-b-0">
      <div className="flex items-center gap-2 py-3">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-600">
            {icon}
          </span>

          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-slate-800">
              {title}
            </span>

            {description && (
              <span className="mt-0.5 block truncate text-xs text-slate-500">
                {description}
              </span>
            )}
          </span>

          {count !== undefined && (
            <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
              {count}
            </span>
          )}

          <ChevronDown
            size={17}
            className={`shrink-0 text-slate-400 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {onAdd && (
          <button
            type="button"
            onClick={onAdd}
            aria-label={`Thêm ${title}`}
            title={`Thêm ${title}`}
            className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-600 transition hover:bg-blue-100"
          >
            <Plus size={17} />
          </button>
        )}
      </div>

      {isOpen && <div className="pb-5 pt-1">{children}</div>}
    </section>
  );
}
