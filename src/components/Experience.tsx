"use client";

import { Section, SectionHeading, rowGrid } from "@/components/SectionHeading";
import { ArrowUpRightIcon } from "@/components/icons";
import { useLanguage, ui } from "@/lib/i18n";
import type { ExperienceItem } from "@/lib/types";

export function Experience({ experience }: { experience: ExperienceItem[] }) {
  const { t } = useLanguage();

  return (
    <Section id="deneyim">
      <SectionHeading
        title={t(ui.sections.experience.title)}
        description={t(ui.sections.experience.description)}
      />

      <ol className="space-y-12">
        {experience.map((job, i) => {
          const end = job.current ? t(ui.misc.present) : job.end ?? "";
          return (
            <li key={`${job.company}-${i}`} className={rowGrid}>
              <div className="pt-1 text-[1.0625rem] italic text-muted-foreground">
                <p>
                  {job.start}
                  {end ? ` – ${end}` : ""}
                </p>
                {job.upcoming ? (
                  <p className="mt-1.5">
                    <span className="text-base italic text-accent">
                      {t(ui.misc.upcoming)}
                    </span>
                  </p>
                ) : null}
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground">
                  {t(job.role)}
                </h3>
                <p className="mt-0.5 text-[1.0625rem] text-foreground">
                  {job.companyUrl ? (
                    <a
                      href={job.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent hover:underline"
                    >
                      {job.company}
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    job.company
                  )}
                </p>
                <p className="mt-0.5 text-base text-muted-foreground">
                  {t(job.location)}
                </p>

                <p className="mt-4 max-w-[38rem] text-base leading-[1.7] text-foreground">
                  {t(job.description)}
                </p>

                <ul className="mt-3 max-w-[38rem] list-disc space-y-1.5 pl-5 text-base leading-[1.7] text-foreground marker:text-muted-foreground">
                  {job.achievements.map((a, j) => (
                    <li key={j}>{t(a)}</li>
                  ))}
                </ul>

                <p className="mt-4 text-base text-muted-foreground">
                  {job.stack.join(", ")}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
