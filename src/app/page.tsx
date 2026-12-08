import { LanguageProvider } from "@/lib/i18n";
import { SkipLink } from "@/components/SkipLink";
import { TopNav } from "@/components/TopNav";
import { Masthead } from "@/components/Masthead";
import { PageBackground } from "@/components/PageBackground";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { content } from "@/lib/data";

export default function Home() {
  const {
    site,
    profile,
    about,
    experience,
    education,
    skills,
    projects,
    hobbies,
  } = content;

  // SEO için yapılandırılmış veri (schema.org Person). Varsayılan dil: TR.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title.tr,
    email: `mailto:${profile.email}`,
    url: site.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location.tr,
    },
    sameAs: profile.socials
      .filter((s) => !s.href.startsWith("mailto:"))
      .map((s) => s.href),
  };

  return (
    <LanguageProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SkipLink />

      <PageBackground background={site.background} />

      <TopNav name={profile.name} />

      <div className="mx-auto max-w-[62rem] px-6 sm:px-10">
        <Masthead profile={profile} />

        <main>
          <About about={about} hobbies={hobbies} />
          <Experience experience={experience} />
          <Education education={education} />
          <Skills skills={skills} />
          <Projects projects={projects} />
        </main>
      </div>

      {/* İletişim bandı + telif satırı: sayfanın en altında, tam genişlik */}
      <Contact profile={profile} />
    </LanguageProvider>
  );
}
