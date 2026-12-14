import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Link,
  CalendarDays,
  Globe2,
} from "lucide-react";

import type { CVPersonalInfo } from "../../types/cv";

interface CVContactProps {
  info: CVPersonalInfo;
  layout?: "default" | "modern";
}

function normalizeUrl(value: string) {
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function formatDate(value: string) {
  if (!value) return "";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("vi-VN").format(date);
}

export default function CVContact({
  info,
  layout = "default",
}: CVContactProps) {
  return (
    <div className={`cv-contact cv-contact-${layout}`}>
      {info.email && (
        <a href={`mailto:${info.email}`}>
          <Mail className="cv-contact-icon" size={13} />
          <span>{info.email}</span>
        </a>
      )}

      {info.phone && (
        <a href={`tel:${info.phone}`}>
          <Phone className="cv-contact-icon" size={13} />
          <span>{info.phone}</span>
        </a>
      )}

      {info.address && (
        <span>
          <MapPin className="cv-contact-icon" size={13} />
          <span>{info.address}</span>
        </span>
      )}

      {info.website && (
        <a
          href={normalizeUrl(info.website)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Globe className="cv-contact-icon" size={13} />
          <span>{info.website}</span>
        </a>
      )}

      {info.linkedIn && (
        <a
          href={normalizeUrl(info.linkedIn)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Link className="cv-contact-icon" size={13} />
          <span>{info.linkedIn}</span>
        </a>
      )}

      {info.dateOfBirth && (
        <span className="cv-contact-dob">
          <CalendarDays className="cv-contact-icon" size={13} />
          <span>{formatDate(info.dateOfBirth)}</span>
        </span>
      )}

      {info.nationality && (
        <span className="cv-contact-nationality">
          <Globe2 className="cv-contact-icon" size={13} />
          <span>{info.nationality}</span>
        </span>
      )}
    </div>
  );
}
