"use client";

import { useLanguage, ui } from "@/lib/i18n";

/** Dil değiştirme butonu (TR ⇄ EN). Tercih localStorage'da saklanır. */
export function LanguageToggle() {
  const { lang, toggle, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t(ui.misc.switchLang)}
      className="small-caps inline-flex flex-none items-center gap-1 border border-border px-2 py-0.5 text-[1.0625rem] text-muted-foreground transition-colors hover:border-foreground/50"
    >
      <span className={lang === "tr" ? "text-foreground" : undefined}>TR</span>
      <span aria-hidden className="text-border">
        /
      </span>
      <span className={lang === "en" ? "text-foreground" : undefined}>EN</span>
    </button>
  );
}
