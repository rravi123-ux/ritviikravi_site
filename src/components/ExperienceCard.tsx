import { OrgLogo } from "@/components/OrgLogo";

type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  description: string;
  bullets?: string[];
  logo: string;
  status?: "current" | "past";
};

type ExtracurricularEntry = {
  organization: string;
  role: string;
  period: string;
  description: string;
  bullets?: string[];
  logo: string;
};

type ExperienceCardProps = {
  entry: ExperienceEntry;
};

export function ExperienceCard({ entry }: ExperienceCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <div className="flex gap-4">
        <OrgLogo src={entry.logo} alt={`${entry.company} logo`} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-medium text-foreground">{entry.role}</h3>
                {entry.status === "current" && (
                  <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-medium text-accent">
                    Current
                  </span>
                )}
              </div>
              <p className="text-sm text-accent">{entry.company}</p>
            </div>
            <span className="text-sm text-muted">{entry.period}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {entry.description}
          </p>
          {entry.bullets && entry.bullets.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {entry.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="text-sm leading-relaxed text-muted before:mr-2 before:text-accent before:content-['•']"
                >
                  {bullet}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

type ExtracurricularCardProps = {
  entry: ExtracurricularEntry;
};

export function ExtracurricularCard({ entry }: ExtracurricularCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <div className="flex gap-4">
        <OrgLogo src={entry.logo} alt={`${entry.organization} logo`} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="font-medium text-foreground">{entry.role}</h3>
              <p className="text-sm text-accent">{entry.organization}</p>
            </div>
            <span className="text-sm text-muted">{entry.period}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {entry.description}
          </p>
          {entry.bullets && entry.bullets.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {entry.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="text-sm leading-relaxed text-muted before:mr-2 before:text-accent before:content-['•']"
                >
                  {bullet}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export type { ExperienceEntry, ExtracurricularEntry };
