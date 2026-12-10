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
  const groups: {
    action: MarkdownAction;
    label: string;
    icon: React.ReactNode;
  }[][] = [
    [
      { action: "bold", label: "In đậm", icon: <Bold size={16} /> },
      { action: "italic", label: "In nghiêng", icon: <Italic size={16} /> },
    ],
    [
      { action: "heading", label: "Tiêu đề", icon: <Heading2 size={16} /> },
      { action: "bullet", label: "Danh sách", icon: <List size={16} /> },
      {
        action: "ordered",
        label: "Danh sách đánh số",
        icon: <ListOrdered size={16} />,
      },
    ],
    [
      { action: "quote", label: "Trích dẫn", icon: <Quote size={16} /> },
      { action: "link", label: "Chèn liên kết", icon: <Link size={16} /> },
      { action: "code", label: "Code", icon: <Code size={16} /> },
      { action: "divider", label: "Đường kẻ", icon: <Minus size={16} /> },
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
