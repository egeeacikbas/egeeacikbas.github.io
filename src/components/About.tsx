"use client";

import { Section, SectionHeading } from "@/components/SectionHeading";
import { useLanguage, ui } from "@/lib/i18n";
import type { AboutContent, Localized } from "@/lib/types";

export function About({
  about,
  hobbies,
}: {
  about: AboutContent;
  hobbies: Localized[];
}) {
  const { t } = useLanguage();

  return (
    <Section id="hakkimda">
      <div className="mx-auto max-w-[44rem]">
        <SectionHeading title={t(ui.sections.about.title)} />

        <div className="space-y-5">
          {about.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className={`text-pretty text-[1.0625rem] leading-[1.8] text-foreground ${
                i === 0
                  ? "first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:font-serif first-letter:text-[4.4rem] first-letter:leading-[0.8] first-letter:text-accent"
                  : ""
              }`}
            >
              {t(paragraph)}
            </p>
          ))}
        </div>

        {hobbies.length > 0 ? (
          <p className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-l-2 border-accent/60 pl-4">
            <span className="small-caps text-base text-foreground">
              {t(ui.sections.hobbies.title)}
            </span>
            <span className="text-[1.0625rem] italic text-foreground">
              {hobbies.map((h) => t(h)).join(", ")}
            </span>
          </p>
        ) : null}

        <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-6">
          {about.highlights.map((item) => (
            <div
              key={item.label.en}
              className="flex flex-col-reverse items-center gap-1 text-center"
            >
              <dt className="text-[1.0625rem] italic leading-snug text-muted-foreground">
                {t(item.label)}
              </dt>
              <dd className="font-serif text-[2.75rem] font-normal leading-none text-foreground">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
