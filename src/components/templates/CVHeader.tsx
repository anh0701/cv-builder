import type { CVPersonalInfo } from "../../types/cv";
import { UserRound } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import vi from "../../locales/vi";
import en from "../../locales/en";

interface CVHeaderProps {
  info: CVPersonalInfo;
  layout?: "default" | "modern";
  showAvatar?: boolean;
  templateId?: string;
}

export default function CVHeader({
  info,
  layout = "default",
  showAvatar = true,
  templateId,
}: CVHeaderProps) {
  const { language } = useLanguage();
  const t = language === "vi" ? vi : en;

  const isBurgundy = templateId === "burgundy";

  return (
    <header className={`cv-template-header cv-header-${layout}`}>
      {showAvatar &&
        (info.avatar ? (
          <img
            className="cv-avatar"
            src={info.avatar}
            alt={t.headerAvatarAlt}
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          isBurgundy && (
            <div className="cv-avatar cv-avatar-placeholder">
              <UserRound />
            </div>
          )
        ))}

      <div className="cv-heading">
        <h1>{info.fullName || t.headerFullNamePlaceholder}</h1>
        <p className="cv-job-title">
          {info.jobTitle || t.headerJobTitlePlaceholder}
        </p>
      </div>
    </header>
  );
}
