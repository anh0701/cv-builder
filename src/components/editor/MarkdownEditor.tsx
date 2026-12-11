import { useRef, useState } from "react";
import { Eye, Pencil } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

import MarkdownToolbar, { type MarkdownAction } from "./MarkdownToolbar";
import MarkdownRenderer from "./MarkdownRenderer";

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

type Tab = "write" | "preview";

export default function MarkdownEditor({
  value,
  onChange,
  placeholder,
  rows = 6,
}: Props) {
  const { t } = useLanguage();

  const [activeTab, setActiveTab] = useState<Tab>("write");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function insertMarkdown(action: MarkdownAction) {
    const textarea = textareaRef.current;

    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const selected = value.slice(start, end);

    let before = "";
    let after = "";
    let replacement = selected;

    switch (action) {
      case "bold":
        before = "**";
        after = "**";
        replacement = selected || t("markdownBoldText");
        break;

      case "italic":
        before = "*";
        after = "*";
        replacement = selected || t("markdownItalicText");
        break;

      case "heading":
        before = "## ";
        replacement = selected || t("markdownHeading");
        break;

      case "bullet":
        replacement = (selected || t("markdownContent"))
          .split("\n")
          .map((line) => `- ${line.replace(/^[-*]\s*/, "")}`)
          .join("\n");
        break;

      case "ordered":
        replacement = (selected || t("markdownContent"))
          .split("\n")
          .map((line, index) => {
            return `${index + 1}. ${line.replace(/^\d+\.\s*/, "")}`;
          })
          .join("\n");
        break;

      case "quote":
        replacement = (selected || t("markdownContent"))
          .split("\n")
          .map((line) => `> ${line.replace(/^>\s*/, "")}`)
          .join("\n");
        break;

      case "link":
        before = "[";
        after = "](https://example.com)";
        replacement = selected || t("markdownLinkText");
        break;

      case "code":
        before = "`";
        after = "`";
        replacement = selected || "code";
        break;

      case "divider":
        replacement = "\n---\n";
        break;
    }

    const nextValue =
      value.slice(0, start) + before + replacement + after + value.slice(end);

    onChange(nextValue);

    requestAnimationFrame(() => {
      textarea.focus();

      const cursor = start + before.length + replacement.length;
      textarea.setSelectionRange(cursor, cursor);
    });
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-300 bg-white transition focus-within:border-blue-500 focus-within:ring-3 focus-within:ring-blue-500/10">
      {/* TABS */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("write")}
            className={`flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold transition ${
              activeTab === "write"
                ? "border-orange-500 text-slate-800"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Pencil size={13} />
            {t("write")}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold transition ${
              activeTab === "preview"
                ? "border-orange-500 text-slate-800"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Eye size={14} />
            {t("previewMd")}
          </button>
        </div>

        <span className="text-[10px] font-medium text-slate-400">Markdown</span>
      </div>

      {/* EDITOR */}
      {activeTab === "write" ? (
        <>
          <div className="border-b border-slate-100 px-2 py-1.5">
            <MarkdownToolbar onAction={insertMarkdown} />
          </div>

          <textarea
            ref={textareaRef}
            rows={rows}
            value={value}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
            className="block w-full resize-y border-0 bg-white px-3 py-3 font-mono text-[13px] leading-6 text-slate-800 outline-none placeholder:font-sans placeholder:text-slate-400"
          />
        </>
      ) : (
        <div className="min-h-36 px-3 py-3 text-[13px] leading-relaxed">
          {value.trim() ? (
            <MarkdownRenderer content={value} />
          ) : (
            <p className="text-slate-400">{t("markdownEmptyPreview")}</p>
          )}
        </div>
      )}

      {/* FOOTER */}
      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-3 py-2">
        <span className="text-[10px] text-slate-400">
          {t("markdownSupport")}
        </span>

        <span className="text-[10px] tabular-nums text-slate-400">
          {value.length} {t("characters")}
        </span>
      </div>
    </div>
  );
}
