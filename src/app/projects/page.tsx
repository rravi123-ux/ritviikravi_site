import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Projects built by ${site.name} — FINRA Createathon, LIFT client work, personal apps, and startup ventures.`,
};

export default function ProjectsPage() {
  const finraProjects = site.projects.filter((p) => p.source === "FINRA");
  const liftProjects = site.projects.filter((p) => p.source === "Project LIFT");
  const personalProjects = site.projects.filter((p) => p.source === "Personal");
  const startupProjects = site.projects.filter((p) => p.source === "Startup");

  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <header className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          Work
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Projects
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          From winning 2nd place at the FINRA Intern Createathon to client work
          through Project LIFT, personal apps, and a med-tech startup.
        </p>
      </header>

      {finraProjects.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-2 font-display text-lg font-semibold">FINRA</h2>
          <p className="mb-6 text-sm text-muted">
            Confidential internship infrastructure work plus an internal
            createathon platform built as team lead.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {finraProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-16">
        <h2 className="mb-2 font-display text-lg font-semibold">
          Project LIFT
        </h2>
        <p className="mb-6 text-sm text-muted">
          Real software for local Maryland small businesses, built as part of
          UMD&apos;s experiential learning program.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          {liftProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="mb-2 font-display text-lg font-semibold">Personal</h2>
        <p className="mb-6 text-sm text-muted">
          Side projects I&apos;ve built on my own—ideas I wanted to exist in the
          world.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          {personalProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {startupProjects.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-2 font-display text-lg font-semibold">Startup</h2>
          <p className="mb-6 text-sm text-muted">
            Early-stage work in healthcare technology.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {startupProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
