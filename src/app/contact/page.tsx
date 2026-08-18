import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} — open to new opportunities and collaborations.`,
};

const contactLinks = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    description: "Best for job inquiries and collaborations",
  },
  {
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: site.social.linkedin,
    description: "Let's connect professionally",
  },
  {
    label: "GitHub",
    value: "View my code",
    href: site.social.github,
    description: "See my open-source work and projects",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <header className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          Contact
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Let&apos;s talk
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          I&apos;m open to new opportunities, freelance work, and interesting
          collaborations. Reach out—I&apos;d love to hear from you.
        </p>
      </header>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {contactLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("mailto") ? undefined : "_blank"}
            rel={
              link.href.startsWith("mailto")
                ? undefined
                : "noopener noreferrer"
            }
            className="group flex flex-col rounded-xl border border-border bg-surface p-6 transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
          >
            <span className="text-sm font-medium uppercase tracking-widest text-muted">
              {link.label}
            </span>
            <span className="mt-2 font-medium text-foreground transition-colors group-hover:text-accent">
              {link.value}
            </span>
            <span className="mt-2 text-sm text-muted">{link.description}</span>
          </a>
        ))}
      </div>

      <div className="mt-16 rounded-xl border border-border bg-surface p-8 text-center">
        <p className="text-muted">{site.about.lookingFor}</p>
        {site.social.resume && (
          <a
            href={site.social.resume}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-opacity hover:opacity-80"
          >
            Download my resume
            <span aria-hidden="true">↓</span>
          </a>
        )}
      </div>
    </div>
  );
}
