import { Mail, Phone, MapPin, Globe, Link } from "lucide-react";

import type { CVPersonalInfo } from "../../types/cv";

interface CVContactProps {
  info: CVPersonalInfo;
  layout?: "default" | "modern";
}

function normalizeUrl(value: string) {
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export default function CVContact({
  info,
  layout = "default",
}: CVContactProps) {
  return (
    <div className={`cv-contact cv-contact-${layout}`}>
      {info.email && (
        <a href={`mailto:${info.email}`}>
          <Mail size={13} />
          <span>{info.email}</span>
        </a>
      )}

      {info.phone && (
        <a href={`tel:${info.phone}`}>
          <Phone size={13} />
          <span>{info.phone}</span>
        </a>
      )}

      {info.address && (
        <span>
          <MapPin size={13} />
          <span>{info.address}</span>
        </span>
      )}

      {info.website && (
        <a
          href={normalizeUrl(info.website)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Globe size={13} />
          <span>{info.website}</span>
        </a>
      )}

      {info.linkedIn && (
        <a
          href={normalizeUrl(info.linkedIn)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Link size={13} />
          <span>{info.linkedIn}</span>
        </a>
      )}
    </div>
  );
}
