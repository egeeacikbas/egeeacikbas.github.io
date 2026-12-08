"use client";

import { useLanguage } from "@/lib/i18n";
import type { Profile } from "@/lib/types";

/**
 * Sayfanın en altındaki sade kapanış bölümü: tek cümlelik tanıtım ve
 * iletişim bağlantıları, altında küçük bir künye satırı.
 */
export function Contact({ profile }: { profile: Profile }) {
  const { lang } = useLanguage();
  // Statik export'ta build anında sabitlenir; her yıl yeniden build alınır.
  const year = new Date().getFullYear();

  const link =
    "whitespace-nowrap text-foreground underline decoration-foreground/40 decoration-1 underline-offset-[5px] transition-colors hover:decoration-foreground";

  // Bağlantı, Gmail'de alıcısı dolu yeni bir e-posta penceresi açar.
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}`;
  const here = (label: string) => (
    <a
      href={gmailUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={link}
    >
      {label}
    </a>
  );

  return (
    <footer
      id="iletisim"
      className="mt-10 scroll-mt-16 border-t border-border bg-muted/50"
    >
      <div className="mx-auto max-w-[62rem] px-6 py-20 sm:px-10">
        <p className="mx-auto max-w-[40rem] text-center text-[1.25rem] leading-[1.7] text-foreground">
          {lang === "tr" ? (
            <>
              Benimle iletişime geçmek için {here("buradan")} e-posta
              gönderebilirsiniz.
            </>
          ) : (
            <>To get in touch, you can send me an email {here("here")}.</>
          )}
        </p>

        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-1 text-base text-muted-foreground">
          <li>
            © {year} {profile.name}
          </li>
          <li>{lang === "tr"
              ? "Newsreader ve Caslon ile dizilmiştir"
              : "Set in Newsreader and Caslon"}</li>
          <li>
            {lang === "tr"
              ? "Next.js ile geliştirilmiştir"
              : "Built with Next.js"}
          </li>
          <li>
            <a href={profile.resumeUrl} download className={link}>
              {lang === "tr" ? "Özgeçmiş (PDF)" : "CV (PDF)"}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
