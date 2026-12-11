import type { CVPersonalInfo } from "../../types/cv";

interface CVHeaderProps {
  info: CVPersonalInfo;
  layout?: "default" | "modern";
  showAvatar?: boolean;
}

export default function CVHeader({
  info,
  layout = "default",
  showAvatar = true,
}: CVHeaderProps) {
  return (
    <header className={`cv-template-header cv-header-${layout}`}>
      {showAvatar && info.avatar && (
        <img
          className="cv-avatar"
          src={info.avatar}
          alt="Ảnh đại diện"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      )}

      <div className="cv-heading">
        <h1>{info.fullName || "Họ và tên của bạn"}</h1>
        <p className="cv-job-title">{info.jobTitle || "Vị trí công việc"}</p>
      </div>
    </header>
  );
}
