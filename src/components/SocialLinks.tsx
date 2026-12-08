"use client";

import { Icon } from "@/components/icons";
import { useLanguage } from "@/lib/i18n";
import type { SocialLink } from "@/lib/types";

export function SocialLinks({
  links,
  className = "",
}: {
  links: SocialLink[];
  className?: string;
}) {
  const { t } = useLanguage();

  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {links.map((social) => {
        const label = t(social.label);
        const isMail = social.href.startsWith("mailto:");
        return (
          <li key={social.icon + label}>
            <a
              href={social.href}
              aria-label={label}
              title={label}
              {...(isMail
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
              className="inline-flex h-8 w-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icon name={social.icon} className="h-[18px] w-[18px]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
