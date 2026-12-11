import {
  Bold,
  Italic,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Link,
  Code,
  Minus,
} from "lucide-react";

import { useLanguage } from "./../../context/LanguageContext";

export type MarkdownAction =
  | "bold"
  | "italic"
  | "heading"
  | "bullet"
  | "ordered"
  | "quote"
  | "link"
  | "code"
  | "divider";

interface Props {
  onAction: (action: MarkdownAction) => void;
}

const buttonClass =
  "inline-flex size-8 items-center justify-center rounded-md text-slate-600 transition hover:bg-slate-200 hover:text-slate-900 active:bg-slate-300";

export default function MarkdownToolbar({ onAction }: Props) {
  const { t } = useLanguage();

  const groups: {
    action: MarkdownAction;
    label: string;
    icon: React.ReactNode;
  }[][] = [
    [
      { action: "bold", label: t("markdownBold"), icon: <Bold size={16} /> },
      {
        action: "italic",
        label: t("markdownItalic"),
        icon: <Italic size={16} />,
      },
    ],
    [
      {
        action: "heading",
        label: t("markdownHeading"),
        icon: <Heading2 size={16} />,
      },
      {
        action: "bullet",
        label: t("markdownBulletList"),
        icon: <List size={16} />,
      },
      {
        action: "ordered",
        label: t("markdownOrderedList"),
        icon: <ListOrdered size={16} />,
      },
    ],
    [
      {
        action: "quote",
        label: t("markdownQuote"),
        icon: <Quote size={16} />,
      },
      {
        action: "link",
        label: t("markdownInsertLink"),
        icon: <Link size={16} />,
      },
      { action: "code", label: "Code", icon: <Code size={16} /> },
      {
        action: "divider",
        label: t("markdownDivider"),
        icon: <Minus size={16} />,
      },
    ],
  ];

  return (
    <div className="flex flex-wrap items-center gap-1">
      {groups.map((group, index) => (
        <div
          key={index}
          className="flex items-center gap-0.5 border-r border-slate-200 pr-2 last:border-0 last:pr-0"
        >
          {group.map((item) => (
            <button
              key={item.action}
              type="button"
              title={item.label}
              aria-label={item.label}
              className={buttonClass}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => onAction(item.action)}
            >
              {item.icon}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
