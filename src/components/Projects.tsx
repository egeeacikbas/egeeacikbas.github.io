"use client";

import { Section, SectionHeading, rowGrid } from "@/components/SectionHeading";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/icons";
import { useLanguage, ui } from "@/lib/i18n";
import type { Project } from "@/lib/types";

export function Projects({ projects }: { projects: Project[] }) {
  const { t } = useLanguage();

  return (
    <Section id="projeler">
      <SectionHeading
        title={t(ui.sections.projects.title)}
        description={t(ui.sections.projects.description)}
      />

      <ul className="space-y-10">
        {projects.map((project) => (
          <li key={project.title.en} className={rowGrid}>
            <div className="pt-0.5">
              {project.status ? (
                <span className="text-base italic text-accent">
                  {t(project.status)}
                </span>
              ) : null}
            </div>

            <div>
              <div className="flex items-start gap-3">
                <h3 className="text-lg font-bold text-foreground">
                  {t(project.title)}
                </h3>
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t(project.title)}: ${t(ui.misc.viewSource)}`}
                    className="mt-0.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                ) : null}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t(project.title)}: ${t(ui.misc.liveDemo)}`}
                    className="mt-0.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                ) : null}
              </div>

              <p className="mt-2 max-w-[38rem] text-base leading-[1.7] text-foreground">
                {t(project.description)}
              </p>

              {project.tags.length > 0 ? (
                <p className="mt-3 text-base text-muted-foreground">
                  {project.tags.join(", ")}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
