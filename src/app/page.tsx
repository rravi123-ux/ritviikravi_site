import Image from "next/image";
import { Button } from "@/components/Button";
import { ProjectCard } from "@/components/ProjectCard";
import { site } from "@/data/site";

export default function Home() {
  const featuredProjects = site.projects.slice(0, 4);
  const finraRole = site.experience[0];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--accent)_0%,_transparent_55%)] opacity-[0.12]" />
        <div className="relative mx-auto grid max-w-5xl items-center gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
              {site.title}
            </p>
            <h1 className="font-display max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{" "}
              <span className="text-accent">{site.name.split(" ")[0]}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {site.tagline}
            </p>
            <p className="mt-4 inline-flex items-center gap-3 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <Image
                src={finraRole.logo}
                alt="FINRA logo"
                width={56}
                height={24}
                className="h-5 w-auto object-contain"
                style={{ width: "auto" }}
              />
              FINRA Software Development Intern · Jun-Aug 2026
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/projects">View my work</Button>
              <Button href="/contact" variant="secondary">
                Get in touch
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-xl border border-border bg-surface shadow-lg shadow-accent/10 lg:justify-self-end">
            <Image
              src={site.headshot}
              alt={`${site.name} headshot`}
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 384px, 100vw"
              className="object-cover object-[50%_30%]"
              priority
            />
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              About me
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              {site.about.intro}
            </p>
            <div className="mt-6">
              <Button href="/about" variant="secondary">
                Read more
              </Button>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium uppercase tracking-widest text-muted">
              Core skills
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {site.about.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-foreground"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="border-t border-border/60 bg-surface/50">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                Selected projects
              </h2>
              <p className="mt-2 text-muted">
                A few things I&apos;ve built recently.
              </p>
            </div>
            <Button href="/projects" variant="secondary">
              See all projects
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">
          Let&apos;s work together
        </h2>
        <p className="mx-auto mt-4 max-w-md text-muted">
          {site.about.lookingFor}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/contact">Contact me</Button>
          {site.social.resume && (
            <Button href={site.social.resume} variant="secondary">
              Download resume
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}
