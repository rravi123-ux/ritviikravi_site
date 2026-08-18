import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import {
  ExperienceCard,
  ExtracurricularCard,
} from "@/components/ExperienceCard";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${site.name} — background, education, experience, and extracurriculars.`,
};

const currentRole = site.experience.find((job) => job.status === "current");

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <header className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            About
          </p>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            A bit about me
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            {site.about.intro}
          </p>
        </div>
        <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-xl border border-border bg-surface shadow-sm sm:max-w-sm lg:justify-self-end">
          <Image
            src="/images/about-ritviik-eiffel.png"
            alt={`${site.name} in front of the Eiffel Tower`}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 384px, 100vw"
            className="object-cover object-[50%_35%]"
            priority
          />
        </div>
      </header>

      <div className="mt-16 grid gap-16 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <h2 className="font-display text-xl font-semibold">My story</h2>
          {site.about.story.map((paragraph, i) => (
            <p key={i} className="leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="space-y-6">
          <div className="rounded-xl border border-border bg-surface p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-border bg-background p-2">
                <Image
                  src={site.education.logo}
                  alt="University of Maryland logo"
                  width={48}
                  height={48}
                  className="max-h-10 w-auto object-contain"
                  style={{ width: "auto" }}
                />
              </div>
              <div>
                <h3 className="text-sm font-medium uppercase tracking-widest text-muted">
                  Education
                </h3>
                <p className="mt-2 font-medium text-foreground">
                  {site.education.school}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted">{site.education.degrees}</p>
            <p className="mt-2 text-sm text-muted">
              {site.education.graduation} · GPA {site.education.gpa}
            </p>
            <p className="mt-2 text-sm text-accent/90">
              {site.education.honors}
            </p>
          </div>

          {currentRole && (
            <div className="rounded-xl border border-accent/30 bg-accent/5 p-6">
              <p className="text-sm font-medium uppercase tracking-widest text-accent">
                Current
              </p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border bg-background p-1.5">
                  <Image
                    src={currentRole.logo}
                    alt={`${currentRole.company} logo`}
                    width={40}
                    height={40}
                    className="max-h-8 w-auto object-contain"
                    style={{ width: "auto" }}
                  />
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    {currentRole.role}
                  </p>
                  <p className="text-sm text-accent">{currentRole.company}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted">{currentRole.period}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {currentRole.description}
              </p>
            </div>
          )}

          <div className="rounded-xl border border-border bg-surface p-6">
            <h3 className="text-sm font-medium uppercase tracking-widest text-muted">
              Location
            </h3>
            <p className="mt-2 text-foreground">{site.location}</p>
          </div>

          <Button href="/contact" className="w-full">
            Get in touch
          </Button>
        </aside>
      </div>

      <section className="mt-20">
        <h2 className="font-display text-xl font-semibold">Experience</h2>
        <div className="mt-6 space-y-4">
          {site.experience.map((job) => (
            <ExperienceCard key={`${job.company}-${job.period}`} entry={job} />
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-xl font-semibold">
          Extracurriculars & leadership
        </h2>
        <p className="mt-2 text-sm text-muted">
          Activities outside the classroom, from client-focused CS programs to
          campus community roles.
        </p>

        <div className="mt-6 space-y-4">
          {site.extracurriculars.items.map((entry) => (
            <ExtracurricularCard
              key={`${entry.organization}-${entry.period}`}
              entry={entry}
            />
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-xl font-semibold">Skills & tools</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {site.about.skills.map((skill) => (
            <div
              key={skill}
              className="rounded-lg border border-border bg-surface px-4 py-3 text-sm font-medium"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
