"use client";

import { Section, SectionHeading, rowGrid } from "@/components/SectionHeading";
import { useLanguage, ui } from "@/lib/i18n";
import type { SkillCategory } from "@/lib/types";

export function Skills({ skills }: { skills: SkillCategory[] }) {
  const { t } = useLanguage();

  return (
    <Section id="yetenekler">
      <SectionHeading
        title={t(ui.sections.skills.title)}
        description={t(ui.sections.skills.description)}
      />

      <dl className="divide-y divide-border border-t border-border">
        {skills.map((group) => (
          <div key={group.category.en} className={`${rowGrid} py-4`}>
            <dt className="small-caps text-base text-foreground">
              {t(group.category)}
            </dt>
            <dd className="text-base text-foreground">
              {group.items.map((item) => t(item)).join(", ")}
              {group.note ? (
                <span className="mt-1 block text-base italic text-muted-foreground">
                  {t(group.note)}
                </span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
