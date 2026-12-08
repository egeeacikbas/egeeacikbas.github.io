"use client";

import { useEffect, useState } from "react";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage, ui } from "@/lib/i18n";

const NAV_ITEMS = [
  { href: "#hakkimda", label: ui.nav.about },
  { href: "#deneyim", label: ui.nav.experience },
  { href: "#egitim", label: ui.nav.education },
  { href: "#yetenekler", label: ui.nav.skills },
  { href: "#projeler", label: ui.nav.projects },
  { href: "#iletisim", label: ui.nav.contact },
];

/** Üstte sabit duran bölüm menüsü ve dil seçimi. */
export function TopNav({ name }: { name: string }) {
  const { t } = useLanguage();
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scrollspy: görüntülenen bölümü menüde işaretle.
  useEffect(() => {
    const sections = NAV_ITEMS.map((i) =>
      document.getElementById(i.href.slice(1))
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[62rem] items-center gap-6 px-6 sm:px-10">
        {/* Kaydırınca isim görünür; sayfa başındayken başlıkta zaten yazıyor. */}
        <a
          href="#top"
          aria-label={t(ui.misc.backToTop)}
          className={`hidden flex-none font-serif text-lg text-foreground transition-opacity duration-300 md:block ${
            scrolled ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          {name}
        </a>

        <nav
          aria-label={t(ui.misc.sectionNav)}
          className="-mx-2 min-w-0 flex-1 overflow-x-auto md:mx-0"
        >
          <ul className="flex items-center gap-x-1 whitespace-nowrap md:justify-end">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`small-caps block px-2 py-1 text-[1.0625rem] transition-colors ${
                      isActive
                        ? "text-accent underline decoration-1 underline-offset-[6px]"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t(item.label)}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <LanguageToggle />
      </div>
    </header>
  );
}
