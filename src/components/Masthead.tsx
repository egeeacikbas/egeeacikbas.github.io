"use client";

import Image from "next/image";
import { DownloadIcon } from "@/components/icons";
import { useLanguage, ui } from "@/lib/i18n";
import type { Profile } from "@/lib/types";

/**
 * Antetli kâğıt gibi sayfa başlığı: paspartulu sepya fotoğraf, isim,
 * unvan, kısa tanıtım ve iletişim satırı. Altında çift çizgi.
 */
export function Masthead({ profile }: { profile: Profile }) {
  const { t } = useLanguage();

  return (
    <div
      id="top"
      className="grid items-center gap-10 border-b-[3px] border-double border-foreground/70 pb-14 pt-14 sm:pt-20 md:grid-cols-[auto_1fr] md:gap-14"
    >
      {/* Fotoğraf: kâğıt paspartu + ince çerçeve */}
      <figure className="w-fit border border-border bg-card p-2.5 shadow-[0_1px_0_rgb(var(--border))]">
        <Image
          src={profile.avatar}
          alt={profile.name}
          width={176}
          height={176}
          priority
          placeholder={profile.avatarBlur ? "blur" : "empty"}
          blurDataURL={profile.avatarBlur}
          className="h-36 w-36 object-cover sepia-[0.35] sm:h-44 sm:w-44"
        />
      </figure>

      <div>
        <h1 className="font-serif text-[3.25rem] font-normal leading-[1.02] text-foreground sm:text-[4.25rem]">
          {profile.name}
        </h1>
        <p className="mt-3 text-xl italic text-accent">{t(profile.title)}</p>
        <p className="mt-5 max-w-[34rem] text-pretty text-[1.0625rem] leading-[1.7] text-foreground">
          {t(profile.tagline)}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[1.0625rem]">
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-2 border border-foreground bg-foreground px-4 py-2 text-background transition-colors hover:bg-accent hover:border-accent"
          >
            <DownloadIcon className="h-4 w-4" />
            {t(ui.hero.downloadCv)}
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-foreground underline decoration-border decoration-1 underline-offset-[6px] hover:decoration-accent"
          >
            {profile.email}
          </a>
          <span className="text-muted-foreground">{t(profile.location)}</span>
        </div>
      </div>
    </div>
  );
}
