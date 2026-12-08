"use client";

import { Section, SectionHeading, rowGrid } from "@/components/SectionHeading";
import { useLanguage, ui } from "@/lib/i18n";
import type { EducationItem } from "@/lib/types";

export function Education({ education }: { education: EducationItem[] }) {
  const { t } = useLanguage();

  return (
    <Section id="egitim">
      <SectionHeading title={t(ui.sections.education.title)} />

      <ol className="space-y-10">
        {education.map((edu, i) => {
          const end = edu.current ? t(ui.misc.present) : edu.end ?? "";
          return (
            <li key={`${edu.school}-${i}`} className={rowGrid}>
              <p className="pt-1 text-[1.0625rem] italic text-muted-foreground">
                {edu.start
                  ? `${edu.start}${end ? ` – ${end}` : ""}`
                  : t(ui.misc.ongoing)}
              </p>
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  {t(edu.degree)}
                </h3>
                <p className="mt-0.5 text-[1.0625rem] text-foreground">
                  {edu.school}
                </p>
                <p className="mt-0.5 text-base text-muted-foreground">
                  {t(edu.location)}
                </p>
                {edu.description ? (
                  <p className="mt-4 max-w-[38rem] text-base leading-[1.7] text-foreground">
                    {t(edu.description)}
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
