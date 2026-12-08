"use client";

import { useLanguage, ui } from "@/lib/i18n";

/** Klavye kullanıcıları için içeriğe atlama bağlantısı (erişilebilirlik). */
export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a
      href="#hakkimda"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground"
    >
      {t(ui.misc.skipToContent)}
    </a>
  );
}
