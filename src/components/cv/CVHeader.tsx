import type { CVData, CVLabels } from "../../types/cv";

interface CVHeaderProps {
  cv: CVData;
  labels: CVLabels;
  isVi: boolean;
  centered?: boolean;
  compact?: boolean;
}

export default function CVHeader({
  cv,
  labels,
  isVi,
  centered = false,
  compact = false,
}: CVHeaderProps) {
  const contacts = [
    { label: "Email", value: cv.email },
    { label: isVi ? "Điện thoại" : "Phone", value: cv.phone },
    { label: isVi ? "Địa chỉ" : "Address", value: cv.address },
  ].filter((item) => item.value?.trim());

  const links = [
    { label: "LinkedIn", url: cv.linkedin },
    { label: "GitHub", url: cv.github },
  ].filter((item) => item.url?.trim());

  const contactItems = [
    ...contacts.map((item) => ({
      label: item.label,
      value: item.value,
      url: undefined,
    })),
    ...links.map((item) => ({
      label: item.label,
      value: item.url,
      url: item.url,
    })),
  ];

  return (
    <header
      className={`pb-[14px] border-b-2 border-[#355b43] ${
        centered ? "text-center" : ""
      }`}
    >
      <h1
        className={`m-0 font-bold leading-tight uppercase ${
          compact
            ? "text-[13pt] tracking-[-0.3px] whitespace-nowrap"
            : "text-[25pt] break-words"
        }`}
      >
        {cv.fullName || (isVi ? "Họ và tên" : "Your Name")}
      </h1>

      {contactItems.length > 0 && (
        <div className="mt-2">
          <p className="mb-1 text-[8pt] font-bold uppercase tracking-[0.08em] text-[#52745b]">
            {labels.contact}
          </p>

          <div
            className={
              centered
                ? "grid grid-cols-[repeat(3,max-content)] justify-center justify-items-center gap-x-5 gap-y-2"
                : "flex flex-wrap gap-x-0 gap-y-1"
            }
          >
            {contactItems.map((item, index) => (
              <div
                key={item.label}
                className={`flex min-w-0 items-baseline break-words ${
                  !centered && index > 0
                    ? "before:content-['•'] before:mx-2 before:text-slate-500"
                    : ""
                }`}
              >
                {item.url ? (
                  <a
                    className="break-all text-inherit no-underline"
                    href={
                      item.url.startsWith("http")
                        ? item.url
                        : `https://${item.url}`
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.url.replace(/^https?:\/\//, "")}
                  </a>
                ) : (
                  <span className="break-words">{item.value}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
