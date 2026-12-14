import ReactMarkdown from "react-markdown";

interface Props {
  content: string;
  className?: string;
}

export default function MarkdownRenderer({ content, className = "" }: Props) {
  if (!content.trim()) return null;

  return (
    <div className={`markdown-content min-w-0 ${className}`}>
      <ReactMarkdown
        components={{
          p: ({ children }) => (
            <p className="cv-markdown-body mb-2 whitespace-pre-line leading-relaxed last:mb-0">
              {children}
            </p>
          ),

          strong: ({ children }) => (
            <strong className="cv-markdown-heading font-bold">
              {children}
            </strong>
          ),

          em: ({ children }) => <em className="italic">{children}</em>,

          h1: ({ children }) => (
            <h1 className="cv-markdown-heading mb-2 mt-3 text-lg font-bold first:mt-0">
              {children}
            </h1>
          ),

          h2: ({ children }) => (
            <h2 className="cv-markdown-heading mb-2 mt-3 text-base font-bold first:mt-0">
              {children}
            </h2>
          ),

          h3: ({ children }) => (
            <h3 className="cv-markdown-heading mb-1 mt-2 text-sm font-bold first:mt-0">
              {children}
            </h3>
          ),

          ul: ({ children }) => (
            <ul className="cv-markdown-body mb-2 list-disc space-y-1 pl-5 last:mb-0">
              {children}
            </ul>
          ),

          ol: ({ children }) => (
            <ol className="cv-markdown-body mb-2 list-decimal space-y-1 pl-5 last:mb-0">
              {children}
            </ol>
          ),

          li: ({ children }) => (
            <li className="cv-markdown-body pl-0.5">{children}</li>
          ),

          blockquote: ({ children }) => (
            <blockquote className="cv-markdown-muted my-2 border-l-2 pl-3 italic">
              {children}
            </blockquote>
          ),

          a: ({ children, href }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="cv-markdown-link break-all underline"
            >
              {children}
            </a>
          ),

          code: ({ children }) => (
            <code className="cv-markdown-code rounded px-1 py-0.5 font-mono text-[0.9em]">
              {children}
            </code>
          ),

          hr: () => <hr className="cv-markdown-divider my-3" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
