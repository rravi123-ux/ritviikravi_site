"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import type { Project } from "@/data/site";
import { ProjectEmbed } from "@/components/ProjectEmbed";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

function stopCardClick(event: MouseEvent<HTMLAnchorElement>) {
  event.stopPropagation();
}

function isPortraitImage(width: number, height: number) {
  return height > width;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isInProgress = project.status === "in-progress";
  const isWide = featured || project.embed || (project.features?.length ?? 0) > 0;
  const fullTechStack = project.fullTechStack ?? project.tags;
  const longDescription = project.longDescription ?? [project.description];
  const screenshots = project.screenshots ?? [];

  useEffect(() => {
    if (!isModalOpen) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isModalOpen]);

  return (
    <>
      <article
        role="button"
        tabIndex={0}
        aria-label={`Open ${project.title} project details`}
        onClick={() => setIsModalOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsModalOpen(true);
          }
        }}
        className={`group relative flex cursor-pointer flex-col rounded-xl border border-border bg-surface p-6 transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 focus:outline-none focus:ring-2 focus:ring-accent/50 ${
          isWide ? "sm:col-span-2" : ""
        }`}
      >
        {project.embed && (
          <div className="mb-5">
            <ProjectEmbed
              type={project.embed.type}
              src={project.embed.src}
              title={project.title}
            />
          </div>
        )}

        <div className="mb-4 flex flex-wrap items-center gap-2">
          {project.source && (
            <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-medium text-accent">
              {project.source}
            </span>
          )}
          {project.role && (
            <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground">
              {project.role}
            </span>
          )}
          {project.award && (
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">
              {project.award}
            </span>
          )}
          {isInProgress && (
            <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted">
              In progress
            </span>
          )}
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-background px-2.5 py-1 text-xs font-medium text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="font-display text-xl font-semibold text-foreground">
          {project.title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        {project.highlight && (
          <p className="mt-3 text-sm font-medium text-accent/90">
            {project.highlight}
          </p>
        )}

        {project.features && project.features.length > 0 && (
          <div className="mt-5">
            <h4 className="text-xs font-medium uppercase tracking-widest text-muted">
              Features
            </h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="text-sm leading-relaxed text-muted before:mr-2 before:text-accent before:content-['•']"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.confidential && (
          <p className="mt-5 rounded-lg border border-border bg-background px-4 py-3 text-sm text-muted">
            Demo unavailable — built for internal FINRA use under
            confidentiality requirements.
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-accent">
            View project details
          </span>
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={stopCardClick}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              View code
              <span aria-hidden="true">→</span>
            </a>
          )}
          {project.demo && !project.confidential && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={stopCardClick}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              {project.embed?.type === "youtube"
                ? "Watch on YouTube"
                : "Open live demo"}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </article>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-[100] overflow-y-auto bg-foreground/45 px-4 py-6 backdrop-blur-sm sm:px-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${project.id}-modal-title`}
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="mx-auto max-w-5xl rounded-xl border border-border bg-background shadow-2xl shadow-accent/10"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-background/95 px-5 py-4 backdrop-blur sm:px-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-accent">
                  {project.source}
                </p>
                <h2
                  id={`${project.id}-modal-title`}
                  className="font-display mt-1 text-2xl font-semibold text-foreground"
                >
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                X
              </button>
            </div>

            <div className="grid gap-8 px-5 py-6 sm:px-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.75fr)]">
              <div className="min-w-0">
                <section>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    What it does
                  </h3>
                  <div className="mt-4 space-y-4 border-l border-border pl-4">
                    {longDescription.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-sm leading-7 text-muted"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>

                {screenshots.length > 0 && (
                  <section className="mt-9">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      Walkthrough
                    </h3>
                    <div className="mt-5 space-y-7">
                      {screenshots.map((screenshot, index) => {
                        const isPortrait = isPortraitImage(
                          screenshot.width,
                          screenshot.height,
                        );

                        return (
                          <article
                            key={screenshot.src}
                            className="grid gap-5 rounded-lg border border-border bg-surface p-4 sm:p-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(220px,0.75fr)]"
                          >
                            <div
                              className={`mx-auto w-full overflow-hidden rounded-lg border border-border bg-background ${
                                isPortrait ? "max-w-[260px]" : "max-w-[520px]"
                              }`}
                            >
                              <Image
                                src={screenshot.src}
                                alt={screenshot.alt}
                                width={screenshot.width}
                                height={screenshot.height}
                                className="h-auto w-full object-contain"
                              />
                            </div>

                            <div className="flex flex-col justify-center">
                              <p className="text-xs font-medium uppercase tracking-widest text-accent">
                                Step {index + 1}
                              </p>
                              <h4 className="font-display mt-2 text-lg font-semibold text-foreground">
                                {screenshot.title}
                              </h4>
                              <p className="mt-3 text-sm leading-7 text-muted">
                                {screenshot.body}
                              </p>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                )}
              </div>

              <aside className="space-y-5">
                <div className="rounded-lg border border-border bg-surface p-5">
                  <h3 className="text-sm font-medium uppercase tracking-widest text-muted">
                    Full tech stack
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {fullTechStack.map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-background px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {project.features && project.features.length > 0 && (
                  <div className="rounded-lg border border-border bg-surface p-5">
                    <h3 className="text-sm font-medium uppercase tracking-widest text-muted">
                      Key features
                    </h3>
                    <ul className="mt-4 space-y-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="text-sm leading-relaxed text-muted before:mr-2 before:text-accent before:content-['•']"
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rounded-lg border border-border bg-surface p-5">
                  <h3 className="text-sm font-medium uppercase tracking-widest text-muted">
                    Links
                  </h3>
                  <div className="mt-4 flex flex-col gap-3">
                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-foreground transition-colors hover:text-accent"
                      >
                        View code →
                      </a>
                    )}
                    {project.demo && !project.confidential && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-foreground transition-colors hover:text-accent"
                      >
                        {project.embed?.type === "youtube"
                          ? "Watch demo →"
                          : "Open live demo →"}
                      </a>
                    )}
                    {project.confidential && (
                      <p className="text-sm leading-relaxed text-muted">
                        Demo unavailable because this was built for internal
                        FINRA use under confidentiality requirements.
                      </p>
                    )}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
